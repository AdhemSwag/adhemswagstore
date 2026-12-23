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
        /* Mobile: keep the sponsor in normal document flow so it never covers page content. */
        #adhemswag-sponsor-rotation{
          position:relative!important;top:auto!important;right:auto!important;bottom:auto!important;left:auto!important;
          transform:none!important;z-index:2;width:calc(100% - 24px)!important;min-width:0!important;max-width:520px!important;
          margin:10px auto 12px!important;padding:7px 10px!important;display:flex;align-items:center;gap:10px;
          box-sizing:border-box;border-radius:10px;background:rgba(5,10,14,.96);
        }
        #adhemswag-sponsor-rotation .adhem-sponsor-head{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;margin:0;font-size:8px;letter-spacing:.06em}
        #adhemswag-sponsor-rotation .adhem-sponsor-close{font-size:16px}
        #adhemswag-sponsor-rotation>a{min-width:0;flex:1;display:flex;align-items:center;gap:10px}
        #adhemswag-sponsor-rotation img{flex:0 0 54px;width:54px;height:42px;max-height:42px;object-fit:contain}
        #adhemswag-sponsor-rotation .adhem-sponsor-name{min-width:0;margin:0;text-align:left;font-size:11px;line-height:1.25}
        #adhemswag-sponsor-rotation .adhem-sponsor-code{margin:3px 0 0;text-align:left;font-size:9px}
      }
      /* DZ/RTL: pin the sponsor to the physical left edge, independent of language-class timing. */
      html.adhem-lang-dz #adhemswag-sponsor-rotation,
      html[dir="rtl"] #adhemswag-sponsor-rotation,
      body.adhem-lang-dz #adhemswag-sponsor-rotation{right:auto!important;left:14px!important}
    `;
    document.head.appendChild(style);
    const topbar=document.querySelector('.adhem-topbar');
    if(topbar&&topbar.parentNode) topbar.insertAdjacentElement('afterend',host);
    else {
      const main=document.querySelector('main');
      if(main&&main.parentNode) main.parentNode.insertBefore(host,main);
      else document.body.insertBefore(host,document.body.firstChild);
    }
    syncSponsorPosition();return host;
  }
  function render(){
    if(dismissed || !campaigns.length) return;
    if(timer){clearTimeout(timer);timer=null;}
    const s=campaigns[index%campaigns.length], box=ensureHost();
    const image=s.image_url ? '<img src="'+esc(s.image_url)+'" alt="'+esc(s.name)+'" loading="lazy">' : '';
    const content='<div class="adhem-sponsor-head"><span>SPONSORED</span>'+(s.closeable?'<button class="adhem-sponsor-close" type="button" aria-label="Close sponsor">×</button>':'')+'</div><a href="'+esc(s.target_url||'#')+'" target="_blank" rel="noopener sponsored" data-sponsor-click="'+esc(s.id)+'">'+image+'<div class="adhem-sponsor-name">'+esc(s.name)+'</div>'+(s.promo_code?'<div class="adhem-sponsor-code">'+esc(s.promo_code)+'</div>':'')+'</a>';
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