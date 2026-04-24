// ═══════════════════════════════════════════════
//  PADELGEST — UI Helpers
// ═══════════════════════════════════════════════

// ── Colores por inicial (avatares) ──────────────
const AV_COLORS = ['#1A56DB','#059669','#D97706','#DC2626','#7C3AED','#0891B2','#BE185D','#B45309'];
function avColor(str = '') {
  let h = 0;
  for (let c of str) h = c.charCodeAt(0) + ((h << 5) - h);
  return AV_COLORS[Math.abs(h) % AV_COLORS.length];
}
function avInitials(name = '') {
  const p = name.trim().split(' ').filter(Boolean);
  return p.length >= 2 ? (p[0][0] + p[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
}
function avatarEl(name, foto, cls = '') {
  if (foto) return `<div class="avatar ${cls}" style="background:${avColor(name)}"><img src="${foto}" alt="${name}" onerror="this.parentElement.innerHTML='${avInitials(name)}'"></div>`;
  return `<div class="avatar ${cls}" style="background:${avColor(name)}">${avInitials(name)}</div>`;
}

// ── Niveles genéricos ─────────────────────────────
let _nivelesMapa = {};
const _COLOR_GENERICOS = {
  'Principiante': { bg:'#DCFCE7', tx:'#15803D' },
  'Intermedio':   { bg:'#DBEAFE', tx:'#1E40AF' },
  'Avanzado':     { bg:'#F5F3FF', tx:'#6D28D9' },
};
function nivelGenerico(nivel) {
  if (!nivel) return '';
  if (NIVELES_GENERICOS.includes(nivel)) return nivel;
  return _nivelesMapa[nivel] || '';
}

// ── Chip helpers ──────────────────────────────────
const _BADGE_COLORS = [
  {bg:'#DBEAFE',tx:'#1E40AF'},{bg:'#DCFCE7',tx:'#15803D'},
  {bg:'#FEF9C3',tx:'#92400E'},{bg:'#F5F3FF',tx:'#6D28D9'},
  {bg:'#FCE7F3',tx:'#BE185D'},{bg:'#CCFBF1',tx:'#0F766E'},
  {bg:'#E0F2FE',tx:'#0369A1'},{bg:'#FFE4E6',tx:'#BE123C'},
];
const _badgeListMap = {};
function badgeRegisterList(key, list) { _badgeListMap[key] = list; }
function badgeColor(val, key) {
  if (!val) return _BADGE_COLORS[0];
  if (key && _badgeListMap[key]) {
    const i = _badgeListMap[key].indexOf(val);
    if (i >= 0) return _BADGE_COLORS[i % _BADGE_COLORS.length];
  }
  let h = 0;
  for (const c of val) h = c.charCodeAt(0) + ((h << 5) - h);
  return _BADGE_COLORS[Math.abs(h) % _BADGE_COLORS.length];
}

function badge(text, colorKey, extraKey) {
  if (!text) return '';
  const gen = nivelGenerico(text);
  const c = gen ? (_COLOR_GENERICOS[gen] || badgeColor(text, colorKey)) : badgeColor(text, colorKey);
  const suffix = gen && gen !== text ? ` <span style="opacity:.6;font-size:9px">${gen.slice(0,3).toLowerCase()}.</span>` : '';
  return `<span class="badge" style="background:${c.bg};color:${c.tx}">${text}${suffix}</span>`;
}

// ── Header ────────────────────────────────────────
function renderHeader({ title = 'PadelGest', subtitle = '', logo = 'icons/inicio.png', action = 'menu' } = {}) {
  const el = document.getElementById('app-header');
  if (!el) return;
  const escuelaId = typeof Store !== 'undefined' ? Store.escuelaId : null;
  const savedLogo = escuelaId ? localStorage.getItem('pg_logo_' + escuelaId) : null;
  const savedName = escuelaId ? localStorage.getItem('pg_name_' + escuelaId) : null;
  if (savedLogo) logo = savedLogo;
  if (savedName && title === 'PadelGest') title = savedName;

  let actionBtn = '';
  if (action === 'menu') {
    actionBtn = `<button class="header-action" onclick="PG.openMenu()" aria-label="Menú">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
    </button>`;
  } else if (action === 'back') {
    actionBtn = `<button class="header-action" onclick="history.back()" aria-label="Volver">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15,18 9,12 15,6"/></svg>
    </button>`;
  }

  el.innerHTML = `
    <img class="header-logo" src="${logo}" alt="${title}" onerror="this.src='icons/inicio.png'">
    <div class="header-title">
      <h1>${title}</h1>
      ${subtitle ? `<span>${subtitle}</span>` : ''}
    </div>
    ${actionBtn}`;
}

// ── Bottom nav ────────────────────────────────────
function renderNav(activeId) {
  const el = document.getElementById('bottom-nav');
  if (!el) return;
  el.innerHTML = NAV_TABS.map(t => `
    <a class="nav-tab ${t.id === activeId ? 'active' : ''}" href="${t.href}">
      ${t.icon}
      <span>${t.label}</span>
    </a>`).join('');
}

// ── Sheets ────────────────────────────────────────
function openSheet(id) {
  const el = document.getElementById(id);
  if (!el) return;
  closeAllDropdowns();
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
  history.pushState({ sheet: id }, '');
}
function closeSheet(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  if (!document.querySelector('.overlay.open')) document.body.style.overflow = '';
}
window.addEventListener('popstate', () => {
  const open = document.querySelector('.overlay.open');
  if (open) {
    open.classList.remove('open');
    document.body.style.overflow = '';
    history.pushState({}, '');
  }
});
document.addEventListener('click', e => {
  if (e.target.classList.contains('overlay')) {
    e.target.classList.remove('open');
    if (!document.querySelector('.overlay.open')) document.body.style.overflow = '';
  }
});

// ── Toast ─────────────────────────────────────────
function toast(msg, type = 'ok') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => { requestAnimationFrame(() => t.classList.add('show')); });
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2800);
}

