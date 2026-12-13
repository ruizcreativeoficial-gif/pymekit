import http from 'node:http';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3050);
const DASHBOARD_PASSWORD = (process.env.DASHBOARD_PASSWORD || '').trim();
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  crypto.createHash('sha256').update(`pymekit-dash:${DASHBOARD_PASSWORD || 'local-dev'}`).digest('hex');

const MANIFEST_URL = (process.env.PYMEKIT_MANIFEST_URL || 'https://pymekit.tech/api/tools-manifest.json').trim();
const LOCAL_PREVIEW_MANIFEST = 'http://127.0.0.1:4321/api/tools-manifest.json';
const LOCAL_DIST_MANIFEST = path.resolve(__dirname, '../dist/api/tools-manifest.json');

const UMAMI_API_URL = (process.env.UMAMI_API_URL || '').replace(/\/+$/, '');
const UMAMI_API_TOKEN = (process.env.UMAMI_API_TOKEN || '').trim();
const UMAMI_WEBSITE_ID = (process.env.UMAMI_WEBSITE_ID || '').trim();
const UMAMI_TIMEZONE = (process.env.UMAMI_TIMEZONE || 'America/Argentina/Buenos_Aires').trim();

const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

async function ensureStore() {
  if (!existsSync(DATA_DIR)) {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
  if (!existsSync(STORE_PATH)) {
    const initial = {
      revenues: [],
      trafficLogs: [],
    };
    await fs.writeFile(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
  }
}

async function readStore() {
  await ensureStore();
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      revenues: Array.isArray(parsed.revenues) ? parsed.revenues : [],
      trafficLogs: Array.isArray(parsed.trafficLogs) ? parsed.trafficLogs : [],
    };
  } catch {
    return { revenues: [], trafficLogs: [] };
  }
}

