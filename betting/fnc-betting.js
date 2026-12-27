(()=> {
  'use strict';
  const db = window.AdhemSwagAuth?.client;
  const status = document.getElementById('status');
  const list = document.getElementById('matches');
  const eventSelect = document.getElementById('eventSelect');
  if (!db || !status || !list || !eventSelect) return;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const say = value => { status.textContent = value; };
  const fmt = value => Number(value || 0).toLocaleString();
  let viewer = null;
  let profile = null;
  let events = [];
  let matches = [];
  let predictions = [];
  const time = value => new Date(value).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
  // Public practice mode: intentionally isolated from Supabase writes and FNC wallets.
  // It always takes precedence until a licensed/authorized fixture feed and compliance gate exist.
  const DEMO_MATCHES = [
    {id:'demo-ancient',code:'PRACTICE 01',a:'NAVI',b:'FaZe',when:'2027-01-03T18:00:00Z'},
    {id:'demo-mirage',code:'PRACTICE 02',a:'Vitality',b:'G2',when:'2027-01-04T19:30:00Z'},
    {id:'demo-inferno',code:'PRACTICE 03',a:'Spirit',b:'MOUZ',when:'2027-01-05T17:00:00Z'}
  ];
  let demoBalance = 500;
  const demoPicks = new Map();
  function bootPracticeMode() {
    eventSelect.innerHTML = '<option value="practice">PRACTICE MODE · DEMO FIXTURES</option>';
    eventSelect.disabled = true;
    const renderPractice = () => {
      list.innerHTML = DEMO_MATCHES.map(m => {
        const pick = demoPicks.get(m.id);
        const locked = !!pick;
        return '<article class="match" data-demo-match="'+m.id+'">'+
          '<div class="match-top"><span class="match-code">'+m.code+' · TEST DATA</span><span class="match-time">'+time(m.when)+'</span></div>'+
          '<div class="teams"><button class="team" type="button" data-demo-team="'+m.a+'" '+(locked?'disabled':'')+'>'+m.a+'</button><div class="vs">VS</div><button class="team" type="button" data-demo-team="'+m.b+'" '+(locked?'disabled':'')+'>'+m.b+'</button></div>'+
          '<div class="stake-row" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px">'+
          '<label style="font-size:11px;color:var(--muted)">DEMO STAKE <select class="stake-select" aria-label="Practice credits" '+(locked?'disabled':'')+' style="margin-left:8px;padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:#0b151c;color:var(--white)"><option value="10">10 credits</option><option value="25">25 credits</option><option value="50">50 credits</option><option value="100">100 credits</option></select></label>'+
          '<span style="font:10px JetBrains Mono,monospace;color:var(--muted)">'+(pick?'YOUR PRACTICE PICK: '+pick.team+' · '+pick.stake+' credits':'CHOOSE A TEAM TO PRACTICE')+'</span></div>'+
          '<div class="match-foot"><span class="'+(locked?'saved':'')+'">'+(locked?'PRACTICE PICK SAVED':'SIMULATED ONLY')+'</span><span>NO FNC · NO WALLET · NO REAL MATCH</span></div></article>';
      }).join('');
      say('PRACTICE MODE · Demo balance: '+fmt(demoBalance)+' credits. Picks are simulated in this page only and reset when you leave or refresh.');
    };
    list.addEventListener('click', e => {
      const btn=e.target.closest('button[data-demo-team]');
      if(!btn || btn.disabled) return;
      const card=btn.closest('[data-demo-match]');
      const match=DEMO_MATCHES.find(x=>x.id===card?.dataset.demoMatch);
      if(!match) return;
      const stake=Number(card.querySelector('.stake-select')?.value||10);
      if(![10,25,50,100].includes(stake) || stake>demoBalance) { say('Not enough practice credits.'); return; }
      demoBalance-=stake;
      demoPicks.set(match.id,{team:btn.dataset.demoTeam,stake});
      renderPractice();
    });
    renderPractice();
  }
  bootPracticeMode();
  return;
  async function loadViewer() {
    const {data,error} = await db.auth.getSession();
    if (error) throw error;
    viewer = data?.session?.user || null;
    if (!viewer) return;
    const {data:row} = await db.from('users').select('fnc_points,profile_complete,is_blocked').eq('id',viewer.id).maybeSingle();
    profile = row || null;
  }
  function render() {
    if (!matches.length) {
      list.innerHTML = '<div class="empty">No upcoming matches are available for this event yet.</div>';
      return;
    }
    const mine = new Map(predictions.map(p => [p.match_id,p]));
    list.innerHTML = matches.map(m => {
      const prediction = mine.get(m.id);
      const locked = m.status !== 'scheduled' || !m.lock_at || Date.parse(m.lock_at) <= Date.now() || Date.parse(m.starts_at) <= Date.now();
      const eligible = !!viewer && profile?.profile_complete === true && profile?.is_blocked !== true;
      const disabled = locked || !!prediction || !eligible;
      const lockLabel = locked ? 'PREDICTIONS LOCKED' : prediction ? 'PICK ALREADY SUBMITTED' : !viewer ? 'SIGN IN WITH TWITCH' : !eligible ? 'COMPLETE YOUR PROFILE' : 'CHOOSE YOUR WINNER';
      return '<article class="match" data-match="'+esc(m.id)+'">'+
        '<div class="match-top"><span class="match-code">'+esc(m.match_code || 'CS2 MATCH')+'</span><span class="match-time">'+esc(time(m.starts_at))+'</span></div>'+
        '<div class="teams"><button class="team" type="button" data-team="'+esc(m.team_a)+'" '+(disabled?'disabled':'')+'>'+esc(m.team_a)+'</button><div class="vs">VS</div><button class="team" type="button" data-team="'+esc(m.team_b)+'" '+(disabled?'disabled':'')+'>'+esc(m.team_b)+'</button></div>'+
        '<div class="stake-row" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px">'+
          '<label style="font-size:11px;color:var(--muted)">STAKE <select class="stake-select" aria-label="FNC stake" '+(disabled?'disabled':'')+' style="margin-left:8px;padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:#0b151c;color:var(--white)"><option value="10">10 FNC</option><option value="25">25 FNC</option><option value="50">50 FNC</option><option value="100">100 FNC</option></select></label>'+
          '<span style="font:10px JetBrains Mono,monospace;color:var(--muted)">'+(prediction?'YOUR PICK: '+esc(prediction.selected_team)+' · '+fmt(prediction.stake_fnc)+' FNC':esc(lockLabel))+'</span></div>'+
        '<div class="match-foot"><span class="'+(locked?'locked':prediction?'saved':'')+'">'+esc(locked?'LOCKED AT '+time(m.lock_at):prediction?'FNC STAKE RESERVED':'LOCKS AT '+time(m.lock_at))+'</span><span>FNC POINTS · NO REAL MONEY</span></div></article>';
    }).join('');
  }
  async function loadEvents() {
    const {data,error} = await db.from('cs2_betting_events').select('id,title,slug,status,starts_at,ends_at').in('status',['open','live']).order('starts_at',{ascending:true});
    if (error) throw error;
    events = data || [];
    eventSelect.innerHTML = events.map(e=>'<option value="'+esc(e.id)+'">'+esc(e.title)+'</option>').join('') || '<option value="">No open events</option>';
    eventSelect.disabled = !events.length;
    if (!events.length) {
      say('No CS2 betting event is open yet. Check back when an administrator publishes the fixtures.');
      list.innerHTML = '<div class="empty"><strong>NO OPEN EVENT</strong><br>Events are prepared in Admin and become visible only after publication.</div>';
      return;
    }
    await loadEvent(events[0].id);
  }
  async function loadEvent(id) {
    if (!id) return;
    say('Loading fixtures and your FNC picks…');
    const {data:matchRows,error:matchError} = await db.from('cs2_betting_matches').select('id,event_id,match_code,team_a,team_b,team_a_logo_url,team_b_logo_url,starts_at,lock_at,status,score_a,score_b,winner_team').eq('event_id',id).order('starts_at',{ascending:true});
    if (matchError) throw matchError;
    matches = matchRows || [];
    if (viewer) {
      const {data:myRows,error:myError} = await db.from('cs2_betting_predictions').select('match_id,selected_team,stake_fnc').eq('user_id',viewer.id);
      if (myError) throw myError;
      predictions = myRows || [];
    } else predictions = [];
    render();
    say(viewer ? 'Choose one team and stake 10–100 FNC. Each viewer can submit one pick per match.' : 'Sign in with Twitch to view your FNC balance and submit a pick.');
  }
  eventSelect.addEventListener('change',()=>loadEvent(eventSelect.value).catch(e=>say('Unable to load event: '+e.message)));
  list.addEventListener('click',async event=>{
    const button = event.target.closest('button[data-team]');
    if (!button || button.disabled) return;
    if (!viewer) { say('Connect with Twitch before submitting a pick.'); return; }
    const card = button.closest('[data-match]');
    const match = matches.find(m=>m.id===card?.dataset.match);
    if (!match) return;
    const stake = Number(card.querySelector('.stake-select')?.value || 10);
    if (![10,25,50,100].includes(stake)) { say('Invalid FNC stake.'); return; }
    if (!window.confirm('Confirm '+stake+' FNC on '+button.dataset.team+'? This amount will be deducted immediately and can only be refunded if the match is cancelled or no one picks the winner.')) return;
    card.querySelectorAll('button[data-team],select').forEach(el=>el.disabled=true);
    say('Submitting your pick securely…');
    try {
      const {data,error} = await db.rpc('submit_cs2_betting_prediction',{p_match_id:match.id,p_selected_team:button.dataset.team,p_stake_fnc:stake});
      if (error) throw error;
      if (!data?.ok) throw new Error('prediction_not_confirmed');
      const balance = data.wallet?.balance;
      if (profile && Number.isFinite(Number(balance))) profile.fnc_points = Number(balance);
      say('Pick saved! '+stake+' FNC reserved. Remaining balance: '+(balance == null?'refresh your profile':fmt(balance)+' FNC')+'.');
      await loadEvent(eventSelect.value);
    } catch (error) {
      const message = String(error?.message || error);
      const friendly = message.includes('insufficient_fnc') ? 'Not enough FNC points.' :
        message.includes('prediction_already_submitted') ? 'You already submitted a pick for this match.' :
        message.includes('betting_match_locked') ? 'Predictions are closed for this match.' :
        message.includes('betting_profile_not_eligible') ? 'Complete your profile and make sure your account is active.' :
        message.includes('authentication_required') ? 'Your Twitch session expired. Sign in again.' :
        'Pick not saved: '+message;
      say(friendly);
      await loadEvent(eventSelect.value).catch(()=>{});
    } finally {
      card.querySelectorAll('button[data-team],select').forEach(el=>{ if (el.isConnected) el.disabled = false; });
      render();
    }
  });
  // Keep Betting synchronized with the exact shared Supabase/Twitch session used by the main site.
  // This covers session restoration and sign-in/sign-out in another AdhemSwag tab.
  db.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION') return; // Initial state is loaded below.
    setTimeout(async () => {
      try {
        viewer = session?.user || null;
        profile = null;
        predictions = [];
        if (viewer) {
          const {data:row,error} = await db.from('users')
            .select('fnc_points,profile_complete,is_blocked')
            .eq('id',viewer.id).maybeSingle();
          if (error) throw error;
          profile = row || null;
        }
        if (eventSelect.value) await loadEvent(eventSelect.value);
        else render();
        if (!viewer) say('Your Twitch session is not active. Sign in on AdhemSwag and return here; the same session will be used.');
      } catch (error) {
        say('Unable to refresh your Twitch session: '+(error.message || 'please reload the page'));
      }
    }, 0);
  });

  (async()=>{try{await loadViewer();await loadEvents();}catch(error){say('CS2 betting is temporarily unavailable: '+(error.message||'please try again later'));list.innerHTML='<div class="empty">Your FNC balance has not been changed. Please refresh later.</div>';}})();
})();