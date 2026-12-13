const loginView = document.getElementById('login-view');
const appView = document.getElementById('app-view');
const loginForm = document.getElementById('login-form');
const loginPass = document.getElementById('login-pass');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const refreshBtn = document.getElementById('refresh-btn');

const usdFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});
const intFmt = new Intl.NumberFormat('es-ES');

const CAT_META = {
  whatsapp: { label: 'WhatsApp y Ventas', color: '#059669' },
  finanzas: { label: 'Finanzas y Precios', color: '#2563EB' },
  marketing: { label: 'Marketing y Anuncios', color: '#EA580C' },
  ecommerce: { label: 'E-commerce y Tiendas', color: '#0D9488' },
  legal: { label: 'Legal y Operaciones', color: '#4F46E5' },
};

const SOURCE_META = {
  jason: { label: 'JASON (Cobranzas WA)', color: '#059669' },
  'ruiz-creative': { label: 'Ruiz Creative (Webs B2B)', color: '#2563EB' },
  adsense: { label: 'Google AdSense', color: '#EA580C' },
  afiliados: { label: 'Afiliados (Hostinger / Software)', color: '#4F46E5' },
};

function setTodayInputs(anchorDate) {
  const d = anchorDate || new Date().toISOString().slice(0, 10);
  const revDate = document.getElementById('rev-date');
  const trDate = document.getElementById('tr-date');
  if (revDate && !revDate.value) revDate.value = d;
  if (trDate && !trDate.value) trDate.value = d;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderBarChart(containerId, series, valueKey, colorHex) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const maxVal = Math.max(1, ...series.map((s) => Number(s[valueKey] || 0)));

  el.innerHTML = series
    .map((item) => {
      const val = Number(item[valueKey] || 0);
      const heightPct = val === 0 ? 4 : Math.max(10, Math.round((val / maxVal) * 100));
      const shortDay = item.date.slice(5); // MM-DD
      const barColor = val === 0 ? '#CBD5E1' : colorHex;
      return `
        <div class="bar-col" title="${escapeHtml(item.date)}: ${val}">
          <span class="bar-count">${val > 0 ? intFmt.format(val) : ''}</span>
          <div class="bar-rect" style="height: ${heightPct}%; background: ${barColor}"></div>
          <span class="bar-date">${escapeHtml(shortDay)}</span>
        </div>
      `;
    })
    .join('');
}