// ── Loading / Empty ───────────────────────────────
function showLoading(id) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = `<div class="spinner-wrap"><div class="spinner"></div></div>`;
}
function showEmpty(id, msg = 'Sin datos', icon = '') {
  const el = document.getElementById(id);
  if (el) el.innerHTML = `<div class="empty-state">${icon ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${icon}</svg>` : ''}<span>${msg}</span></div>`;
}

// ── Confirm dialog ────────────────────────────────
function confirmar(titulo, texto, onOk, okLabel = 'Confirmar', danger = true) {
  const ov = document.getElementById('confirm-overlay');
  if (!ov) return;
  ov.querySelector('.confirm-title').textContent = titulo;
  ov.querySelector('.confirm-text').textContent  = texto;
  const btn = ov.querySelector('.btn-confirm-ok');
  btn.className = `btn ${danger ? 'btn-danger' : 'btn-primary'}`;
  btn.textContent = okLabel;
  btn.onclick = () => { ov.classList.remove('open'); onOk(); };
  ov.classList.add('open');
}

// ── Cards expandibles ─────────────────────────────
function toggleItem(id) {
  const body  = document.getElementById('body-' + id);
  const chev  = document.getElementById('chev-' + id);
  if (!body) return;
  const open = body.classList.toggle('open');
  if (chev) chev.classList.toggle('open', open);
}

// ── nsel (native select styled) ──────────────────
function nselInit(selId) {
  const sel = document.getElementById(selId);
  if (!sel || sel._nsel) return;
  sel._nsel = true;
  sel.style.display = 'none';

  let wrap = document.getElementById(selId + '-nsel');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = selId + '-nsel';
    wrap.className = 'nsel-wrap';
    sel.parentNode.insertBefore(wrap, sel);
  }
  _nselBuild(selId);

  const obs = new MutationObserver(() => _nselBuild(selId));
  obs.observe(sel, { childList: true, subtree: true, characterData: true });

  try {
    const orig = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    if (orig) Object.defineProperty(sel, 'value', {
      get() { return orig.get.call(this); },
      set(v) { orig.set.call(this, v); setTimeout(() => _nselBuild(selId), 0); },
      configurable: true
    });
  } catch(e) {}
}

function _nselBuild(selId) {
  const sel  = document.getElementById(selId);
  const wrap = document.getElementById(selId + '-nsel');
  if (!sel || !wrap) return;

  const opts    = Array.from(sel.options);
  const curVal  = sel.value;
  const curTxt  = opts.find(o => o.value === curVal)?.text || opts[0]?.text || '—';
  const withSearch = opts.length > 6;

  wrap.innerHTML = `
    <div class="nsel-trigger" id="${selId}-trigger" onclick="nselToggle('${selId}')">
      <span class="nsel-label" id="${selId}-lbl">${curTxt}</span>
      <span class="nsel-arrow" id="${selId}-arrow">▾</span>
    </div>
    <div class="nsel-drop" id="${selId}-drop">
      ${withSearch ? `<div class="nsel-search"><input type="text" placeholder="Buscar…" oninput="nselFilter('${selId}',this.value)" onclick="event.stopPropagation()"></div>` : ''}
      <div id="${selId}-items">
        ${opts.map(o => `
          <div class="nsel-item ${o.value === curVal ? 'sel' : ''}" data-txt="${o.text.toLowerCase()}" onclick="nselPick('${selId}','${o.value.replace(/'/g,"\\'")}',this)">
            <div class="nsel-radio"></div>
            <span>${o.text}</span>
          </div>`).join('')}
      </div>
    </div>`;
}

function nselFilter(selId, q) {
  const items = document.getElementById(selId + '-items');
  if (!items) return;
  const txt = q.toLowerCase().trim();
  items.querySelectorAll('.nsel-item').forEach(item => {
    item.style.display = (!txt || item.dataset.txt.includes(txt)) ? '' : 'none';
  });
}

function nselToggle(selId) {
  const drop   = document.getElementById(selId + '-drop');
  const arrow  = document.getElementById(selId + '-arrow');
  const trigger = document.getElementById(selId + '-trigger');
  if (!drop) return;
  const opening = !drop.classList.contains('open');

  closeAllDropdowns();
  if (!opening) return;

  const rect = trigger.getBoundingClientRect();
  const margin = 10;
  const maxW = window.innerWidth - margin * 2;
  const spaceBelow = window.innerHeight - rect.bottom - margin;
  const spaceAbove = rect.top - margin;

  drop.style.left  = margin + 'px';
  drop.style.width = maxW + 'px';

  if (spaceBelow >= 160 || spaceBelow >= spaceAbove) {
    drop.style.top    = (rect.bottom + 4) + 'px';
    drop.style.bottom = 'auto';
    drop.style.maxHeight = Math.min(spaceBelow, 260) + 'px';
  } else {
    drop.style.bottom = (window.innerHeight - rect.top + 4) + 'px';
    drop.style.top    = 'auto';
    drop.style.maxHeight = Math.min(spaceAbove, 260) + 'px';
  }

  drop.classList.add('open');
  if (arrow) arrow.classList.add('open');
}

function nselPick(selId, val, el) {
  const sel   = document.getElementById(selId);
  const lbl   = document.getElementById(selId + '-lbl');
  const drop  = document.getElementById(selId + '-drop');
  const arrow = document.getElementById(selId + '-arrow');
  if (!sel) return;
  sel.value = val;
  const txt = Array.from(sel.options).find(o => o.value === val)?.text || '—';
  if (lbl) lbl.textContent = txt;
  drop?.querySelectorAll('.nsel-item').forEach(i => i.classList.remove('sel'));
  el?.classList.add('sel');
  drop?.classList.remove('open');
  arrow?.classList.remove('open');
  sel.dispatchEvent(new Event('change', { bubbles: true }));
}

function nselSync(selId) { setTimeout(() => _nselBuild(selId), 0); }

// ── csel (editable select) ────────────────────────
function cselRender(containerId, opciones, seleccionada, noBorrar, onChange, onDelete, onAdd, placeholder) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="csel-trigger" onclick="cselToggle('${containerId}')">
      <span class="csel-trigger-label" id="${containerId}-tlbl">—</span>
      <span class="csel-trigger-arrow" id="${containerId}-tarrow">▾</span>
    </div>
    <div class="csel-dropdown" id="${containerId}-drop">
      <div id="${containerId}-list"></div>
      <div id="${containerId}-addzone"></div>
    </div>`;
  wrap._csel = { opciones: [...opciones], seleccionada, noBorrar, onChange, onDelete, onAdd, placeholder, open: false };
  cselRefresh(containerId);
}

