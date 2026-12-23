/* ===================== Visual: ilustraciones, confeti, temas ===================== */

/* Ilustracion de estadio para la portada. Usa var(--gold) para teñirse con el tema. */
function heroSvg(){
  const gente = [];
  for(let r = 0; r < 4; r++){
    for(let i = 0; i < 46; i++){
      const a = Math.PI * (1.04 + (i / 45) * 0.92);
      const rx = 168 + r * 13, ry = 62 + r * 11;
      const x = 200 + Math.cos(a) * rx, y = 138 + Math.sin(a) * ry;
      const col = ['#e8c56b', '#5ec9ff', '#ff7a8a', '#eef1f7', '#35d98c'][(i * 7 + r * 3) % 5];
      gente.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.9" fill="${col}"/>`);
    }
  }
  return `<svg viewBox="0 0 400 230" role="img" aria-label="${esc(t('app.titulo'))}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1226"/><stop offset="1" stop-color="#14233f"/></linearGradient>
    <linearGradient id="hHaz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf" stop-opacity=".95"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></linearGradient>
    <linearGradient id="hCesped" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b8a4d"/><stop offset="1" stop-color="#14522d"/></linearGradient>
    <linearGradient id="hTribuna" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5e"/><stop offset="1" stop-color="#101a2e"/></linearGradient>
    <radialGradient id="hLuz"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
    <clipPath id="hRedondo"><rect width="400" height="230" rx="26"/></clipPath>
  </defs>
  <g clip-path="url(#hRedondo)">
    <rect width="400" height="230" fill="url(#hCielo)"/>
    <g fill="#fff" opacity=".8">${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97 % 400)}" cy="${(i * 53 % 80) + 6}" r="${i % 3 ? .8 : 1.3}"/>`).join('')}</g>
    <path d="M0 150 Q200 70 400 150 L400 230 L0 230Z" fill="url(#hTribuna)"/>
    <path d="M20 160 Q200 86 380 160" fill="none" stroke="#ffffff22" stroke-width="2"/>
    <path d="M10 176 Q200 100 390 176" fill="none" stroke="#ffffff1a" stroke-width="2"/>
    <g class="gente">${gente.join('')}</g>
    <ellipse cx="200" cy="190" rx="176" ry="38" fill="url(#hCesped)"/>
    <g opacity=".22" fill="#fff">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${30 + i * 48}" y="156" width="24" height="68" transform="skewX(-8)"/>`).join('')}</g>
    <ellipse cx="200" cy="190" rx="176" ry="38" fill="none" stroke="#ffffffcc" stroke-width="2.2"/>
    <line x1="200" y1="152" x2="200" y2="228" stroke="#ffffffaa" stroke-width="1.6"/>
    <ellipse cx="200" cy="190" rx="26" ry="9" fill="none" stroke="#ffffffaa" stroke-width="1.6"/>
    <rect x="30" y="176" width="22" height="28" rx="2" fill="none" stroke="#ffffffaa" stroke-width="1.4"/>
    <rect x="348" y="176" width="22" height="28" rx="2" fill="none" stroke="#ffffffaa" stroke-width="1.4"/>
    <g class="haz"><path d="M54 40 L150 214 L-6 214Z" fill="url(#hHaz)" opacity=".5"/></g>
    <g class="haz b"><path d="M346 40 L406 214 L250 214Z" fill="url(#hHaz)" opacity=".5"/></g>
    <g class="lamp"><rect x="46" y="38" width="16" height="52" fill="#0b1426"/><rect x="38" y="30" width="32" height="12" rx="3" fill="#1b2a47"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${43 + i * 7}" cy="36" r="3" fill="#fff6cf"/>`).join('')}<circle cx="54" cy="36" r="24" fill="url(#hLuz)" opacity=".7"/></g>
    <g class="lamp"><rect x="338" y="38" width="16" height="52" fill="#0b1426"/><rect x="330" y="30" width="32" height="12" rx="3" fill="#1b2a47"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${335 + i * 7}" cy="36" r="3" fill="#fff6cf"/>`).join('')}<circle cx="346" cy="36" r="24" fill="url(#hLuz)" opacity=".7"/></g>
    <g class="pelota"><circle cx="150" cy="198" r="6" fill="#fff" stroke="#111" stroke-width=".8"/><path d="M150 194l3 2-1 4h-4l-1-4z" fill="#111"/></g>
    <rect x="0" y="0" width="400" height="230" fill="none" stroke="var(--gold)" stroke-opacity=".35" stroke-width="2" rx="26"/>
  </g></svg>`;
}

function medallaSvg(emoji){
  return `<div class="trofeo" aria-hidden="true">${emoji}</div>`;
}

/* ---------- confeti ---------- */
function confeti(n){
  if(typeof A11Y !== 'undefined' && A11Y.rm) return;
  const wrap = document.createElement('div');
  wrap.className = 'confeti'; wrap.setAttribute('aria-hidden', 'true');
  const cols = ['#e8c56b', '#5ec9ff', '#ff7a8a', '#35d98c', '#c79bff', '#ffffff'];
  let h = '';
  for(let i = 0; i < (n || 70); i++){
    h += `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};--x:${(Math.random() - .5) * 220}px;--r:${Math.floor(Math.random() * 900 - 300)}deg;--d:${(2.2 + Math.random() * 2).toFixed(2)}s;--w:${(Math.random() * .8).toFixed(2)}s"></i>`;
  }
  wrap.innerHTML = h;
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 5200);
}

