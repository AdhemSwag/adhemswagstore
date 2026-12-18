/* ADHEMSWAG AUTH - Twitch OAuth + Supabase */
(() => {
  'use strict';

  const SUPABASE_URL = 'https://lpmocfdfpebcaseffugg.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_vNkDqYd81b2krZAisUhb2g_c_uwyvRp';
  const PRODUCTION_REDIRECT = 'https://adhemswag.com/dashboard/';
  const PRODUCTION_WATCH_REDIRECT = 'https://adhemswag.com/admin/';

  let topbarStatusTimer = null;
  let topbarStatusInFlight = false;
  const TOPBAR_STATUS_CACHE_KEY = 'adhemswag_twitch_live_status_cache_v1';
  const TOPBAR_STATUS_LOCK_KEY = 'adhemswag_twitch_live_status_lock_v1';
  const TOPBAR_STATUS_CACHE_TTL_MS = 300000;
  const topbarWait = ms => new Promise(resolve => setTimeout(resolve, ms));

  function readTopbarStatusCache() {
    try {
      const cached = JSON.parse(localStorage.getItem(TOPBAR_STATUS_CACHE_KEY) || 'null');
      if (cached && Number.isFinite(Number(cached.savedAt)) &&
          Date.now() - Number(cached.savedAt) < TOPBAR_STATUS_CACHE_TTL_MS) return cached;
    } catch (_) {}
    return null;
  }

  function applyTopbarStatus(data) {
    if (data?.maintenance === true || data?.status === 'maintenance') {
      setTopbarStatus('maintenance');
    } else {
      setTopbarStatus(data?.live === true ? 'active' : 'offline');
    }
  }

  function setTopbarStatus(state) {
    const mark = document.querySelector('.adhem-topbar-mark');
    if (mark) mark.style.display = 'none';

    const brand = document.querySelector('.adhem-topbar-brand');
    if (!brand) return;

    let status = document.querySelector('.adhem-topbar-status');
    if (!status) {
      status = document.createElement('span');
      status.className = 'adhem-topbar-status';
      brand.insertAdjacentElement('afterend', status);
    }

    status.classList.remove('status-green', 'status-orange', 'status-red', 'status-muted');
    status.classList.add(
      state === 'active' ? 'status-green' :
      state === 'maintenance' ? 'status-orange' :
      state === 'checking' ? 'status-muted' : 'status-red'
    );
    status.textContent =
      state === 'active' ? 'TWITCH LIVE • FNC ACTIVE' :
      state === 'maintenance' ? 'FNC MAINTENANCE' :
      state === 'checking' ? 'CHECKING FNC STATUS…' :
      'TWITCH OFFLINE • FNC NOT ACTIVE';
    status.title = status.textContent;
  }

  async function refreshTopbarStatus() {
    if (topbarStatusInFlight) return;
    topbarStatusInFlight = true;
    let lockToken = null;
    try {
      const cached = readTopbarStatusCache();
      if (cached) {
        applyTopbarStatus(cached);
        return;
      }

      // Share one refresh between all open AdhemSwag tabs on this browser.
      let lock = null;
      try { lock = JSON.parse(localStorage.getItem(TOPBAR_STATUS_LOCK_KEY) || 'null'); } catch (_) {}
      if (lock && Date.now() - Number(lock.at || 0) < 10000) {
        await topbarWait(1400);
        const refreshed = readTopbarStatusCache();
        if (refreshed) {
          applyTopbarStatus(refreshed);
          return;
        }
        try { lock = JSON.parse(localStorage.getItem(TOPBAR_STATUS_LOCK_KEY) || 'null'); } catch (_) { lock = null; }
        if (lock && Date.now() - Number(lock.at || 0) < 10000) return;
      }

      lockToken = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      try { localStorage.setItem(TOPBAR_STATUS_LOCK_KEY, JSON.stringify({ token: lockToken, at: Date.now() })); } catch (_) {}

      const afterLockCache = readTopbarStatusCache();
      if (afterLockCache) {
        applyTopbarStatus(afterLockCache);
        return;
      }

      // Cloudflare caches the public live-status response globally for 60 seconds,
      // so many visitors do not each invoke the Supabase Edge Function.
      const response = await fetch('https://adhemswag-live-status-cache.adhemzino.workers.dev/', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      if (!response.ok) throw new Error('Twitch live status unavailable: ' + response.status);
      const data = await response.json();

      const result = {
        live: data?.live === true,
        maintenance: data?.maintenance === true || data?.status === 'maintenance',
        savedAt: Date.now()
      };
      try { localStorage.setItem(TOPBAR_STATUS_CACHE_KEY, JSON.stringify(result)); } catch (_) {}
      applyTopbarStatus(result);
    } catch (error) {
      console.warn('[AdhemSwag] Twitch live status:', error);
      // A failed check is not maintenance. Preserve the last confirmed display state.
      const fallback = readTopbarStatusCache();
      if (fallback) applyTopbarStatus(fallback);
      else setTopbarStatus('offline');
    } finally {
      if (lockToken) {
        try {
          const currentLock = JSON.parse(localStorage.getItem(TOPBAR_STATUS_LOCK_KEY) || 'null');
          if (currentLock?.token === lockToken) localStorage.removeItem(TOPBAR_STATUS_LOCK_KEY);
        } catch (_) {}
      }
      topbarStatusInFlight = false;
    }
  }

  function startTopbarStatus() {
    if (topbarStatusTimer) clearInterval(topbarStatusTimer);
    refreshTopbarStatus();
    topbarStatusTimer = window.setInterval(() => { if (!document.hidden) refreshTopbarStatus(); }, 60000);
  }

  function setStatus(message) {
    const status = document.getElementById('loginStatus');
    if (status) status.textContent = message || '';
  }

  if (!window.supabase) {
    console.error('[AdhemSwag] Supabase CDN not loaded');
    setStatus('Connection service unavailable. Please reload the page.');
    return;
  }

  const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      auth: {
        flowType: 'pkce',
        detectSessionInUrl: true,
        persistSession: true,
        autoRefreshToken: true,
        storageKey: 'adhemswag-auth'
      }
    }
  );

  window.AdhemAuth = client;

  // Capture Twitch provider tokens immediately when Supabase restores the OAuth session.
  // Supabase recommends registering this listener right after createClient because the
  // provider token is available on the callback session and is not persisted in DB.
  client.auth.onAuthStateChange((event, session) => {
    try {
      if (session?.provider_token) {
        localStorage.setItem('adhem_twitch_provider_token', session.provider_token);
      }
      if (session?.provider_refresh_token) {
        localStorage.setItem('adhem_twitch_provider_refresh_token', session.provider_refresh_token);
      }
      if (event === 'SIGNED_OUT') {
        localStorage.removeItem('adhem_twitch_provider_token');
        localStorage.removeItem('adhem_twitch_provider_refresh_token');
      } else if (session?.provider_token && localStorage.getItem('adhem_twitch_watch_connect') === '1') {
        // The callback can fire after init() has already checked getSession().
        // Retry the credential capture immediately when the provider token arrives.
        setTimeout(() => captureTwitchWatchProviderToken(), 0);
      }
    } catch (error) {
      console.warn('[AdhemSwag] Twitch provider token capture:', error);
    }
  });

  function getOAuthRedirect() {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return window.location.origin + '/profile/';
    }
    return PRODUCTION_REDIRECT;
  }

  function getWatchOAuthRedirect() {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return window.location.origin + '/profile/';
    }
    return PRODUCTION_WATCH_REDIRECT;
  }

  async function loginWithProvider(provider = 'twitch') {
    if (provider !== 'twitch') { setStatus('Only Twitch sign-in is available.'); return false; }
    try {
      setStatus('Connecting to Twitch...');
      const { data, error } = await client.auth.signInWithOAuth({
        provider: 'twitch',
        options: { redirectTo: getOAuthRedirect(), skipBrowserRedirect: true, queryParams: { force_verify: 'true' } }
      });
      if (error) { console.error('[AdhemSwag] Twitch OAuth error:', error); setStatus('Twitch error: ' + error.message); return false; }
      if (!data?.url) { console.error('[AdhemSwag] Twitch OAuth returned no URL:', data); setStatus('Twitch did not provide a login link.'); return false; }
      window.location.assign(data.url);
      return true;
    } catch (error) {
      console.error('[AdhemSwag] Twitch login exception:', error);
      setStatus('Unable to connect to Twitch.');
      return false;
    }
  }

  async function loginWithTwitch() { return loginWithProvider('twitch'); }

  async function linkTwitch() {
    try {
      const { data: sessionData, error: sessionError } = await client.auth.getSession();
      if (sessionError || !sessionData?.session?.user) { setStatus('Connect Twitch first.'); return false; }
      const { data, error } = await client.auth.linkIdentity({
        provider: 'twitch',
        options: { redirectTo: getOAuthRedirect(), skipBrowserRedirect: true }
      });
      if (error) { console.error('[AdhemSwag] Twitch link error:', error); setStatus('Twitch link error: ' + error.message); return false; }
      if (!data?.url) { setStatus('Twitch did not provide a connection link.'); return false; }
      window.location.assign(data.url);
      return true;
    } catch (error) {
      console.error('[AdhemSwag] Twitch link exception:', error);
      setStatus('Unable to connect Twitch.');
      return false;
    }
  }

  async function ensureProfile() {
    const { data: sessionData, error: sessionError } = await client.auth.getSession();
    if (sessionError || !sessionData?.session?.user) return null;

    const authUser = sessionData.session.user;
    const meta = authUser.user_metadata || {};
    const identity = authUser.identities?.find(i => i.provider === 'twitch') || authUser.identities?.[0] || null;
    const identityData = identity?.identity_data || {};
    const externalUserId = identity?.provider_id || identityData.provider_id || identityData.sub || meta.provider_id || meta.sub || null;
    const externalUsername = identityData.preferred_username || identityData.name || identityData.nickname || meta.user_name || meta.preferred_username || meta.name || meta.full_name || null;

    let { data: profile, error } = await client
      .from('users')
      .select('id,twitch_user_id,twitch_username,email,email_verified,steam_id,steam_profile_url,steam_trade_url,discord_username,profile_complete,fnc_points,xp,level,total_watch_minutes,monthly_xp,streak,is_blocked,total_fnc_earned,fnc_supporter,fnc_vip,twitch_subscription_verified')
      .eq('id', authUser.id)
      .maybeSingle();

    if (error) {
      console.error('[AdhemSwag] Profile read error:', error);
      return null;
    }

    if (!profile) {
      const result = await client
        .from('users')
        .insert({ id: authUser.id, twitch_user_id: externalUserId, twitch_username: externalUsername })
        .select('id,twitch_user_id,twitch_username,email,email_verified,steam_id,steam_profile_url,steam_trade_url,discord_username,profile_complete,fnc_points,xp,level,total_watch_minutes,monthly_xp,streak,is_blocked,total_fnc_earned,fnc_supporter,fnc_vip,twitch_subscription_verified')
        .single();
      if (result.error) {
        console.error('[AdhemSwag] Profile creation error:', result.error);
        return null;
      }
      profile = result.data;
    }

    return profile;
  }

  function installPageLoader() {
    const show = () => {
      if (document.getElementById('adhemPageLoader')) return;
      if (!document.getElementById('adhemPageLoaderStyle')) {
        const style = document.createElement('style');
        style.id = 'adhemPageLoaderStyle';
        style.textContent = `
          #adhemPageLoader{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:#040608;opacity:0;visibility:hidden;transition:opacity .28s ease,visibility .28s ease}
          #adhemPageLoader.is-visible{opacity:1;visibility:visible}
          #adhemPageLoader.is-hidden{opacity:0;visibility:hidden;pointer-events:none}
          .adhem-loader-card{width:min(420px,80vw);text-align:center;transform:translateY(-1vh)}
          .adhem-loader-logo{display:block;width:min(210px,58vw);height:auto;max-height:180px;object-fit:contain;object-position:center;margin:0 auto 22px;filter:drop-shadow(0 0 10px rgba(17,217,247,.3));animation:adhemLoaderPulse 1.25s ease-in-out infinite}
          .adhem-loader-label{font:800 14px 'JetBrains Mono',monospace;letter-spacing:.24em;color:#b7c5ca;margin:0 0 13px}
          .adhem-loader-dots{display:inline-block;width:18px;text-align:left;animation:adhemLoaderDots 1s steps(4,end) infinite}
          .adhem-loader-track{height:6px;width:100%;overflow:hidden;background:#11191d;border:1px solid rgba(17,217,247,.2);border-radius:2px;box-sizing:border-box}
          .adhem-loader-track i{display:block;height:100%;width:0%;background:#11D9F7;box-shadow:0 0 10px rgba(17,217,247,.6);transition:width .18s ease}
          .adhem-loader-percent{font:700 12px 'JetBrains Mono',monospace;letter-spacing:.08em;color:#11D9F7;margin-top:10px}
          @keyframes adhemLoaderPulse{0%,100%{transform:scale(.96);opacity:.84}50%{transform:scale(1.03);opacity:1}}
          @keyframes adhemLoaderDots{0%{width:0}100%{width:18px}}
          @media(max-width:480px){.adhem-loader-logo{width:min(190px,58vw);max-height:155px}.adhem-loader-card{width:min(340px,80vw)}}
          @media(prefers-reduced-motion:reduce){#adhemPageLoader{transition:none}.adhem-loader-logo,.adhem-loader-track i,.adhem-loader-dots{animation:none}}
        `;
        document.head.appendChild(style);
      }
      const loader = document.createElement('div');
      loader.id = 'adhemPageLoader';
      loader.setAttribute('role', 'status');
      loader.setAttribute('aria-label', 'Loading AdhemSwag');
      loader.innerHTML = '<div class="adhem-loader-card"><img class="adhem-loader-logo" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAL4AAAB+CAYAAACanKspAAC8Q0lEQVR42uy9Z5gc1bX9/dtV1bl78oxmNKOcc0QCRJDIOUuYbAwm2QYHnIOQAzY2YDImmwwSUYAIAoRAOec4I03OsadzV9V+P4yQjX19r2+w733+r8+Xnqefnu6u6rX3WXvtcOC/t0zAQgREEJHPnzP/7neYP99g4UKTf63/15f8v3ARZt9lfOFawoD1Fxf6P3exG9TD5vbyf+HnX+t/Yhn/6deLAOKgkIvOzvXIQ6Hi4o39+pfuHjZ04I7ckpKFXq/3PEBF0L/5Gap9z3+493w+3PWzPu+vxr/xur7dwGk4j0TsAK8uLzu8U/xr/Wv9E4BvAi6qhNGLIvn5n5nDhi/LnX70jZ4hI6eKaVVEE+lR4UhoblFR/ushn7VYlXLABTx/5f1vuw1QIR5txc4OZ8k+H7ehh8AuqMqh1ymqQk/rFqLduwnn+v/0//9a/6JF/9gPMAHHD7N8OZE7yCuY1a+ijNxkV3ZHc1wnhjNGyKeUhwLaLBGt7kqqa1i+3ubm/a1d0XOB3X9maO6fuXMBUR5ZmEthSQkXzd6PqiCihx8BFqrJPHF4f/vZiDqcMnHJ/5u/96H78a8lgP5vA98EnHy/99ZMcdlvQsNGmOHionTRvg1GetwRxpwSkRvHgNcXIhlL8/bKXfrBvm7sdNbudU1fdVu0uzeT/UVhMPiHlubmhKtqAc7hC5s/32DBApdHHvEAcN11NgCLFhnMneseNgKANQdKiCZuojD9SyjLZXp5+9+HJzUAQcT5Z9/gv/P7/ZmRLwsT77a4+vye/xPf7f+nW4oJOHnh4I8i4cCvBhx5lC0jxjsrN+42f3bBUXLyMZMIRHukNOyysSure555ghUHOwkqVLXHpLM76nSK3zK9PultatqeSaeuB1Yj8jl3d77g0V/4oD9tdge3nJH+N8Er4vLe9h9D9iDewDGcMOYmVIXbEG4DRNy/G2D/WUD+40Dfd13L1KLpo0I0lcGTiDJvnvMveP7vcHwTcMJwgS8n51ejJk/IFPsMtr32pvXtU4bLCVMLePfT9RSXD2VTs/Lmc4t5LjuAHk+ufLKtWuzOViqGDjCOH5znTMkjfcK4iglHloWW+b3en6IaPAT6vs+fJw6qQp7dwdhBY0GFhZ8N/ILMuWhRn5Gm01tJpstoOXgXS/b5EFEWiPtvgv7zYHll1REsr/zmF3aPRzZ4eHpp4d90AP9o0C9b1qeAibgsXFZKfOs0IkGLy87q+hfo//c8/ufPFxXlRnbKjGMLB595lrP+D08a3zsqhzvmjeSJRBlLvDMJZFO0r1wjhc37dU9jG9MCvUyZMoIzKwx5strV51pzqBo6nTK7yx268m2zrbnDqOlKbk9He34sse639LkPRmD6judLxz8OwHubZyAiJG3ILdzKnCGpL9CS59/OJ1h4D/v3fJ9wcZqbzupiVe0E2pv9nDNj/RcA20dxlK0dH1FcOIetW07ljCkfoCo8+0GQ3vhAWrfuBWDBAvevQL90w0C6pjUwT5z/QQ/fd2//+Ecfs2YpHYGz6Om2aNrwJldfnfoXz//nLOvf8fa2Nxi8xuPzFieKSlPr12z1DHK6mNS/H491lFDT3MWB6GYiVVvpH2tVN5Mlm1PA2VeewfTyPNZb5czyrJCNkyZgOX7du7PH6GjPuMVt7XZhODKBNItbk97H7X3dX5NTph+py/fN4PiR13PalHUs23MtId/F7K8++7DXXnCIDsyRLt5cl6B84LFsX/chANn0DYgxDTiSRYuMwxQKFBFlbQNknSw9Xfl9uwcGV54a/7Og+y/MXpQl+3JIRtvZ+T/IsxcuNBFxeOCBMKNmX0q7rxDX3chpEz74p1Grf62/SXUEVQfweCI5X4pHCtWNxwzPp+8xNV9ZFzX5Wd5prNnbIqGdqyis3sb61ZuoCHZz9YRcnnp2Gd/fE+Sbm1N4xh3JDZ1rMX/+dXx7t8vYI6bK5cdUWNdOysuePaYoO2Vw8bXBX126RH/5s3dxnGt4Y/ViXvzoCuprW8lm+tEvfzoLxGXBIRrTtqiPqiR6PyM390JWr1FUTfbsnk9n59UAzJ3r/hl3Vp5fehTx6Fja2x7gkhNeZtky6xC1MlAVFn16Fi8uG9zHjPqMbNCGhj/klOXvobjfbBaI+z+SWV6oJvPmOWzuymPS6beClIM8wjGDPji8C/wL9P+rVOdzyXFaTkHBOk/FICeRSonb0yNHHTWe3kkz2WiVQ3ePHLXhFZo2btYjJpXjmzpNtxRO5rlplhEKR0iIjzdW7OPJJ9+g9Mab9ZunDqN9zWpOGRHg0a5Sgm89w9addU57UrwtsTQHBk9M6EVXBRk/Fbq7VmAaXYQiCdLJJVjGFprqq2lvMfjW1d3MvW4gV371E+K9z/mSPU+mrz6/+q885iMbPFw/PcuHO74micQD6vG9B0AmE2fRvVfx7LMJBHhh6TSSdg1fOb29z9NvGmuIsdXNybVoqPkj82ZfzbJlFnPm2P+lOzxfDRagIMqammNx9Sh8/veYVrrtC8Htv9b/OtUxANfw+0djmIZr21kaai2dOJ3VR14o6fXrtKR9BcOMBPH9+/EXFjJr/ECedMvEmXgUO3Y+TXFuRF/Y2iVPf1LFpQ8/zR/HxaVl53r1Tq+goaqSA4+9ohuPvlSk+WNzcqox47iOaW37NNDUXJeNH3OKOGfOPYZEshd/cDP1NTcTi95PV+UOjjjnGF79dDwHqnpR18W2L8mIbxbPvf8hZRUvcNttdX1efJGAv8+oe+Nd2lqP5OSdpuEciEcfJ51Ocd99XvTmDHLKBgAiC01Q15tZ6WTStkNbcytVe34PCJ984v6XnMqyZSZzpM9gtnR8m1Qin/rKO5g3J9ZnTLOdf4H+/47HtwDbCgRuiQQC9zj+QDrZ1WV5J00nm0yR29vOhccOZdnaA9S09TJhSAl7T/kyFQfWcU1eF6925+KKKWveXk75Uwv53agkp2UbMfLydfEbH/OD13fSc9pcrFVLiQwYQEfKZsDix+n05IodCBOvrcaZfbqjX/6Gqf0HxKjam5Denh1669Un88aqk3D1O7S3PGMEI79y/f4i2bG5UQcOGURp+TYCU2bxyW0u48b1Xde8eQ4PLppIKLRUTKtQE7Ek6eT3MY1l1EYb8V/Xy21/Fgt87n2fXXIEFcObmDOy/i+Czb9P9/9zL16jw6ivvpve7lWcNuWOf3n5/9vBLWSzqh4P0t2BKQb+g3s1mVX6l/hlS1NG9lY2EZp1jG4bMY50QRljttXIik5b68+4XDru+BGXXDJbT8mtEn3uFdYMH068M8of9nvJvfjLNK5cyZhRoxi4YwXvp0Lsu+FXMGEqNNaBY+N96yVTfvlttc+cF3HOvjgsG1adpN+7/R4amz6mX78NGMbb2tt9iQw/8mxj+wbLeXfhKK7+Zh4PzVMWLXJRNfjkk774RZLNePOj6roldLUruQUG7Y0pTDsItyW5rb9Ff7JAFhGXe5f4uOKM9V+gTqrCWxsDnDM98W87DuWwcXwO6vkLvZx29LVs33QJ3a13cvnpbx5WmT4H/b+C2f9TwFcA27YrHXVxXNdAwErFJVBQSnMwn55tVZgWZEM5OLmFalbvYUMmVyaUhEm89Kj6Jk4lcM483nrgAZ09PE+2fbiG11vC0n3OFdr63hLO+OkC1jz4e3ZHhtHvvt/T7ouIE+1BDAOj9gA6YKhmCvuJ+fyjatZXq3vyuY7k5t9CMHiJIr2UDiikqa5cwXFmzh5G7YEzOWPaw/xmYS6LFvUcApaLqnDfcymymbSEItBU79N0eiyewAH82Rb2NUSZYBp0d5hAloXLJkPb3j8LZvsA+s72PExzLLDyz8Da5/3nLjQ5cpGX75Bk2TILEZsPd4wlt+Ax6qqTvP/2l3jk9gYWqvnFzPG/QP9/TdX5fAveaLvabVke07UdtVUwGmuxPT68yZjqkJEqPV1Y77wsbmODlGe7NNhSTcfufcSv/wFPrm2j0xIC0Toe/aQWuebbtL7xMkecchI1zz8hfsOUWx57iuNJ0y+TVGP3NjwLvok+dAca7ZbSdA+5AyswtqwTff5R0Y2rbU2lSrAzwxC5UYeOnIyIy6BhKqUVv+DsucMZVjKRb3zDx7qGn7Ns368wDCWSfxIe7ygN52TVH7QIBjPU7O0hHm2jrMSgPp7h+9/v5bUVR+HzFzNvXvIL6hBA84EAlU0b/hSwzu/z3Pcu8THHGMS356ZYss/HnDk2a2pOwRfcyfqVR9NWfyGP3N5wWEn64mahdGkeTz3l/zerUv+1/unA10M6foudyb7g9/sN0+u1bY8XW12ivTHSySS+lgYcBSO/EHPLGooDJpvWbkePORmnqR7/w7cxM5SRF5fuZsTll2nlHx/RCfl+jurcKzs/+pjsD+9gf3cvTVaQnjUrCP30JvWPHo/nkq9yaolyqb2DiT0HKc4NURZvo99bTxu5zz/omMmEIwVFWbJZF9MyaGuxpaC4UDz+6/GHhjB+9jhSqZNBb+E3j0VA9hOPd+HzGYYhBtGoRTinDI85Azubw/23pLnnhX6kMl+munIt89Vg507lttv6aMwDC8NAhFvOSKNq8OijFgsW9NGpUOYiIqEkixYZnDEyzZqaU+ju+h1Vu3+F6te4bm4MVfmCInRoN/F9VnWyZ/Oeeiqm9WeBuP8C//8Njq+AZLOZn8dT6QsCfm+pEwylzGTco7WVOP4AZiaNmejF8fox0wnWdORJV0zVGDYcffFxfOMnsjaG9uaXS63twdm1gzG33sCSx56g7MqbaW9qYElDPYyfjHX7dykcMkKOeeBRcvdtwPrtU7r+YDebB89iuMQwqnZIQf9cdm9aLdGD1ej9LxpEwlB3UPAHTHfqUbbR1nwrrzzzmp53SReVu/9IfsEpWFYOrfW1TJqZACnW3h5HPN6LxB/8qnR3p5yxk07g3KviDBx4D13RV7nliiiPJDxc//Ms6vZRkVc/G0+Kvcyfb7BokXD99VmW7PPxwEs/xE2/xbVfbgLg06of0Rudye7d5/KtS/rk1eIdXhjHnyXUYOdOBUg31HdgGd/mwmNqDtEn928mvf5VwvBPUXX+Ss8P+P2LrLyCIT7LyHZjYsRjhoWC5UXsjDjBEFZRP7L7dmCfdhHmsiW4V32dsnUfMCpew/qDMS04+zxmd+9kRXWvnH7qUUQ7Onl++qWq2TTGB4sZ8Kt75OyuSt7+5tfotTwaOP/LdLS0M2bvMhmdbGWDk6MnjcxDWprlnZoslbMvUOZ9WcjNB1WkpckxHr3T40yafhu/vPV2Fq99AMsziAN7P6FfxS8YOlLl0/c92tV+N13dW8ypR0x0fv/jh7j+J3dR0m8CN1wwlYcfTvPgTpdRTUJZmVAwZAIlFRO45KQ/Hr4rv3pkNPkFT9LVsYQf3/BLlu0Ik3Efp7vT4JVll/PKzzO8vN0LuxwKxt+A+p7j5GE9h9Wh/2qyav78PiNaMC/zL9j+Y6jOn3N9A9iYTKVm9ra1PGzbtidgmZ5sboGNGK5hCBrvk9SN1kZEUenuUn86iV19kOJJE+hubKXHkyujc1zZva+eiMfSxMEDZFoaGLVpqdgP/EaYdy1mcZF+9th92tnVo6Vf/yn2wUoGRAy+csxQlp52k4688irp392AGQrpaYN9Ou3DZ/D97GbMHRuhqwMNhcUtKHIllbye3z3xY9rbptHddSqm5+fk5gnJBIQiSEfHTNBhzktP2lxxy8OMnXQ+lXtbuPJKD4t2wsQCE8o8VFcbBPLOpXLXcsDPs+/fz/vbPjSiXZtpaTjAj2/4JYs+ORbX2ER763Q+fe9GFi3IoArzxmcgP0xj3R/7QM+fVJ/D5ccLTeYv+xs77iHjWLgqwJtrF7BkTQ5gc9vc7L8g+4/3+H/p+QFO9ZrG7W7FkKmGunj8AUea6t2sP2DaPd14CwrV6FeOb/82EvOuZeLuFbJj/TYi02Zw5JAwy5ZuYuCQCiS/kHQihR3OpSeT5e67vqkLV1ax6tmXyTt7Lp2rPiX37Iskp1+xXlAM3f2G8MTv7pWShgN6RLmXsu2rxM4tZlV9kvpoio5Js9AzL0JHT3I99/7css++GGmuT7nTjzGJ9RgMGALxGJgm1rJ3TSevEGPlR7g3/QDaW1yt2ltFTeWZBO16WnsGsmdrB9d+vwS4Hls3MWTYFTQ3nmg01qJ2drP+/FtTWbbvchz7UVoaf0VX5xPMHttJdXoCocgYWmp34Ss8wPlTug/RmD9RyHvv9VFWZrNzp36hMO6vPLwajFvtw01fRjDywr8hpf5r/UN0/C96fukzAHk/47gfWw01X3Vs+2K3oOi4oNdnegwjq5ZpkIjjVu8nns5gZDNUN3aQcFUrJEvTnirSvXGyvqDsjVQw2NdD0+rVnP/9G3VO03oWPPCseL90M93Ll9JzyQ3kDSjV3+XFZG3+YH39K1fwowEJffuqn/DRknfFzJmK4QuQGaJkt2/SQG0V2Yd/K/Yl1xqO1+fQXI874zgvAIX9FDEgFBGCIZzygbZsWafuOReL5uS6xjuvGBqPBmionYe6S42ermFu8YA6QjkX8dbL42XspCuwzHzZuDKjeYUHdd+ub/L+tqdJJS+hrWkeV572BgCLNwwkGfuY3LwcrMBpnD9lE6oWixYpqn0NNfPvKmB3p0VnZzu33aYsWADz51swzvgrCtNXn5QEHv9/CnGqwiefmMyZ4/y7ycB/cI7j71UStC9AUxPI2rb9kLNs19fseOL0ZDz2kev1eQiETDebdaxsBtewSNdW09XVgwDduf040BTF7/fR2BHF395M+45tpPsNIDVwmPzw7lekdtZ5ZHduoGvsVMyR48h0dsrToQHcf+dDctJll9NQMo21jzwlxsw5TL37XkLX3oIbCHFGuYln9sno+Kn4/ng/RtUeMZ95SGTPNvD5+766ZQmmBXYWLSwRnXGcofmFIu+9ZpJOaO7WNSU5Xe3foKXxMjceLZR+Fd+WHRuv9e7fOdZfuStovP1yWj1eoabqHb767Z/Tr+xK9u96mytPe4MlS3zMn2/Q1VKCqkV9zU5qd2xDVbj+UTkcmH5nwUx6kj7+sKCVBQsOGcIyCzDobJIveHqAJxefzUufnPHnStD/YVbwn3g30UMql/4V0D+Pf373UAm33fYPvWbj77LQhWr2PS7suxFLt8/GG9zOx7tuzGbSJ6Xrqs9S1z2oRf28TiTX8AkYHe2o4yAikqippdu1cBwHyaTRtmaS42eob+wEjdRV6Rvr63So9mrvtk2E8gsIdzbTJD5e+vnvCI4dy86lS+WhGkfO/+7XWXpWhCEdNdrV2EZ3MI/Xxpwt8d27oO4AqUlHqmFaSmuz8twfIJsBEcE0IZUAx4VgGC0tR/bvRlRR2zHMeK8RrN1T4Gmuv8osH3wzE6aeTnOD39uvf5Hn43cMHTHOY2QyjjFu8tfxeI6XDxY7qNMEArGYMniwl93bqmhrOZa6XSfx7eubuP5Ri0evz3LDd0fxnV9eigRquOcnTYjAwk+LWbhsMuN8HhYsyHD/LX/qOBt3qOHGdsbiZCawcEnxP9Ub33uv799KaP635dbPQa0aZF39xdz/dOEX4hmRvrKRFz4ahxXIsGCB/b8LfBFlnjiIKHPnuqiCQxWpxGcc3HcSb65d5VSrPzti7Ilu3cEfZ2wnant9GD0dmNmsEslF25og3ktm6GiMni6N+Cy1iooJbF3NymcWUpEXoP+WZWTHTsOuqVR973WVHZu0eEApyV3bWddtM/QHP8HKDfNMQ5CtngH0LH5JizuakXFTyH7th+Jcdyv+3k7Gtu1mzJASrPYWte5ZgBgGeLyQiIO64PX2PZZWiOYXQXE/kjmFpMVQY8ykgAwYMoLCEosZx2m2porEKeeJ+HxKMOh155zhMZ/7QxowyGQn8P7mEj77TNgUVX7zg26+8aVNVG7rYP6yPtB/9dYLwbiWaO9y7vxeMwsXmry28mz8wSng28vFs5J/db8/3yGuO/8OLjvlDrozp9AUtv4KQP+o1ZkjLFtmMX++wXw1WLJlCh9sH9NHvf7GZy9caB4eF/Nvg76v51nV4KM9r6O8ROmQvhlJ828zAYO77grw0rJvkluY5VtXd/+jr1P+Hfmsrwn89XUD8Jp3UHtwPjdetL+vzFb6FJ+rbsnhhNOPIZN+gPyCAMnEQvZsP848sG+s+e4rmKZp2Ln5iJ1VrT2IGc5B8wqQY09C330VM79Qks1NTJw4muqD9bj9+mt6xHgytnJ8RYAd5EjHwhd14C23kupXQeuoIxjV0yRtv/85w4+ahX/WbO0ORKRl+1ZabvuuDjv1ZC7I7aJn5w5W+oexe81GtHyQ6A/vgPxCKCgCO6t0tguJOLS3qNFUj/nOQrUnH61MnCJ6/GnInh1CbRXUVsHJ54psXIV74ZUqLz6OdLSqTphqkFfYri2N5/PTr606POOns8DDfTdnEDH47i9vJ5nqx3svXU9lZZr58w2KxwXx5Xj56mmd/yGP/fz+X/PDfoS9ae5d0M3chSatO4Xl/wBv+Pl3Wbghl3RbKVecvvdQ7BIEwNQp1Ms6rp/+X1eWHnnEg6fiCdzMGr56wUNcdJHJ3Ll9xv7OxgVAnDOn/fZwD/b/KvBXHxzMzm1VZDI/5aa5t/fx0kNlup+rEkccX8p135qHx3M5hjmBUMQv+3c51qKn0L07ME0T1+vFzKRxe7oxJx+Bs3ubGOEIqoqOmYxsXoMnv0A90U4Kvv0z6GyT6icfYcQpJ6rM+wpti16g8+S5uEvfJDcVZ8Y9D0tLa4e2vPSslC97mau+e4M+PfYcDv7ypxgbPmNEUYAh/fL5IDKabCYtKdND5ivfRIr7KW3NooYJ6io7t2C0t6LHnYwWl0I2C+0tSHcXesyJyPL3RafPgqo9CopEezHefMGhfKDXmTzjfd587nq+/KV61q71c+edCWbPzpXhU96RWNTjvvzkTObONWAujD2s4ghPvZ5LKNv7Hyam7n62jD2Jdh5tdOA2/ae0JC7+bCB2wMMF06tYWzWSmcP2sXBpLv68Szh7+mNfqDf6vCDvs6prMMx8Zg2+83DCbb4azMZgNg4f7LyOdGo550zf8wVhRcRG1TDnXvU7Z+IRJfz061f8sxJ2f3t7+hzURw2pJr+oDIs3ueuuAAvm2CxY0Pea4+f3bcHrlzfz1fPu48tnzuBg5Wzqqt/UKTPN7K2/UPu7v8TpV452dqC5+ciwUbhdHeJkMhiOjUfA2LtNvaahcUc4+eix5DZWUvXa65oTDuiZBb1Et24gHG1HNq0S385NFHzjByxds1n3LV8uOR31vPH4fMZOGk/sx1/DbW4gedsjfPnW6xnodQjs24K5f4f6lr+r3u9dg772Iur1q4Aaaz6FfuXiXnSVaEkZWBZk0lBUgk49Ehrr0GlHKT6/klcAjov5q+84smerV6r27CUWW86oiaew7cBI7rorbhxzwiXGiGnriPW2utWVV3HdIxbFxYHDoH/2/fN5Y+1vsPwB5s1zWbLxRBavPeqwo/lzZ3TdIx4qBn3MscPnwAIXRHnp45t48OUVzJ/vB+nj3X2UQP5bvHvhqgIWrZzS96RvCI1rWlhR/VXw7eGjXV9l54pezjniD4D7FxPslGXLLBLJuaSSX6RhC8RljtiIKInEdlKZmr4hAgtN5s71AnZOJFJgllW8QLTnW96ffv0XiMC8B/8pMzatv3MLbAVamT/fOrQTKLvGGcze6XLVOycT6x5Kx74nCA4I8P1r1wLnydU3L2b6rLN08kzbLiw2rHUrcLashYP7RAqLMS0LJ5vF6zqkk0lBVf0K5aWD+fCFZ5CK0QxMR9nh9qN1bzWj1Cbvree0Z/RU2uJJPJ2tpBYv5MYfXUVrqJhf3P6EuJFC5j5yHzXxtL7066fYsa2VKUU+pgwI0z5gIF3dMe1efC/r6/cRyylCfT5h0DDo7lRy8yAQAkTIZhQ7C4Ulh41Bshlkw0rVU88zza3rO53KvV/jgyvXcsm15/LJOzXc8P0T3MKi35KM/YTH7/4j9y7x8f7LhSx5upl7l/i4+/lyert6ySu5jytOb+prmFm9mVQw/QVHA58P08oye9m3SMWa+bwSNNozg9am6dQlPKibRsRlwWFj+c/PCPqcZnV5e8nv3Q9AMHwkJSUrSKfTeD3dxHq7CYyLsGFDApHs4e+3CAMRh4VLQ0Qr53Lteb2H8NL3nmtrpuMN/ITG2p9y5vRVfcGxKHdMM9i4McORJ8yIb1xxp4yccKy5/IN1Zm5RODNuZIR0LMXG/wvA//zm9AHe5vjjLU47zWTRxWlQeGhhgGi0gAULHOZ+y+am7wwiUjRZ8wpzpPaAGLUHcEvKsI8/DaukTNy929GtGzA9PkQVNxjCiMdJO64ES/vzzor9dKlHJZsmEAzTVVtPP8ei4WA16Z5e+od9tNUdILtuNYNHD6N80AAuu/JmTp1zNPd+60Ze/mwJL93zuJySm+auH30Fb2u1bt+2B28aKgr9uK5D+fI3ccK5ZHMLaYj3qH32JZBXAJZHUFUMUzAM5eA+yM2HUBitr4HcfJE3X1RpqvMZYyf9wp19y3Zd8eHjXHTNWZJf+DNtrPs+j9/9PPOXWdwyJ81374hz7usXkmw3MP2fcNO8Dw8rJH21OZ1/k2v3Pb7H/PtHogqCcOA336K1+dc8eW8vT/4Onnm/hGhPgq/PizN/vrBggTJ3rkl+vkFZmfMXBvUXAemyMHFsrp6TOsTbs7y94SZcZwzz5jm8t2081U3P47peKgrzmD69h8Urj8DFRmTz4fqjuSdFEVHe3ToKK9XOJ5/0AC69iesYPvBcWls8vL/1AU6Vd7nppjAPPRTjpu8fZzz3yGvG6AmFTkNNWlKJsa4vcL63pvmZTK6/5v+Gx79lfh5GNM2CBUmYb7B8gQPYXHddkC7Hz03zFgOLOe0bPkjnMmT69+nqmGXWHViGnTXc4WNnmV6vurEesRMpUFPDmYSQiZPyhTTtCyKmKUGfDxPh4IEmtYr6YTTVcGDcBEbEOnDa4njTCexMiqyCdLbj/ex9zr7uS/q1+1+jv53k1hMG8crvfimPvPARFx1zBHPOOJt+EUt31nrxVQxnw/sraCSCOWIqOUM94u1o1ta2HvW886rIvt1k734a4r2QkyfEosrenWAYEApDYy2YJrJ7K1JYAomoT6PdR7Hus4+5/Q8jiPbM1Y/eeszIz891Kwiw5Y8+HnttJP7ICTTV7qWpewm//86fFJwFh+r4+yiQ/pWnnj+/zzDufTYH1yjk7kV1MC/Fb+gCupi70OSKseWYmT1EIs8B11FQ4AUyf0VV/1bsZvknU6DNQCUH1c++LaMR6ywcexhvb7zHWLLo64o6Ou8rKzhmaA2PbPCQTgzHdnpZVbuH3p5j2bH7MxYtyqDq8saaszDdTzlnznoW7vCSib/Cvp3LwPWC6/DtO4sYFenhjifOMn51631mYUmhQNptqhfD6wubqcTAtOG20tCV4a9GTf6z5UxVIY8E9WmTuTeF+7gmKhd/5V6pafs+Ps8cbvjOCQC8d3+aaMsI6g4eITl5PeG6Az1WMNQr5QPF2bNLee4RzmzcwtLzxvPSj67Qo740T02Pl2xttdiWF8f0YHR3YHk9GPEobjZDur6O3VUtYhaW4LEs0q5K0nYlW7mHPL/BZx0Zej96n5svOZ7X3nibO1/8SKcN68ell57FyAH9tasriu0Iv3vhY7oLBjHo2Fl0FJSyc/opbP/GHRL95aMkb7sXJxDC8/2vYtVUIp1tUFMJtt13/V0d4PH2gb6pHm2uF+3sEGlpSnP+FReam9fe5f/x9Y1WdeXZJNKXcvntxzJxwjQ2rXPYu/0tcu23GVI6iPnzDR54u5Q7nzwZRKmo89LU3+zD/GGN2zgM2ldXPk5hyWTaGxsxU8MAeOnDOSxe9zUWzXPoahpIvLeSWGwZc+eabNrUl11vbRUefdRh0aczeXvDTEC+kAD73CAuOGoF5xx1EFWDmr1fIZGchtJL7YGR8tR9t8h9v3AwLC/p9HE8/kaE66dnmXvci1wy52262s7ANN8m7C9m3k7lNoTzj7qLc2atZ+F7BXh6zuCM6R9wyvgXSWffYdXSbajEjah1pSxZ9JZk00Nk+tHZ7PaNlhkKC9ksos4uurt7AIPjjzf4Bw+Otf4OmpMBMnzlu/25/LpxPPfoWmlvaTb8Acce9vDr7L1mKieffwLlQ/bnfLhwZyI/b5E01l4bm3Hstx2PP8SLT7kn9NQa8392AzOnDGNDHPpn0wzOq2GpWYY3FcX+8C1SHW3qhiuQ/GKcWC8S9GEmYrjBEMmWFlLNrbg+v/bLxKThlXfwTJ5GZXeaEcRINlSzcEcvUjoAv2So2bFeHdNH1Mzl9odeInfECHJnHcOWqacy/ojp4olEWNPUoWpn0ZJS3EkzcN99A+Z/G2YeB8edLDJoiGq0ByK5oAplA9Dcvejxp6DFZeiEqaa0No82fz8/403GbnQKS4S8/HeIx6vYtrmF62/4Kpl0NT0dddQ21nHXApdHXptIT+oSYOmfdoDrhONvM7ngXhORPr7/zHuTiPUupdtdSyY5kGRyBmLskJ6er5rvvHaJ/fMHJ2HIp8w7fuKh3wkMs496fPZZ39sGQvmYhgnov6mS/HlH2LNL9jJwxHOyeU0BD9yeNTtaXTevwLQ2r85mZx53E4HwZB59/edcd/4HHH+8iZ1ZYT54xx+dUF4PC08Sdt4mgMuzS3LIKbuVaO/TPPZeAT7m4LGuYdLR3zD37Z0iT953n+7e6hi3/Mx131loSsVg1+3uME11O6xM5q3Dwf3y5fY/murI39wKFy4/gc6WJJ0t+0i397Bggc3F1w0jGJxGZ9M63ny5muOPt1i+3PbMOXOSW1h0q1tzwK0wnUlucdnQBtcXLKrayo8vOUe++ePvQs8eFm9t4NyaPHJiLXrZZy+wfurJsmHkUcjOjci6FSqfLMHo7QGvVzS3gIDXUtpacHx+bMuLNxzCW1pObP1q4YQzceurdXYoLencfLYkfOr2dHHu6bNkRO8B9fcbzILfPkUkHGToNdez76yvMHPsKE5KtvNyzGV9VwrDQFzTVFYvp2DTJ4zrqhZv9T62xi3az7gcrv4apJNKb1TkwF7obEfHTVZ6ejA3rcRY84nregLiq9uvRlmFpHZs+6bts57ltgceoWLwl2hrvIzrL3qBRxaPhuxIrr9w8eH7fO+zFZi+br4+L8b8hV7YaTPsqAni8d2orvMel530BmBxx+PDJBh+mn079siGFXON1Z943Auv9GhRyeMa617gObi/SKurA5pKhh2kx9Pb6WRziuJ0NDUAMe54vIySci+tDR18/9rew78vwMd7Z9Jan+KYEzpl6ZK9cuvVfiMUcSWSg71zM1ZBMc4133Tc8kFe+pVBY/0CvveV24y84psk1v07TjrnD04s/Qva9if43q9HYPr/SFHRzZw+bTWPLz4KVwdz3bkvGj+//0u67L0/Gsve8Zi//oNrlpYbzr2/xI52u3Jgr2V6vVvte55/1Y3kpLji1Dv/3f6Ef7iOf+8SH8k6P5a3jEh+Ga7TybGjdnPDLRXeopJHtXzI97IP3r6Js64Lol35RTu3DDOHDftJd0G/kzPL3stcc8os84ovnSdHHXsEsa5OvKZQk1FubQpgvP+63jZrGGvTHn2wzZTKYL64/iDuhlXK2uWYTXVi79muvrJyvJ2tUFBEdsQEzMqd2I6LdrSLd+JU0ls36Nhh5VKXUnq7o1owZgwjfFmZPnEETy/frdLRTuEJp1D7rV8jNVV4G2rIzjyeooJcKjIJVrfHxPPRWzpmxSucZTaIDByBPxKmblelbt7dILumn0L8hh/1KTvplJKTi1Tthb3bkXgMiUWRbRvxR9vxNNVlY+dduTN7yvn7aGtaQiCynz2b93P3bV08/ua9CFXUbb6f/v39fJif5qh0CQ3NUcKxJOPGCZ81WXLUuPcIRWZrbv5UTh63GcuDcfYl17u93Q/K6mWm5bquMW6yuqs/cVQMdUOhHmzbSzoVkpw8SxKxjBvOxSgpTWkyETMqBlc6l1zzuuvP/YBtVQco6HSYPRuKiw1qMz8gkjsfn7+b7Rsbzdu/O05aGl3r6BPEWf0JtmNDIq5GUT/cKTOzcvQcvztx+m89V5+5VcR8goFDvc6+ncrkmSc56z/7hGffv9HYteUhDuz/sXvWWY/ywasxnn46ZTy88Bp55O77dMsav/XTu133lm8Z3qf/iH7wpqbXLEdCEcR1Ys4DL+WqZX2F84566p+h5f99POqRRzwkI2PwecYRjRJ8+bGfajJRYohxswwcsdSjzlRz5qwTWPH+GdmmljG/u+kKLjr3eFm3ejUnHH8kvQkbNbykcwr16/c8zWXlIbxlhdqZFHZlPfLbdhOGjRArFlWru4PUb35IoPEghPMwJ00Xs6VRs411uL3diC+IbXnEW1aOW7lLQ5GIaH4h3T0xhhSF9Zwp/Xm6wUPXnr2ER4zAe803iba2kJk8U6zeHsjJ1aBpCiVlJNet0pz9W0lkbMYFXXGa6qmtaUIO7qUkL0xLVTXdU47B/ebPUJ9f8Xj6At6ag5ib1+CaJsbBSjS/EHfMRDVMw5INq5qcCUd8l5/e+Drz52cAl4KRb5KNf4dbr9vHMacVs+K9DqBvQtvOnQEWLIjz7raLCPgWsn1Tmu0bl8pT928lm55uwIlWIGB4Zhxr+7/5MytlebAr96iRSQq+oKHhHJymekfjMTVqKiW7e7ta3R3i2vY+N6/oTrdiyFu8t6jtC3LnQwu/xKgJLyKGLZ8sMfXeX4gnFHY8P/yNZKv2YeXk4Tx9P5pXqK6Ia7U2erSsYm1mwMDL5I2X1/nO+VKBceEVmfRXL7A0k66V3IKVzinnvufZv/MaCopnZ4895XoW3PKo+cQ7Z8nS19+yX3rcDVx3q+v++ndGpj0F9Qfx/OQmdMqRqs/9wXbHTfHJEcc85tz3i+uYO9dk0SLnn091/qPy0Pn3T6ez5dvWnu2XWOriBCNL8sRpbvOGzh9auzf/6R/eYB9z2ony6suvSX1jHbf84DsQa4Nwjr743Lvsq9zLnDnHMbG8iOUN3Vz25npKSotlypCBrOlOa8svvssYK0tF/yJt7+iWrQ2dko3F8BcWQW8U0+Mh6/Wp1+sj09pEwOeVTCiCE+vl9PFlGnMMPjvYhZXoxfv1H5G2HZLlg+Gks8lf+rq4o8bRk98Ptm2k0GtqT3c3FQMH4P/oTZpefIqeI0+RyPQZUFMFYmDEY8STSXXmnAGzT0Ob6pFsFpJJ1OtFutohncLz3muqu7a69uzTs5QPeEtra3+Cv6yBpxdkuOPxy9i7+1PGTbiGTGYEWednDBlscMXpe7n8OyGe/32c7/3q93Jw3y3y4VsZM5P2yeQZ5B55LEye6TjDRiMDBkvagqwNrgm2oFYG9W5YSebthejqT8Q9uF81lXS8fr/PmTSz0Z0+63duOOc1huY30dgoeCvy6WmdxfCxt1BQdIzxxD0O775qBE480w3e8YiZLCsnDUhvAmLdyst/xHnhEZfOdo877eiPZdMaxxOOnBx4+eNMdvxoi9dfV3fNJ2Z66VuYTfVvZM+a+y7lg76CYVzGfb+ss04+9137w8VzCk86M5t69FUr7YB6PLj1NUg8ptYLjyo7N4uTSbU5JaXHMWt6VV9eYoH7vw/8v+T+h1bwpLMeyqQz1xvTjzYy8QST133gvvncg27ImxAMk4ONUWnr6CHa08mo4RXaGU2Qjic4/ZTjaWvv5uP6GD/8ZDvfOWocwe5mPtYcefmeh/jywCC/mH+zvvDcIl2xYhXbqxqkvSchXbEUIOorKBTxevvm/nS0Yfm9YmPSLz9AUdDHnq4s2tOpFJehv3hAnMUvYU+YDh6Pamc7TDpCzH07Cdg2hWXFmN1dsPhZTbQ0Y5xzBd7Lr6M6oUzs3CP+DZ+yrtXWnP1bxTmwX5Ozz0RPPRdy8tBkAvEH+hpcmusxPv3AkXTS4wTDa9W2byRDNcvf7Gb+fD/9J3+dD996i3GTv0cqmZXO1mOkvTXHnXzkTzD97xr3LziVWNfvJJRTbJ12HnLy2a5z5GylwCdOGsPNIEY69bnggOnx4PR2wzN/QBa/hLt3++eHjbnG2MmWM+PYbTp09HwW3PwGjmMwd67F2KP7k0gMQsy5TJnxNfPxu2396G2j5Jf3YV/1De0G8WayuK5D1rLU/eNDyH2/wO1qx8orQPIKYxLryc2/80kndfKZZJIZEcvEjZhu9js3u/LH+w0ZPWmNPe+qQl3x0Xwp7T+Z15//UdHIcVnPa8vMFsOH2E6fRmmaSlM9LHrakRcf9VqtTYvTYpyL6/zTDur4O2ueVVg+B+/Pfz9GZp87xlvQT5yioqsDOzcNS6z5LD0u2qTvvfyImKREBYmELBk4sD/DBldQ0K+M5599ha3bq+Qbt1wt8e4otjfM08tWy69PniSW18OIohy2rVnFVL8hjzz2e3xkGTtmsFRVVcnIikJGD+lPXiRAVzROIhYDEXELisRwXTyGSCqRwJefT1c0qSkxReJxccZPFTsnH3PpYiQYRHZsxjjiaHTDOjmqdQfuuRdrxkUSzz7KbKNJ2kZOo3PWOZxfoJw0qpxVL7/CkVuWMLl/kBMGBphTImzbXS+Jj5YI/kDf0aZ2Bu3XH8K5aHGJEAy7RjpZbh7Yd67HTkxg6pG2pi0v7U0nkc120db0NqVjXpJ9m85gyMipDB+1MvSr77a43e1PaCBQLuWDHI45SZwz54rr9Rpu0jXEFSGVQk0T0zDAdXHWr8D4xqW4b76AdrSCoJ5wjppnXGRkT7nge5x8yte59oKtqMLcuQb5Y/NIpvysW9YlYyd/V5YsKtUP3tABj70isS9/mVg0I7guPoGs36e6ajncchmajCM+P8XFhZqpPuA3rrjJ0W98TTJdCXHtLI6rOK6JdrQZ7odvIYnYYCxPsdnVcQqb184J5OSpf9GH0hIsELI2avSptX2PgvHcw7jbNgher98bzttkf//BFgIDTSrX/cOpjvWf2BjU29baLh6vkxk4wlQSMzKO6w7KzzPfeO5hCXoS1NXUMmbqDBw1SSSioBmKw16GDhvOyaedSjqexMZmdWUdD849hu1ZHwM722VIrk8DDQ3cfP3FenDLammorSGddfl0/R5OmD5GGtoadEBJPlX17XT2JnCjPRhiosGQGPkF+Guq6LSCBNy4kOrt8xiRXDGXvYO/sZZMUz3O8NHYny2TMfvXcN4Vp+vCD1/j4LsfMLMAeiODtHrQFMjJYfPQyQx46HZ+UZKVeU/eoysqq9lS2cLAccM4eoKf7i3b2fPyH2jN7w+nnS+SW6jUVmJsWS9mtAu7+oDbP9ZRHg3nDYu67kxJRo+SaMeZWlDk0afu+yq/Oz6kp54fJRG/m2vOvStbWDZaTGkU1TLD68XYsg6N92K4iNtcj7Q0Yp53KZlTz+9rhYt1YX74NuzaihgChqmmx+u6V9/scaYdfRdfPuNOAJ5652sgG/ny6Wv54R1n09qYw8jxYu7eMkWWvOIMvu1uI33+hUTb05iui7pCwjD63G0mjWGYqOtiqdLT1W2I30+/i79s1CXBNExUDFzDBEdFRk9QikvFbWmwzc8+wHXcXMvrdcxFy2jpV4o0tasRCourZh+WRIV1K1Q/fscU0+w1vf43UqOHb2BBdQbu/3vYh8WC25z/TtGe9Z+hRbH7f90h0FZy+wMzO+u6OkkmQ0899jtKcqC9I8ngwQNxcVFH1RMqwMnEqTxQSzAUpH9pUFHY0pomNyhg2OSkXbKhHO1sbaSoKJ8Nq1ezfdMGbe7oZk91E59tPcjyjXvUMISC3IjYjqMVRRG6k1mN9XRCTyfJrk7xFRbj5haStbMYiSZcnxftaEOq96M+HzTWYrU14/T26sUnDZW1n25g675uxueg/QcNlKrdeygvqqOprJx1T/xR1kXD6rvqGlZ/8Dqz+uVy1Zkn0L3pA4rSzVo1SNlzwjg+3VAllc8/RMIQMYtKcEv7Yxzcp5ZlGHY6ls6EcrYadbX9GDVmrolG3PUr8uzb/3AxPuskutsf4Kdf/9R3ytnD3Z1bn3Sy3iPJZnG2bXDs9Sv+vANEvcNGi3vMHMV1MQwRx7aRfTtQERADjxjoEcdYzuDh9ezd8fphWppOlOBKGBHlrqdyMYxfWm8vbLe3bXDLL7+O6M3foqU1gcfjwTUtJJNGxEA84NhZHDuLhMJIQTGZ+oPknXgmvePGoh1xHJ8PcWxIJSEYhPGTkNmnirvwKXGyWUzHdoLPLaFnzCjMthhu37Be1UAYAn6krgZZ/KLruq7HND3VRl7OnaxZk4Q1fztj+1cl3Lf9t2jR3wn8+QILKLvuOn/+ihV2UcAy1m3fHP/1t75qzDl6qNNcc4C8SDFGqJBsKombTmFIHlaggNfeeYFzTp9NurcXn99PIpNkfL9CccQhx+3GVIN4fiFqp7nz3heYOnkMK7dXs+tAIxVFEckJB3VQSS6Oowzsl8uOtgRTPCa1+Em3tdBR30hHQw0SzsHuPxjt6hSxPHhjUbKug5FMYqpLIpjDSLeHrkxGV2/cK/6Mo+XDx7NkYyXtU+aIOXaaRp64E3v3Np174WxefvF5/d5J0xnldkjz2s+0IBBg6JBBDB8+hGF79zE+X1m2vpq3HvwlicFjkeNOwjnxTDHWr6C9s800Pd6LTK835LY0mZJOZo2xE0+TbPZcXf3JTbz46KfMx0gveKuGi7/yMJ0d1cb+XdOIdg3FscG0BFUVxxb33Mtw+hditPRCOKLGwf2iO7eAKqbH60q//qZanpW6ce0CjjnhdR5ZdDnXz/0A+CWQ5bs/H8Hu7Wd6GmtD9o7NwfxJ093UL+6Tjq4Mfo8HWxVaGtCygWg2BSZIc0Nfk3VuAU5JGVJ3UFNfuo6UIpYoZNNkxMDyeFDXVTfgxTr6BNyXn4RMmsBDL0nv8ccr7XHU78ewLFwiGMkEBP19JSA7NvaNhQkGlyYbGhoO0W7nPwR9n9Rp/5OoTl8dedOjj6YbVV2Px2OeNOvIwVdcfIbb1d6JGe6PqxkMTeGoh2BeAcmudtoa2tmyZQc3XHI6TqKbaMJgSoEfcR0cCeHxJBE7QcBw6W5r0YljhsvabVXsOtDIGcdP54xjJ2pRXgRBJZHIaKyrmyEjDJZmImhvjDFTJtGxcxtbV2+iZ+92nEgOnnAORiiM6dpqd3eJXVCEgHqr95A3uJhXlu2mrbNHyydNZOu+WhxPgEBxKZKM07NhHSOOmsyNo1w5MRjQIfZ+ScV6KR1QQLNZyoa1m9hRfZCoeuXdUVdy4rAqbh30Niu3NrDmrRdJTJguDButTr9yiEUjzthJUFftOOMmixaWYKxe/mV98dEX+NZdATCLuTMyi1uveRZ41gXk+u/91sikv2ktflGzne2GoBjHnIgdBywPjoLs2AIdrX2nZ6u6UtTPMnyBlbzw8IccceS9KJ089EwJLS0QDoH6XvctfXucsWVd1h+JSOThF6XW48PqTZDJCWI++SBmTw+Z7/8IozWLih+jpREBzFi3qxtrRQaPMDLHn6pm3FYNhUU72/E21ZMdPqbP5yZd7BnHYYXCBL/+I+IXXqxuRwIjGMLNZrGWvIp74hk4Xh9iAF3tSn2NZXg8rTJ0/FNsWfHv+NxDBX3vbh5MMlZB2661h5v3/+FlyRwqQQU1TVMLCwu/8aOffDcU8km6rilqBUIO4UgYwSN7K5t15IjBZLMmd9x+O6vXb6exx2V0cRlOIkYw6JNoa4MaogRyCrCIsOKzDaR7O2Xz/gZ2VNbLJafNYMH875JbWEI44CPT244aPto7uinKjTC+3cFoqOLJTzZLc8LR/oU5pNqiOLGo2L29SG4e7oixYoQacHPy8CTjeGM9Us9gjcfr8fp8tEZTeBNppowoZF08qoklr1He20JJajjL95gajKTFCWeZPKCU8xKz2L+/nsucMNUjZ7PEyUGGjdKXdnpkfLhOy44ZwambV8nale/SsH2LWHOvwD71fDTaDSPGq8R7PcYbz69zE+ml3Dx/Ir//zjYW3DcO150EvMh11wU57eqbqdn/dfZs90j/AS4dbeoZOgLGT4ZkCtcw0N4eZP2nqiAGKENGmJpOpu0taz8+1BTyKwAee/NFhhY9yNpPzzaaG8a5B/dn02Dk3/EYjcOHi3TEcfJDqh9/jCz4lnDHYxgGuIYBSXCrK1ERXG9AHKLiveAKNM8ndkcC9VrIwf1qPPQbkUdfA8dBXQf1eDDueY748adgd8RFvF51472Yd88HwJl3IdKWwM06SO0BlUxayC9amtn82d4+peAvvP3nXn6BuKysHE/aHobqKq6/Psv118s/3uP3WZYDiKqqiEy+9OK55x05foCd7G2zNBuXnEg/1BPR/fsP6MUXX8c3br5Jtm3bSVfU0Qd//R3efvttxn77BnDSkulNkptXSKq3C8tr6etLN8gTjz9Bc2sbzR3dXHDidL3r7tulqCiH3mgcRzz4SsfgRFukf76rW7td/F4vM445npaeOHdfMUfqq2t0x54D8vzbn+qGPbVkerpEK3ejXl9fuYOIGN6optpayaTT+AMBjLZ64qaPpOXTdCaLv/4gDBuinU1t8mw8zSkDugnnG6xw+qm54yl+PqE/iwpHy7a2lA6YPlZrqmoI2SltuPGX7DhYx5zps7hx05t88OEWPn35aSGVwjj9fNysbZJJuQwdNRHbflvi0f784Def6tY1j/DaCz/guQ9Px++7n91bCjRrf6ym+Z7b1nQZ6Exmn+5kcgMinXHw+6GhVmTzGlVQU9WloMjj1tdsCmh2c8ww3L5RJRjUVnWRSv7U7Oo4lnWfOdmebiN8/qUSu+BitTsSiNeHNrVg3v0zce0siKApEI9X3WzfcDBXFaezXQyfn+xFV6mRBTUM0VgCY+FT4nz0DtTXYgwdgpu2EcujmRPPEnUcJOCDlkbkpSdEH/897jPvqWmDIwJZB9m4ygCylJQtRAznr2T1zzu7VA0+2XcC8aRJPLaV849q+58aO2L9R4mr0MrKkqT4Zxc+98YSwzBipaUlP7j+irO8qWh72nYNK7egH1ZOHj/+8V3EkikuvvxSWts6aevs4b47fypGspOW2mp99pnnOOvUowiHgmB6MUMleuG136emto5hJUGOnTaK7u4og4cOIhjyazKeEK/PC5aFRzMEgjm6vzuFpTF8lrCsqo6RAwooHzgIj+XF6w1oKh6lua1Lq5q7xO7uK3U3RTAjuWhBiWScjNq2TTqTQS0vxWNGEI8ncJZ/QMCArCcgqVAumYwrq/a301SSqyvXr+QXJw5kd3Ut77fF0JFjpbymmvOcZn4yOs2qjjWsy8/hOWaw5bSJnFD8Mpd8+C7vvfQHunqiGKedI5pboDpsdKFZubvI+ugtRwePuDRz4tlBJhzVjGNfiPpycdxZ3PaN3S6A13+eAaInnqWaxcA0FddBlixSt6URBSWvwKSgJKYNtS/HRk0KcWSJy4IFHZx1XZD+sXclmXxQWhoDTnen7SvuZ9jXfgc7bovp9UA6qfqTW9ANKzENAzcYxrXBNAS6O5AD+zBEMFB00DBk8UvYx56MOW6Cuu3t6PaN4DpivvoM2Vt+itgOmpOHpJIYPh/aXI/xziuij/4ODUVg9ATcJBxu96w5YCnUu+Om72DvduFbd/n5/XdSoLDsExMRm8+qBrKi6nSCoWXUZKspCOX/T1Zs/m3gHzo9MBGL3y/J9nn6lbOm6UNfbz/3nDMvHDSwv23bjpmJdZM1Q7pz624uuvA0xo2dQCpj8+biJXrG6XMoilg889xrFBQUsHfvTjb3K9TZx0wR107z5psfSEFehGsuulI/+/gjUdOkMDfESbOPwtCsRCpGguWnbe9m3b5jKzsOtlHV0okvHWenEyQW72FOJKM7N27CMD1oKk7Kdjhy8kgZ2NymnfGs7DrQQKazHaezXc3+A3EMC1dBHVtcy0uyvUP96R5oasPKzSWRymB0dOIxDa1Tl71NNVxy8hReX1fLvqyfcbkJ3BahxqN6x4gWGXn0TAL1cc7KRjm7awu/Mybw6sAz9PjLRsn393zAu+8tYvmGz+CsuWL1drsc3O/aRxyHO3BYN+nUezTtqKdy37c57uSb+dnXEqia/mGjjnQO7Jso/Qc4TJgiJLMqponb1Yn12VIOuUelsMSwGqs7kjW1H3LBOS1s2qRMm+bh7UcT7NjxvvGr+xrZsLJCYlE1f/Br0uOnQiaNa3mUpx/EeOdlcQDTdZGyCsRCNat9eYLv347RG8Xo7oQD+3HK+iMjRgpiYaz4SNmzvY+XfPw2cu4logOHqmSz4A+otjWLrF+JPv573EQca8RYJL8QzaYFjw9qD7hycB8YRpWeN6eFRJMXX8bP3IUZFhkOc9RmTc2xiDmDbO+LzBzeeAiRLYcrUf+hwD801ddoaHiO7rZ9befO3OIPBH49Zmi5VVtTmX7p1fes3t64fumSS2XgoMEU5/qIxWKSa5g6aFA5w4cPJWPHiITDRHtjFEYCLFq0mP5DRlKeZ8tb73ygV1xyIWuWL0UsD9lUWoYPG8y4aTOJ9CunYf8elr7xCnt37ycWS2JZJr2JNJZlMMRrUZCfS2dM6equZF9tCxGfh0BBEXPPOoldlXW0NTVqXUsnBblBae2I0tNYS6b/ACSvAMu1yTgOdk+XtDtZ9VqmqIAnmyaW8ZP1+5SONgZPHMs7+7sIHKxGgkGiKz5h6tzTmRCH4uIK7Tl4UCKOQVNMmFocZKGnlsvSxdQEprDEzeqESIkMXLeeDx+9naaK0WJcfp0hqqbxwZspp7Hpber3JwGTvILJnH9DLbf9MUpn2zVAsXPsyZlsXqFpxGMQDIvUHVQ9lKG1LAszFFKnu1M45rhifv/7XfSd6AILfn+q3H7fl9m0erId7XbN4041M7PPwE0mwDCQT94T862X1TniGIyjT8CZdjQ6dKTSGwePrw+kZ38J9/Hfw+vPod/7Ne5Fc5GYjZvNqqz8CO2jR8r+3ciBvaKDhgmGqCYTSFM9PPsw2lzfB9KBQ3FCPjSWVgxg6zpxkwlkyIhcdtcFee+9Ns7/pctvpjs8tczPhJHfJOsmCXffz/jxmcMFa//Dk9Ws/6jZ3PnKGW8Z8JZ8+6rw1KmTzps1abiWFkUME4fS/oNk/Jihmu5ulLa2HnJCIbK2i99rkR/y0NqSoa2zm7qmVkoKcol1t7P4jXd0wqjBOJZf7FindvbEJBIKMGf2LJ0yc6bklZZTtXuXPnXv70kkUpg+P1YgQCgYUNeTlMLcEF1WHi3xHnZ1pxkaMLU0P1cqG9p1Uj+Vrdu2kRMpVNPOMmlkfzlizCDdX9PGmp0HaWxuQDxeSYpAbgHZwiKcqt2SdV38mYxqZxsBnxdPSwOpUA45Eb/Ublyn5dMnyPr3luuwAaW62hpI/urt7JH9DB9VpkX9B4kZzqXXDTO4XyHniEeSrfv1yvEpfuoZq5XDjueYmVul9uUXWHvvLzFzctUo7R9wxk6cQkNVA6o2Qd+X/Qc3hczFj7WllbMdUJl9himA6/FBOo353utoZ3sfffP6xGxvsc3+A0uy46edoTNPW42XEfLJu5fLkw98n5oqQ8G1ho7E/dZ83P4DVB0HMmk8AwaJ+8d3xA0Ekfw8FRO0O46YHgRFOzswF3xT9K2X0dETcU87X+lK9jXTGgaybb0AiOVRknFY96ky4zhRvx+62pFX/oiu/6yvjimTUSOcg9vZgwRDuPE4xmdL+64hmRiq/si39Jn3X+DK6Tt4bW0h/cvuAXMjR5Xf+1dzhv6Hxwn+x8Htddd5nEceccWyps+YMn7kuKEl2c6EGmedc7aQiqrd2yhejwfbdXDMoKYzSfL9LsloGz6PQTAcIZNuoLGtm/KyIvbu2MKTz7/C5LEj9NMVq8gNB5k1YxInnnYSWRVtrtzJy089QygcJhAKE+uNEwwHqW5sx1UQVTrjnVgKvniKcF6hdMdcRg3tL34xtC4tEvP72L52BwOHVJDOOgT8XtJZG0NdvGprKm0jYVuMgmLc5gaMrnbStkNuyAPpFMlYjMwRx7OjsplCf0BWbT2I6TgkHPC11DNEory7soqyqkYmHOW6ZSV5Ro7HpC3WooFGqO5/pBiDBnNPpEaf2dXCy6Omc8RlWZ21Yok8vbPd7bA8+ZZp/sE3bORT3rqqusTCJ0uku+0kGwk6rm0aZQPUmTBVjExWURetP6hsXCkqgiECpkXWddU6sNcnw8Zczua1M6WmciiOWyp+v6MXfyVjnnOJybjJQl6BajoDIojPR2bIKMV1BctCM47o7m0QjkD/gTg+jxofvQ1vvdx3QMKJZ4LPQmJRUX9AZeNqqNytChhOn5QuKz5Eph+rrP8MIxbFffExFxDLtsUB7OJS1PKIuKpkM1DVF8aIx/eOTpr1AL//dpQtTeOJZ35PvPcxThy3EFWDz5oK0fgCOmO/5fwp1f88j/95rcKjj6rx2GMOqpOnjBtFKt7rFhcUGxs2bdORI4ZKIFxAPJ7UA1X7dfqMGRLv7Ca/sEhcNTW/KJ+Ro4ZJfX2d9sSSKBYeSyivGMBZJx5J1d5dzDxiMlOOPopE2iaYV4TT0arTxw+T+uZOtu09wO7KOtqjCVq7eiXoNWRw/2Jy/T4N+DzEurr5pLGF806cht/jIdaTkDzLy8HN62V3QycTJwyjuqmDlVuqcF2XE6aPIhLwsmp7DS3tLersVnFDEXyxHgyfVxLprIazrbjBEJ6De/G1N6vm5Yo01mg46KcrA+nWLqrtNG5hf4rtEG0ba6S9wNapuQ5Dc8NMGT8FyXapN2VLZSzFvDEFTE106W9To/GemqfXDlrNG1vbnKqNq8rtoP8nCBgtta6juNlDiUidPKNv1GE2I2p51KivhQP7tM/ulWxvD9rbY6hlOfLx20WYnmLKBsDgERmdOtPkxDOs7NAhakRTSjYL6vYl9/3BvjGKPV0q3R3C24swl76J86PfoYOGgttXR6OG0VeycNI5kEqL+vxKKonx/CO4joMYhnoieWR7e8Tp6lC55VI1Pd4+1UfVsHLybcMw09rTEdIxk1T8QSWdRKLdULlbxLRQ03qL86Y1srL6ClrbFmDK5Zw4YdXhpHW8fTiiQynwpf/5tTrz58vcXbt00aJF9CsunjFyUDG2Ax29GcZPGEdpcZ4mo514LCEn5JGG5lbKS0tpaW2lta0dwxeSISNGUbJlG6GIg98Urd+2X2689stceNoRsnVDuVYMHUmkdCTipujtbtFtW3ezYuV61m4/wNaqJm3vjvVtrX0JG/bVtCKGEPZ7yY2EqG/pxO/zcvLR4xFT6Gis181bdotpCO9+tl26YwkN+/0MKsuXKaMG6oH6dspLcmnr7sXuaMUTtUg5LgZZrECQqJNFxBBvSwPZUESb4hk8riumZWmmr7KQRo3gtEY5GFNqKorJ06Rk3KAajbt5c2+W6XOms3b3bjoxJFBawJCycn4yNKqvdwymtrWRk6Z4ZEhZnr1uzVbtTGUxTFMQERXpky0mHgGRnL5RHSKwYQXa3oKAimEIOXmIZYmdiIvZ1eEYg4ap01AtEghazphJUDoQ6prR/IK+3mGPVzSTVtm+GXn/deSzD5D9u3BjvXqoNkcQo88o6qrBdWH4WDQcgUQSLAvZvBbdsPJQjOHBnXmsZWzfmNHGOhOwHCOJuK5rFpa47vDRP3L27LhAPN6jGTgk6+IaWBayZR30dBv4A1knGCrhybdelgP75mkqsZyvnreKZTtK8YbHsmj1arq2b+D660/7q2kf/xTgL1igr/S1gFkDBw2Y1L+kGMfNGF5NEgz7SScT+IO57NtXqb1dXVJaVkY6ESNgCY093SKDRmsynmLgwAoaGlvYtG0PVa0JJowZDqBjJk1FfRFMp4e1yz7ik2Ur2bm/VtbsrKaupetzvB/SMZRD2Bd1ld5Emt5EGsMQVm2rJODzyLFTRrG7toWO3gQ5fp/4PBYhv4/yohyOnjxGk2qyfPN+ckJ+8iMB6VeYq5lslsa2HhLpdF8iJhRGI7nqpuJ4HJtsKqWikPFH1LW8WG3N4olHqSvuT8g1qG/PyqCmDnYWlkhvMKjT+3ewYtUWmnJCenKFVzriXby6P1/PKfVwRnQv9hHDeGaNy/BUg/Q/brKs3XGAPXVtn6s1mGUVOFOPhHhMVRXCORhDR6I//C06eBh4vEq8F2lqUGmqF+npFl39kWCY6JVfQ8rKkGcfxj35bLSvYR56OjG/+xV0+fuqtq3u51MMTFNEFXEdNJ0Cx0Ya6vp++ykz+6ZNZzNKLIp8+Bba1oQYpjB2UjY7dsoBwxcYadVWJaWzrdLpjabMguKp9oix891rvvuQeevl3zBMAzsnr0/ujMeQVcv6KJQ/IHry2fcYddWmer0w5chVfbN6lv8Gs+dK5h6dixzdd4pk22yFRfybHVmqhzzFf94orP84fyWoam5ebrjETMfIJKJiaz6FoVzU9ICb0Seefo6elPD4cSfQ3VBFYXExbd1JAgf3SzoZ1fbObv1szRa8+f0YNSxHfT5DUAfHyiUd7eb9N17lo0/X6pY99bKzupms7RDyeUCEeCpD39GwfTLWkeMHEw76ZNmGfaqqqPb9tpv21GpvIiUH6lswRQj4fXrmMZNwVNl9oJ5wQT4Tx43kDy99QHcsIeWFOQwuy2f1jmpS6SyGCK5tS6anGzEtNQpLMGM9qKuoaZLOZETzCtTOK4J0kkhPO7HAILSpXmsCAewcizXJIE5NF+2zTuS9bsH56A1mHTuJwRxk7U6Hrp6MjEg06/n90jy6soretm66Yg7hAYPEmTyD9KyT1J45G60YBOlUnykk49hnzgW/DwzQphbYuxNr63pY+ZE6B/dBUT+YcSy69E2M714NZ18CV9wgxGMQimDc+VPVj95RV8QU0xRDcQ1V03ZdR1WhuQEcB9JpjO52FHCnz0JNE/btguISjKVv4jiOK6UVHnfUpJ9iGsvcidMecCdP/xl7DqymtcFyZhwxj9/++HHuef7rDBgySPftyKjjmLguUr0fNq7sa+4ZOwUj2m267a0d7hkXvc+mT+9i7ydeisY8hRgPYxi9hzi9/XfNfPof8/h/OqdJpK8ao7A0L5TXa/ndjmSaUd4INa3dlBQVkBMKyDmnn4Q3EMBruHgCIRwrRCTg0Y/ee4e6xlai8YyMnTZD4+0N1HZmpLGxgX55gxGvj0XPPs2aDTv4eMNeaWjrOzVn7OBSyopy2Linz/sYhhyaqQTJdJa8nDCmaZDJ2sghehBLpMhmXWwHcVylpSuq73y2hSvOPobfvPQw27dt49EnXqaiJJ/61i7CIT9tXTG6e5MYAm7fpt+3rXS2k4nHRIpK0FAYJ5vFSKc0UL1PMmUpDIREpECN9mZxPD51fGHcrg6pVeVATiFs3CeeomL1DRnC1poO3TbqWG6MryTfSPD+J7vZVNNNbcKiZ8RxhL56s+RNO5LOgnxcAeK2kEkrwRAkE2B5+np+6+swqvYiS99AP1uK29KIxmPg86uIoItf7ENBaTnuNd+ERAIQZPl7yNP345imYalGfa77KKqbXZHL1bROUjtraibTFwd0dwq1B9DCkr7hvlvWwYDB6JrlOC2NisdjyPDRvU5+/2cYPCKPRPwbfP/avmNQ5y/0smDeo1j+0TJy9HzZvtF1ho02yMntG8u4cRXUHkAE12yo9mSmHvm+O+e4G7nspIPctTBAZ6uHW05Z/he18MpnldNIJos4uOpjrr/+TwNrn3k/RF5hgFQmzryjk/8zc3U+n1X+px6tSI7fY8W9QdVIP2mtrWfeNbeCOqTiUWZMHYdkY6xfvZpUPEmsq13zc8K8/fEGzph7ORddcCo+O05LSysZ26V/+SDwRPhg8Zt8smIDn26ppKGtB8s0JBL0i+26Yh86QUcEXFf7hsuCbN1fz7INuzWTtf80cQ9wFFq7ejEMk4DPqwCpTJaO3iS2KkcfcxSXX3o+w4cPx3ZctR2luaMXA8XnMftObBb6tg8QTac01VCLk0zgWB6ccC5Jjx8nncI2LTSTRrJZPIaIEe0k3NaIJ5tSK5vQQFsd7oH9vFiHVrYnqN5dI4vrbez6/XrgQBPb66Mk5pwrxs9/L/EjjqchnE8yizrtUdHqyr6Rha3NSDaLsfoTkT/8FvMHX4VvX4n79IO4B/bhxmN9YwPTKcttrLXE48UwDPT8K/pKhdNJjGVLkF98B8e2McQw/JbnrVyP5/EwfBQ2zdu96H7ANHZsdKWxDk0lVRNxNSsGq9nRivnK05BOYT39AAKOVVphugOGPswfFrTy6YftbFi3n6U77+SNdaMOneji4YijH6K1uYpod7tpeUzSKYz6g5gfv4OmUmp4fZ7slCPb3GDkWq489SDz5weBAMUl8MSS4r4R5YdLFjxgLMGxF9A4Upk/3zjslHdWW4RD6+jf/3sALFtm/dc9/iHJyLdk+zDNJK3MeTP29ZXTuWbW9DDJm9KWVMaI+7x6zcWn4g8E+8qNg34qDzZo3f4qTjzxeKrbumXXjr385lc/Ji/k481l26msqqamOSZXXnuBVJTm6uYdVaz4dJWu2lYtDR1RPKaBAPFUWqsbOwj5/dKbSKsqFOaGmDSinLU7q0mksqQzf70DWqZBa1eUfoV5eE2RdNbWZMamX1Ge9DTXkhcer0ecczk39huB3/sgy1etI+Drq3hMZBzyI0HxeCxt7YwiInpoBKS6XR0ApGM9YubkY1g+tL1NzVBY3Nw8NVxFLJOMq2pGe0gPGyPZeByrZi/NxeW8UVbO4OZ6Mr6U7D/QpomsgycvT6SpXtm1VQiEkH3blXi8L6DNJJVlSzA2rkIP7EUO7EOzmcMVXIZhYHh9anh9WclkxB44pM1AaqXuwGQ3FA4wfLSrwTDGi49hfLoU58BeV0zTYxqyGjy3N2ZircFg0J+bSGwWf/AZsZ3fyMbVGPt2qTNwCNjZvmK1px9EC4uhu1Pc/bscfH4fZQPf0ggL+NFd5fRWt3PssYqYW4jHO3j4xcEMGnU/sd5m790//nHWstYY3R0iiLJ3h1C5B9QVivul3dyCXuoqj+fyG5aSM66X78zrZOEnd+PxjmPO0af2TW1eVsTdi+JMGn86GqpjwRT7C5LmHdf3cOLOr6KZagBmz3b+21THdZIBxPnz3cB2sEinHQlmenRAWSFF55xOY1snpXk+UrbS0dLKmx+uYkNls5xyyhzyi/thOmn++Pjz7N5XS3dvXPKKijn/nFPwBoPs2b6ZjTsPiJhmXxwB2K6qquKIsqemGdtxpaIkjznTR7Otsl4TqczhrPWh0aSHH7NZW0SEZDKlg/oXYbtKJGAR8pqIDS0pm9dWr+TOm7/BwJEjZNLUyaxbtRbT7LvM/sV5pDNZWjv/avf7043q6cBOJ1X9AdxEHDEMsQzpU1ryCtXO2uLZvws3Nx8z2iOWN6CoQ63Xj1d7dEurSXtrL0has5+8i7VvB7gOjJogetypSGMtsvw9cXduUefQZwa8FrlFOZiWRV1HDDebVV9uvog/WKd1B5rVcVcF2hvbMtnMDIJh1TETMV57Fs/SxWT37lAFw/L60xKK/DL20H1VfLiiNPHKku7EmNwsUft5s3LbV7Wrfbjs3mKLx2O4rU1qZrPQ3aF63a3I24tUxbCktKIuWz7iJjZuzDL3iHI8o3qYNy8GPAd4eG/LEmKxsaxZPzg9fmqBtWq56cZjkIhjrPsMbW9W8XotDYTWWRtXRbPnXfoHgqGFtFffy73P51Nf/yqh8Fs8sLCUkpIZ9Oo+vj23A5FNf4PTm5wy7qPDf//7pQzuXzatWP9WsJA9e8aOw1TIdRWIZTOZjJNIee5r8bpefz8u9KVpqtxGrDCi/QuL5cQTT+al99dz5lmncflFp9FYV8dzLy3m03XbiaccBpbkEoyECHpFU71dJHu66E1m+yiMKq57CMUCruuSTGfoX5yn08cMIuC1xLZdUf2TrPlX2BRwXJdQ0MfAfgX4PBYVRWF6euPsrzzIMUecwAdbPqSlo0taVq/jykvOJ9oygG2Vdfi8Fgcb29W2/+Q0DBFM08B2HFTB5/OoaRpE4wnsZALD6xXLddQ2DPGpK9g2vrx8Mk5W0qkUZncH3uJ+4kZy1Y52a1VPnNDwIxhQNojC1iZaG5ppPbhfjVPOEy3uhz7wK9XmBgA8pkEwGCDXa5JfmEduQT79AobM8PlZua2KxsZGAnn5A/JKS/q1t7fEHBdxbNtixrFZ6msN454FZH1+3FhUjYJiS2fOfiIzY+x7rN13LXmll1DqPRvwMGdml3Q173KjXcN163pl2BgVw0BjUXBdpLMNd+mbjuTkWjpq/LO8/ng9YLLxq+tQFXbtCvOly75GOOcoejoKaG4+lbu+02Gesnyik0l7JBjqUx/Wr8BxHLF8/qxdUr7XOfW8icH9O8KpSUdc5ZaMLGbY8OuYM76ZxeuvJ+g/ghPHP4BIgjfmmixcCHPn/qn+Xg9zYOewB1R1/p0A+E/e8T8R3H7+Lz1NLS2JhC+c93YqrTv2Z+SkKQaeaCdPNaZks1/0Yn9KFj5xDwNK/dLR04PX41Wf16S9q1eaOuO0dfXohDF+kmkbv2mwY+8BRgwsoW1H9edtdl8wScs09PjJwyTo9+rOA43srWnWPmXnbwTyfUahfo/J6IEFVBRHOPaoqfL2u5/QlrT1xbW76HBcRowfrd3VB2XDpq16zpwZ9ESj1LT26J8F84iAxxC8HlNjjnPYEHICXnrjKaxIDq5jq5NMYPj8ZD0Wns42Id6jGJa6Q0bjBMNi7NuJ1dKADBuNIeDUHaQzN4cSwyDotciJhEluXq1WW4s4IK7XiwlEvBahUBDT7yciLqF4lwQNL6MDSUYfNUQ27feyek+DtzkqPk8gcEomnVYF2xg+xuDR3+H0dAG4HhHLyM9/20qnfjZ9wQJj7UlnvaeN7R+nd+2KAcjGjVih0KfZTOZMDuwTqalCHQd8fiQYxt23C0nExTjyCNxBwxMXgfnBVbdEilv2JitF0tYjb4xzIrm/pLneMVZ/eM7kh+/cvPfmLxVSUHBk2nEibl6BQ1eHuJV9540F0nGXAztOt16sj/iq96XteMx1h4/xBL9xycDEzT+7hE/fnxJ+6Pa77ERiYAzaefXVdhYt6vvRP5/y8fLy6fz2qTrf966eFPL7cxyw/zQRwXEk47hqYuDzkulNumnVuAPrgfifzxb6j0rdxDBEXVd9UyZP2PnSr24e9ly3kV3vKTLuDtYxpLSE6+t8PLO1je9OK+LHAw16DS+k4tLZ3KDV9a08/8aH7NlfzbYDzQyqKOP9RQ8SzsnlJz+YT9hvsvCjzbR2RjEMwdU+2VJdJTcckOOmjKC1q1fX7jj4henvnxuxafRlwkEO/Z+r377qTLyWSXFBHsMHlLJp9VpKZ53Gi/Vxlv/214wfN4ze1lapa+3hkjNna0mOwdK1u9ld1djHo0XEMAw1BSJBH53RvuNlc8JBigMWB/sNx43HIBaDrg6w0/z5DTUME8PjFXFs8Fg4lodcHE1POhLD58fT04GnpwOfncHs7SYZjxO1lUzWEdPouy6fx8Tn8yAIrmlSEA6SyC/C8QcpL8nD8QUY1Nus9fsO6qaadgGwSspgxFhxV37UV4JQMVhNjxeroLhSRLvSmUxaHSdNwG/7dm6LaUVFyA7lhDSVHqCdbYONeAzOvhh59iHs4WPFjEURnx9ta1Zj5HicI46JuaFwvebkecR1s/j9cVqaBhntLcW0NMQk2tOkjqMolka7SqneH5BTzsMtqxD9w2/VHD8V07VxAiHDyWYd/AHBH1Ijkptx1bFJpXJIxjuwHY9RXmGaDTVRa/Pa85KOu46pUzxs2GAjYmCYjpGX/y099pS7NZmEYKivLUcMcGzwePqSdpk0RmkZxsH9eJYtmZk0jHW47uGe3v8oElbHcUVE0u1t7fUtWYZ9qcBhSE8zXo9JVUMzZdW9FPYfzfkFLpYBHnXJOGkVA7bt2MXAfnk4mTIcRQ42dunOXfvwOAkEm7ycCPk5QVo7o3862cDVw+cLfLhuD8l0hs+TWB6PgSpkbQevxyQn6CeeTCMiJNJZTpk1hTNOPZEHn1xIImUzY8Z09pbGGTFwMOmHfwquIwf2VGlWUVdVVm7bx7yTpjHvzGPZFPOy67NPaais0bjj4IL0xNNYpoHruGTSGU1EwmgyxU3Hz+SYo6djeD2YBuIPBKmubaCtrZOZU8aKYVoMHDKYO+68n2defxf1CuGDu+guGYgv2UuyJ0pHKsWA3DBxI0C/oB8X1DQM8VmGpmxHcr0eUpksPp9Xow4SNP04aZuutqS2t9ezNdrNmaP7yxgH2dfQoRIIirtmOS4oKuALiGs7ZDs7RmGYoA5YVp+DmXEsTk83dk/XoYGzlivptLJvp9iOC7aN3dkJ8SjWxGnipFMqH7yR6/F4c8U0EY+FYVgQ7SYb67WNYCiCY+eI5cGx+065wTKdVG+PGJW78Hm9aLyX9JSj8W9Z6eTn5YtqFm+ySzpb6wIBv18Mx3bEtAo9pkH7xpV2+oSzy+zqql/T0XoiQ4cKIiYidsh1xiUHD/+Ff9u67LQBpa6mO8Q0RBzXRYCe7i7CuXnqE2Tjh+vc5Mw5HuDQ+Ig/Ofq/J4FlAnYsltjZ1tp+/IDxg108YaMz28bq7VVcOm0cdsIh13akO+nR9q5WCotK6I5n8fv9RHsT2r+kbwJCY1sPG7ftZcqgfBLJDKOHDWLI7jr2VjcfcuN9zRCTR1YQS6Z1b00LpmkcljPLS/JJJNP0xFIMKSsgmkjjuEpXb4Ljpo/hm1+9BC0spa6mjulzZvOHzqDMmjlTP3z7HVm7sxIxDE3a7ueVAFrT2EZz0pSKbBdnTJ3J8Asu1tVrNxDetZkNH39MR1fvYQdgCrQnshIhyhWXnKsDC00iuTkCQiQY0PV5FqVFUyQn6EGtIHn5eTpsyGAhlSRRWIEbi+K12kiFIuAPEu5qZ+Kv7uL88RVyZoFJryvke/38fnu91CRcjijNJ5yXQ0fSkVK/QaDxAN5sgvK8sMQd+NZPfqvvrD8gI44+gv7ODqmrqeKyeRdw1ZfOkUwmg9dOEwyF2bVrt1NW2k9R1UAowhtvfcQDb33A6NIifvvDr5FNJ4283Dx++dgLLDtYy4JvXsOMSRO0uaONew7EZffzzxBx0/LAz7/n5OfnacDnx87GyaaSWIGIuKZlGK6jfn/QSaYSBCyXBAH5zq0/kR0tTbjVVVx66UXsbIuy+o1nKZ5zitx281WMc+M09Wakq7FGBw4e4haUFImpthMIR3j5xbfkxy8tznpHjJ1ttTXPsl95dSXDT/NR+Z7LkBGPufW1oVMmjsgs+OGNVjrWTTxtM7CivzhqaDTaRSToxxfI4eSvfE8q21qNXHCSf0GR/y7t0zAMunp6NlQ3t5N1VZy8ImlOtatHM0Q7W5BuD5lIEd2pGKdd9j0WPfYrUqk0ruNqJDePvdv34vFYGvCa8sb7K5h082VSVhTRtK2MHlrK+6t3HPb0HssgGk9R29J1WMP/PIPc1tnLsPJihpcXU9nQRk9vgoqSPK46fw633ngVoZwcfvHYQsaMGsrZx0/HqerQCjvOz154FRVBVOVzmdI0DLHtjG7dsVfzpo+SxI71uG6Ac04+kfEXn8fzx5+g1sdvyuo1G2mNZclkMpLNZjlq7GjGDK8QsQy17TTBcA6tsQzpVJIBA0uJpxTbdsgYHvJLigEXw3WJOYqVW4DmFaqvo0ViKlxUajBvVAnqKn51eGZrLWPzPFpid8pQS5iS4yFaFNE8SUvcEyG/aDjZRBQD5bnH7pRrb/wOK7bvpqi8AulOUFFRzsmzJ1F34CA54QChYJBJk4ZK0O+TeDJFJBJmT1sPvLCQyOgRHHfCURjqEIn46U52s+YnD3LheScyetRIxLbJ27xf5z31KIbXYsZxx0rTvvXisWzKB5SghqnhSFg8oTxsW9V000Y4HGHP/mo+ffM9Rowawo4t1QQzCWaedybvvP4ZuC5j/MKcQbm0NqUkz7aZdcaxRNOO+LxefJYhNZV7derR06TkmZe13R8wPIUl37Y7WlZRZaStQPiGlJhHhWLdmRNOOt6sqdqHz+uhrCRXvB5FDMWf058dXRnGm+CI8XmeR/4rUxY+n3Oy8ZOtVfZJ54+1JqabtbYnzVknzqCrpYXhoWJsO6Wmk+VbV5+vu/ZVEY/FSduKnc1imUJzR1wK8yJUVteKbXgpKCwklXGYOHoEw8o2UtnYhWEaZF3V/XWtGIYhhmHium7fKA1TxGcZ7K9p0ERWKcgNc8SUsfqDq8/hjLkXSqq9hY8//oxgV4OcPOco8gKmnjyilDvueJjOWFJN08BxXKkozqOpM4oYhhb6TJp6Yhx0/BoqKqCgs4F177xOVLtlYm4RB75/p5798UuSWvkJb2+vo7Y1yoWnnUBugZ9EIotphfBZ0NxYJ8OGj8R2TdROEorkYwU9UlYQUhPBSCfQdBLp7oRIrqRsF28gJMePGKaOqnZ1xfi406G8XwGnR2yig0s0HA6TTscoCpgkk6LewhJ8luLLK5ZMNkvlhk+49/Yf8ou7HtM3Vm4EBDcdl6ztYJkWSVtIJoSC/FwSWVuzZMnYWXFSvYqIONkMtoOKnSbak5VjjpnF6dOWUTFwCGkbxM5yzOAScixwEKKd7fSvGEBbezspBy0bMAxV1AACfpdsBt7/bCNt7Z1cetXFOnHbLl57/xYmjB8hx00aJ5nfP9mnOzq2luTmEQr4Ve0sgUgefiuIZGN8+NEndHR06InHH8uXLz7f/O3bn9oy45jzfe/KCb5IzuZ02YA70pX7nAsuPMs88cjRDBg8jHi8F9QhJ7+IVCqJ29HEFnMAg6UXDy6YVl/HWl9gqH9vdabBggWu4zgi06fv3rpl+9Ybrr98WuuWLdlwfpnR2RMjGU9Rleii1NPLmNICPfXYyazdvIut2/cStEQNA/EYhhTlBOjq7pFkKs2riz/UK86dzeLF73DlhWfw3Rsv56Hn3mDb3jrcz6m+6x7qmYW8gjzCAa+aHi9D+/dn3klHMnXSGMaPG0Uy1sPmdRt5/9339EBNE0dOHa/lZSWkkym6DzTz6WdrD0ugAlqUF5as49LSGSUQiRAMWfSYAYyiClLxHpIHa3jsvQ80Ee2V8Rt2y9EVEY0mM3Qmsxopr5DzzzoV1wF10uILF9DVm6SkKI/cvBwy6iVcEKZq315amlrUthVPTgTCuZiJFGpnxbtzs8Ych9ySfniDETo7Oqg7WM2s/uUMLisi6dpEfGEM04OHLL3xOOoohs+L4fFh2w6JRIrJR8wkEgzwyP2/pvXKr8uqDVu0qF8/PPn9CcdTWF4vGdckkYjjM1VM06PeQEhd1xRUCQSChIJBSXR2kMmAN1LEvLnn4TEUJxkVn8+nri+CYXlJpVKEc8LkhQyC+SWE/Ya42YQanhBq+WnvamfxOx/hs+D8U47WYF4hOUfP4vYf3yxjxwyndvVyzigN8SywqifLpoyXWUVBenoTpNVCkr0Egj769+/HmJFDJJwT5uIvnSuPvfia25NIiPgCtxmWr9FJJnJyfJ7sD793szmoyMCx4xoO+FCPF8dJE3QzrPOW8VCrcNAspas3IUZOXJNg/6UY+B9VZ7qf83zT48nWevyrazasmTZ9YJHblsoanV1RGVBaorkH47R2dNE/5JWeeIqOtnbK8sPa0NoheZEQPo9FbzxJTyyJaRq8/dEKuebyc7W8vIy1m7cxeebRzD33DB1b1yIVo4ajbY1SkFfIwIHlFJWXM2ZwBUV+Ww7EVasTNhPdDpq7Yrpx1Sp5/6NPSSdS6thZHTtmpHTGEozzGXTZysufrKOjs6svla8uCjS292gmayNAdypLrLqW1s53OWvApQQ8WfwdDbR29gJo5ZIl5E4cTm1DK/FAPvlq67Vfv1Wu++rVnHnCBDXctJgG5BcVYxmGmoZK9f497NyxXx9b+C4fffwZ/sJCUl6/OHYWu7UJLRuAWVCERDt5550lDBgykDlHTpF4dzcJV9S0AmgmRixtIl4fjh1DxStBQ3CyGc0mejXshWBOvsR6YwS9SFFxITi2dPYk2LVhMwV5IS0MBgXbwTVUDVPETmfYezBDc2u7AvT0dLNxe5UMriggN9eDOmlOmz2FbDpFbl6+NrdHqaxtlnQmo6ZhsL8xijW4hIqSIPF4Asvjw3ISdCeSbN2xT847/TgtHTMWYnHs3i48hsPcuRfw3vvvc+apJzKhpg1eXozTVMuvHn+F351/tAwfXoFiQSajsXiS0eMn4yVDb2+cicNL9MLTjzMef2elExw28hhNJbEP7HPmXX2FOWZYEb09nbjqiOJXvy9IJpNWr9+njWmPFDTuYemjL5OKx0Q8XtuE2F+eCfnvHcMuxmur5vHI4iDTpsnxG+v6UTpg06a9jU7x4FFmQGwNeU21M1kJZ1PYtrJj9z4aGhuJJ9Pq8Vio61Df0o7f56Wpo4doMquugp3OUF1XLzNmTiWVybJ+5Wqts3Kk6cafU331j7jxRz9l7hUX8+LMeXiHj8OX6aGzu1vN7lZaPnqPN976mLsf+CM3/ehOdu+vIRTyUFKcL1X7K7Wro510xsHv8VFf24D0rcOX1d2bIJ5Ko4cK21zDQ3dLE/e8v0Y3TjqF6TMn4RkwmLDPIlJUIFXN3bT0JCDeS5cvxIcfLWPEwH5k1SM7d9ewbuUqzTqOtjY3SlXVARxXOOeikznn9JNIJhOk29v6Rnj4A4htq113ECMRpze/hGu/9ROee+0D8YRzsPw+TBMxLFN8OUX8+v6nmXzMORx/wQ1y5JlX8eBzS8jarvhDAbH8EUmnbXxeE38giHMo13DvA39g6glzae1KYVoeXNfGNC3xBXLo6k3LEXPO4e77HsYwDKoOHJTjTp+nHyzfQLigENsIEQzn4w3l0NndzTVf/yEnnvklTcVjpLNZzr/oUn3ixbexCkoJ5hTiC0Zo7c3gAo1t3XzjR7+Vi867Si6++la5/Jbb5emX35Ulb7/DaXOOZMjAUly7T243Olrl3d/9Rj5cvR3L48HNJvEGQgSCQQyyahtefD4/qUScyy45n1A6Rja3wMnGY3Y4GJLvfO1qkr092PgI5JXi9xr4SXIgluXy9S0yOS9I76tPU7P4VTeRV2woWtULdThfnMRs/Xsln+7ry1eTn0r7515Rvu+pe7zW7x7b8e7jv7UvO1DnwRd099a2kGNkqRg2Eas5zdZNB3EOBQXtHd2atW1JJTO0OFF6epP0xpMA+uC9v+GEo8ZLd2s1wZx8HTZ2LG+6A9mwv4Gi5Z/w9qRi6letwJcxOFhi0B0K8P+1993hdlZV+u/aXzm93XN7SbvpPSQhCSWhF0F6cxBFEbGMoo7YnRDLKGPFDipiY4AI0ntJaAmk93p7v+eeXr6+1++PcwNBZewzjj/W85wnT+5zzr3n23vttVd517sqDmP3rh3oH8rgQM8wdhwaELbroWckzzs7h7FwagvOPG4BqYEgHM9DRKvCKI5Uho94d1610kfjPj9L6dHimW0oDhxA8/pH0LZ4NhpPkpi/50l0Zi0ulU0EwyHkR8fgeS7ee+01PHNSklia7A8EMWP6JBRGhjGSd7g2wlTf0ABInY5dugS6z8+GaUIBQMEQUCoAqgL38D7Sl58EoWoU0hRA6JBqGPBsKGxCRGPIl0ro7e2FimqF5pOf/xLectoJmDm1EbZpQNpleEwIxJLwjqSAXQdCA7o6uzF1SgNASnWnXYsBhuvYkK5HJAQgXUjPhc8XYM8wocAjp5iBGgjwrn1dkABs24aqaUTjlCzDA33Ijo7CyoywPxhBIOCj5OQZ3Pfz+/k39z32ugDylOVz8cEPXgnHsABdcktTEwGALRlCUaBrerUy7kjYZJJCgkkhMJhdaYIUlVYevxQnn7ISDz39HGBb4qrrrkV7awKlXAYOLEh/gF1SaXBwgBMusKrGh1JuDFHXBBFJ0TaJ0dPxrARMnHTSkaX8E1ydC1f1AYD5oZtHnEB4gWpVVg+E69QNOw57l150muge3EiW8GDl81BKRRABlWIZliNh2Q6lsxWoKtFTG3aANB/OO/9cfOg9lyGkOASFUNM6jd5yegS3mwnefKiC6V2P0eeaXJ7oajDMPOYnwjBsgWd3HsDOA10YGsthJFNAsWxBSgldVdh2PQyP5ZFpSAKqhrbGBNrqErBMByOZwqv4zfGiFytEFA37MZavsKYqaJvajvjENtSNdNNTWw7ywmULcN7ECD+4twblwR3U2lpPubLFEAS1mKerLj8PuiJ5ZHgYLU2tCIbD6O4ZxMxpzfD5BGxbslnMY/bkJJYsmoeXtuyEGo7CHe5nEgQhBFzPY7l3O2RNA/yqSjBLpCtgV3roSOUxK6hBqb6XYs3NsCsVCNuBqgKeVQJLZpdBiuYDSMAdt6bw+eHz+aERYJeK7PcJYtIghQ7LllUYQizBMA2SwSCELICZiSAhpAXVH8TgWBl1sSAmNjcBoQjUyVOhgGHv3YV4LAqyK1yxXESTYUiryMj1w6dKqKqKYCgE13XhWBbyFZeffHYDXKkiGE5g5+79DEUlMd50bhoGoOpQhYRjV2tTqqIQs2RSNFLUAEbGSnjvNVfhkUefRCAcwfXv/RcQSajBEIf9PioXC5AsWA/GkWCbzolH+KG8BurtBOs+guYjdHWuAxGwfv2f4eMfQcN993rb/ubtZWx4tk0M9ym/3N/PJx6/EH6fD8lIFBteeQVCulwslsmyXcrkyhA+P/pGxtA3WsDlV70DH7/+WkyoC+GxJ57DjCWzubNvgMIaYcqCpdj1wBZakeumty+ZiIZiP15et445l8HThzto3eZ91DeaZyEEfLoKImJdU8iymRPRABpq4hjL5qEJRsDnQ7K5BWVfEvu9CDx/CFX8G40rP5HteggF/DxtQhv2dfagMJbiw4e6qDmsoT/o0YGeYZ5a6KdKXw/mrToRpWwW1thBeJ7E6aefgWULp6OruwOxWBzsWqiUVXz/9nvw4XdfgraWOpBbhOc68Ad0nHbCsfTSng5QegTSNKFpKod0FbYQ5FWKcEoF+CNhQJrsVoosQknqtgy0GxKO40BKySVWyG5oQ7SQgwYJx6qA1QCgBuF5Eo5ljeM1BNumSX7dh2nTppCUEoZbHTGrCBNgCSlltWgFwK0OmiBBDE9KKP4YSCGMDezFlIltcKvZNOLeDji6HxxOQAEjXt8Evz8I8gwYZgVhJQmhKOS6LoqlItirJiU+8fn/+N16EBEAxzTGUY8SkJId2ybVF2RFqJCuAZ/fTx4UbNq+Fy0NNXjrW0/EwkXzafbs2Zgxs5mNdIoUJnieZBUeXM+hYCQOyzRQo6joHBrBzoGUVCe267xv50FXOo+M67H3p8+5fRUNt5qyH7t6T+SxtVfVK/Lqzs7u/3hlb7eycNYUr2KUkMvmoaoK6QE/DNPhomHh5a27EKxpwm/v+TVu++5qTKkPopAaQW1NGMwetTXVY2prC/98xMFCewgfXTULO2SC123vRLpYwQslBfc/tRndwzk01sZx2rLZaExGYVoOSU9CEUS6qlIk7KfPXncxjp3TBunZSEdakJUaBl94DC0R7Qi04dVEbjQcRCGbx+QL3sZTVp2GgaExsOuiZ6yIWmngqR2H8CQnsDQOjCQakCkZbHsMCIWuuuyt2P7yeqQLRai6H8Qe+vr68bOf/xdy+Ty5lSw8T8K0AdfycPqpq6B6NpxYkgHAp2kIBQMIB/2sqCrgeSDpAr4gSxJwKwU+pTEEPRSD5VQVSA70MKeGoUejEEKF6o/ClTpBSsA1wHYFnseAqhNLCV3XUa6U4fPrIEjAMyBElcUsmkhSfX0DNTQ0oKGhATXJOrD0IDwXbGRQzqVQV1uLeDJRTYNUSuwWCtXB15EIqlwkHmzLAqt+BCMJwJOQkhEIBlFfW4uWpkbU1dVybW0tgn4dgghBXa1Wb5khXQ+AgGdb1Wp8sIYLhRIxgGAsid7BNG3bvguL50xGW2sDnGyWvrr6BnziA+8ATAPFkg1VD8G2XKiKCk1Idu0KO7YDlSs42xuGQkKioRlqb8dqEJVQLcLyX8aWvHq1SK1Zs0McOrRDAg1PP7/h+ktOXxwtmuyZtiVK5TI7ls3FiomDXX1YcsLp9J9f/DR0mePCUC+KhTwJfxgnnXEyuaUspOMxGwY23vcI3tZE+M1DT/FDY4yL2YNS30pwMzxjQj22dY1AUwTGciXEIyGMZoooGRYECEPpAiqWzTv2HaILzjkDL2zew8f4A8h5Kh699wEsap+Cw519yBeKryLZCqUKVi1fgpHaemqsi5BKBNd1EdAUTJvejqEDBzF31XKkGqbA330QlUwK2YqDOfMXoL21FgIlnjW1nbL5IhoSIdz7wKOcTo/RwY5+zJs2CYO5PFQBRNnB7PZGnlxfg0OuCzUQgACTpmsAmFW1OoxGVXW2TcAXCMMpZ1FxFU71dMEat4xVxJwGnaoH2DEtgAEpXfj9QeihBCqGCWgq4ACKEIjFonAdDyQU6IEQe9AR9xPWP/AzhIMBeJ4LVQE8KNAEIZXOwzYrSNbVo64uBKEqUBX1CFgLrKgACbDnAixJQDKkB+hBDPf34czjF+LKTY9CMvi5jXuhK5IWLZjN511xLQ4fPAwtFkdJ8TGGB6rtdIJguwx4DLbLVF8TQSpbxAOPP49oNIyTjj+GFEVl0yxDI4nFUxsQTiawqXeMZkZ8yI4Mwad4cMJxgh5lVRAke3BcF8mwH+GALorVqlUHpPyDtCR/etfKmjUSq1ercs06zF79weyOn39i86gRONXv98vO7n4yG5IIaCoVi0VEa+rxuY9eA5+Vwlg6jT37D0B6LsKRMHq7OrmmrgGmUcKB/V04KwzEHBORhiQ+NpHw1ppG7EuVkFHyNLhyERJ1Pdi+v4e27uvmBTPasGB6K17Z042gr2rN0/kK7nhkI4YKHp9+4hIqde5B2+Rp2N0xyEMFG5efdxrtOdjF+w51oTYWwfHLjqHmxnoE9jzGHA5iT0OCCYLqj1mCXF83PMtG2iIcsDTUDnVjMFsCa35cfu4ZaK8PsvTVIZdNQ5cWV6wA7nlkPQkh+OVt++n4RdPhlsZQ19SIcqWMmvomnH7yShx68ElQXSOcwR6QUODz6WSON9MkamuR6jqIgbE02ic0gT2JdLqIXDbzKmYJtg14HgQ8kLQh4Yfuj8Af8uPOex5BamQYJKqBrOPYOHCgA8ctmcHEDKGEyXUsrqtNIG6brAiFQDqkXYHm0+C4hJ3btqO+vh5EEuVcBsFYBFIePZ6CAekxC5UgPbhWAaoah1kow7JsHHPy8Xx4TwcefegxLFm6hNqbYghGgqT5/FUSh1AM3vjzkPQA6cFyHIauQ/P7+Se/vgd7Dvbhqisvx9J5k7lQKJIIaOjJmZiZ0OEP+dnUoqjEAiS9PMJBDS754LrM2UKOXKuEloYapMcyiMZrEA6HkBMCQlEib9SX+2e1a2HNGjdx2mmxA/9xZd5znFv37dl96sRkjHqG0zg8mEF7Sx027uxAtKYWe3dswqG9ezk1lsK2nQfhDwURCQagahr8CjCaLaBs2qivTaKjowfhladTeHISz/YO8Z6eYUQDGsBVHplLz1yG/uEM7nt2K2JhPxLhACQTwgGd509vpe6BMd6yfS+uuPAc7s6UcfwJSVp53CKsfewlsOdwqK4Rp65cjnI+C7OQ4V8+9TRsCVx3zZV8xvK56B1OcajQi42HD9KSt70N+2zGcm8UL2TykKEI4uEInXPiAvYF/OQIYk8SQok6en5HD7Zs2wkAeGXzZgTfdz4CtXWo2EQBvx+AjeOOW8I/+OXdRBMmgwa6mcBQFBVifB6UrgCOUUBueAhdnsdGuQyXBY33BtAR3fP7fex5HuUKBkIhhsLA1797F9qnz+bpM2ZS5+DzVQIDvx9juRKKhk2RoAbLNKD7fGQYFQYpUBRwsVigYDgOwwWza9L8BfPYdBm2bZOuKgThZ6Gor7a+8nhHPzMzFI0MqUOzTYoGVParCTx471PU2dHNl553Gpob61EulWCUSxCeQzKaYEeooHyW+Aj+nAjsWLRrbx++870fsVsp8I2f/AAmtjbSUy9sxeI5UxmWQdNjOpOqQ1UYmp3HKipzzrZRUfx4aWcXzj5uDqRrwyWFe3p6qS4Rgatp1e+rqICqKvC8v2IwxHiQq377l0vtctFwn3yyQMcc57vjifW4+WPvRDIZx/NbD6GjbxSqpuGd578Vhw93YmhoCJFYAqeffByS8RAKZRNSAorPj+V+DRXDwNBoCgFpYePgIN+5ZSsaCinosSj7VEG9Q2OcLxlkGCbX18Rw7gnz8czm/cgViyAhkC0QmuriPGNyM6ZNasYLL23Au99+Ibp7uvjaK8/Hcy/vxOH+FNS+YezfqaJkuVixcAaeevxuXHX1h3Hf4+vw4zXXU2Won+9MK4g0HeTzFkxGx64RaH4NJcsjT1dx8RmnYP4x85AayzCsMiKhADyPcde9D6AmWcuapqJiSXi+BPxkkqboLB2TXNPCnFlTkAz5uOgPwNX8KJcrFPD74XoeV7FJCvKlMgzDglEqkSEJc2ZNhy8QOtIRA1RKMPI5ShcNzJ7Winy+gJ/+7F4snNmO01bNx9e/U6zO3wU4GAzSiqXzYZkW4skGKLICUhT4AyFSiFlKD4lYBIrmY9OowPMMFoEaREIauVYFLgTgVapozte6vrnKyF+drRiPRMi2HazbuJO27enitsYaXPeuiyDsEuXzeTimCdUXRjiRBLoGga4DxOOQASklhD+AF17cAALj3OMX8onHL4BQBLmKD89t2IqgP4jj5k/kiuWilMuyrqsIhGtQFh7ijTX42vfvwHC6gPNPX0ohx4AngsSqH45ZRsnMVScaMkPougrL+isUf/y6cE05ovYPcN25F0+lM87/zEv3/5ofeOJFXHHZhfjilxZi195DmD93OmRpDA/c9yCyJRNzF7ahq2+E7l37FNIlAyOpLOKxKGZNm4TF82Zg9vz5eN/bLqRfDLoIFEa5dugQ0raE69jIlyooVmzO5/LoHMxgyewJeEfdcnSMZLFp1yHOFAxs3NWB5roEnXnaKh7o6UZjUzOG+vvRPn0a3nn2YmzYN0jXv+8qPPvsC/zsS9tw7RXnYNq0Kbjn1i/go5/9BobG0hxPNOCc8y6g7DPruCm/jQOtU2jfw3fCV1sHlzVcdNZJsEtpBGDBZYalhlkYBfzbe6+g1Z/6CPlUj6VtseKWAMUjlh6pWoBd8mP6lImYPWUins9mIZL1qKQGOBQMQD1i8XWdQgEf19TVYFJ7O+m6H/F4nC3bGs/EMhAIkqpp0BXwxm376c7fPoFrrjgbi+dMRaFsVRO1crxhRiioq6uBT9hwHAPZssHFSg6pwT4owRqEg34ybRuCXRA7iAaD1OCzwVKCWLLreXAdD4qqvjb1D1x1T2yboBPGxlL46vfuwLRpU3DFeadQMhFm05IAB9njMkyrgngkDuk5gG0AQjBJrjb0C4I0TcycNYtueO9F8DxJoXgdV8pFUnWFx0ZH8c3v/QTH3f4VCNeDCR8qZZsDQZs8swATLn70sztw+cUXkMcCezt6wcU0bBaY0NoCxyVSBAH+AOBZf/Xwt+qV+6l39ppf+fFbzfkL3iv6e2aWQe7Nt90t7r/jB6iNRzBlYjN1792O+35zP/t8ft55oAf3P7MJrseovNYgThUjxYPDKTz9/CaEwyGcvmIRePYiLpgW4gf2oGN4jBzHRW0iglntrVg0dxrq4gNQNBU+TeD8BStx2vL5+OEdD6N7JI9I0M89B3ZjwtwlSBcNkF1Cy8RlWLRkCZi28apVJ2DujHZMbUpi/pzpKJUs1E+ei0/c8BEU8mmMDvTRPKuIdzRFqZIGrgtl8HmHUCoV+NRVJ2Dl/Gk0lMkAwQRM4WKyYHAogCnhADzHYl0D2CfgKqFqr4AADMMEGwZ08rDyxBV4/qd3QZ27gMyBHq6YNo6wROiq4FiyDvG6Rmi6DskM23ZgjVsq4mp+PhqPYyydp+7eXlz2lhPRO5RCOTfGxx+3nIRQXm2vIwKMcgkeDEiW6DjYhWNXLEdndz/OufByaKpS5RBiCVcyfvOLH6F9Shvnc1kISGi+MHKjGfR191bdHACCAbBEwK9joKMHH//C9/Gut1+Ks04/ERAe7r3/Wfq3z/wHBwMB4vGmClVR0dPTC1URYFdCELFkrvLEsIQ/EEQgGESxmIddKZGqKPDKeQqHAvyTXzyNzp4stdUGOKx4UDSFyvksQoEAHtvUgc6uPoTDEc4O9VFxqJfzvig0fxBNjlfNfKkqw6iAhR4A7L9E8ZmwGoQ1JLF6tUB8UgyTZ76bejvPlcMDplbXoA12HQKThicefQSZ0WHe39mP/uE0JrU2Yu7UFpRNl+a0N6NcMXGwZxhDmQI8ya/2BpdKZfz2yRe4YSiHcqGAUm/v677Bc5v3o31CI5193FzUJeIcDgXx1LMv4NQTluLj116GX619GHYgjumLlqDfBOrCoJExF2Ypj9nHLGE4BgtSaMbiFSgND6CvswvBRC2+etO3sX9/J45ffgwFmltxzweu4x3bd1L75FaUTBsOC7Bl4YLTV9G3vSRu6WO6OuHxdQ1M7NkoGyaCAR2245IUATCIpWNAgYTtOSDHJJDCJcPA4oWzEPYseJoGU4jqMIrxzrF4ooaCoTBbllnl+XdsOLZZzd4cycFZJvK5HFRNxQVnHA8WGgYGhjmbHqOnN2zjQrEIkhIMkKaqiCbqwFYOvX39mNDaAuG5iIWDYJawLBdBAVaIYHlMrmPCtU0IUmC7jIBOYEVFMKC/SuTF1VsHBw934Z6HnsdHr/sXLJw1Aem+w5xsbIZgSd3dPfRaNPx7MGA+ym0eJwewoIaiEJUyXCMHze+D4m9CbV09ObbFP/jZ3fjKx64g25XsD0VRLGYoVzH4y//5nfFuO4/0QJij8ST2WH5MCEUQ9TGMQhGuYxOqXJ7aGw0y/yOKT4w1YNyyWUOpMwJp1sB2+rlYAEj4yah4HI7i0OEu0gjc1zeERCyMe5/Zhidf2U+NySiIBFqnTMXiWa08linTt3/0Kx7KG+NBk4RQFEBKnHnhWzF16mR033kb9g+MYCRTopF0niumg47eYfwqW8CSmRNw6vL5mDNrKt3/+HP48hc+wenhQaw7NEapRBO0VIprQjHOBWLEnoXWxgQOBqN055134dGnN6BQqqBSMVExbqMFc+fzMZ++ie7+6hoU+55g1e/Hv//kJ/jur35Dnb/9DYtELSZOn0aLFs3Cu7vT6DcYy9oDaI0wF8t51ET8UIMxwHMAEuSYBjE8lCwJIVQwCRiVMpWLJZ42ZRLaW5qwM52GqGukUmqYFSHGMyYeQAqBNDbKBcDzWPhj8KQ37g4xhOehLpnA7KmtKBYLXClVCIpOyTlLkRwehFEqgRQB9sCarsEuZwlOBcFQGGG/jxzThOu5EADYH4Dd2FKlc+k8BM9z2LYteEoQAg4Vc2Nc29yKeG3Dq64WgwHPRblYxltPWoqm1iY4loFAwEdOcYw1wSyEIF99AzyhEnIZRPw6aurqYZQKIKFC1zT09/XBk5IBgus65BkFeJ5EJFoD27bgGRUIpaqrv77rXvzrey5DjCqUHytxAMxPbu3Gxk3bAGYyHQky8kj5Esi4Clb6CBVPwh+OwOf3M1wHQvUFxnX8T1T8IxXbFw/XI52+F4X8ZzC97iWcfHIGt963E7Ga5xGKZLzjTjmHodKda3+Lz37wMvzyvqdgVAwsnTUBm/f1YDhdAADatr8Ll5y5AhNaXLznqovw9R/diYrjklAES89DPOBDQyyI0bxBbznrDO78+R1ob63nhngYPUNpDKQLXCybtONQPxyP8dmPvIs379iH7Zu3IV82UOdXcVGTjl5PQIvVIFfZw3fc/GM8/uzLpPl0dHUP8Je//GWUB/bjM9+6HSXD5p/+6Bo0HXMsjhk5lz9x43ch43Vonjkb511wNu7euB4DmTIuP/tUTG6qxZqufjxmlJm7dSr423jz/kF09gzCskwUiwUwBBuGTVA0vOfys5AI+2BBg0s65/JF7O/Yh8mzZ2PXK9uhtc+ANTIIFgR/NE6RoB+V3AhMl0ioPliVCkJaEOza1eopABSyUCFQsTzYZQMZLcJdhsT0wR6yki2gmjpwZxcURUBTFKgCXCwXIYQfRAyFPNIUAV3V4Lo2nIEeYDyzFApFIRQdVi4NRVFYaDrIqCDiU6FoGoSiQEqGCAThb2zhHZkywvoA6YkGmGULdfUJ6IEgiMAynyVSVHZti97z/vfg+vdcCrOUgYSGQE0zzr7gSt65azdU3QcIDcQeVLgoGQ50zc+KokCQB0VRMDw8zL+6+2H62NVvQTE3SINlh2/+8a+qLapCsGsWULEcBCpFtNRORq44TMn6GEI1Sfg0lcEMmUlFjsbn/OkWv2J7kHI9RtK78fbLXFx6twLbGUXXwatQmxTSss9S/Lr++Pa93jV5KT5w9UW871AXFsybhX+/6VZs398DTVPw0obN6L3yPGT7DmJSawPu+Ok36Yvf/BG2bN8LkMAnP3YtxjIjiPlymLViLiY11aJoOugdTqO1MYmK7SJbrMCTTId6hviV7fuxaPZU7OsaggMfmY4BSw1j+95DdNd7PoZsPsslz4/PfebT/K73fphaJk/Gu9/3dux/5kE8+9JmevD5HRz0CdLKaUxua8WFJy/Gr57ZTvGOTbgavfxoPIqYHqXzz1qFz67fxe+f20rvqq9DxMhysVjBVe/7FAYHh/4AzwPonNNORETzYFqSHQ/oONyBERPIn3Eh5IOPsD1pKsQp58AtFODu3Ql4DKH6Ic0iAIY/FAWrQUgthLr6egQDAcRicXz2+mtgjPXDVQK4ekhHQFdxg9/FzbtGyawYTAx4noRhu8SKnzWfH7KchwjWQgnX8uHOl8gYD5gVeHAdhwBwxXTIcxxW4MK1HSTr2/BE1sPDBwbgOR6UE8+ACoa9dwf6hwYws1YjIQ2QXR6PSTSwGobnSfIM81W3wjQriPk8zjlRahBlkMxC16tFO9e2kM3moMUaIGxGJZuGpwehsx+RcPhVtOkvfv0bXHnxOQj4/Hy4p4yNr2yBICIpJUMLUzgcww5jlD/+8Fb867Qo/r0xyPlSmfyqqlA46tnHn/I5bc/2FtUyvmcYxsDRbpf630IVTp+dBvDZV/392Tcy1u99FGvX2rjplvN4ZPgrOOHUT5mWpf/k52v5Pz7zLpx1zpno7unD4EgaIILrMVQh8L3b78O3P3sdfvnjW3HsCSv4h1+5Hp19eZjlImAV8Myjz+HU007ltqnT0djUiI1PbcDhvhSmTWhAS30NssUKbMdFQCXavms/JjTV8lg6DS0YwYF9e/na6z8HlwV9/CMfwAc/9nm67NILcP7lZ+CEH0zlIVOFkx4mTQictGQWr9u0B5s3bcUlzfXwuzYWzZuGDfv7cccv78Km0RLt39eB9//LZSj6gxixJCKFYWwZLeDMyXFs3dcJx5UIh0JwbAs+RZDlSQ5HIpg1ezaGR8cwu3USw7Ix0tOBhYvmY1mslkb6PFbe/k68eKgTTm8nTpjQRMe//2oQHIym0xyMJKD5AvD5dRQzI/jW596Hxvp6FE0bAX8AAWEhoBKGCybZjsf7BzP4FwLOmTkZEg71EeFLqz+D+XNmsG2UoOl+CNVPtlXhzj1bwVLybT+8GY898STW3vcQli9dwle//Qq01fiQy6RJC8VZV1yUcyNodAQ+dNFpqKxchB/fcS+601kkTjwNHzhtEWqJgFAtq5qCfHqENM9A1Mf0zZu+iHgkCMd14Dke2ic3s6OHsdcxOe5W4POFQULAp+u46u2X0/Kli1EpZKGqOiLRGI8N9gJWDI4n6JRTT+Werk4c6uzCHfc+xp9874X48edvAQFUW1uDppY2SiSiMPNZhOpbSGuJcU3U5mKhAF9zIzyhEz/7KLwVK2txzqWf5Lt+OgSim8H8KkLzjwe3z65TcPLJHkCMGxkgsrH6G1MxOtiJZOKwDCY+rdbU4IHNG/hDaYsU0YnuQ52oS0Qxki1h5sRGntRciyc3bMX6bYewaNmxOLD3APyagGV76O8b4MHhUSycNpEU6YDtEvyBIPZ3j0BVBBQiiga1V4mWGusS2HmwB8QSG3YchJQuz547ly446wR8/qZb8c5/uQBPPvoYPNuAdD1eMHcGD71ykIqZMY7GY4iEg2itjWF3TxYX2B6y+QKGiyZ5nofbn9+PeH09Zp59HkdPOZ2iTg6nt8ZhsYUJDQ1Ij/VjamMUzz3wC1zwjg/iwMHDoNoWtgp5rFy0CA/91/eRGRmEKQUElzF9drXAUhgche2bQMHrPoqPd+3iL77jKlxy7RV4xznLcaijC6q/jhRFYXYtkNTgC0XREitA5TI0xYYmXKRyJvSghpIvjo/XWNgeieLX0Wkc2b0O6zq7KRCK4IoLzkRDwILlVOASwbIdtlyGCw0nL52FZF09Bof7cfdvH8L0adNw7UUr0dt1EELzI+D3U6VSYZ/uQ2C0nxqMPiw84yQ8+vRz3HHoEM6/7AIsb5MoWR4nIgKe7QCex7l8DrNbwjyt7XiKxaIgz0XJsMCWgVJqEAfzfkwLhdCu+JHO5KDpPnzlMx9EzCdhFtMgPcC+UIRDtc104OBBrJrXwB94+810w5dv4a9/87v84EOPYfmKJXjiyafBACZOmox7bvsWUkO9kIqG5qCfvzvTxRIrA1+oEXu3b+EPXnMpkokkPv/pG50dvoCihqKEfAZ/OkgNxDj5ZHc8yKkivT50sw+VMuEba3ZDj87nfNYH3edh6hzl2Rd3cSlf4YG+PpyweDY118WxYt5UREJBzJ/eim9+/6eYteAYMAC/z4+21kbU1dVSbbIGq5bO5Zl1AXZcD9Ga2nHsPBCPhl/lP7dcDwRgNJ3DvU+9QjNntOOyC8+BT9fxnqsux9z2ZqTSY5jRPpEVIViUS5g9awa5RgmH+0axY18nNh8aRsEBbr/jLiy78Fq+6sYf4qYf38eHBsZYSQ9j8orlHPzSdzFxYgsrhTwnNYKPPLZdCxStQ2NNCJ5rYDSTAwHw0ilCuYxAMEhWKQvbyEMlJil86B9JwSiWUfTHeYcj+N257VicPjDOKOGhVCoi5FfYtUwWUAACpQZ7qJhLI5SoRSZfQtGS0H0hGBUDd6YIO0fSWGl2U1hXcNKOZ3Hvl78AyzRZVQXS6THki2UwaShWbJTyaRjFHGLxBAnFB9M0kc9VGamL+QylM2n4wgm2LBPl7AjIs9DTP4wnnn2Rs6YLs1zkUrEIEGGeV0ZYIbBr0b69ezCcSkMKDXo4AVZ9YNtAKlPAtu4RHEjl4Vg2DpUFPT9qoDYcwiODZSRiYViWgYOHDiGXTaNrYIxZMvq7D8K0LZ6/aCmmTpuBzMgA20YVX7Vn7z5c876PgaUkACiVK2A7B7c4iv2HO+CVcjg+qsJVfNg1nEM04sfyWc04bcUM1EyeBJiWKo4Ao/50xf9d94cYoUoQrbFqknfOAl2U8p6oa3SDjQ3lnzz1vJotWSIcibBnmbxo+gTqG8tjKJ1DW2M92DLw07sfp1PPOB0PPb4Otc2tOO30lTh++Xya2j4RjS2tUPQQmurrQQAmNcTRmgzzaJXmgw3Lwb6eESQiIRwzayIqhoWVyxYA0oVtFFlXVR7oH8Qpx81DPl/AgcP96BrJYmgsh4uv/hjOfc/n8YNfP4iewVFkcwU+3NGNfDYPz/OgRaOQTRP4fbPbsCzVgRN1E260HnosAeFZqAz3oT4ahhKIIm0Q8oaFgCqq3Jdg1NQk4A9FoSqESiEDv/BQE43it1YCn8sF8VzfGLblPN7dO8xghq7r8JihB2MwTJvK2VEa7emF6zFr5EEyo75tMhRVw9hoFr+2ovAsA6eoeQz46vHU3ffhqU99BGzbYH8AuqaCSYHrSnQePohD+/agUDIR8PvgGCU2TAOe5CP1AwqFI9B8ASoX8sSuA8djWLaDhx55Ao5t07SWBpZCg+LzAwzMDjD6+0awY18H7z3YSUNDQ2DPhQoJuDZsy4BrVIBIEn6/H52WSh/s8ng/+3BXdxrzGqKIxyJwXUk+Xwh+f5Bt18XgaBqeJ1ETCZFnZJHLZuEPRFCbrAVA8PxB9PT0vsphyp4H09NQk0hi1JE80ttNd/TlcOmGFLamykhEojBdYCyTq5J9aRqErql/vuIfoRN8ZGsdbnusDeVgBdd/2AYzcGjPFFnb2E2R6P6wtB8abZ728C2/eVQmm1rUhtoaGfarciiVhW2aeHH7AaqridHaex6AHkng9DNP5Z6uLvZcCzNmTkVdYyMlElG4VgVTJjWjqbEeLTURdA1l0DU4BkUQMTPa6msQC/uxYMZEOLaN2poEXLPCqdQg5s2YiNvueBibDw3RC5t30rKzr6LP3nQrRjIF9A8MwjKNcXAgMQliRYgq+zARXM1HmiIoVN9IS2qCsIRAOBREengUhwbGcM7cyRCFMbgSGBkeIikZWqIGolrjgV8FVzJDGE3nYVgORkdTSA0MYEfvIB7ZsB1sGthePwOuHgYAxIJ+VoiRTo2QTh7GLI9/NWCxp4fgCT8cqwKZ7kPKdPGh0SBUTcepcpR9rdP4jv96GDt//H0orZMQTiYB24aiqIgFVIyNDEHzhzGayREUnSLRKGm6n4q5DMhzEAj4abxiDCkliF14rgvXAz/+3CZYto0Tj1sCVdMRi4QR8FfdzHAoSMVcBgNjaSxZNJcbE3FSFB2ebVAqNUalig2ySjzcdYC/9exW/lZWw96iiy49il0Fm2pGDpJh2jRO947h/l5kBnuR6u1EqVim4ZEUlfJ5KmRGMTbYC1UTBDApRgX6spVAIglNiGomrVTgPQe6+Bt78+g1mFNFCzGNcULAwEguD0W6GBsdgKYIjJOx/gWV2/FBz9C189DU3IN3n9WH1R8WuPFGINDyGOobz7RUdcdoIPDzZY2TOu/55HvPT0ZCXztr6fxgybAwmsph/8AY0oUyNFVFa20E3//FffS1z30AO15+HrbrIlcyEYzXsx4IwDSK0FWBU088Fr998DGwUOFJRk0kgEzRgOt5UBUffL4AKpUybdi8E+WKydd+8ls4cKgHA8Nj/HpOoPGhEkeYFqqjpiCZSVaLPtX3aToTQHWooCszjN2pHkyORbmUz2DOzHYazeZhVYpI1NSgr3+QEU3AqauFzFQbO2pq62A6EtF4DauaDsPNIkfAZe4gmuc04O7kdEwNa0hZDgFAxnDp4JCBkYwExvK4tyDgliz84qEXoYVC8DsWKuEofpFhxDUdgUI31qoK+h/dgTvvvJvDdfWQLFGWIFnfDNcz8ci6TRBCkqJkUSo4GNnegQ27e1CplOG4DP/2Xry8aQtAhN27d2PtEy9XMUPSgWM72Ll3P1YsPQZ7BwqcGRvD7qEN6Ovth0Kgl3fsQ3NDEm1TJqJrxIBRLiIWq5CUgFEpwR/ww6f5YDOwvLEW387Z0BvrycmMcU+yBl2OAV1VATBKlodQNEGt0+KAdDiVGqV4UoPleugdTNPkSRM5GksyAiGyFy2Do2kQ/gB8AvAUDZFwHLv378fM3mGcteA8ZGMBvnLiJKLsCD/93EYKaoTTTzu+SitoVMCQpT8MRfhz5MgN8F/PzEYwcCIc94fYu/2TsL2NDQ/+bEtq9+6yrG/7t9ZJLf95SshzTnnLaeo3f/QL7DzUBwC0atF07OwcxF23fY3rdRO1Ta0oFfOIxOIshALHdok8BwP9YzjjnZ9A0TChCgW18SDG8hUIIsRCfgqFQ0hl8rAcF47jvqrsyjjPfhUEKCA9j0kQeZ7E71cWqbphBORb2zEzGcMvbvo0lQXxBC4iV7a4ob6WHAi2WUehVCaSEl/+zk9xX2cKmlmCd3APZKIOZ8yfTnOPWYj06CgyuQJblo18PgtZMVCpbaS+uomoef5RLkimbGoMvmgMqufCMUyYqg5oGquqAjd3VBCmBYDWCdB6D8M5CmUYisXgi0RRjtfBlkxC10HD/fCGB47utuDfmy4CAJpO5NgQ4Qi8UvFPGaVDis/HrOmQpeLrOIgBQNN0AsCCGJqqoqIFoCTrEayJU6FlCuTEqajp3IPYthd5JJuH4XiYOrWdQj4NiqLCpwpWBCEQChEJhf0+HcnaJAYOHqbHSxKqokju6yKlrpH0gW5QMMg3ffxfMXvWZASER5LAMMrwCeJHN+zg3zy8js48fj5dd/X5+NAXfuI9lPL00KHtV5az2TvGDb3752B1Xl/YYhZw3W7Yzlyoyi1omjAJZuXDI4sXL8LOnUb0/Eus/mBM/GLnVi18oJ+/9pkP4oavfE+CSUTDIWTzJfz63ifp259/L7LZDEfiSRAp5FhleK7DlWwOs2ZNo3+54FT86I6H4ddVxEIBhEMBHOodpdFcCci9dogVpeqyeJ6HoxT8CBcWwWMomg4B4Phli6i5No7BVBZr/u09uP3O+2CkR2htToeTz/DTL+/k7Ogg2YbNBzu6yTAqyBdKlM8XUcjnUSoUYUeioFVnAx37QADEnAXy8W1b6PF1LxyhAH1N0UgFgoNATQ/yw6PkiyeghCIwigUEwhEgnoBPSnAsAQ9E/nCUFaMMadsQrg0vkQAbjRQyK6xYBqRQIDQNVl0znECY8dLTHidqhTz5LVT70K+h6TqVJdhRNCKWrHnVKeQOKQhKB8XaJvYqBmk+HapdgaP6QOPuHpEA2xZB15lYAtEEzEKBybXhgyRP01hqerWcq+pgliAQQ1XBjgPLc6FWivAsAwWrAmSyEKqK3EP3cDGWgKwY8CXr6PDBQ9WmltcfztcfwmQDaMESdp95WBUNzR6rKmuxOFmOg49+8nOIJWrg8/sQj4QQikQRCvkR0H00d+4cOFoE9zz5EsZGhoF4O3OhkB/fEv5zQWqvz+9XJyGWAdwF4C787Nk4TPtrKJVKAGTR4yX+/q6fuBdcdsIPNm2cMfrwi/zJ667UXt60WW4/0MsBn4YHHlvH17/7IiSCVcusKaBsscCRcATC54f0HFx35Xm468FnUDKqNBZz2ltpYDR3ZEDEq8rlefJVhY8EgzBdF8lEjJYtWcRbtu7Ap//t/VgwvRU3fv0W/OimT5Mx0sOf//5/YUJYolzIUjGThWhchK7OIn36hs/wG3GRi0gUCgEilwXv2kReLAkmksquLRqddSFrzzwkhe6Dp/ugApCeC880iDUdnEhCLxchbBM2iLVACDKaYE/XSU6aBnJdUCHHLgCp+yRXykAoDKkqLFomwPEHqpVc04AsFuD6AsybnveRogDZMZdyaVk47jTyH9jJXjgGqDq7oCojl1DYVjSSjgmp+eAe3i9l22RwUxtJ3UdwHHhHWIaB6twtQVXO0j3bIZL1cEiAgyEglgApClj3QWEJadsgliCjAqqUq8G+PwTf6CBbE9uBmjryTWqHG4mDD+9jqq1HqKGJPccBM7PKDE/RWHVtEoLApQI54RiciVOlt+4xTVe0LR5zPQOtSmrIYyjkQWCsYkKOZbiP5Rt5L4yZ84US86jieR3jsOrXPIO/aljo6tUCH/ygwNvPNfDo2hz27PFQRC2iiSnuLV/7hDz+1DZl6owT9shg6aVHnzxoul58uGdA1SwDY4UyWiZOwknL56NUqcCn60ilxlBf3wDT8TDU30NT2ttREw/hyee2wHY8WjKzDbYrkc6XMKmpFnWxEJLREN7x9ktx7qnHIZ6sx89/cTMG9+/DCcctpe986l1Yt3Er3v+OixFy8lj76HqsmDeFdu/ZS489t43mT23DYy9up3DYj/Tu3Vw+6Tz4UoOYQBaC0Rg8VYMaS0CLxqGCIYJhwB+A4vNDKxfJicWJc1mJUuE2Hh6YKc+6WCGw59Y1wY0lyEskgbYphElTmWfMIa+hlZ0Z8yBbJhIPDwgZTyh07EqB+iZB5RLzwmWKbJskaKBHYVVVpKoobFkKPKmw4yhepazIUlHxKmWF9u9UhfSyKvBjSbQIXQd97vylZE2bq7i1jUI2NAlZ1yjsmjrhBEIK1zcKl0nI7S8LrpQVLuYVl4SQxYLnVkrSKxaErJThGWV4xTzcYh5yoAcyn4HnuHAdB55pwMsXyC1XyEuNkpvOwMvl4ZbKcItlOMODcMbxQJ6igFonk9R9cFMjkHu2QQpSZWObcCJxIWtqhdfQrDjRGkXWNyhuY6tix2oUOxwTnj8g5EvPKIKoKyToHTaJ06ixtcHz+R0RT0BJ1kulrkGKcIS1QIA0IgpDcpAlBXQFfo+Zl62UaGjW6LnHbpDMD4Bfowj/8y3+GzCtgZlw4zoFRC4+941joQceBTPwqa860qxAjQTHht969ceHgY9hRflMZdNzjiwUlIee2YhrLjmJjfwogoEJCARDqJgOCSLu7OrimkSCrn7bhVROp/HVW9ZiV8cgPNumxmScJzTV0sJpbXywaxDXvO0c5EZHedf+bvKIyc6PcnepnfdnbQz392Pfvn2QhTH0DIyiayjDAyMZGs4U0DkwQtv3d2H21BbW7TLw21/Be+/HMHzXj0kGw2B/kLm+Cey6kLE4k8dSQgqSLMi1mQ7tYzbKmnfWhY8qzz5Spifv/4gzbTYw1A9pGUwgCekxMQO6n3l0UGEAVCk77NgupUdtaJomUiM2lp4YxcNrM7DMsjfUlxr3RV2qjl0uA/AAWOM/k4LICinKDwqu+4omsM1jfAUP3CnHLZ8LQBFVwyYJKAFQGNAlAIXoPlkuTeDy4akAZmtVFgTbY8b4Z+BTBBRNhWhoRAAufMSoC6mYnSC4Xgl6LIKgdEn4fRhNF7g5rGJPJkbbDqc4lR6BBEgJRYBchtl1gBlzJeUyQ3xoTwFGxWIhfCzlCBHVM7MjAQVChEgoGlwnSLp+gCZM+bf84f1byM1lxeF9wm6d6OdACKSq1eHTRKBQFOTa4HzGU/JZiXRKGpNnAuGIjx6++wsu0dfB/Dql/+sV/2gXiNnDGgCKmIqU8zSICF/98V74Aw6XinFRzk9DIiF59rEsFy4FbVzPW+++XXZ19FFjQ5QyRQeSNGhkw3IqNNA/ysFgB86ePIMvvfpqdGfL2L55O6ZMaMTuw/3Ytq+bNXaxu3MI27buQmdnBz373Ev4cejfkDY8KAd3w8usoF3do9i3dz/qY34eTOWwt6MfmzftBYPwyHOvwO/zgVmgQhoilQwKd98G96NfgDIyBA6FwDs2jw9hO6CSUQFZJqNSdqSqKYqmecrCY9mbs/g7Xsl4u3jhsRwbxiqqawjThPaZtPmFkHAchm2znLsIPHnqF3nnludUIdJC17NomCCsprYFaJ5UkvGau7X6lndj4pRR757bN/CRvPXvjrEZ79/zmFGouiaKI3F7FHiAJkxglpK00ATH9ZeVkGUpxUgLgnFhJm2bhvpKish3y3Q6XQQIWHyMJnbtOteT8kN6JHpyIBQCV8q2YpnQNEXR/H64wSCE3w+9NglNF7CjCp9da6N15lTMnNaCXKQGNaEoMkM9iJVzXNq5C9/ZlsEdG7o5NzpIor6R5A1fZk4kSeazKqR0EA6/AqGm4Vo72TEex1jRQalch0M78/FH75RmbW3YmDEjKx96qAJA6MzXuJlUOzKpBIBmCbQJoJlVtUFG4s0UDtdZ0UQM8aRGLZOBsWHQ+kf/wyNaPQ5T8P66ntv/zuUhkvjJ/WuQGhrFd99n4coPRdE+81Kx/WVNGkaMw8EKNH+SCnnCK88JNVEDZ+JU7cGnNvInPvpu2XnwALNdJkONIV+2kKt4WP/KTp4xfSoF61pw2dXvwuTor/Dy3g4+47g5tOvwECZOmoCdXSO0fuMWdkwT0UiIHnpmA0ZzJbRGa+mxZ15EPBZFtuLx1u1bEA35uVwukS8Y5KsvPIUaJk1ngQewYM5MFJ94CSVNQaW3k7B3B+TPv8/y3R+Gev+vOei6SllRuuT8pfcQcyefcOpV8AdXyHwGDGKwbMXyEy6ULz7+EXz9J1dyOOKIbZu+i+YJEdq6wWHLhFx6gsbLVu7Gey96yrnptulQIfHRq7vxb/8+5m18oYFC4SE72rgJs+eYWCurcJHX3FZ6Qz+2uqmiAGTwai9Df3V+EwBgP4oARl7/uWrnypYtjgf8FsBvzWzmfLtS/qQ/kVwRSCRgG6ZtZtOkWY7wapIoWBIllzE2ksLggIJ4935cNJLGyuWzyLFNvGAmeF82ws3HLaZYSwe+Ne1F/HB7EZt37YAc/HeIM84nLF7RyMFQIxxnARLJKrPcWPpEmHYfYsFa3PHD7iwAfOZmHw694Iw/r7SAbhB1Hz3gzWOuxiTZMYWzYwkd3fUe0MLAbAAVj+jH45be+0Mxm/I3Ufo1ayR+/vB0qlR+g76eH2HjuoNYcY2EltvFgeCwqJTX8lc++ROce3mYOg6cxNGYJaJxV/Z0fbvJNSZdePqK2O6tm6SqaVTb1Ia+3kG8snUPhoZTKJsWrVo8D/5wDWpiASTCOrmSMWtyI5YunIG3rFyM8y69CDpcXHHuSpo8cxaCbNI7rrwEE6bPxaSkxldddRki4TDaanQ69aSVCCgSfb39KBayMMolqGC4roO2xgRG0gVU4nWUGO4gfeGxNCE/6DXEw2pR899q9XZ/kgd69uGE06aISuV42T4jj5GBazBrQQrReACP3vMwgskMUkMuT2ifjbqGSVzICTljLvOEKdthmh0Y7toDUjz09dqoCdv40bcMzFtcTxOnnoNn1v4A999drG74mt/NeLzR6+gU7Z/6kkd95ogO7GfPu80pFfcYptnENXWT9YYmhUp5V6RTUMtFciwHZjiOvAtUyib2DBsY7hnEMcECrUiApk1oxP1iKtqSAbxnCmFg5jJ6Yfoqnr93PYY2vEzU0CRF+0yJ4QEDUr4ITf0OelJPYPU1o3j7v8ZxwxevxLmXD+OaTUOY0gfs3SuPKrQKMCtgFuMK/dqzEFU8IVJMopNJvMxEW8fT7m+Yrv3rFX/9OgBrgONPUNDb3Y89L96Lzk4XWx6SeOL+ETxx/3p+6enNuOW+ZUJX5/JA50fRPMlPhbyff/btS03bXnzZW0+ZJ9hzD3f1Um0ygWfXv4xDXT2Y2NaETC6HUCBAEydPRrSuDlMaowj4A2hvnwJiRjIRRXNjI8YGejGhuRYBhREP+TGhtZ56Dh3gBx96HMvmTcLo6Ch27z2Evq7D2HWgE+FgAGaphKb6BCSAeCSIsVwFjmlirKaVjguaKDVOwHG6zZpdEXsbZ4zyD3+zE+1TJ6Jl0ulc3zwC230/vv7ZR3DsCXug6/MR/ZencFxrHWI1M9DV9T1o4nmev/QtWLj8EXzobWehpeYQnn66gJ2by9i9pYJjjyXs3cs4+eSYCMXP4fvuvH08Y/Y/KXyULkgQ7WXH+ZmbTe93jcpUNRJr0UJhxfM8l4p5OJ5HlVAc+Ugte6qGTT0F6ujNwMlkqBYFmuMN02G1Af9pT8W8fC8yc5dj5bQaWlbswc57H4R9YJ/AytNsdda8a+Rpc9fi6o8A993uIeNcj7bJX4ZR2o6fX7Ydl35fQX2luj6vHXJ51Itfd+CPHIjq4aDf9en/Dq7OeIrzhg+MAvjO790GNcs0vFBykUh8S2bTAt/5yhp865fbZTFXYGZBivLIlr29V85ujtBzG3dACIGxdAaRYBCKIPgCfrz40kbWVcLcZUtJj9dh8iTGyFgGM+fOh1UpoHvfbixeNA+2Y0MLhLh54kSqrW/kupohfOr692BkrIBtO/dB03XowTBCQRP1tXF2PA/MjOde2Ulz29sQDgVRcSXiuWGuCftpYiKMJc0LxPZUv4dFyy4E0cloniRJ9ye5VLgb2zfuw+rVOip2GgF3GEsKQfz2l11Yv/4wcKnA6tmPwUuO0OjgNP7lIyEcfjmLj61O4ptr0uNV8era2YoHycYf26y/s3jjQcWRA3CXWyzcky8WLqtEItcHauuPVeM18OXStq9zLzmhKGUicWjBAD+UIdp9UPAxZoFawiXWl7fhxLiNGbOm4VrVIpo3FZfVLMYxs+roV892eus/94GItersL7UwXzVA1I93AXhu683o6diLnpF7AQB7U4xEQvwh//wNDi7/OQ8r/mbLdjcruOUW7XV+6Jo1Eh8+28bayzyUStfBsN+D1asFPK9ATW3Tmx98aTqk/M0Pb7vjcCQa0cMBv7z/4fWUyxfBzCgUS/Bch3KlMq1b/xyN9A+RPxihZEMzGhrrAaeEQMCHbL4E0zBQsgnZTIos00DHvj2sqQp6hkbx8stbMH1qO8KRMIQAopEAj+UKIMl4aesB7O4YQtfQGEzHRrpQQVwDGptqUdvciJaGJJpr41BVDVBEggr5JDIpF3WNw2ib4gcmCQTrHRSH1qK/bGP9ehdfvbUFXzhuKpZfnhS7tyXRfdiCKdTx7ZG/u2l+4Xjs82X/lxX/6APA4wfABdEdTrG4otDVcXVhdHSvGYnrVNeoqWbF09Ij7KXHwOEID5Zd7OnN8uhgFk27nsalfY9jIQ3RPDGIZ7pNOK2zcdV5x+LXHztFfGlpxInd/8uTBqbMuU984/Z3iRe6rsba+y2cNP0OtDQswzP7O3DVlBW49RZ33K35m4vyN/tNa9cwHnpI/oGUZ/Xf++8YxWO/GcX69YyLrjxBlIovF17Y8Qrtet7q7Oo77JJ+5XvffokcHuj18vmCCPh1VCwbfl0jycS2B1KI0TpxAmmBIPwaIIhZ9UWpob6Ge/qGKJ/L0oZXttOBzgH4haS6uiS27TmEgE9HsVjE6MgohKZDui4OdA2Q53l0oDdFtbEwnXX8HAyMZuFYNsdPPZ1mRTWgbTqOTWosK0WxsaSMlqct/K4geT/PWfhVfPfnP8NxEy1MiHpIXengCyvzGDFU3D9J4rQJABkm3n3uKJ92QQHJmptw/duGcNJJhK+uqRxVfKuO6lx6SsyrSa7CUw/c90cmdP9Pu0B0lAu0Q5rGz6xsZkgyz/TFE3VC9ylKKe9QPqs4JJC1POwqAn0DOWwdtDDFSSHilvF93yK40ek4EGpGU0zDye1+On5ywiv19rceeP7l83mgpw03f/NuuukLZZx58SQE/JNBvl/h1/VF3Hhj1ZVZv57/lg/317s6R2AMj+84G7bVh7ceu/vVn/2u29PcrOC66xx4suQJbMbP15i8apUqnn/+0e/c+usPa4r4zhXnnYW9e/ZzJBK017+4GaqiKYqioFiu8O69hzCpfTKmTJ0MzyghnSnD9fJs2w4279iLe5/YiM6+YdiOi5s++z40M6OlNo4dB7og2EMwFIDrOFAUQZGADyXTxrz2ZprU1gApJc2f0sixWBTbu7pQP6cGZiKJeGAMU6dNoMYHdxdH9u27a4o60nX4/mc8rJoVxHXXZV9bAwA/GJuFrzUM4IbLRrEa1QBssPdpPJQaPGpNXgu6Vq8mrFnDZjIZJV1L4B9P+HdcIAPA941s9ldGPv8hf2399f5kQ61mVTyRGmI3GCIlHEOXP8EHRoHsiykS2Qbsbknjp8UCltWoaPd5QLQd3tw68ck5M5229T3y1he2L6KG0A8rqy75Hq4+6xly7Ne0/O8U8/z1in/j+EZq+hUg9WEAu19FdP4e9yYDuA4oFSfA9Kp/e906TxIpgui73/jhLw9teGXbB6dNblm58rjF0ZkzpyOXyXrdvQNOOBwUhWJZjA6PYN6COShLhh4E8kOD2PjKVnT1DmB4LIfhdIEBYNOOgyhmMti6cx/7NJWCAR1+nx9l02bPc6khGUUsGgIJwT5dBYQCWCbqmhtpSt7i+mScnunqRmlmjGZPa5etNd1tO1znnIGmmXlEphhQFQt3P5ODoiu49cGngLcaqOWdGBlRqsq9GsAaRqyughNcPsqS/57l0rIZ4WmawgDeiOT0H8QFOnID5CHll8zR4V9ahvFlJZ64LBIIkirZdVPDqlUuktnazk9prQBNhGJWcMrIKziuvQH7/Ak0TI/CUerwhUqTmHlqv4itqJO5p564cO7Td1ywX1E/726w/pOWqQ57noJ7Ns5FyH8czlr4Q6xmgTV/m4PwP3uvHrF6X7/tF7ArX8Bn/vXwUZZQCCHk+NC3iQBOnTtz8qXHLZpzakB4WqlUQsinWjOmTqQrrrxEcVgDweXc2Cg8x8XA0Cg9vWEnfn7Pk5Cui0vPXA4hHWTyFdTWxgHpQlUVaGAIAMP5CmprwvDpGmzHATNBJYBUDWPZPLe3tWDamRfT7JoQGpHHlV/9BT8456wOfebsV2zL7EcwHICqdQHUh4tW3Icbb1SwZs3vd/R/4bvzsOu5vVi79o2DtMWLNQSDjXj++b7X3Qj/uCIAKCByIATwoc/8QNn00vv9PYfh11RXN0tUCUThRONwwjG4wTDqEyFc5M9gVmMESNbgnPlT0TSlAb/qctGVdvGr4Aw5ef86su/+tbprT+9LZcv4KBFeie7IJfKHdk3AxSfuBDNw442E5rcquG6J879r8X8XrvzfWasjVq/vwL9j0D/4O++XUkqFV69m5Ytf7GHm23bv77pt9/6ueZOa6y8qV8wrF89smzZ9Rjtc13U8z+bRwX4xOjKCSsUmy2OEFAsffud5KJQMCpDL23cfQjQaQiwSgGE6rLBLeT2OfLmMhqDLiqKQYdkgcBXCTArYsRHWBfnCESyp8SHs8+AaAinyC0yZHpOuDahaP3LZ7Xhq+2asXWNj9WrxhoGpN7bvv1V6ANiyxQHQ95dkJ/6XpJpSvOQSBWvXAotP+Q/vhDN6yw/cNdfav/NtyT0vu0HXRVnzwa4YpLa00cioS3eVcjw149HKqcCzQ0/h9HktuHb58cD0BKZ1D4h3z7uYf1jn2Hvuf/y4X+4Ye77U3/fD/Pz4FwDsABFApOCXj4SgZhsBHPwd91EcZci9P7aO9A9sUcTq1avlF7/4xSO3QEgT4rLFC2a+9+xTjl1+wjHTURsN4tl1L9sl06ThVFZUDAemaaF9UgsKhkv5QoEDfgUNyRgKJZN9roV9iJL0BXiFv4Ky55FjVynmJBNIKAAxLNNEXX093n/NO+GPxNC1Y7tcfu9uzTj9km9wenCrjCbfCp9/HSrl++D3L4AvsA2XrUyNV1v5r7oN/77yt75NBFavBtasIVz+/maccrqOuoavoevwhdqPvw4VDPj8cElYgbFhRWmZQNm6NujZMZyqpXHOvCSZiTYcP6sJU1pb+cL+ZrBPoc+YG70Dh4fFrS/0KiObNw8ahdzXr3bl924lcsaRxeJ3AnB5ZNbTUY/4dy5g/aXV3v8+SmcAcv369czMYhWg9ACWZN7eP5z66boN25/bua9LTRXtCfFETcgsl5SK6cqwpriapgKKQtl8AfGwD6qqoVA2EdIVKgRi1OQV0apYZJBCkGBVVaBpPpi2R67jAMxwJWBbFkOoNG/JMfLGNd90X4pOUbSFxxx2S+aTqGtKIbvvbmRKjIrVg4EtherzrPlrAH9/L0X/+8pJJxHWr5d47ydaUVf3HFxnk1i04n6vtvHH8o5bnmcpZ3G8plbzPOZC1tXyYxQgSQO+GhwYsxHIjdJorgKXAWmW6ax5M/B9bzK9r8Xgi2syjozUJcZc/cwnWT8H5VIR4AMQomrRiY6+IS/1KXQdMx/DwEFUgXn0f83iv9F3FUTkERHGb4E2nyrOXzKn/W2+lsnLW2bMEEvUPMrlkiyZlj2WKwqfrhMpgjzTpIesBJ1aR9wiLJQcj1US0BTBkplsCdimSQAjHg2jWDZY01SeNqFNu+GFfhTPuxJobtnIl59yPACJS++uGo21l3n/IGvD/wMW/g//7SNWeO1ztyISS+HshZ+q3gcCkLJO0XyfVWqS70uS6yPHsa1gBE5tg2BNpyY2MbWpho5pUnn7xAV0eauKA0YIDzcswS11PVg08KJ8ZOug/P7Oin6oO4VcT/cOp2zeZQP320C/CsyArt9UU5s8WYnE4NkWykP9HWXTWQVg8CiIxv9ZxX/dTXXppZfi3nvv8Y7quFqk1jWdcfKMlvMn1sUXtyQjus+nAkTIl0oee1IiEOJyLstEOod9Arpfo1zJEJ7neIoQqImFRN4wFcuwZSwc4GImr9234cBL/e9bc7dYeMz7ODWylq+7aDWYgdXPqlhzkvcXuzb/bHLzzT5o7UF84NwsbtmsIdEpcdllBCJ3/GAsVH2+z8Yj4UtUvx/CMEw3GFaNponkKQJ+vx/2/KV0fjSPGyZJfEudjZcxAafow/zpxiwGhkty9QHwur6Crm55CWpm1LIK+ZRbKTfW1Ner8bZmm+rqMZy33NhwT7Cvo/Mn7LrXjns13j+L4h/9/RUiqvaxvQbhnZ2Mhk6e2tJwUjgSXhjyKW01sYgvoglIRWCMdSRggl0HinTZ0XUCA47twEeem6m4as9YxdvVOEsxVpxxNd34gZ/zBRckcd99WQCMB7c1Y/OhFNZcZr+p8ePyvbvD0DAZ112263dummrgSeSNH4Bz/YHAV0Lx+FxdVdkxTcdN1CpmOAqzbRo1xgJ8lnUYqG/CL6a8BbGmZsy2c1jc4McszqD/wH5Z6TrEu/cNaL29wzQ8MOJF26d64RnTldaIjq0do8yZMWF0dXQb+dwsENl/CLBG/0RLL6op0eohkPLV5/QDmACgEUBNxKclAprQXRI+e+L0ZTRx6smxLevWqkR6UWit+aYp57rlyu0oGLfg+z/X62Khral7b3Hwne/YIGL87Nk4GqIfxMsP3PQH05dvyhu5V0eyLh6AIICP+BI1n4qEghHNMi1TqEp50jShCIWtUBQBv4/MOUtR0xDH6lAvv6Q1AzOOwRwnSw2b7kGgr4v//a4tnFWDdN27zqUnjSiGB0fYPbifUcirnB0bGRnLzCaiDP+TK/7vHYJLL72U7/nNb7wjEdDvN3VwEC8PzcLy5i3j/xfis1/vE4mai7wbrnmZX79O1cWrcpW86d785Zmpo12POcLv/3osGj3LB+ZCrNbx/AHFR0CpoY20SBizS33Inn0ln1vrYkiN0YxSCu7erVxnpemGX7+CL934IXz0itNxz4ub8aHvPMDqyACLYFh1Ovd35vLFOSAy/5DFF/9krs/ReWZ37dq1nmQmySy4WnJXxmsX1RdRBcubt6xaBXXVKqggYmmaO9yO/TkGFKx+Vj3KgsnxTMKbSv/GdZo/ZW2OVIBVEO2Rpnl2dnT0umzFyPkrRT2SHnY5l2HfQBc7pTJGh3Po3rqD/mtzPy1+7i4cl9nFS+skfemulzChvQ17uke4cmArv/L4E1yTG0bYKspyocAlyzkAwBwHuf3RcZ//jJv6hqwJ1V5h0Po15L5qrXz+AZBpAvCw5qR/tCoq/ZPsEQM4Gnl5q1UqrXNM80fxROLkgOe5hmlID0IpCAW+g7sxQTWwzS9576F+bNrThSJ8fM2px8KRjIu/9lvu37WXiqwg09fP0bo6Mm3z4aOMu/xjiv/PvNhvZKFe/2yxeDdGqfzP7Qn+Q93MR/TwoHTdUzOp1KcC0dgXgqGwpo8NOq6qCc0yqF8VXBYeyDCo19agt7QhXSzj4mMm4fYn0iSkinx/H8fq6jXbdYtS4rfjRS35Rr7wn3I6//8RVUlC8fR/IAv//8NeuK/qItFXjEL+zEI+O6gSNL9Zdn0jA0zlEgrpHDqHUuxraERcA4xyGQ88swnc0wF7bASqoni63yesXHYtgMFXm2r+AsX//8XkVd2cSy9VqFw6HcJKAqjCht+U/1nrz6yC6BmnUlmRymSfc0IxH3x+z02PIZ1KkQhFSAbDHG2bgN0jRTyy6RCEYcAwbU7U1irlbLbkMX8J/5CQhX9U2buXUVN7CHlnN/Zusv/WzQ9/A4v//8sBUAFkWcq7jFLxmEBD00w2K54rpQjWN8JN1qOQzsIqluGODCFfLiMai3pQNb2YzX4JwP040kDz5sK+Kf/H5Eja069o2jOqoiwPxmKuU9ckRKUMEKCYBorDQxBCeLHGJj09OLBDet4yoEro9t9ZfPHm+v6OXHrpm7fgP4Z4ADQQmZ7jfF+NxEjTfVLNjIFVDaplwcmkAZZeOBRU86nRvPS8K1Flm/uj8dBfg8f/e2R7/vczSH8MO/+m/E8Kj3ekqVowyF6pAGGZUColsOuAWbqJeFwvVQzPNs1LAOzBG2Bz/paKz3+XB31T3pSj/X0hGMA2M5+j0JRpCucyjloqkqKppAC+fKFYsC3rHQCewlH893+KH/WmvCn/uBa/6o4Pe6Yp2HVO1jVNJemqhmEq+WJ+neu4FwF44U+19G8Gt2/K/yU54gKfStWXJYGXADz5O4Hwm/Km/BMq/x/mHBJ/6Ul6U96U/yuiHKWzrwEH/wL5f9utW/R4WNgPAAAAAElFTkSuQmCC" alt="I\'m Adhem"><div class="adhem-loader-label">LOADING<span class="adhem-loader-dots">...</span></div><div class="adhem-loader-track" role="progressbar" aria-label="Page loading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><div class="adhem-loader-percent" aria-live="polite">0%</div></div>';
      document.body.appendChild(loader);
      let finished = false;
      let progress = 0;
      const bar = loader.querySelector('.adhem-loader-track i');
      const track = loader.querySelector('.adhem-loader-track');
      const percent = loader.querySelector('.adhem-loader-percent');
      const startedAt = Date.now();
      const setProgress = value => {
        progress = Math.max(progress, Math.min(100, Math.round(value)));
        if (bar) bar.style.width = progress + '%';
        if (percent) percent.textContent = progress + '%';
        if (track) track.setAttribute('aria-valuenow', String(progress));
      };
      requestAnimationFrame(() => loader.classList.add('is-visible'));
      // Estimate progress from resources that actually finish loading.
      const resources = performance.getEntriesByType('resource');
      const pending = new Set(resources.filter(item => item.responseEnd === 0).map(item => item.name));
      const total = Math.max(1, resources.length + pending.size);
      const updateFromResources = () => {
        const done = performance.getEntriesByType('resource').filter(item => item.responseEnd > 0).length;
        setProgress(Math.min(92, 8 + Math.round((done / total) * 84)));
      };
      updateFromResources();
      const onResource = event => {
        if (event && event.target && event.target !== window) updateFromResources();
      };
      document.addEventListener('load', onResource, true);
      document.addEventListener('error', onResource, true);
      const hide = () => {
        if (finished) return;
        finished = true;
        setProgress(100);
        document.removeEventListener('load', onResource, true);
        document.removeEventListener('error', onResource, true);
        // Keep the branded loader visible for up to 3 seconds, but never delay a ready page.
        const remaining = Math.max(0, 3000 - (Date.now() - startedAt));
        window.setTimeout(() => {
          loader.classList.add('is-hidden');
          window.setTimeout(() => loader.remove(), 320);
        }, remaining);
      };
      if (document.readyState === 'complete') {
        hide();
      } else {
        window.addEventListener('load', hide, { once: true });
      }
      // Fail safe if the browser never emits load.
      window.setTimeout(hide, 12000);
    };
    if (document.body) show();
    else document.addEventListener('DOMContentLoaded', show, { once: true });
  }

  if (window.location.pathname === '/' || window.location.pathname === '/index.html') installPageLoader();
  // Remove stray escaped-newline text nodes before the shared header.
  function cleanupStrayBodyText() {
    if (!document.body) return;
    document.body.childNodes.forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const value = node.nodeValue || '';
      if (value.includes('\\n')) node.remove();
    });
  }

  if (document.body) cleanupStrayBodyText();
  else document.addEventListener('DOMContentLoaded', cleanupStrayBodyText, { once: true });

  function injectAccountRewards() {
    /* Shared site chrome: identical sidebar and safe header flow on every page. */
    if (!document.getElementById('adhemSharedChromeStyle')) {
      const sharedStyle = document.createElement('style');
      sharedStyle.id = 'adhemSharedChromeStyle';
      sharedStyle.textContent = `
        .sidebar{position:fixed!important;top:0!important;left:0!important;height:100vh!important;width:200px!important;z-index:50!important;background:rgba(5,7,10,.85)!important;backdrop-filter:blur(6px)!important;border-right:1px solid rgba(17,217,247,.14)!important;display:flex!important;flex-direction:column!important;padding:22px 12px!important;gap:2px!important;overflow-y:auto!important}
        .sidebar-brand{display:flex!important;align-items:center!important;justify-content:center!important;padding:10px 8px 20px!important}
        .sidebar-divider{height:1px!important;background:rgba(17,217,247,.14)!important;margin:14px 10px!important}
        .sidebar-link{display:flex!important;align-items:center!important;gap:12px!important;padding:10px 10px!important;text-decoration:none!important;color:rgba(107,122,128,.85)!important;border-radius:3px!important;font-family:Inter,Arial,sans-serif!important;font-size:13px!important;font-weight:500!important;transition:all .2s ease!important;position:relative!important}
        .sidebar-link:hover{color:#11D9F7!important;background:rgba(17,217,247,.05)!important}
        .sidebar-link svg,.sidebar-link img{width:17px!important;height:17px!important;flex-shrink:0!important;opacity:.85!important}
        .sidebar-link svg{color:#11D9F7!important;stroke:#11D9F7!important}
        .sidebar-link svg[fill="currentColor"]{fill:#11D9F7!important;stroke:none!important}
        .sidebar-link:hover svg,.sidebar-link:hover img{opacity:1!important}
        body{padding-left:200px!important}
        .adhem-topbar{position:sticky!important;top:0!important;left:0!important;right:auto!important;z-index:1000!important;box-sizing:border-box!important}
        @media(max-width:1024px){.sidebar{width:64px!important}.sidebar-link span{display:none!important}.sidebar-link{justify-content:center!important;padding:12px 4px!important}}
        @media(max-width:700px){body{padding-left:0!important;margin-left:0!important;width:100%!important;max-width:100%!important;overflow-x:hidden!important}.adhem-topbar{width:100%!important;max-width:100%!important;left:0!important;right:0!important;margin-left:0!important}.sidebar{width:min(370px,94vw)!important;max-width:94vw!important;box-sizing:border-box!important}}
      `;
      document.head.appendChild(sharedStyle);
    }

    const menus = document.querySelectorAll('#adhemAccountMenu');

    document.querySelectorAll('#adhemAccountUser').forEach(button => {
      if (button.querySelector('.adhem-avatar-rewards')) return;
      const box = document.createElement('div');
      box.className = 'adhem-avatar-rewards';
      box.innerHTML = '<div class="adhem-avatar-reward-row"><span>FNC <strong class="shared-account-fnc">0</strong></span><span>LEVEL <strong class="shared-account-level">1</strong></span></div><div class="adhem-avatar-xp"><div class="adhem-avatar-xp-track"><i class="shared-account-xp-bar"></i></div><span class="shared-account-xp-progress">0 / 750 XP</span></div>';
      button.appendChild(box);
    });

    
    if (!document.getElementById('adhemSharedRewardsStyle')) {
      const style = document.createElement('style');
      style.id = 'adhemSharedRewardsStyle';
      style.textContent = `
        .adhem-topbar{position:sticky!important;top:0!important;left:0!important;right:auto!important;height:78px!important;min-height:78px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;padding:8px 24px!important;background:rgba(5,7,10,.94)!important;border-bottom:1px solid rgba(17,217,247,.14)!important;backdrop-filter:blur(8px)!important;z-index:1000!important;box-sizing:border-box!important}
        .adhem-account-connect{display:inline-flex;align-items:center!important;justify-content:center!important;gap:0!important;min-height:38px!important;padding:0 18px!important;border:1px solid rgba(17,217,247,.28)!important;border-radius:8px!important;background:rgba(17,217,247,.035)!important;color:#d9faff!important;text-decoration:none!important;font:700 11px 'JetBrains Mono',monospace!important;letter-spacing:.12em!important;box-shadow:0 0 10px rgba(17,217,247,.07),inset 0 0 10px rgba(17,217,247,.025)!important;transition:border-color .2s ease,box-shadow .2s ease,background .2s ease,color .2s ease!important}
        .adhem-account-connect span:first-child{display:none!important}
        .adhem-account-connect:hover{border-color:rgba(17,217,247,.72)!important;background:rgba(17,217,247,.08)!important;color:#fff!important;box-shadow:0 0 18px rgba(17,217,247,.22),inset 0 0 12px rgba(17,217,247,.04)!important}
        .adhem-topbar-left{display:flex!important;align-items:center!important;gap:9px!important;min-width:0!important}
        .adhem-topbar-mark{display:none!important}
        .adhem-topbar-brand{font:600 10px 'JetBrains Mono',monospace!important;letter-spacing:.12em!important;color:#b9c9cd!important;white-space:nowrap!important}
        .adhem-topbar-status{font:700 10px 'JetBrains Mono',monospace!important;letter-spacing:.1em!important;white-space:nowrap!important;margin-left:10px!important}
        .adhem-topbar-status.status-green{color:#22c55e!important}.adhem-topbar-status.status-orange{color:#f59e0b!important}.adhem-topbar-status.status-red{color:#ff3b3b!important}.adhem-topbar-status.status-muted{color:#6b7a80!important}
        .adhem-topbar-brand span{color:#11D9F7!important}
        .adhem-topbar .adhem-account{margin-left:auto!important;position:relative!important}
        .adhem-account-menu{min-width:240px!important;padding:5px 0 6px!important;z-index:1100!important;top:calc(100% + 8px)!important}
        .adhem-account-user[hidden],.adhem-account-connect[hidden],.adhem-account-menu[hidden]{display:none!important}
        .adhem-account-user{appearance:none!important;-webkit-appearance:none!important;background:rgba(5,7,10,.94)!important;color:#d9faff!important;border:1px solid rgba(17,217,247,.22)!important;box-shadow:0 0 12px rgba(17,217,247,.05)!important;cursor:pointer!important;text-align:left!important;font-family:'JetBrains Mono',monospace!important;display:inline-flex!important;align-items:center!important;gap:9px!important;padding:5px 10px 5px 5px!important;min-width:0!important;min-height:38px!important;border-radius:22px!important}
        .adhem-account-user .adhem-account-avatar{width:28px!important;height:28px!important;border-radius:50%!important;margin:0!important;flex:none!important}
        .adhem-account-user .adhem-account-name{font-size:10px!important;line-height:1.2;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .adhem-account-user{display:grid!important;grid-template-columns:28px minmax(120px,1fr) 12px!important;grid-template-rows:auto auto auto!important;column-gap:8px!important;align-items:center!important;padding:5px 9px 5px 5px!important;min-width:190px!important}
        .adhem-account-user .adhem-account-avatar{grid-column:1;grid-row:1 / 4;width:28px!important;height:28px!important}
        .adhem-account-user .adhem-account-name{grid-column:2;grid-row:1}
        .adhem-account-user .adhem-account-chevron{grid-column:3;grid-row:1}
        .adhem-avatar-rewards{grid-column:2;grid-row:2 / 4;width:100%;margin-top:1px}
        .adhem-avatar-reward-row{display:flex;align-items:center;gap:12px;font:600 9px 'JetBrains Mono',monospace;line-height:1;color:#617177;white-space:nowrap}
        .adhem-avatar-reward-row strong{font:600 9px 'JetBrains Mono',monospace;color:#617177}
        .adhem-avatar-xp{width:100%;margin-top:5px}
        .adhem-avatar-xp-track{height:3px;width:100%;background:#11191d;overflow:hidden}
        .adhem-avatar-xp-track i{display:block;width:0;height:100%;background:#11D9F7;box-shadow:0 0 6px rgba(17,217,247,.45);transition:width .25s ease}
        .adhem-avatar-xp .shared-account-xp-progress{display:block;margin-top:2px;font:8px 'JetBrains Mono',monospace;color:#52636a;white-space:nowrap}
        .adhem-account-menu .account-rewards{display:block!important;padding:12px 14px 11px;margin:0 0 6px;border-bottom:1px solid rgba(17,217,247,.12)}
        @media(max-width:1024px){.adhem-topbar{left:0!important;padding:8px 16px!important}}
        @media(max-width:640px){.adhem-topbar{left:0!important;right:auto!important;height:78px!important;min-height:78px!important;padding:8px!important}.adhem-topbar-brand{display:none!important}.adhem-topbar-status{display:none!important}.adhem-topbar-left{gap:6px!important}.adhem-account-user{min-width:0!important;padding:4px!important;border-radius:28px!important}.adhem-account-user .adhem-account-avatar{width:48px!important;height:48px!important}.adhem-account-user .adhem-account-name{display:none!important}.adhem-avatar-rewards{min-width:105px!important}.adhem-avatar-reward-row{gap:8px!important;font-size:8px!important}.adhem-avatar-reward-row strong{font-size:8px!important}.adhem-avatar-xp{margin-top:4px!important}.adhem-account-menu{right:4px!important;top:calc(100% + 6px)!important;min-width:220px!important;max-width:calc(100vw - 62px)!important}.sidebar{width:52px!important;padding:14px 5px!important;gap:1px!important}.sidebar-brand{padding:7px 2px 12px!important}.sidebar-brand a{display:none!important}.sidebar-link{justify-content:center!important;gap:0!important;padding:10px 0!important}.sidebar-link span{display:none!important}.sidebar-divider{margin:8px 5px!important}main{width:auto!important;max-width:none!important;padding-left:12px!important;padding-right:12px!important}}
        .adhem-account-menu .account-rewards-title{font:600 10px 'JetBrains Mono',monospace;letter-spacing:.14em;color:#52636a;text-transform:uppercase;margin-bottom:9px}
        .adhem-account-menu .account-rewards-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}
        .adhem-account-menu .account-rewards-grid>div{padding:8px 9px;background:rgba(17,217,247,.035);border:1px solid rgba(17,217,247,.08);text-align:left}
        .adhem-account-menu .reward-inline{display:flex!important;align-items:center;gap:7px}
        .adhem-account-menu .reward-icon{width:16px;height:16px;display:inline-flex!important;align-items:center;justify-content:center;color:#11D9F7;margin:0!important}
        .adhem-account-menu .reward-icon svg{width:16px;height:16px;display:block}
        .adhem-account-menu .reward-inline-text{display:flex!important;align-items:baseline;gap:5px;margin:0!important}
        .adhem-account-menu .account-rewards-grid span{display:inline!important;font:10px 'JetBrains Mono',monospace;color:#617177;margin:0}
        .adhem-account-menu .account-rewards-grid strong{display:inline!important;font:600 10px 'JetBrains Mono',monospace;line-height:1;color:#617177}
        .adhem-account-menu .account-xp-card{grid-column:1/-1;text-align:left!important;padding:8px 9px!important}
        .adhem-account-menu .account-xp-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:5px}
        .adhem-account-menu .account-xp-head span{font:10px 'JetBrains Mono',monospace;color:#617177;margin:0}
        .adhem-account-menu .account-xp-head small{margin:0!important}
        .adhem-account-menu .account-xp-card .account-xp-track{height:5px;background:#11191d;margin:1px 0 4px;overflow:hidden}
        .adhem-account-menu .account-xp-track i{display:block;width:0;height:100%;background:#11D9F7;box-shadow:0 0 8px rgba(17,217,247,.5);transition:width .25s ease}
        .adhem-account-menu .account-xp-card small{display:block;font:10px 'JetBrains Mono',monospace;color:#52636a;white-space:nowrap}
      `;
      document.head.appendChild(style);
    }

    menus.forEach(menu => {
      if (menu.querySelector('.account-rewards')) return;
      const rewards = document.createElement('div');
      rewards.className = 'account-rewards';
      rewards.innerHTML = `
        <div class="account-rewards-title">MY REWARDS</div>
        <div class="account-rewards-grid">
          <div class="reward-inline"><span class="reward-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M12 7v10M9 9.5c.8-1 5.2-1 6 0 .8 1-1 2-3 2s-3.1 1-3 2.1c.1 1.4 5.1 1.5 6 .2M12 4v2M12 18v2"/></svg></span><span class="reward-inline-text"><span>FNC</span><strong class="shared-account-fnc">0</strong></span></div>
          <div class="reward-inline"><span class="reward-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 4h8l1 5c0 3-2 5-5 6v3h4v2H8v-2h4v-3c-3-1-5-3-5-6l1-5Z"/><path d="M7 7H4v1c0 2 1 3 4 3M17 7h3v1c0 2-1 3-4 3"/></svg></span><span class="reward-inline-text"><span>LEVEL</span><strong class="shared-account-level">1</strong></span></div>
          <div class="account-xp-card"><div class="account-xp-head"><span>XP</span><small class="shared-account-xp-progress">0 / 750 XP</small></div><div class="account-xp-track"><i class="shared-account-xp-bar"></i></div></div>
        </div>`;
      const firstLink = menu.querySelector('a');
      menu.insertBefore(rewards, firstLink || menu.firstChild);
    });
  }

  function updateAccountRewards(viewer) {
    const profile = viewer?.profile;
    const xp = Number(profile?.xp || 0);
    const level = Number(profile?.level || 1);
    const fnc = Number(profile?.fnc_points || 0);
    const getLevelThreshold = (l) => {
      const n = Math.max(1, Math.min(100, Number(l || 1)));
      if (n === 1) return 0;
      if (n <= 10) return 125 * (n - 1) * (n + 4);
      if (n === 11) return 18750; if (n === 12) return 22000; if (n === 13) return 25500; if (n === 14) return 29250; if (n === 15) return 33250;
      if (n <= 20) return 33250 + (n - 15) * 4750;
      if (n <= 25) return 57000 + (n - 20) * 6100;
      if (n <= 30) return 87500 + (n - 25) * 8150;
      if (n <= 40) return 128250 + (n - 30) * 9525;
      if (n <= 50) return 223500 + (n - 40) * 12525;
      return 348750 + (n - 50) * 10000;
    };
    const currentThreshold = getLevelThreshold(level);
    const nextLevel = Math.min(100, level + 1);
    const nextThreshold = getLevelThreshold(nextLevel);
    const progress = level >= 100 ? 100 : Math.max(0, Math.min(100, ((xp-currentThreshold)/(nextThreshold-currentThreshold))*100));

    document.querySelectorAll('.shared-account-level, #adhemAccountLevel').forEach(el => el.textContent = level.toLocaleString());
    document.querySelectorAll('.shared-account-fnc, #adhemAccountFnc').forEach(el => el.textContent = fnc.toLocaleString());
    document.querySelectorAll('.shared-account-xp, #adhemAccountXp').forEach(el => el.textContent = xp.toLocaleString());
    document.querySelectorAll('.shared-account-xp-progress, #adhemAccountXpProgress').forEach(el => el.textContent = xp.toLocaleString() + ' / ' + nextThreshold.toLocaleString() + ' XP');
    document.querySelectorAll('.shared-account-xp-bar, #adhemAccountXpBar').forEach(el => el.style.width = progress + '%');
  }

  function updateAccountMenu(viewer) {
    injectAccountRewards();
    updateAccountRewards(viewer);
    const loggedIn = !!viewer;

    document.querySelectorAll('[data-adhem-login], #adhemAccountConnect').forEach(el => {
      el.style.display = loggedIn ? 'none' : '';
      if ('hidden' in el) el.hidden = loggedIn;
    });

    document.querySelectorAll('[data-adhem-account], #adhemAccountUser').forEach(el => {
      el.style.display = loggedIn ? '' : 'none';
      if ('hidden' in el) el.hidden = !loggedIn;
    });

    document.querySelectorAll('[data-adhem-logout], #adhemAccountDisconnect').forEach(el => {
      el.style.display = loggedIn ? '' : 'none';
      if ('hidden' in el) el.hidden = !loggedIn;
    });
    document.querySelectorAll('[data-adhem-username], #adhemAccountName').forEach(el => {
      el.textContent = viewer?.twitchUsername || '';
    });
    document.querySelectorAll('[data-adhem-avatar], #adhemAccountAvatar').forEach(el => {
      if (viewer?.avatar) {
        el.src = viewer.avatar;
        el.style.display = '';
      } else {
        el.style.display = 'none';
      }
    });
  }


  function injectSponsorStyles() {
    if (document.getElementById('adhem-sponsor-styles')) return;
    const style = document.createElement('style');
    style.id = 'adhem-sponsor-styles';
    style.textContent = `
      .adhem-sponsor-ad{position:fixed;left:14px;top:50%;transform:translateY(-50%);z-index:900;width:min(300px,22vw);min-width:160px;border:1px solid rgba(17,217,247,.22);background:rgba(5,8,12,.96);box-shadow:0 10px 34px rgba(0,0,0,.5),0 0 24px rgba(17,217,247,.08);overflow:hidden}
      .adhem-sponsor-ad.right{left:auto;right:14px}
      .adhem-sponsor-ad a{display:block;color:#eaf6f8;text-decoration:none}
      .adhem-sponsor-ad img{display:block;width:100%;height:auto;max-height:420px;object-fit:contain;background:#05080c}
      .adhem-sponsor-ad .sponsor-copy{padding:9px 10px;font:10px/1.45 'JetBrains Mono',monospace}
      .adhem-sponsor-ad .sponsor-name{color:#11d9f7;font-weight:700;text-transform:uppercase}
      .adhem-sponsor-ad .sponsor-code{color:#9aa9ae;margin-top:3px}
      .adhem-sponsor-ad .sponsor-close{position:absolute;top:4px;right:4px;width:24px;height:24px;border:1px solid rgba(17,217,247,.25);background:rgba(5,8,12,.86);color:#d8e5e8;cursor:pointer;font:16px/20px Arial}
      @media(max-width:1100px){.adhem-sponsor-ad{width:180px;min-width:130px}.adhem-sponsor-ad img{max-height:300px}}
      @media(max-width:700px){.adhem-sponsor-ad{display:none!important}}
    `;
    document.head.appendChild(style);
  }

  async function loadActiveSponsor() {
    if (window.location.pathname.startsWith('/admin')) return;
    if (window.__adhemSponsorRotationStarted) return;
    window.__adhemSponsorRotationStarted = true;

    try {
      injectSponsorStyles();
      const sponsorCacheKey = 'adhemswag_active_sponsors_v1';
      let sponsors = null;
      try {
        const cached = JSON.parse(localStorage.getItem(sponsorCacheKey) || 'null');
        if (cached && Array.isArray(cached.data) &&
            Number.isFinite(Number(cached.savedAt)) &&
            Date.now() - Number(cached.savedAt) < 60000) {
          sponsors = cached.data;
        }
      } catch (_) {}

      if (!sponsors) {
        const now = new Date().toISOString();
        const { data, error } = await client
          .from('sponsors')
          .select('id,name,image_url,target_url,promo_code,position,closeable,rotation_enabled,rotation_seconds,rotation_weight,display_mode')
          .eq('enabled', true)
          .eq('show_all_pages', true)
          .or('start_at.is.null,start_at.lte.' + now)
          .or('end_at.is.null,end_at.gt.' + now)
          .order('created_at', { ascending: true });

        if (error) {
          console.warn('[AdhemSwag] Sponsor rotation unavailable:', error);
          return;
        }
        sponsors = Array.isArray(data) ? data : [];
        try {
          localStorage.setItem(sponsorCacheKey, JSON.stringify({ savedAt: Date.now(), data: sponsors }));
        } catch (_) {}
      }

      if (!sponsors.length) return;
      let index = 0;
      let box = null;
      let timer = null;

      function weightedOrder(list) {
        const expanded = [];
        list.forEach(s => {
          const weight = Math.max(1, Math.min(10, Number(s.rotation_weight || 1)));
          for (let i = 0; i < weight; i++) expanded.push(s);
        });
        return expanded.length ? expanded : list;
      }

      const sequence = weightedOrder(sponsors);

      async function recordSponsorMetric(functionName, sponsorId) {
        try {
          const { error } = await client.rpc(functionName, { p_sponsor_id: sponsorId });
          if (error) throw error;
        } catch (error) {
          console.warn('[AdhemSwag] Sponsor tracking failed (' + functionName + '):', error?.message || error);
        }
      }

      function showSponsor(sponsor) {
        if (!sponsor) return;
        if (box) box.remove();

        box = document.createElement('aside');
        box.className = 'adhem-sponsor-ad' + (sponsor.position === 'right' ? ' right' : '');
        box.setAttribute('aria-label', sponsor.name + ' sponsor');

        const link = document.createElement('a');
        link.href = sponsor.target_url || '#';
        link.target = '_blank';
        link.rel = 'noopener noreferrer sponsored';

        if (sponsor.image_url) {
          const img = document.createElement('img');
          img.src = sponsor.image_url;
          img.alt = sponsor.name || 'Sponsor';
          img.loading = 'eager';
          img.onerror = () => { img.style.display = 'none'; };
          link.appendChild(img);
        }

        const copy = document.createElement('div');
        copy.className = 'sponsor-copy';
        const name = document.createElement('div');
        name.className = 'sponsor-name';
        name.textContent = sponsor.name || 'Sponsor';
        copy.appendChild(name);
        if (sponsor.promo_code) {
          const code = document.createElement('div');
          code.className = 'sponsor-code';
          code.textContent = 'CODE: ' + sponsor.promo_code;
          copy.appendChild(code);
        }
        link.appendChild(copy);
        box.appendChild(link);

        if (sponsor.closeable) {
          const close = document.createElement('button');
          close.type = 'button';
          close.className = 'sponsor-close';
          close.setAttribute('aria-label', 'Close sponsor ad');
          close.textContent = '×';
          close.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();
            sessionStorage.setItem('adhem_sponsor_closed_' + sponsor.id, '1');
            box.remove();
            box = null;
            if (timer) clearTimeout(timer);
          });
          box.appendChild(close);
        }

        link.addEventListener('click', () => {
          // PostgREST builders are thenables; await them instead of calling .catch() directly.
          void recordSponsorMetric('record_sponsor_click', sponsor.id);
        });

        document.body.appendChild(box);
        // Count each sponsor actually rendered in the rotation.
        void recordSponsorMetric('record_sponsor_impression', sponsor.id);

        const seconds = Math.max(5, Number(sponsor.rotation_seconds || 30));
        if (sponsors.length > 1 && sponsor.rotation_enabled !== false && !sessionStorage.getItem('adhem_sponsor_closed_' + sponsor.id)) {
          timer = setTimeout(nextSponsor, seconds * 1000);
        }
      }

      function nextSponsor() {
        index = (index + 1) % sequence.length;
        showSponsor(sequence[index]);
      }

      showSponsor(sequence[index]);
    } catch (error) {
      console.warn('[AdhemSwag] Sponsor ad:', error);
    }
  }

  function dispatchViewer(viewer) {
    window.dispatchEvent(new CustomEvent('adhem:viewer', { detail: viewer }));
  }

  async function refreshAccountUI() {
    try {
      const { data, error } = await client.auth.getSession();

      if (error || !data?.session) {
        stopWatchTracking();
        updateAccountMenu(null);
        dispatchViewer(null);
        return null;
      }

      const user = data.session.user;
      const meta = user.user_metadata || {};
      const twitchIdentity = user.identities?.find(i => i.provider === 'twitch') || null;
      const twitchData = twitchIdentity?.identity_data || {};
      const viewer = {
        authId: user.id,
        provider: 'twitch',
        twitchUserId: twitchIdentity?.provider_id || null,
        twitchUsername: twitchData.name || twitchData.preferred_username || twitchData.nickname || meta.user_name || meta.preferred_username || meta.name || null,
        email: user.email || null,
        avatar: meta.avatar_url || meta.picture || meta.profile_picture || meta.profile_image_url || twitchData.avatar_url || twitchData.picture || null,
        profile: await ensureProfile()
      };
      updateAccountMenu(viewer);
      dispatchViewer(viewer);
      startWatchTracking(viewer);
      return viewer;
    } catch (error) {
      console.error('[AdhemSwag] refreshAccountUI error:', error);
      return null;
    }
  }

  let watchHeartbeatTimer = null;
  let watchHeartbeatInFlight = false;
  let watchVisibilityBound = false;
  let watchActivityBound = false;
  let lastWatchActivityAt = Date.now();
  const WATCH_AFK_GRACE_MS = 5 * 60 * 1000;

  function markWatchActivity() {
    lastWatchActivityAt = Date.now();
  }

  function bindWatchActivity() {
    if (watchActivityBound) return;
    watchActivityBound = true;
    ['pointerdown','keydown','scroll','touchstart'].forEach(type => {
      window.addEventListener(type, markWatchActivity, { passive: true });
    });
  }

  async function sendWatchHeartbeat() {
    if (watchHeartbeatInFlight) return;
    watchHeartbeatInFlight = true;
    try {
      const { data: sessionData } = await client.auth.getSession();
      if (!sessionData?.session) return;

      const accessToken = sessionData.session.access_token;
      const isVisible = document.visibilityState === 'visible';
      const isRecentlyActive = (Date.now() - lastWatchActivityAt) < WATCH_AFK_GRACE_MS;
      const activity = isVisible && isRecentlyActive;

      // Direct authenticated RPC avoids one Edge Function invocation per heartbeat.
      // The database function derives auth.uid() from this client's session.
      const { data, error } = await client.rpc('record_watch_heartbeat', {
        p_activity: activity
      });

      if (error) {
        console.warn('[AdhemSwag] Watch heartbeat:', error.message || error);
      } else if (data?.live === false) {
        stopWatchTracking();
      }
    } catch (error) {
      console.warn('[AdhemSwag] Watch heartbeat failed:', error);
    } finally {
      watchHeartbeatInFlight = false;
    }
  }

  function stopWatchTracking() {
    if (watchHeartbeatTimer) {
      clearInterval(watchHeartbeatTimer);
      watchHeartbeatTimer = null;
    }
  }

  function startWatchTracking(viewer) {
    stopWatchTracking();
    if (!viewer?.authId) return;
    lastWatchActivityAt = Date.now();
    bindWatchActivity();
    sendWatchHeartbeat();
    watchHeartbeatTimer = setInterval(sendWatchHeartbeat, 120000);
    if (!watchVisibilityBound) {
      document.addEventListener('visibilitychange', handleWatchVisibility, { passive: true });
      watchVisibilityBound = true;
    }
  }

  function handleWatchVisibility() {
    if (document.visibilityState === 'visible') {
      markWatchActivity();
      sendWatchHeartbeat();
    } else {
      sendWatchHeartbeat();
    }
  }

  async function logout() {
    stopWatchTracking();
    await client.auth.signOut({ scope: 'local' });
    window.location.href = '/';
  }

  const twitchWatchClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true, storageKey: 'adhemswag-twitch-watch' }
  });

  twitchWatchClient.auth.onAuthStateChange((event, session) => {
    try {
      if (session?.provider_token) localStorage.setItem('adhem_twitch_provider_token', session.provider_token);
      if (session?.provider_refresh_token) localStorage.setItem('adhem_twitch_provider_refresh_token', session.provider_refresh_token);
      if (event === 'SIGNED_OUT') {
        localStorage.removeItem('adhem_twitch_provider_token');
        localStorage.removeItem('adhem_twitch_provider_refresh_token');
      } else if (session?.provider_token && localStorage.getItem('adhem_twitch_watch_connect') === '1') {
        setTimeout(() => captureTwitchWatchProviderToken(), 0);
      }
    } catch (error) { console.warn('[AdhemSwag] Twitch Watch provider token capture:', error); }
  });

  async function beginTwitchWatchAuthorization() {
    try {
      localStorage.setItem('adhem_twitch_watch_connect', '1');
      const { data, error } = await twitchWatchClient.auth.signInWithOAuth({
        provider: 'twitch',
        options: {
          redirectTo: getWatchOAuthRedirect(),
          skipBrowserRedirect: true,
          scopes: 'moderator:read:chatters channel:read:subscriptions user:write:chat',
          queryParams: { force_verify: 'true' }
        }
      });
      if (error || !data?.url) {
        localStorage.removeItem('adhem_twitch_watch_connect');
        console.error('[AdhemSwag] Twitch watch authorization error:', error);
        return false;
      }
      window.location.assign(data.url);
      return true;
    } catch (error) {
      localStorage.removeItem('adhem_twitch_watch_connect');
      console.error('[AdhemSwag] Twitch watch authorization exception:', error);
      return false;
    }
  }

  async function captureTwitchWatchProviderToken() {
    if (localStorage.getItem('adhem_twitch_watch_connect') !== '1') return false;

    try {
      // detectSessionInUrl handles the PKCE code exchange automatically.
      // The early auth listener above captures provider_token as soon as the
      // callback session is restored, so we do not race a second code exchange.
      const { data, error } = await twitchWatchClient.auth.getSession();
      if (error) throw error;

      const session = data?.session;
      const accessToken = session?.provider_token || localStorage.getItem('adhem_twitch_provider_token');
      const refreshToken = session?.provider_refresh_token || localStorage.getItem('adhem_twitch_provider_refresh_token') || null;
      if (!session?.user || !accessToken) {
        console.warn('[AdhemSwag] Twitch callback reached /. Provider token is not available yet.');
        return false;
      }

      const { data: storeData, error: storeError } = await twitchWatchClient.functions.invoke(
        'admin-store-twitch-watch-credentials',
        {
          body: {
            access_token: accessToken,
            refresh_token: refreshToken
          },
          headers: { Authorization: `Bearer ${session.access_token}` }
        }
      );
      if (storeError) throw storeError;
      if (!storeData?.ok) throw new Error('credential_store_failed');

      localStorage.setItem('adhem_twitch_watch_connected','1');
      localStorage.removeItem('adhem_twitch_watch_connect');
      localStorage.removeItem('adhem_twitch_provider_token');
      localStorage.removeItem('adhem_twitch_provider_refresh_token');
      window.history.replaceState({}, document.title, window.location.pathname);
      window.location.replace('/admin/?twitch_watch=connected');
      return true;
    } catch (error) {
      console.error('[AdhemSwag] Unable to capture Twitch Watch credentials:', error);
      return false;
    }
  }

  window.AdhemSwagAuth = {
    client,
    loginWithTwitch,
    linkTwitch,
    loginWithProvider,
    beginTwitchWatchAuthorization,
    captureTwitchWatchProviderToken,
    logout,
    ensureProfile,
    refreshAccountUI
  };

  function bindAccountMenu() {
    document.querySelectorAll('#adhemAccountUser').forEach(userButton => {
      if (userButton.dataset.accountBound === '1') return;

      const root = userButton.closest('#adhemAccount') || userButton.parentElement;
      const menu = root?.querySelector('#adhemAccountMenu');
      if (!menu) return;

      userButton.dataset.accountBound = '1';
      userButton.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        menu.hidden = !menu.hidden;
        userButton.setAttribute('aria-expanded', String(!menu.hidden));

        if (!menu.hidden) {
          const rect = userButton.getBoundingClientRect();
          menu.style.position = 'fixed';
          menu.style.top = Math.round(rect.bottom + 8) + 'px';
          menu.style.right = Math.max(4, Math.round(window.innerWidth - rect.right)) + 'px';
          menu.style.left = 'auto';
        }
      });

      menu.addEventListener('click', event => event.stopPropagation());
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('#adhemAccountMenu').forEach(menu => {
        menu.hidden = true;
      });
      document.querySelectorAll('#adhemAccountUser').forEach(button => {
        button.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function bindAuthButtons() {
    document.querySelectorAll('[data-adhem-login], #adhemAccountConnect').forEach(button => {
      if (button.dataset.authBound === '1') return;

      button.dataset.authBound = '1';
      button.addEventListener('click', async event => {
        event.preventDefault();
        if (button.disabled) return;

        button.disabled = true;
        try {
          const provider = button.dataset.provider || 'twitch';
          await loginWithProvider(provider);
        } finally {
          button.disabled = false;
        }
      });
    });

    document.querySelectorAll('[data-adhem-logout], #adhemAccountDisconnect').forEach(button => {
      if (button.dataset.authBound === '1') return;

      button.dataset.authBound = '1';
      button.addEventListener('click', event => {
        event.preventDefault();
        logout();
      });
    });
  }

  async function init() {
    // Pick'em Admin reuses this exact auth client, but must not inject public-site UI.
    if (window.location.pathname.replace(/\/+$/, '') === '/admin/pickem') return;
    injectAccountRewards();
    // Sponsor display is owned by the shared assets/sponsor-rotation.js loader.
    startTopbarStatus();
    bindAccountMenu();
    bindAuthButtons();

    // Admin OAuth must return immediately after Supabase establishes the session.
    // Do not wait for profile/watch queries here, because those are unrelated to
    // the admin redirect and can delay or block access to /admin/.
    const returnTarget = new URLSearchParams(window.location.search).get('return');
    if (returnTarget === 'admin') {
      try {
        const { data, error } = await client.auth.getSession();
        if (error) console.warn('[AdhemSwag] Admin return session check:', error);
        if (data?.session?.user) {
          window.history.replaceState({}, document.title, window.location.pathname);
          window.location.assign('/admin/');
          return;
        }
      } catch (error) {
        console.warn('[AdhemSwag] Admin return exception:', error);
      }
    }

    // Handle the Twitch Watch Tracking callback before normal profile/UI work.
    // This prevents unrelated profile queries from delaying the OAuth exchange.
    await captureTwitchWatchProviderToken();

    await refreshAccountUI();

    client.auth.onAuthStateChange(() => {
      setTimeout(async () => {
        await captureTwitchWatchProviderToken();
        await refreshAccountUI();
      }, 0);
    });
  }

  window.AdhemSwagAuthReady = true;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