function cselToggle(containerId) {
  const wrap = document.getElementById(containerId);
  if (!wrap?._csel) return;
  const opening = !wrap._csel.open;
  closeAllDropdowns();
  if (!opening) return;

  const trigger = wrap.querySelector('.csel-trigger');
  const drop    = document.getElementById(containerId + '-drop');
  const rect = trigger.getBoundingClientRect();
  const margin = 10;
  const spaceBelow = window.innerHeight - rect.bottom - margin;
  const spaceAbove = rect.top - margin;

  drop.style.left  = margin + 'px';
  drop.style.width = (window.innerWidth - margin * 2) + 'px';

  if (spaceBelow >= 160 || spaceBelow >= spaceAbove) {
    drop.style.top    = (rect.bottom + 4) + 'px';
    drop.style.bottom = 'auto';
    drop.style.maxHeight = Math.min(spaceBelow, 280) + 'px';
  } else {
    drop.style.bottom = (window.innerHeight - rect.top + 4) + 'px';
    drop.style.top    = 'auto';
    drop.style.maxHeight = Math.min(spaceAbove, 280) + 'px';
  }

  drop.classList.add('open');
  wrap._csel.open = true;
  const arrow = document.getElementById(containerId + '-tarrow');
  if (arrow) { arrow.style.transform = 'rotate(180deg)'; }
}

