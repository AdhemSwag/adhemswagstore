// Read-only, cached SeekSkins quote adapter for the AdhemSwag CS2 skin details panel.
// Uses only the documented public catalog and per-skin prices endpoints.
const BASE = 'https://seekskins.com/api';
const MAX_ITEM_LENGTH = 220;
const MAX_QUOTE_AGE_MS = 24 * 60 * 60 * 1000;

function send(res, status, body, cache = 'public, s-maxage=180, stale-while-revalidate=600') {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cache);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(body));
}

async function getJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    if (!response.ok) throw Object.assign(new Error('SeekSkins HTTP ' + response.status), { status: response.status });
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

function timestamp(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'number' || /^\d+$/.test(String(value))) {
    const n = Number(value);
    const date = new Date(n < 1e12 ? n * 1000 : n);
    return Number.isFinite(date.getTime()) ? date.toISOString() : null;
  }
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toISOString() : null;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return send(res, 405, { error: 'method_not_allowed' }, 'no-store');
  }
  const item = String(req.query?.item || '').trim();
  if (!item || item.length > MAX_ITEM_LENGTH) return send(res, 400, { error: 'invalid_item' }, 'no-store');

  try {
    const searchUrl = BASE + '/skins?limit=10&search=' + encodeURIComponent(item);
    const catalog = await getJson(searchUrl);
    const rows = Array.isArray(catalog?.data) ? catalog.data : [];
    const wanted = item.toLocaleLowerCase();
    const match = rows.find(row => String(row?.market_hash_name || '').trim().toLocaleLowerCase() === wanted)
      || rows.find(row => String(row?.full_name || '').trim().toLocaleLowerCase() === wanted)
      || rows.find(row => String(row?.name || '').trim().toLocaleLowerCase() === wanted);
    if (!match || match.id === undefined || match.id === null) {
      return send(res, 200, { item, available: false, reason: 'not_listed', source: 'SeekSkins' });
    }

    const payload = await getJson(BASE + '/skins/' + encodeURIComponent(String(match.id)) + '/prices');
    const rawPrices = Array.isArray(payload?.data?.prices) ? payload.data.prices : [];
    if (!payload?.success && !rawPrices.length) throw new Error('SeekSkins returned an unexpected price response');

    const now = Date.now();
    const valid = [];
    let staleCount = 0;
    for (const row of rawPrices) {
      const price = Number(row?.sellPrice);
      if (!Number.isFinite(price) || price <= 0) continue;
      const updatedAt = timestamp(row?.updateTime ?? row?.updatedAt ?? row?.capturedAt);
      const age = updatedAt ? now - Date.parse(updatedAt) : null;
      if (age === null || age < 0 || age > MAX_QUOTE_AGE_MS) {
        staleCount++;
        continue;
      }
      valid.push({
        platform: String(row?.platform || 'Marketplace'),
        ask: price,
        updated_at: updatedAt,
        currency: String(row?.currency || 'USD')
      });
    }
    valid.sort((a, b) => a.ask - b.ask);
    const best = valid[0] || null;
    return send(res, 200, {
      item,
      available: Boolean(best),
      source: 'SeekSkins',
      quote: best ? {
        ask: best.ask,
        currency: 'USD',
        updated_at: best.updated_at,
        platform: best.platform,
        markets_count: valid.length
      } : null,
      markets_checked: rawPrices.length,
      fresh_markets: valid.length,
      stale_markets: staleCount,
      stats: payload?.data?.stats || null
    });
  } catch (error) {
    const timeout = error?.name === 'AbortError';
    return send(res, timeout ? 504 : 502, {
      error: timeout ? 'seekskins_timeout' : 'seekskins_unavailable',
      message: timeout ? 'SeekSkins request timed out.' : 'SeekSkins price data is temporarily unavailable.'
    }, 'public, s-maxage=30, stale-while-revalidate=60');
  }
}
