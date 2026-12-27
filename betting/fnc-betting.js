(()=> {
  'use strict';
  const status=document.getElementById('status');
  const list=document.getElementById('matches');
  const eventSelect=document.getElementById('eventSelect');
  if(!status||!list||!eventSelect)return;

  // Isolated practice game. No Supabase client, RPC, wallet, or FNC access.
  const fixtures=[
    {id:'practice-01',code:'PRACTICE 01',a:'NAVI',b:'FaZe',when:'2027-01-03T18:00:00Z'},
    {id:'practice-02',code:'PRACTICE 02',a:'Vitality',b:'G2',when:'2027-01-04T19:30:00Z'},
    {id:'practice-03',code:'PRACTICE 03',a:'Spirit',b:'MOUZ',when:'2027-01-05T17:00:00Z'}
  ];
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=n=>Number(n||0).toLocaleString();
  const formatTime=v=>new Date(v).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
  let credits=500;
  const picks=new Map();

  function render(){
    eventSelect.innerHTML='<option value="practice">PRACTICE MODE · DEMO FIXTURES</option>';
    eventSelect.disabled=true;
    const cards=fixtures.map(m=>{
      const pick=picks.get(m.id);
      const disabled=!!pick;
      return '<article class="match" data-demo-match="'+m.id+'">'+
        '<div class="match-top"><span class="match-code">'+m.code+' · TEST DATA</span><span class="match-time">'+formatTime(m.when)+'</span></div>'+
        '<div class="teams"><button class="team '+(pick?.team===m.a?'selected':'')+'" type="button" data-demo-team="'+esc(m.a)+'" '+(disabled?'disabled':'')+'>'+esc(m.a)+'</button><div class="vs">VS</div><button class="team '+(pick?.team===m.b?'selected':'')+'" type="button" data-demo-team="'+esc(m.b)+'" '+(disabled?'disabled':'')+'>'+esc(m.b)+'</button></div>'+
        '<div class="stake-row" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px">'+
        '<label style="font-size:11px;color:var(--muted)">PRACTICE STAKE <select class="stake-select" aria-label="Practice credits" '+(disabled?'disabled':'')+' style="margin-left:8px;padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:#0b151c;color:var(--white)"><option value="10">10 credits</option><option value="25">25 credits</option><option value="50">50 credits</option><option value="100">100 credits</option></select></label>'+
        '<span style="font:10px JetBrains Mono,monospace;color:var(--muted)">'+(pick?'YOUR PICK: '+esc(pick.team)+' · '+fmt(pick.stake)+' CREDITS':'CHOOSE A TEAM')+'</span></div>'+
        '<div class="match-foot"><span class="'+(disabled?'saved':'')+'">'+(disabled?'PRACTICE PICK SAVED':'SIMULATION ONLY')+'</span><span>NO FNC · NO WALLET · NO REAL MATCH</span></div></article>';
    }).join('');
    list.innerHTML=cards;
    status.innerHTML='<strong>TRAINING MODE</strong> · Demo balance: '+fmt(credits)+' practice credits · Picks made: '+picks.size+'/'+fixtures.length+' · <button type="button" id="resetPractice" style="border:1px solid var(--line);border-radius:6px;background:#0b151c;color:var(--cyan);padding:6px 9px;cursor:pointer">RESET PRACTICE</button><div style="margin-top:6px;color:var(--muted)">Practice picks are held only in this page and reset when refreshed. No real fixtures or FNC transactions.</div>';
  }

  list.addEventListener('click',e=>{
    const btn=e.target.closest('button[data-demo-team]');
    if(!btn||btn.disabled)return;
    const card=btn.closest('[data-demo-match]');
    const match=fixtures.find(x=>x.id===card?.dataset.demoMatch);
    if(!match)return;
    const stake=Number(card.querySelector('.stake-select')?.value||10);
    if(![10,25,50,100].includes(stake)){status.textContent='Invalid practice stake.';return;}
    if(stake>credits){status.textContent='Not enough practice credits. Reset the practice game to start again.';return;}
    credits-=stake;
    picks.set(match.id,{team:btn.dataset.demoTeam,stake});
    render();
  });

  status.addEventListener('click',e=>{
    if(e.target.closest('#resetPractice')){credits=500;picks.clear();render();}
  });

  render();
})();