function cselRefresh(containerId) {
  const wrap = document.getElementById(containerId);
  if (!wrap?._csel) return;
  const { opciones, seleccionada, noBorrar, onDelete, onAdd, placeholder } = wrap._csel;
  const lbl = document.getElementById(containerId + '-tlbl');
  if (lbl) lbl.textContent = seleccionada || '—';
  const list = document.getElementById(containerId + '-list');
  if (list) list.innerHTML = opciones.map(op => {
    const sel = op === seleccionada;
    const canDel = onDelete && op !== noBorrar;
    return `<div class="csel-item ${sel ? 'selected' : ''}" onclick="cselSelect('${containerId}','${op.replace(/'/g,"\\'")}')">
      <div class="csel-radio"></div>
      <span class="csel-label">${op}</span>
      ${canDel ? `<button class="csel-del" onclick="event.stopPropagation();cselDelete('${containerId}','${op.replace(/'/g,"\\'")}')">✕</button>` : ''}
    </div>`;
  }).join('');

  const az = document.getElementById(containerId + '-addzone');
  if (az && onAdd) {
    az.innerHTML = `<div class="csel-add">
      <input class="csel-add-inp" id="${containerId}-addinp" placeholder="${placeholder || '+ Añadir…'}"
        onkeydown="if(event.key==='Enter'){event.preventDefault();cselAdd('${containerId}');}">
      <button class="csel-add-btn" onclick="cselAdd('${containerId}')">+</button>
    </div>`;
  }
}

function cselSelect(containerId, val) {
  const wrap = document.getElementById(containerId);
  if (!wrap?._csel) return;
  wrap._csel.seleccionada = val;
  wrap._csel.open = false;
  const drop = document.getElementById(containerId + '-drop');
  drop?.classList.remove('open');
  const arrow = document.getElementById(containerId + '-tarrow');
  if (arrow) arrow.style.transform = '';
  cselRefresh(containerId);
  if (wrap._csel.onChange) wrap._csel.onChange(val);
}

function cselDelete(containerId, val) {
  const wrap = document.getElementById(containerId);
  if (!wrap?._csel) return;
  const s = wrap._csel;
  s.opciones = s.opciones.filter(o => o !== val);
  if (s.seleccionada === val) s.seleccionada = s.opciones[0] || '';
  cselRefresh(containerId);
  if (s.onDelete) s.onDelete(val, s.opciones, s.seleccionada);
}

function cselAdd(containerId) {
  const wrap = document.getElementById(containerId);
  if (!wrap?._csel) return;
  const inp = document.getElementById(containerId + '-addinp');
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) { inp.focus(); return; }
  const s = wrap._csel;
  if (!s.opciones.includes(val)) s.opciones.push(val);
  s.seleccionada = val;
  inp.value = '';
  cselRefresh(containerId);
  if (s.onAdd) s.onAdd(val, s.opciones);
  inp.focus();
}

function cselGetValue(containerId) {
  return document.getElementById(containerId)?._csel?.seleccionada ?? '';
}
function cselSetValue(containerId, val) {
  const wrap = document.getElementById(containerId);
  if (!wrap?._csel) return;
  wrap._csel.seleccionada = val;
  cselRefresh(containerId);
}

// ── Close all dropdowns ───────────────────────────
function closeAllDropdowns() {
  document.querySelectorAll('.nsel-drop.open').forEach(d => {
    d.classList.remove('open');
    const id = d.id.replace('-drop','');
    const arrow = document.getElementById(id + '-arrow');
    if (arrow) arrow.classList.remove('open');
  });
  document.querySelectorAll('.csel-dropdown.open').forEach(d => {
    d.classList.remove('open');
    const id = d.id.replace('-drop','');
    const wrap = document.getElementById(id);
    if (wrap?._csel) { wrap._csel.open = false; }
    const arrow = document.getElementById(id + '-tarrow');
    if (arrow) arrow.style.transform = '';
  });
}

document.addEventListener('click', e => {
  if (!e.target.closest('.nsel-wrap') && !e.target.closest('.csel-wrap')) closeAllDropdowns();
});
window.addEventListener('scroll', e => {
  if (e.target instanceof Element && (e.target.closest('.nsel-drop') || e.target.closest('.csel-dropdown'))) return;
  closeAllDropdowns();
}, true);

// ── Hour picker ───────────────────────────────────
function hpickInit(prefix, hVal, mVal) {
  hpickSet(prefix + '-h', hVal ?? 10, Array.from({length:24}, (_,i) => i));
  hpickSet(prefix + '-m', mVal ?? 0,  [0,5,10,15,20,25,30,35,40,45,50,55]);
}

function hpickSet(id, val, opts) {
  const valEl  = document.getElementById(id + '-val');
  const dropEl = document.getElementById(id + '-drop');
  if (!valEl || !dropEl) return;
  valEl.dataset.val = val;
  valEl.firstChild.textContent = String(val).padStart(2,'0');
  dropEl.innerHTML = opts.map(o =>
    `<div class="hour-opt ${o===val?'sel':''}" onclick="hpickPick('${id}',${o},this)">${String(o).padStart(2,'0')}</div>`
  ).join('');
}

function hpickStep(id, delta) {
  const valEl = document.getElementById(id + '-val');
  if (!valEl) return;
  const dropEl = document.getElementById(id + '-drop');
  const opts = Array.from(dropEl?.querySelectorAll('.hour-opt') || []).map(o => +o.textContent);
  const cur = +valEl.dataset.val;
  const idx = opts.indexOf(cur);
  const next = opts[(idx + delta + opts.length) % opts.length];
  valEl.dataset.val = next;
  valEl.firstChild.textContent = String(next).padStart(2,'0');
  dropEl?.querySelectorAll('.hour-opt').forEach(o => o.classList.toggle('sel', +o.textContent === next));
}

function hpickToggle(id) {
  const drop  = document.getElementById(id + '-drop');
  const box   = document.getElementById(id + '-box');
  if (!drop) return;
  const opening = !drop.classList.contains('open');
  closeAllDropdowns();
  document.querySelectorAll('.hour-drop.open').forEach(d => { d.classList.remove('open'); d.closest('.hour-box')?.classList.remove('focus'); });
  if (!opening) return;
  const rect = box?.getBoundingClientRect() || { bottom: 100, left: 0, right: 80 };
  drop.style.top   = (rect.bottom + 4) + 'px';
  drop.style.left  = rect.left + 'px';
  drop.style.width = (rect.right - rect.left) + 'px';
  drop.classList.add('open');
  box?.classList.add('focus');
  // Scroll to selected
  const sel = drop.querySelector('.sel');
  if (sel) setTimeout(() => sel.scrollIntoView({ block: 'nearest' }), 50);
}

function hpickPick(id, val, el) {
  const valEl = document.getElementById(id + '-val');
  const drop  = document.getElementById(id + '-drop');
  const box   = document.getElementById(id + '-box');
  if (!valEl) return;
  valEl.dataset.val = val;
  valEl.firstChild.textContent = String(val).padStart(2,'0');
  drop?.querySelectorAll('.hour-opt').forEach(o => o.classList.toggle('sel', +o.textContent === val));
  drop?.classList.remove('open');
  box?.classList.remove('focus');
}

function hpickGet(prefix) {
  const h = document.getElementById(prefix + '-h-val')?.dataset.val ?? 10;
  const m = document.getElementById(prefix + '-m-val')?.dataset.val ?? 0;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
}

function hpickSetFromStr(prefix, timeStr) {
  if (!timeStr) return;
  const [h, m] = timeStr.split(':').map(Number);
  hpickSet(prefix + '-h', h, Array.from({length:24}, (_,i) => i));
  hpickSet(prefix + '-m', m, [0,5,10,15,20,25,30,35,40,45,50,55]);
}

// ── Nivel genérico — diálogo ──────────────────────
function mostrarDialogoGenerico(nivelNuevo, onConfirm) {
  document.getElementById('_dg')?.remove();
  const div = document.createElement('div');
  div.id = '_dg';
  div.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:700;display:flex;align-items:center;justify-content:center;padding:24px;backdrop-filter:blur(4px)';
  const btns = NIVELES_GENERICOS.map(g => {
    const c = _COLOR_GENERICOS[g];
    return `<button onclick="window._dgc('${g}')" style="padding:11px 14px;border-radius:10px;border:2px solid ${c.tx};background:${c.bg};color:${c.tx};font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;text-align:left;width:100%">${g}</button>`;
  }).join('');
  div.innerHTML = `<div style="background:#fff;border-radius:20px;padding:22px 18px;width:100%;max-width:320px;box-shadow:0 16px 48px rgba(0,0,0,.16)">
    <div style="font-size:15px;font-weight:700;color:#0F1117;margin-bottom:6px">Nuevo nivel: <em>${nivelNuevo}</em></div>
    <div style="font-size:13px;color:#6B7280;margin-bottom:18px;line-height:1.5">¿A qué nivel genérico corresponde? Sirve para agrupar en filtros y estadísticas.</div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">${btns}</div>
    <button onclick="window._dgc('')" style="width:100%;padding:10px;border-radius:10px;border:1.5px solid #E8EAED;background:#F7F8FA;color:#6B7280;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">Sin agrupar</button>
  </div>`;
  document.body.appendChild(div);
  window._dgc = gen => { div.remove(); delete window._dgc; onConfirm(gen); };
}

// ── Misc utils ────────────────────────────────────
function calcHoraFin(horaIni, durMin) {
  const [h, m] = horaIni.split(':').map(Number);
  const t = h * 60 + m + (+durMin);
  return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;
}

function formatFecha(iso) {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00');
  const dias  = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return `${dias[d.getDay()]} ${d.getDate()} ${meses[d.getMonth()]}`;
}

function formatFechaLarga(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

// ── PG namespace para menu y config ───────────────
const PG = {
  openMenu() { openSheet('sheet-menu'); },
  closeMenu() { closeSheet('sheet-menu'); },
  openConfig() {
    PG.closeMenu();
    const name = document.querySelector('#app-header h1')?.textContent || '';
    const logo = Store?.escuelaId ? (localStorage.getItem('pg_logo_' + Store.escuelaId) || '') : '';
    const inp = document.getElementById('cfg-nombre');
    const img = document.getElementById('cfg-logo-preview');
    if (inp) inp.value = name;
    if (img) img.src = logo || 'icons/inicio.png';
    openSheet('sheet-config');
  },
  async saveConfig() {
    const nombre = document.getElementById('cfg-nombre')?.value.trim();
    if (!nombre) { toast('Escribe el nombre', 'warn'); return; }
    try {
      const { error } = await _sb.from('escuelas').update({ nombre }).eq('id', Store.escuelaId);
      if (error) throw error;
      if (PG._logoB64) localStorage.setItem('pg_logo_' + Store.escuelaId, PG._logoB64);
      localStorage.setItem('pg_name_' + Store.escuelaId, nombre);
      renderHeader({ title: nombre, subtitle: 'Panel de gestión' });
      closeSheet('sheet-config');
      toast('Guardado ✓');
    } catch(e) { toast('Error al guardar', 'err'); }
  },
  _logoB64: null,
  onLogoChange(e) {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      PG._logoB64 = ev.target.result;
      const img = document.getElementById('cfg-logo-preview');
      if (img) img.src = PG._logoB64;
    };
    reader.readAsDataURL(file);
  }
};

// ── Global menu + config sheets HTML ─────────────
// Inyectado via includeGlobalSheets() en cada página
function includeGlobalSheets() {
  const existing = document.getElementById('_global-sheets');
  if (existing) return;
  const div = document.createElement('div');
  div.id = '_global-sheets';
  div.innerHTML = `
  <!-- Menu sheet -->
  <div class="overlay" id="sheet-menu">
    <div class="sheet">
      <div class="sheet-drag"></div>
      <div class="sheet-header">
        <span class="sheet-title">Menú</span>
        <button class="sheet-close" onclick="PG.closeMenu()">✕</button>
      </div>
      <div class="sheet-body" style="gap:6px">
        <button onclick="PG.openConfig()" style="display:flex;align-items:center;gap:14px;padding:14px;border-radius:12px;border:none;background:var(--surface2);width:100%;font-family:var(--font);cursor:pointer;text-align:left">
          <div style="width:38px;height:38px;border-radius:10px;background:var(--accent-lt);display:flex;align-items:center;justify-content:center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>
          </div>
          <div><div style="font-size:14px;font-weight:600;color:var(--text-1)">Configurar escuela</div><div style="font-size:12px;color:var(--text-3);margin-top:1px">Nombre y logo</div></div>
          <span style="margin-left:auto;color:var(--text-3)">›</span>
        </button>
        <button onclick="logout()" style="display:flex;align-items:center;gap:14px;padding:14px;border-radius:12px;border:none;background:var(--surface2);width:100%;font-family:var(--font);cursor:pointer;text-align:left">
          <div style="width:38px;height:38px;border-radius:10px;background:var(--red-lt);display:flex;align-items:center;justify-content:center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
          </div>
          <div><div style="font-size:14px;font-weight:600;color:var(--text-1)">Cerrar sesión</div></div>
        </button>
      </div>
    </div>
  </div>

  <!-- Config sheet -->
  <div class="overlay" id="sheet-config">
    <div class="sheet">
      <div class="sheet-drag"></div>
      <div class="sheet-header">
        <span class="sheet-title">Configurar escuela</span>
        <button class="sheet-close" onclick="closeSheet('sheet-config')">✕</button>
      </div>
      <div class="sheet-body">
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 0 4px">
          <div style="position:relative;cursor:pointer" onclick="document.getElementById('_logo-inp').click()">
            <img id="cfg-logo-preview" src="icons/inicio.png" style="width:72px;height:72px;border-radius:18px;object-fit:cover;border:2px solid var(--border)">
            <div style="position:absolute;bottom:-4px;right:-4px;width:24px;height:24px;border-radius:8px;background:var(--accent);display:flex;align-items:center;justify-content:center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </div>
          </div>
          <span style="font-size:12px;color:var(--text-3)">Toca para cambiar el logo</span>
          <input type="file" id="_logo-inp" accept="image/*" style="display:none" onchange="PG.onLogoChange(event)">
        </div>
        <div class="form-group">
          <label class="form-label">Nombre de la escuela</label>
          <input class="form-input" id="cfg-nombre" placeholder="Ej: Club Pádel Norte">
        </div>
      </div>
      <div class="sheet-footer">
        <button class="btn btn-secondary" onclick="closeSheet('sheet-config')">Cancelar</button>
        <button class="btn btn-primary" onclick="PG.saveConfig()">✓ Guardar</button>
      </div>
    </div>
  </div>

  <!-- Confirm dialog -->
  <div class="confirm-overlay" id="confirm-overlay">
    <div class="confirm-box">
      <div class="confirm-title">¿Estás seguro?</div>
      <div class="confirm-text" id="confirm-text"></div>
      <div class="confirm-btns">
        <button class="btn btn-secondary" onclick="document.getElementById('confirm-overlay').classList.remove('open')">Cancelar</button>
        <button class="btn btn-danger btn-confirm-ok">Eliminar</button>
      </div>
    </div>
  </div>`;
  document.body.appendChild(div);
}
