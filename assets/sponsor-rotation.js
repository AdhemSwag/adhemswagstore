/* AdhemSwag global sponsor display: cached, configurable right-side campaigns. */
(function(){
  'use strict';
  if (window.__adhemSponsorRotationStarted) return;
  window.__adhemSponsorRotationStarted = true;
  const SUPABASE_URL = 'https://lpmocfdfpebcaseffugg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_vNkDqYd81b2krZAisUhb2g_c_uwyvRp';
  const CACHE_KEY = 'adhemswag_sponsor_campaigns_v1';
  const CACHE_TTL_MS = 60000;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let campaigns = [], index = 0, timer = null, dismissed = false, host = null, initialized = false;
  const headers = {'apikey':SUPABASE_KEY,'Authorization':'Bearer '+SUPABASE_KEY};
  async function rpc(name,id){
    try { await fetch(SUPABASE_URL+'/rest/v1/rpc/'+name,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({p_sponsor_id:id}),keepalive:true}); } catch(_) {}
  }
  function eligible(s){
    const t=Date.now();
    return s.enabled && s.show_all_pages !== false && (!s.start_at || new Date(s.start_at).getTime()<=t) && (!s.end_at || new Date(s.end_at).getTime()>t);
  }
  function syncSponsorPosition(){
    if(!host) return;
    const rtl=document.documentElement.dir==='rtl' || document.documentElement.classList.contains('adhem-lang-dz');
    const mobile=window.matchMedia && window.matchMedia('(max-width:700px)').matches;
    if(rtl){
      host.style.setProperty('left',mobile?'8px':'14px','important');
      host.style.setProperty('right','auto','important');
    }else{
      host.style.removeProperty('left');
      host.style.setProperty('right',mobile?'8px':'14px','important');
    }
  }
  function ensureHost(){
    if(host) return host;
    host=document.createElement('aside');host.id='adhemswag-sponsor-rotation';host.setAttribute('aria-label','Sponsors');
    const style=document.createElement('style');
    style.textContent=`
      #adhemswag-sponsor-rotation{position:fixed;right:14px;top:50%;transform:translateY(-50%);z-index:9000;width:min(240px,28vw);min-width:170px;max-width:240px;padding:10px;border:1px solid rgba(17,217,247,.35);border-radius:12px;background:rgba(5,10,14,.94);box-shadow:0 8px 30px rgba(0,0,0,.42),0 0 18px rgba(17,217,247,.09);backdrop-filter:blur(12px);color:#eaf6f8;font-family:Inter,Arial,sans-serif}
      #adhemswag-sponsor-rotation .adhem-sponsor-head{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0 0 7px;color:#11d9f7;font:700 9px 'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase}
      #adhemswag-sponsor-rotation .adhem-sponsor-close{border:0;background:transparent;color:#91a5ac;font-size:17px;line-height:1;cursor:pointer;padding:0 2px}
      #adhemswag-sponsor-rotation a{display:block;color:inherit;text-decoration:none}
      #adhemswag-sponsor-rotation img{display:block;width:100%;height:auto;max-height:240px;object-fit:contain;object-position:center;background:rgba(255,255,255,.035);border-radius:7px}
      #adhemswag-sponsor-rotation .adhem-sponsor-name{margin-top:7px;text-align:center;font-size:12px;font-weight:800;letter-spacing:.04em}
      #adhemswag-sponsor-rotation .adhem-sponsor-code{margin-top:4px;text-align:center;color:#11d9f7;font:700 10px 'JetBrains Mono',monospace}
      @media(max-width:700px){
#adhemswag-sponsor-rotation{position:relative!important;inset:auto!important;transform:none!important;width:calc(100% - 28px)!important;min-width:0!important;max-width:560px!important;margin:12px auto 16px!important;padding:10px 12px!important;display:block!important;box-sizing:border-box!important;border:1px solid rgba(17,217,247,.28)!important;border-radius:14px!important;background:linear-gradient(135deg,rgba(14,25,32,.98),rgba(5,11,16,.98))!important;box-shadow:0 5px 18px rgba(0,0,0,.22)!important}
#adhemswag-sponsor-rotation .adhem-sponsor-head{margin:0 0 8px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;font-size:9px!important;letter-spacing:.14em!important}
#adhemswag-sponsor-rotation a{display:grid!important;grid-template-columns:88px minmax(0,1fr) auto!important;align-items:center!important;gap:12px!important;min-width:0!important}
#adhemswag-sponsor-rotation .adhem-sponsor-media{width:88px!important;height:62px!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow:hidden!important;border-radius:9px!important;background:#fff!important;padding:5px!important;box-sizing:border-box!important}
#adhemswag-sponsor-rotation img{display:block!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:contain!important;object-position:center!important;background:transparent!important;border-radius:4px!important}
#adhemswag-sponsor-rotation .adhem-sponsor-info{min-width:0!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:5px!important}
#adhemswag-sponsor-rotation .adhem-sponsor-name{margin:0!important;text-align:left!important;font-family:Inter,Arial,sans-serif!important;font-size:13px!important;line-height:1.25!important;font-weight:800!important;letter-spacing:.01em!important;overflow-wrap:anywhere!important;color:#f3fbfc!important}
#adhemswag-sponsor-rotation .adhem-sponsor-code{margin:0!important;text-align:left!important;font:600 10px/1.3 Inter,Arial,sans-serif!important;color:#a9c1c8!important;overflow-wrap:anywhere!important}
#adhemswag-sponsor-rotation .adhem-sponsor-code strong{color:#11d9f7!important;font-family:'JetBrains Mono',monospace!important;font-size:10px!important}
#adhemswag-sponsor-rotation .adhem-sponsor-cta{display:inline-flex!important;align-items:center!important;justify-content:center!important;padding:8px 10px!important;border-radius:8px!important;background:#11d9f7!important;color:#041116!important;font:800 10px/1 Inter,Arial,sans-serif!important;white-space:nowrap!important}
#adhemswag-sponsor-rotation .adhem-sponsor-close{font-size:18px!important}
}
@media(max-width:360px){#adhemswag-sponsor-rotation a{grid-template-columns:70px minmax(0,1fr)!important;gap:9px!important}#adhemswag-sponsor-rotation .adhem-sponsor-media{width:70px!important;height:54px!important}#adhemswag-sponsor-rotation .adhem-sponsor-cta{grid-column:2;justify-self:start;padding:7px 9px!important}}
      /* DZ/RTL: pin the sponsor to the physical left edge, independent of language-class timing. */
      html.adhem-lang-dz #adhemswag-sponsor-rotation,
      html[dir="rtl"] #adhemswag-sponsor-rotation,
      body.adhem-lang-dz #adhemswag-sponsor-rotation{right:auto!important;left:14px!important}
    `;
    document.head.appendChild(style);const mobile=window.matchMedia&&window.matchMedia('(max-width:700px)').matches;const topbar=document.querySelector('.adhem-topbar');if(mobile&&topbar&&topbar.parentNode)topbar.parentNode.insertBefore(host,topbar.nextSibling);else document.body.appendChild(host);syncSponsorPosition();return host;
  }
  function render(){
    if(dismissed || !campaigns.length) return;
    if(timer){clearTimeout(timer);timer=null;}
    const s=campaigns[index%campaigns.length], box=ensureHost();
    const image=s.image_url ? '<img src="'+esc(s.image_url)+'" alt="'+esc(s.name)+'" loading="lazy">' : '';
    const content='<div class="adhem-sponsor-head"><span>OFFICIAL PARTNER</span>'+(s.closeable?'<button class="adhem-sponsor-close" type="button" aria-label="Close sponsor">×</button>':'')+'</div><a href="'+esc(s.target_url||'#')+'" target="_blank" rel="noopener sponsored" data-sponsor-click="'+esc(s.id)+'"><div class="adhem-sponsor-media">'+image+'</div><div class="adhem-sponsor-info"><div class="adhem-sponsor-name">'+esc(s.name)+'</div>'+(s.promo_code?'<div class="adhem-sponsor-code">Promo code <strong>'+esc(s.promo_code)+'</strong></div>':'')+'</div><span class="adhem-sponsor-cta">Discover</span></a>';
    box.innerHTML=content;
    syncSponsorPosition();
    box.querySelector('[data-sponsor-click]')?.addEventListener('click',()=>rpc('record_sponsor_click',s.id));
    box.querySelector('.adhem-sponsor-close')?.addEventListener('click',()=>{dismissed=true;box.remove();if(timer)clearTimeout(timer)});
    rpc('record_sponsor_impression',s.id);
    scheduleNext();
  }
  function scheduleNext(){
    if(timer){clearTimeout(timer);timer=null;}
    if(dismissed||campaigns.length<2||campaigns[index]?.rotation_enabled===false)return;
    const seconds=Math.max(10,Math.min(300,Number(campaigns[index]?.rotation_seconds||30)));
    timer=setTimeout(()=>{index=(index+1)%campaigns.length;render();},seconds*1000);
  }
  async function init(){
    if(initialized) return;
    initialized=true;
    try{
      let rows=null;
      try{
        const cached=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');
        if(cached&&Array.isArray(cached.data)&&Number.isFinite(Number(cached.savedAt))&&Date.now()-Number(cached.savedAt)<CACHE_TTL_MS) rows=cached.data;
      }catch(_){}
      if(!rows){
        const res=await fetch(SUPABASE_URL+'/rest/v1/sponsors?select=id,name,image_url,target_url,promo_code,position,enabled,show_all_pages,closeable,start_at,end_at,rotation_seconds,rotation_enabled&enabled=eq.true&position=eq.right&order=created_at.asc',{headers,cache:'no-store'});
        if(!res.ok) return;
        rows=await res.json();
        if(!Array.isArray(rows)) rows=[];
        try{localStorage.setItem(CACHE_KEY,JSON.stringify({savedAt:Date.now(),data:rows}));}catch(_){}
      }
      campaigns=rows.filter(eligible);
      if(!campaigns.length) return;
      render();
    }catch(err){console.warn('Sponsor rotation unavailable',err)}
  }
  const languageObserver=new MutationObserver(syncSponsorPosition);
  languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['dir','class']});
  window.addEventListener('resize',()=>{
    const mobile=window.matchMedia && window.matchMedia('(max-width:700px)').matches;
    if(mobile){
      if(host) syncSponsorPosition();
      else if(!initialized) init();
      return;
    }
    if(host===null && campaigns.length){dismissed=false;render();if(campaigns.length>1 && !timer)scheduleNext();}
    else if(host)syncSponsorPosition();
    else if(!initialized)init();
  },{passive:true});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();