async function writeStore(store) {
  await ensureStore();
  const tmpPath = `${STORE_PATH}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
  await fs.rename(tmpPath, STORE_PATH);
}

function signToken(payload) {
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return false;
  const idx = token.lastIndexOf('.');
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k) out[k] = decodeURIComponent(rest.join('='));
  }
  return out;
}

function isAuthenticated(req) {
  if (!DASHBOARD_PASSWORD) return true;
  const cookies = parseCookies(req);
  return verifyToken(cookies.pk_dash_session || '');
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

async function readJsonBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 1_000_000) throw new Error('Payload demasiado grande');
    chunks.push(chunk);
  }
  const str = Buffer.concat(chunks).toString('utf-8');
  return str ? JSON.parse(str) : {};
}

function buildLastNDaysKeys(days, refDateStr) {
  const base = refDateStr ? new Date(`${refDateStr}T12:00:00Z`) : new Date();
  const keys = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setUTCDate(d.getUTCDate() - i);
    keys.push(d.toISOString().slice(0, 10));
  }
  return keys;
}

async function fetchToolsManifest() {
  // 1) Intentar URL remota o configurada
  for (const candidateUrl of [MANIFEST_URL, LOCAL_PREVIEW_MANIFEST]) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const resp = await fetch(candidateUrl, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      clearTimeout(timer);
      if (resp.ok) {
        const json = await resp.json();
        if (json && Array.isArray(json.tools)) {
          return { source: candidateUrl, manifest: json };
        }
      }
    } catch {
      // Continuar al fallback local
    }
  }

  // 2) Fallback de desarrollo local si existe ../dist/api/tools-manifest.json
  if (existsSync(LOCAL_DIST_MANIFEST)) {
    try {
      const raw = await fs.readFile(LOCAL_DIST_MANIFEST, 'utf-8');
      const json = JSON.parse(raw);
      return { source: 'local:dist/api/tools-manifest.json', manifest: json };
    } catch {
      // Ignorar error
    }
  }

  return {
    source: 'unavailable',
    manifest: {
      site: 'https://pymekit.tech',
      generatedAt: null,
      totalTools: 0,
      byCategory: {},
      byDate: {},
      tools: [],
    },
  };
}

async function fetchUmamiStats() {
  if (!UMAMI_API_URL || !UMAMI_API_TOKEN || !UMAMI_WEBSITE_ID) {
    return null;
  }
  try {
    const endAt = Date.now();
    const startAt14d = endAt - 14 * 24 * 60 * 60 * 1000;
    const tz = encodeURIComponent(UMAMI_TIMEZONE);
    const base = `${UMAMI_API_URL}/api/websites/${UMAMI_WEBSITE_ID}`;

    const headers = {
      Accept: 'application/json',
      Authorization: `Bearer ${UMAMI_API_TOKEN}`,
      'x-umami-api-key': UMAMI_API_TOKEN,
    };

    const [res30, resToday, resPages, resSeries] = await Promise.all([
      fetch(`${base}/stats?period=30d&timezone=${tz}`, { headers }),
      fetch(`${base}/stats?period=today&timezone=${tz}`, { headers }),
      fetch(`${base}/metrics?type=path&period=30d&timezone=${tz}&limit=8`, { headers }),
      fetch(`${base}/pageviews?startAt=${startAt14d}&endAt=${endAt}&unit=day&timezone=${tz}`, { headers }),
    ]);

    if (!res30.ok) return null;
    const stats30 = await res30.json();
    const statsToday = resToday.ok ? await resToday.json() : {};
    const topPages = resPages.ok ? await resPages.json() : [];
    const series = resSeries.ok ? await resSeries.json() : null;

    const unwrap = (val) => (typeof val === 'object' && val !== null ? Number(val.value || 0) : Number(val || 0));

    return {
      connected: true,
      visitsToday: unwrap(statsToday.pageviews),
      visitorsToday: unwrap(statsToday.visitors),
      visits30d: unwrap(stats30.pageviews),
      visitors30d: unwrap(stats30.visitors),
      topPages: Array.isArray(topPages)
        ? topPages.map((p) => ({ path: p.x, views: Number(p.y || 0) }))
        : [],
      dailySeries: Array.isArray(series?.pageviews)
        ? series.pageviews.map((p) => ({ date: String(p.x).slice(0, 10), visits: Number(p.y || 0) }))
        : [],
    };
  } catch {
    return null;
  }
}

function evaluateScenario(monthlyUsd) {
  if (monthlyUsd >= 1050) {
    return {
      tier: 'optimista',
      label: 'Escenario Optimista alcanzado ($1.050 – $2.400+ USD/mes)',
      nextTargetUsd: 2400,
      progressPct: Math.min(100, Math.round((monthlyUsd / 2400) * 100)),
    };
  }
  if (monthlyUsd >= 170) {
    return {
      tier: 'realista',
      label: 'En Escenario Realista ($170 – $480 USD/mes)',
      nextTargetUsd: 1050,
      progressPct: Math.min(100, Math.round((monthlyUsd / 1050) * 100)),
    };
  }
  if (monthlyUsd >= 8) {
    return {
      tier: 'pesimista',
      label: 'En Escenario Base / Pesimista ($8 – $50 USD/mes)',
      nextTargetUsd: 170,
      progressPct: Math.min(100, Math.round((monthlyUsd / 170) * 100)),
    };
  }
  return {
    tier: 'semilla',
    label: 'Fase de Despegue e Indexación SEO',
    nextTargetUsd: 170,
    progressPct: Math.min(100, Math.max(2, Math.round((monthlyUsd / 170) * 100))),
  };
}

async function buildOverviewPayload() {
  const [{ source, manifest }, store, umami] = await Promise.all([
    fetchToolsManifest(),
    readStore(),
    fetchUmamiStats(),
  ]);

  let todayIso;
  try {
    todayIso = new Intl.DateTimeFormat('en-CA', {
      timeZone: UMAMI_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    todayIso = new Date().toISOString().slice(0, 10);
  }
  const currentMonth = todayIso.slice(0, 7);

  // Determinar fecha ancla para series diarias (usa hoy o la fecha más reciente del manifiesto si fuera futura)
  const manifestDates = Object.keys(manifest.byDate || {}).sort();
  const latestManifestDate = manifestDates[manifestDates.length - 1] || todayIso;
  const anchorDate = latestManifestDate > todayIso ? latestManifestDate : todayIso;
  const anchorMonth = anchorDate.slice(0, 7);

  const last14Days = buildLastNDaysKeys(14, anchorDate);
  const last7DaysSet = new Set(buildLastNDaysKeys(7, anchorDate));
  const last30DaysSet = new Set(buildLastNDaysKeys(30, anchorDate));

  let producedToday = Number(manifest.byDate?.[anchorDate] || 0);
  let produced7d = 0;
  let produced30d = 0;

  for (const [dateKey, count] of Object.entries(manifest.byDate || {})) {
    const n = Number(count || 0);
    if (last7DaysSet.has(dateKey)) produced7d += n;
    if (last30DaysSet.has(dateKey)) produced30d += n;
  }

  const dailyFactorySeries = last14Days.map((d) => ({
    date: d,
    count: Number(manifest.byDate?.[d] || 0),
  }));

  const byCtaPreset = { jason: 0, 'ruiz-creative': 0, hostinger: 0 };
  for (const t of manifest.tools || []) {
    if (t.ctaPreset && byCtaPreset[t.ctaPreset] !== undefined) {
      byCtaPreset[t.ctaPreset]++;
    }
  }

  // Visitas: Umami si está conectado, o suma de registros manuales
  const trafficByDate = {};
  for (const log of store.trafficLogs) {
    trafficByDate[log.date] = (trafficByDate[log.date] || 0) + Number(log.visits || 0);
  }

  const manualVisitsToday = Number(trafficByDate[anchorDate] || 0);
  let manualVisits30d = 0;
  for (const [d, v] of Object.entries(trafficByDate)) {
    if (last30DaysSet.has(d)) manualVisits30d += v;
  }

  const umamiSeriesByDate = new Map((umami?.dailySeries || []).map((d) => [d.date, d.visits]));

  const dailyTrafficSeries = last14Days.map((d) => ({
    date: d,
    visits: umami ? Number(umamiSeriesByDate.get(d) || 0) : Number(trafficByDate[d] || 0),
  }));

  const visits30d = umami ? umami.visits30d : manualVisits30d;
  const visitsToday = umami ? umami.visitsToday : manualVisitsToday;

  // Ingresos por fuente (mes activo vs total)
  const activeMonths = new Set([currentMonth, anchorMonth]);
  const bySourceMonth = {
    adsense: 0,
    afiliados: 0,
    jason: 0,
    'ruiz-creative': 0,
  };
  let monthRevenueUsd = 0;
  let totalAllTimeUsd = 0;
  let recurringMrrUsd = 0;

  const sortedRevenues = [...store.revenues].sort((a, b) => b.date.localeCompare(a.date));

  for (const item of sortedRevenues) {
    const amt = Number(item.amountUsd || 0);
    totalAllTimeUsd += amt;
    if (item.isRecurring) {
      recurringMrrUsd += amt;
    }
    const itemMonth = String(item.date || '').slice(0, 7);
    if (activeMonths.has(itemMonth)) {
      monthRevenueUsd += amt;
      if (bySourceMonth[item.source] !== undefined) {
        bySourceMonth[item.source] += amt;
      }
    }
  }

  const effectiveRpmUsd = visits30d > 0 ? (monthRevenueUsd / visits30d) * 1000 : 0;

  return {
    meta: {
      anchorDate,
      passwordProtected: Boolean(DASHBOARD_PASSWORD),
      manifestSource: source,
      umamiConnected: Boolean(umami),
    },
    factory: {
      totalTools: Number(manifest.totalTools || 0),
      producedToday,
      produced7d,
      produced30d,
      byCategory: manifest.byCategory || {},
      byCtaPreset,
      dailySeries: dailyFactorySeries,
      recentTools: (manifest.tools || []).slice(0, 12),
    },
    traffic: {
      source: umami ? 'umami_api' : 'manual_logs',
      visitsToday,
      visits30d,
      visitors30d: umami ? umami.visitors30d : null,
      topPages: umami ? umami.topPages : [],
      dailySeries: dailyTrafficSeries,
      recentLogs: [...store.trafficLogs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15),
    },
    revenue: {
      monthRevenueUsd: Number(monthRevenueUsd.toFixed(2)),
      recurringMrrUsd: Number(recurringMrrUsd.toFixed(2)),
      totalAllTimeUsd: Number(totalAllTimeUsd.toFixed(2)),
      effectiveRpmUsd: Number(effectiveRpmUsd.toFixed(2)),
      bySourceMonth,
      scenario: evaluateScenario(monthRevenueUsd),
      entries: sortedRevenues.slice(0, 25),
    },
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('ok');
    return;
  }

  // Auth endpoints
  if (pathname === '/api/auth-status' && req.method === 'GET') {
    sendJson(res, 200, {
      authenticated: isAuthenticated(req),
      passwordRequired: Boolean(DASHBOARD_PASSWORD),
    });
    return;
  }

  if (pathname === '/api/login' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      if (!DASHBOARD_PASSWORD || body.password === DASHBOARD_PASSWORD) {
        const token = signToken(`admin:${Date.now()}`);
        sendJson(
          res,
          200,
          { ok: true },
          {
            'Set-Cookie': `pk_dash_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000`,
          }
        );
      } else {
        sendJson(res, 401, { ok: false, error: 'Contraseña incorrecta.' });
      }
    } catch {
      sendJson(res, 400, { ok: false, error: 'Solicitud inválida.' });
    }
    return;
  }

  if (pathname === '/api/logout' && req.method === 'POST') {
    sendJson(
      res,
      200,
      { ok: true },
      {
        'Set-Cookie': 'pk_dash_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0',
      }
    );
    return;
  }

  // Proteger endpoints /api/* si hay contraseña configurada
  if (pathname.startsWith('/api/')) {
    if (!isAuthenticated(req)) {
      sendJson(res, 401, { error: 'No autorizado' });
      return;
    }

    if (pathname === '/api/overview' && req.method === 'GET') {
      const data = await buildOverviewPayload();
      sendJson(res, 200, data);
      return;
    }

    if (pathname === '/api/revenue' && req.method === 'POST') {
      try {
        const body = await readJsonBody(req);
        const validSources = ['adsense', 'afiliados', 'jason', 'ruiz-creative'];
        const source = validSources.includes(body.source) ? body.source : 'adsense';
        const amountUsd = Number(body.amountUsd);
        const date = /^\d{4}-\d{2}-\d{2}$/.test(body.date)
          ? body.date
          : new Date().toISOString().slice(0, 10);

        if (!Number.isFinite(amountUsd) || amountUsd <= 0) {
          sendJson(res, 400, { error: 'Ingresa un monto en USD mayor a 0.' });
          return;
        }

        const store = await readStore();
        const entry = {
          id: crypto.randomUUID(),
          date,
          source,
          amountUsd: Number(amountUsd.toFixed(2)),
          description: String(body.description || '').trim().slice(0, 140) || 'Ingreso registrado',
          isRecurring: Boolean(body.isRecurring),
        };
        store.revenues.push(entry);
        await writeStore(store);
        sendJson(res, 201, { ok: true, entry });
      } catch {
        sendJson(res, 400, { error: 'No se pudo guardar el ingreso.' });
      }
      return;
    }

    if (pathname.startsWith('/api/revenue/') && req.method === 'DELETE') {
      const id = pathname.replace('/api/revenue/', '').trim();
      const store = await readStore();
      store.revenues = store.revenues.filter((r) => r.id !== id);
      await writeStore(store);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (pathname === '/api/traffic' && req.method === 'POST') {
      try {
        const body = await readJsonBody(req);
        const visits = Math.max(0, Math.round(Number(body.visits || 0)));
        const date = /^\d{4}-\d{2}-\d{2}$/.test(body.date)
          ? body.date
          : new Date().toISOString().slice(0, 10);

        const store = await readStore();
        const existingIdx = store.trafficLogs.findIndex((t) => t.date === date);
        const entry = {
          id: existingIdx >= 0 ? store.trafficLogs[existingIdx].id : crypto.randomUUID(),
          date,
          visits,
          note: String(body.note || '').trim().slice(0, 100),
        };
        if (existingIdx >= 0) {
          store.trafficLogs[existingIdx] = entry;
        } else {
          store.trafficLogs.push(entry);
        }
        await writeStore(store);
        sendJson(res, 201, { ok: true, entry });
      } catch {
        sendJson(res, 400, { error: 'No se pudo guardar el registro de visitas.' });
      }
      return;
    }

    if (pathname.startsWith('/api/traffic/') && req.method === 'DELETE') {
      const id = pathname.replace('/api/traffic/', '').trim();
      const store = await readStore();
      store.trafficLogs = store.trafficLogs.filter((t) => t.id !== id);
      await writeStore(store);
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 404, { error: 'Endpoint no encontrado' });
    return;
  }

  // Archivos estáticos del Dashboard (/public)
  const cleanFile = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(PUBLIC_DIR, cleanFile);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const content = await fs.readFile(resolved);
    const ext = path.extname(resolved);
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    });
    res.end(content);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('No encontrado');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[PymeKit External Dashboard] Activo en http://127.0.0.1:${PORT}`);
});