function renderOverview(data) {
  setTodayInputs(data.meta.anchorDate);

  // Estado superior
  const pillText = document.getElementById('manifest-pill-text');
  if (pillText) {
    pillText.textContent =
      data.meta.manifestSource === 'unavailable'
        ? 'Manifiesto sin conexión'
        : `Catálogo activo (${data.factory.totalTools} tools)`;
  }
  if (logoutBtn) {
    logoutBtn.hidden = !data.meta.passwordProtected;
  }

  // 4 KPIs
  document.getElementById('kpi-total-tools').textContent = intFmt.format(data.factory.totalTools);
  document.getElementById('kpi-tools-today').textContent = `+${intFmt.format(data.factory.producedToday)}`;
  document.getElementById('kpi-tools-30d').textContent = intFmt.format(data.factory.produced30d);
  document.getElementById('kpi-tools-7d').textContent = `${intFmt.format(data.factory.produced7d)} en 7d`;

  document.getElementById('kpi-visits-30d').textContent = intFmt.format(data.traffic.visits30d);
  document.getElementById('kpi-visits-today').textContent = intFmt.format(data.traffic.visitsToday);
  document.getElementById('kpi-visits-source').textContent = 'Visitas hoy:';

  document.getElementById('kpi-rev-month').textContent = usdFmt.format(data.revenue.monthRevenueUsd);
  document.getElementById('kpi-rev-mrr').textContent = `${usdFmt.format(data.revenue.recurringMrrUsd)}/mes`;
  document.getElementById('kpi-rpm').textContent = usdFmt.format(data.revenue.effectiveRpmUsd);
  document.getElementById('kpi-rev-alltime').textContent = usdFmt.format(data.revenue.totalAllTimeUsd);

  // Escenario
  document.getElementById('scenario-status-label').textContent = data.revenue.scenario.label;
  document.getElementById('scenario-bar').style.width = `${data.revenue.scenario.progressPct}%`;

  ['pesimista', 'realista', 'optimista'].forEach((tier) => {
    const box = document.getElementById(`tier-${tier}`);
    if (box) box.classList.toggle('active', data.revenue.scenario.tier === tier);
  });

  // Gráficos diarios 14d
  renderBarChart('factory-chart', data.factory.dailySeries, 'count', '#2563EB');
  renderBarChart('traffic-chart', data.traffic.dailySeries, 'visits', '#EA580C');

  const trafficBadge = document.getElementById('traffic-mode-badge');
  if (trafficBadge) {
    trafficBadge.textContent =
      data.traffic.source === 'umami_api'
        ? 'Conectado a Umami (datos reales del sitio)'
        : 'Modo bitácora directa (conecta UMAMI_API_URL en VPS para lectura automática)';
  }

  const manualTraffic = document.getElementById('manual-traffic-section');
  if (manualTraffic) {
    manualTraffic.hidden = data.traffic.source === 'umami_api';
  }

  // Desglose de Ingresos por las 4 vías
  const maxSourceRev = Math.max(1, ...Object.values(data.revenue.bySourceMonth));
  document.getElementById('revenue-split').innerHTML = Object.entries(SOURCE_META)
    .map(([key, meta]) => {
      const val = Number(data.revenue.bySourceMonth[key] || 0);
      const pct = val > 0 ? Math.max(6, Math.round((val / maxSourceRev) * 100)) : 0;
      return `
        <div class="split-row">
          <div class="split-meta">
            <span>${escapeHtml(meta.label)}</span>
            <span class="mono">${usdFmt.format(val)}</span>
          </div>
          <div class="split-track">
            <div class="split-fill" style="width: ${pct}%; background: ${meta.color}"></div>
          </div>
        </div>
      `;
    })
    .join('');

  // Ledger de ingresos
  const revLedger = document.getElementById('revenue-ledger');
  if (data.revenue.entries.length === 0) {
    revLedger.innerHTML = `<div class="ledger-row" style="color: var(--ink-muted)">Aún no registraste ingresos este mes. Usa el formulario superior para cargar cierres de JASON, Ruiz Creative, afiliados o AdSense.</div>`;
  } else {
    revLedger.innerHTML = data.revenue.entries
      .map(
        (item) => `
        <div class="ledger-row">
          <div style="min-width: 0">
            <div style="display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap">
              <span class="badge badge-${escapeHtml(item.source)}">${escapeHtml(SOURCE_META[item.source]?.label.split(' ')[0] || item.source)}</span>
              <strong style="color: var(--ink)">${escapeHtml(item.description)}</strong>
              ${item.isRecurring ? '<span class="badge badge-whatsapp">MRR</span>' : ''}
            </div>
            <div class="mono" style="font-size: 0.72rem; color: var(--ink-muted); margin-top: 2px">${escapeHtml(item.date)}</div>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem; flex-shrink: 0">
            <strong class="mono" style="color: var(--emerald)">+${usdFmt.format(item.amountUsd)}</strong>
            <button type="button" class="btn-del" data-del-rev="${escapeHtml(item.id)}" title="Eliminar">✕</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  // Categorías del catálogo
  const maxCatCount = Math.max(1, ...Object.values(data.factory.byCategory));
  document.getElementById('category-split').innerHTML = Object.entries(CAT_META)
    .map(([slug, meta]) => {
      const count = Number(data.factory.byCategory[slug] || 0);
      const pct = count > 0 ? Math.max(8, Math.round((count / maxCatCount) * 100)) : 0;
      return `
        <div class="split-row">
          <div class="split-meta">
            <span>${escapeHtml(meta.label)}</span>
            <span class="mono">${count}</span>
          </div>
          <div class="split-track">
            <div class="split-fill" style="width: ${pct}%; background: ${meta.color}"></div>
          </div>
        </div>
      `;
    })
    .join('');

  const ctaDist = data.factory.byCtaPreset;
  document.getElementById('cta-distribution').textContent =
    `CTAs: JASON (${ctaDist.jason || 0}) · Ruiz Creative (${ctaDist['ruiz-creative'] || 0}) · Afiliados (${ctaDist.hostinger || 0})`;

  // Últimas herramientas fabricadas
  const toolsLedger = document.getElementById('tools-ledger');
  if (data.factory.recentTools.length === 0) {
    toolsLedger.innerHTML = `<div class="ledger-row" style="color: var(--ink-muted)">No se encontraron herramientas en el manifiesto.</div>`;
  } else {
    toolsLedger.innerHTML = data.factory.recentTools
      .map(
        (t) => `
        <div class="ledger-row">
          <div style="min-width: 0">
            <a href="${escapeHtml(t.url)}" target="_blank" rel="noopener" style="font-weight: 600; color: var(--ink); text-decoration: none">
              ${escapeHtml(t.shortTitle)}
            </a>
            <div class="mono" style="font-size: 0.7rem; color: var(--ink-muted)">/${escapeHtml(t.slug)}/ · ${escapeHtml(t.createdAt)}</div>
          </div>
          <span class="badge badge-${escapeHtml(t.category)}">${escapeHtml(t.category)}</span>
        </div>
      `
      )
      .join('');
  }

  // Bitácora manual de visitas
  const trLedger = document.getElementById('traffic-ledger');
  if (data.traffic.recentLogs.length === 0) {
    trLedger.innerHTML = `<div class="ledger-row" style="color: var(--ink-muted)">Sin cargas manuales de tráfico aún.</div>`;
  } else {
    trLedger.innerHTML = data.traffic.recentLogs
      .map(
        (log) => `
        <div class="ledger-row">
          <span class="mono">${escapeHtml(log.date)}</span>
          <div style="display: flex; align-items: center; gap: 0.5rem">
            <strong class="mono">${intFmt.format(log.visits)} visitas</strong>
            <button type="button" class="btn-del" data-del-tr="${escapeHtml(log.id)}" title="Eliminar">✕</button>
          </div>
        </div>
      `
      )
      .join('');
  }
}

async function loadOverview() {
  const res = await fetch('/api/overview');
  if (res.status === 401) {
    appView.hidden = true;
    loginView.hidden = false;
    return;
  }
  const data = await res.json();
  loginView.hidden = true;
  appView.hidden = false;
  renderOverview(data);
}

loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.hidden = true;
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: loginPass.value }),
  });
  if (res.ok) {
    loginPass.value = '';
    await loadOverview();
  } else {
    loginError.textContent = 'Contraseña inválida.';
    loginError.hidden = false;
  }
});

logoutBtn?.addEventListener('click', async () => {
  await fetch('/api/logout', { method: 'POST' });
  await loadOverview();
});

refreshBtn?.addEventListener('click', loadOverview);

document.getElementById('revenue-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    source: document.getElementById('rev-source').value,
    amountUsd: Number(document.getElementById('rev-amount').value),
    date: document.getElementById('rev-date').value,
    description: document.getElementById('rev-desc').value,
    isRecurring: document.getElementById('rev-recurring').checked,
  };
  const res = await fetch('/api/revenue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (res.ok) {
    document.getElementById('rev-amount').value = '';
    document.getElementById('rev-desc').value = '';
    document.getElementById('rev-recurring').checked = false;
    await loadOverview();
  }
});

document.getElementById('traffic-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    date: document.getElementById('tr-date').value,
    visits: Number(document.getElementById('tr-visits').value),
  };
  const res = await fetch('/api/traffic', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (res.ok) {
    document.getElementById('tr-visits').value = '';
    await loadOverview();
  }
});

document.addEventListener('click', async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;

  const revId = target.dataset.delRev;
  if (revId) {
    await fetch(`/api/revenue/${encodeURIComponent(revId)}`, { method: 'DELETE' });
    await loadOverview();
  }

  const trId = target.dataset.delTr;
  if (trId) {
    await fetch(`/api/traffic/${encodeURIComponent(trId)}`, { method: 'DELETE' });
    await loadOverview();
  }
});

loadOverview();
