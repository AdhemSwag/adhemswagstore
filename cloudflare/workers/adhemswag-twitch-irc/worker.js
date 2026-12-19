import { DurableObject } from "cloudflare:workers";
const BRIDGE = "https://lpmocfdfpebcaseffugg.supabase.co/functions/v1/twitch-irc-bridge";
const MAX_PENDING = 5000;
const RESUME_PENDING = 1000;
const json = (value, status = 200) => new Response(JSON.stringify(value), {status,headers:{"content-type":"application/json","cache-control":"no-store"}});
function unescapeTag(value) { return value.replace(/\\s/g," ").replace(/\\:/g,";").replace(/\\\\/g,"\\").replace(/\\r/g,"\r").replace(/\\n/g,"\n"); }
function parsePrivmsg(rawLine) {
  const line=rawLine.replace(/\r$/,""); if(!line.startsWith("@")) return null;
  const splitAt=line.indexOf(" "); if(splitAt<0) return null;
  const tags={}; for(const entry of line.slice(1,splitAt).split(";")){const eq=entry.indexOf("=");const key=eq<0?entry:entry.slice(0,eq);tags[key]=eq<0?"":unescapeTag(entry.slice(eq+1));}
  const m=line.slice(splitAt+1).match(/^:([^! ]+)!([^ ]+) PRIVMSG #([^ ]+) :(.*)$/);
  if(!m||!m[4].trim()) return null;
  return {message_id:tags.id||"",twitch_user_id:tags["user-id"]||"",login:m[1].toLowerCase(),channel:m[3].toLowerCase(),message:m[4].trim()};
}
export class TwitchIrcBridge extends DurableObject {
  constructor(ctx,env){
    super(ctx,env);
    this.ws=null;this.token="";this.state="stopped";this.err=null;this.lastMessageAt=null;this.lastServerMessage=null;this.lastIngestStatus=null;this.messageCount=0;this.joined=false;this.retryAt=0;this.cfg=null;
    ctx.blockConcurrencyWhile(async()=>ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS pending(message_id TEXT PRIMARY KEY,payload TEXT NOT NULL,created_at INTEGER NOT NULL)"));
  }
  async fetch(req){
    const path=new URL(req.url).pathname;
    if(path==="/status"){
      const n=this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM pending").one().n;
      return json({state:this.state,channel:this.cfg?.login||null,joined:this.joined,pending:Number(n),max_pending:MAX_PENDING,backpressure:Number(n)>=MAX_PENDING||this.state==="backpressure",message_count:this.messageCount,last_message_at:this.lastMessageAt,last_server_message:this.lastServerMessage,last_ingest_status:this.lastIngestStatus,last_error:this.err});
    }
    if(path==="/stop"){
      this.cfg=null;this.token="";this.state="stopped";this.joined=false;this.err="stream_offline";
      if(this.ws){try{this.ws.close(1000,"offline");}catch{}this.ws=null;}
      return json({ok:true});
    }
    if(path!=="/ensure"||req.method!=="POST")return json({error:"not_found"},404);
    const b=await req.json().catch(()=>({}));
    if(!b.access_token||!b.login)return json({error:"missing_credentials"},400);
    this.cfg={token:String(b.access_token),login:String(b.login).trim().toLowerCase()};
    if(this.ws&&this.token!==this.cfg.token){try{this.ws.close(1000,"token_rotated");}catch{}this.ws=null;this.retryAt=0;}
    await this.flush();await this.connect();
    return json({ok:true,state:this.state,joined:this.joined,last_error:this.err});
  }
  async connect(){
    if(!this.cfg)return;if(this.ws&&(this.ws.readyState===0||this.ws.readyState===1))return;if(Date.now()<this.retryAt)return;
    const queued=Number(this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM pending").one().n);
    if(queued>RESUME_PENDING){this.state="backpressure";this.err="chat_queue_backpressure";return;}
    try{
      const socket=new WebSocket("wss://irc-ws.chat.twitch.tv:443");this.ws=socket;this.token=this.cfg.token;this.state="connecting";this.joined=false;this.err=null;console.info("irc_connect_start",{channel:this.cfg.login});
      socket.addEventListener("open",()=>{try{socket.send("PASS oauth:"+this.cfg.token);socket.send("NICK "+this.cfg.login);socket.send("CAP REQ :twitch.tv/tags twitch.tv/commands");socket.send("JOIN #"+this.cfg.login);this.state="authenticating";console.info("irc_socket_open",{channel:this.cfg.login});}catch(e){this.err="irc_auth_send_failed";this.state="error";console.error("irc_auth_send_failed",String(e));try{socket.close();}catch{}}});
      socket.addEventListener("message",e=>{void this.handleData(String(e.data)).catch(error=>{this.err="irc_processing_failed";console.error("irc_processing_failed",String(error));});});
      socket.addEventListener("close",e=>{if(this.ws===socket)this.ws=null;this.joined=false;this.state=this.cfg?(this.state==="backpressure"?"backpressure":"disconnected"):"stopped";this.retryAt=this.state==="backpressure"?Date.now():Date.now()+10000;console.warn("irc_socket_closed",{code:e.code,reason:String(e.reason||"").slice(0,120)});});
      socket.addEventListener("error",()=>{this.err="irc_socket_error";this.state="error";console.error("irc_socket_error");try{socket.close();}catch{}});
    }catch(e){this.state="error";this.err="irc_connection_failed";this.retryAt=Date.now()+15000;console.error("irc_connection_failed",String(e));}
  }
  async scheduleFlush(){
    const alarm=await this.ctx.storage.getAlarm();
    if(alarm===null)await this.ctx.storage.setAlarm(Date.now()+1500);
  }
  async alarm(){await this.flush();}
  async handleData(data){
    for(const raw of data.split(String.fromCharCode(10))){
      const line=raw.replace(/\r$/,"");if(!line)continue;
      if(line.startsWith("PING ")){if(this.ws?.readyState===1)this.ws.send(line.replace(/^PING/,"PONG"));continue;}
      if(line.includes("Login authentication failed")||line.includes("Improperly formatted auth")){this.err="twitch_authentication_failed";this.state="auth_error";this.lastServerMessage=line.slice(0,240);console.error("irc_auth_rejected",this.lastServerMessage);try{this.ws?.close(1008,"auth_failed");}catch{}continue;}
      if(line.includes(" RECONNECT")){console.warn("irc_server_requested_reconnect");try{this.ws?.close(1012,"server_reconnect");}catch{}continue;}
      if(line.includes(" 001 ")){this.state="connected";this.lastServerMessage="welcome_001";console.info("irc_authenticated",{channel:this.cfg?.login||null});}
      if(line.includes(" 366 ")){this.joined=true;console.info("irc_channel_joined",{channel:this.cfg?.login||null});}
      if(line.includes(" NOTICE ")||/\s4\d\d\s/.test(line)){this.lastServerMessage=line.slice(0,240);console.warn("irc_server_notice",this.lastServerMessage);}
      const m=parsePrivmsg(line);if(!m)continue;
      if(!m.message_id||!m.twitch_user_id){console.warn("irc_privmsg_missing_tags",{has_id:!!m.message_id,has_user_id:!!m.twitch_user_id});continue;}
      if(this.cfg?.login&&m.channel!==this.cfg.login)continue;
      this.messageCount++;this.lastMessageAt=new Date().toISOString();console.info("irc_privmsg_received",{login:m.login,channel:m.channel});
      const queued=Number(this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM pending").one().n);
      if(queued>=MAX_PENDING){this.state="backpressure";this.err="chat_queue_backpressure";console.error("irc_queue_capacity_reached",{pending:queued,max_pending:MAX_PENDING});try{this.ws?.close(1013,"queue_backpressure");}catch{}return;}
      this.ctx.storage.sql.exec("INSERT OR IGNORE INTO pending(message_id,payload,created_at) VALUES(?,?,?)",m.message_id,JSON.stringify(m),Date.now());
      await this.scheduleFlush();
      const afterInsert=Number(this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM pending").one().n);
      if(afterInsert>=MAX_PENDING){this.state="backpressure";this.err="chat_queue_backpressure";console.error("irc_queue_capacity_reached",{pending:afterInsert,max_pending:MAX_PENDING});try{this.ws?.close(1013,"queue_backpressure");}catch{}return;}
    }
  }
  async fallbackSingles(rows){
    for(const row of rows){
      let response;
      try{
        response=await fetch(BRIDGE+"/message",{method:"POST",headers:{"content-type":"application/json","x-adhemswag-bridge-key":this.env.BRIDGE_KEY},body:String(row.payload)});
      }catch(e){
        this.err="supabase_ingest_unavailable";this.lastIngestStatus="network_error";console.error("irc_supabase_single_fallback_network_error",String(e));
        await this.ctx.storage.setAlarm(Date.now()+5000);return false;
      }
      const body=await response.text().catch(()=>"");this.lastIngestStatus=response.status;
      if(!response.ok){
        this.err="supabase_ingest_http_"+response.status;console.error("irc_supabase_single_fallback_rejected",{status:response.status,body:body.slice(0,200)});
        await this.ctx.storage.setAlarm(Date.now()+5000);return false;
      }
      this.ctx.storage.sql.exec("DELETE FROM pending WHERE message_id=?",String(row.message_id));
    }
    this.err=null;console.info("irc_supabase_single_fallback_ok",{count:rows.length});
    const remaining=Number(this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM pending").one().n);
    if(remaining>0)await this.ctx.storage.setAlarm(Date.now()+250);
    if(remaining<=RESUME_PENDING&&this.state==="backpressure"&&this.cfg)await this.connect();
    return true;
  }

  async flush(){
    // Keep unacknowledged messages until the bridge confirms processing.
    // Age-based deletion caused silent loss during upstream outages.
    const rows=this.ctx.storage.sql.exec("SELECT message_id,payload FROM pending ORDER BY created_at LIMIT 30").toArray();
    if(!rows.length){if(this.state==="backpressure"&&this.cfg)await this.connect();return;}
    const messages=[];const validRows=[];
    for(const row of rows){
      try{messages.push(JSON.parse(String(row.payload)));validRows.push(row);}
      catch(_){this.ctx.storage.sql.exec("DELETE FROM pending WHERE message_id=?",String(row.message_id));}
    }
    if(!messages.length)return;
    let response;
    try{
      response=await fetch(BRIDGE+"/messages",{method:"POST",headers:{"content-type":"application/json","x-adhemswag-bridge-key":this.env.BRIDGE_KEY},body:JSON.stringify({messages})});
    }catch(e){
      this.err="supabase_ingest_unavailable";this.lastIngestStatus="network_error";console.error("irc_supabase_batch_network_error",String(e));
      await this.fallbackSingles(validRows);return;
    }
    const body=await response.json().catch(()=>null);this.lastIngestStatus=response.status;
    const processedIds=Array.isArray(body?.processed_message_ids)?body.processed_message_ids.map(String):[];
    if(!response.ok||!body?.ok||processedIds.length===0){
      this.err="supabase_ingest_http_"+response.status;
      console.error("irc_supabase_batch_rejected",{status:response.status,body:JSON.stringify(body||{}).slice(0,240)});
      await this.fallbackSingles(validRows);return;
    }
    // Only acknowledge IDs that were actually included in this batch.
    // A malformed or stale bridge response must never delete unrelated queued messages.
    const submittedIds=new Set(validRows.map(row=>String(row.message_id)));
    const processedSet=new Set(processedIds.filter(id=>submittedIds.has(id)));
    for(const id of processedSet)this.ctx.storage.sql.exec("DELETE FROM pending WHERE message_id=?",id);
    const unprocessed=validRows.filter(row=>!processedSet.has(String(row.message_id)));
    if(unprocessed.length)await this.fallbackSingles(unprocessed);
    else{
      this.err=null;console.info("irc_supabase_batch_ingest_ok",{status:response.status,count:processedSet.size});
      const remaining=Number(this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM pending").one().n);
      if(remaining>0)await this.ctx.storage.setAlarm(Date.now()+250);
      if(remaining<=RESUME_PENDING&&this.state==="backpressure"&&this.cfg)await this.connect();
    }
  }
}
async function tick(env){
  const bridge=env.IRC.getByName("adhemswag-twitch-irc");let response;
  try{response=await fetch(BRIDGE+"/config",{headers:{"x-adhemswag-bridge-key":env.BRIDGE_KEY}});}
  catch(e){await bridge.fetch("https://irc/stop");console.error("irc_config_unreachable",String(e));return;}
  const c=await response.json().catch(()=>({}));
  if(!response.ok||!c.ok||!c.is_live||!c.chat_read_enabled){await bridge.fetch("https://irc/stop");console.warn("irc_not_started",{http_status:response.status,reason:c.reason||null,missing_scope:c.missing_scope||null,is_live:!!c.is_live,chat_read_enabled:!!c.chat_read_enabled});return;}
  const r=await bridge.fetch("https://irc/ensure",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({access_token:c.access_token,login:c.login})});
  const state=await r.json().catch(()=>({}));
  console.info("irc_ensure_result",{http_status:r.status,state:state.state||null,joined:!!state.joined,last_error:state.last_error||null});
}
export default {
  async fetch(request,env){
    const u=new URL(request.url);
    if(request.method==="GET"&&u.pathname==="/health")return json({ok:true,service:"adhemswag-twitch-irc",mode:"cloudflare-durable-object",cron:"every_10_minutes"});
    if(request.method==="GET"&&u.pathname==="/status")return env.IRC.getByName("adhemswag-twitch-irc").fetch("https://irc/status");
    return json({error:"not_found"},404);
  },
  async scheduled(event,env,ctx){ctx.waitUntil(tick(env));}
};