function toast(msg){
  document.querySelectorAll('.toast').forEach(x => x.remove());
  const d = document.createElement('div');
  d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 3200);
}

/* ---------- temas ---------- */
const TEMAS_UI = ['oscuro', 'claro', 'club'];
function luminancia(hex){
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if(!m) return 0;
  const n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}
function coloresClub(cr){
  const hex = [cr.fieldTincture, cr.ordinaryTincture, cr.divisionTincture2, cr.chargeTincture, cr.ornamentoTincture].map(k => TINCTURE_HEX[k]).filter(Boolean);
  if(!hex.length) return null;
  // acento: el mas claro que no sea casi blanco (se lee sobre fondo oscuro); secundario: el mas oscuro
  const orden = hex.slice().sort((a, b) => luminancia(b) - luminancia(a));
  const acento = orden.find(h => luminancia(h) > 0.35 && luminancia(h) < 0.93) || orden[0];
  const oscuro = orden[orden.length - 1];
  return { acento, oscuro };
}
function aplicarTema(){
  const h = document.documentElement, A = A11Y;
  h.classList.toggle('light', A.tema === 'claro');
  h.classList.toggle('club', A.tema === 'club');
  ['retro', 'diario', 'tv'].forEach(x => h.classList.toggle('tema-' + x, A.tema === x));
  h.classList.toggle('touch', !!A.touch);
  h.classList.toggle('dalto', !!A.dalto);
  h.classList.toggle('disl', !!A.disl);
  h.classList.toggle('simple', !!A.simple);
  const meta = document.querySelector('meta[name=theme-color]');
  if(meta) meta.setAttribute('content', A.tema === 'claro' ? '#eef1f6' : A.tema === 'diario' ? '#efe7d4' : A.tema === 'retro' ? '#1a0b2e' : '#060910');
  if(typeof state !== 'undefined' && state && state.club && state.club.crest){
    const c = coloresClub(state.club.crest);
    if(c){ h.style.setProperty('--club1', c.acento); h.style.setProperty('--club2', c.oscuro); }
  }
}
/* hook que ui.js llama despues de cada render */
function postRender(pantalla){
  aplicarTema();
  const h = document.documentElement;
  h.dir = (typeof LANG !== 'undefined' && LANG === 'ar') ? 'rtl' : 'ltr';
  if(typeof gestionarTimerPartido === 'function') gestionarTimerPartido();
  if(typeof ideasPostRender === 'function') ideasPostRender(pantalla);
  if(typeof divPostRender === 'function') divPostRender(pantalla);
  if(typeof state !== 'undefined' && state && state.avisoDiv && pantalla !== 'inicio'){ const k = state.avisoDiv; state.avisoDiv = null; setTimeout(() => toast(t(k === 'sube' ? 'div.sube' : 'div.baja')), 500); }
  if(pantalla === 'evento' && !ui.dialogo && typeof mostrarTutorial === 'function' && lsGet('vd_tuto', '0') !== '1'){ mostrarTutorial(false); render(); return; }
  if(pantalla === 'final' && state && !state.fin && !state._confeti){
    const pos = miPuesto();
    if(pos === 1 || state.copa.estado === 'campeon'){ state._confeti = true; setTimeout(() => confeti(90), 350); }
  }
}
