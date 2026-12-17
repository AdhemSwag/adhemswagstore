// Vercel-hosted public proxy for the AdhemSwag CS2 catalogue.
// Fixed upstream endpoints only; no arbitrary URL forwarding and no browser-side CORS dependency.
const OPEN_SKIN_BASE = 'https://api.openskin.dev';
const ALLOWED_MARKETS = new Set(['steam', 'skinport', 'buff', 'youpin', 'csfloat', 'waxpeer', 'skincash']);
const MAX_ITEM_LENGTH = 220;
const MAX_BATCH_SIZE = 100;

function send(res, status, body, cacheControl = 'no-store') {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Vary', 'Accept-Encoding');
  res.end(JSON.stringify(body));
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validItem(value) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= MAX_ITEM_LENGTH;
}

async function fetchJson(url, options, timeoutMs = 9000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    const raw = await response.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : null; }
    catch (_) { throw Object.assign(new Error('Provider returned invalid JSON'), { code: 'invalid_json', status: response.status }); }
    return { response, data };
  } catch (error) {
    if (error?.name === 'AbortError') throw Object.assign(new Error('Provider request timed out'), { code: 'timeout' });
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function errorCode(status) {
  return status === 404 ? 'item_not_found'
    : status === 429 ? 'openskin_rate_limited'
    : status >= 500 ? 'openskin_unavailable'
    : 'openskin_rejected';
}

async function addWaxpeerQuote(payload, item, signal) {
  try {
    const url = 'https://api.waxpeer.com/v1/prices?game=csgo&search=' +
      encodeURIComponent(item) + '&minified=1&single=1&highest_offer=1';
    const response = await fetch(url, { headers: { Accept: 'application/json' }, signal });
    if (!response.ok) return;
    const data = await response.json();
    const rows = Array.isArray(data?.items) ? data.items : [];
    const exact = rows.find(row => typeof row?.name === 'string' && row.name.toLowerCase() === item.toLowerCase());
    const ask = Number(exact?.min) / 1000;
    const bid = Number(exact?.highest_offer) / 1000;
    if (Number.isFinite(ask) && ask > 0) {
      payload.prices.waxpeer = {
        ask,
        ...(Number.isFinite(bid) && bid > 0 ? { bid } : {})
      };
    }
  } catch (_) {
    // Optional source: never discard the valid OpenSkin response if Waxpeer is unavailable.
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'method_not_allowed' });
  }

  let kind = 'prices';
  let item = '';
  let target = '';
  let body = null;
  let cache = 'public, s-maxage=120, stale-while-revalidate=300';
  let wantsWaxpeer = false;

  if (req.method === 'GET') {
    kind = String(req.query?.kind || 'prices');
    item = String(req.query?.item || '').trim();
    if (kind === 'health') {
      target = OPEN_SKIN_BASE + '/health';
      cache = 'no-store';
    } else if (kind === 'prices') {
      if (!validItem(item)) return send(res, 400, { error: 'invalid_item' });
      wantsWaxpeer = String(req.query?.markets || '').split(',').includes('waxpeer');
      target = OPEN_SKIN_BASE + '/v1/prices?item=' + encodeURIComponent(item);
    } else {
      return send(res, 400, { error: 'invalid_kind' });
    }
  } else {
    body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); }
      catch (_) { return send(res, 400, { error: 'invalid_json' }); }
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return send(res, 400, { error: 'invalid_body' });
    }

    kind = String(body.kind || 'history');
    if (kind === 'history') {
      item = typeof body.item === 'string' ? body.item.trim() : '';
      const marketplace = String(body.marketplace || 'steam');
      const interval = String(body.interval || 'daily');
      if (!validItem(item)) return send(res, 400, { error: 'invalid_item' });
      if (!ALLOWED_MARKETS.has(marketplace)) return send(res, 400, { error: 'invalid_marketplace' });
      if (marketplace === 'waxpeer' || marketplace === 'skincash') {
        return send(res, 200, { item, marketplace, interval, data: [], availability: 'history_not_available' }, 'public, s-maxage=300, stale-while-revalidate=600');
      }
      if (!['daily', 'hourly', '10min'].includes(interval)) return send(res, 400, { error: 'invalid_interval' });
      if (body.from !== undefined && !validDate(body.from)) return send(res, 400, { error: 'invalid_from_date' });
      if (body.to !== undefined && !validDate(body.to)) return send(res, 400, { error: 'invalid_to_date' });
      if (typeof body.from === 'string' && typeof body.to === 'string' && body.from > body.to) {
        return send(res, 400, { error: 'invalid_date_range' });
      }
      const historyBody = { item, marketplace, interval };
      if (body.from) historyBody.from = body.from;
      if (body.to) historyBody.to = body.to;
      target = OPEN_SKIN_BASE + '/v1/history';
      body = historyBody;
      cache = 'public, s-maxage=180, stale-while-revalidate=600';
    } else if (kind === 'batch') {
      const items = body.items;
      if (!Array.isArray(items) || items.length < 1 || items.length > MAX_BATCH_SIZE) {
        return send(res, 400, { error: 'invalid_items', message: 'Batch requests must contain 1–100 items.' });
      }
      if (!items.every(validItem)) return send(res, 400, { error: 'invalid_item' });
      target = OPEN_SKIN_BASE + '/v1/prices/batch';
      body = { items: items.map(value => value.trim()) };
      cache = 'public, s-maxage=45, stale-while-revalidate=120';
    } else {
      return send(res, 400, { error: 'invalid_kind' });
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    let result;
    try {
      const upstream = await fetch(target, {
        method: req.method === 'GET' ? 'GET' : 'POST',
        headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
        ...(body ? { body: JSON.stringify(body) } : {}),
        signal: controller.signal
      });
      const raw = await upstream.text();
      try { result = raw ? JSON.parse(raw) : null; }
      catch (_) { return send(res, 502, { error: 'openskin_invalid_json', upstream_status: upstream.status }); }

      if (!upstream.ok) {
        if (upstream.status === 404 && kind === 'prices') {
          result = { item, prices: {}, availability: 'not_listed' };
        } else if (upstream.status === 404 && kind === 'history') {
          return send(res, 200, { item, marketplace: body?.marketplace || 'steam', interval: body?.interval || 'daily', data: [], availability: 'history_not_available' }, cache);
        } else {
          return send(res, upstream.status, {
            error: errorCode(upstream.status),
            upstream_status: upstream.status,
            details: result?.error || result?.message || null
          });
        }
      }
    } catch (error) {
      const timedOut = error?.name === 'AbortError' || error?.code === 'timeout';
      return send(res, timedOut ? 504 : 502, {
        error: timedOut ? 'openskin_timeout' : 'openskin_network_error',
        message: timedOut ? 'OpenSkin request timed out.' : 'Could not reach OpenSkin V1.'
      });
    }

    if (kind === 'prices' && (!result || !result.prices || typeof result.prices !== 'object' || Array.isArray(result.prices))) {
      return send(res, 502, { error: 'openskin_invalid_schema', message: 'Missing prices object.' });
    }
    if (kind === 'history' && (!result || !Array.isArray(result.data))) {
      return send(res, 502, { error: 'openskin_invalid_schema', message: 'Missing history data array.' });
    }
    if (kind === 'batch' && (!result || (!result.data && !result.results))) {
      return send(res, 502, { error: 'openskin_invalid_schema', message: 'Missing batch result data.' });
    }

    if (kind === 'prices' && wantsWaxpeer && result?.prices && typeof result.prices === 'object' && !Array.isArray(result.prices)) {
      await addWaxpeerQuote(result, item, controller.signal);
    }
    return send(res, 200, result, cache);
  } finally {
    clearTimeout(timer);
  }
}
