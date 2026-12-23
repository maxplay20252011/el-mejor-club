/* ===================== Ideas v4 — interfaz =====================
   Se carga despues de extras.js. Nada se guarda: todo vive en memoria mientras la pagina esta abierta. */

/* ---------- avatares dibujados (sin fotos de personas reales) ---------- */
const AV_PIEL = ['#f6dfc8', '#f2d3b5', '#e5b894', '#c68c5f', '#a56a3f', '#7a4a2a'];
const AV_PELO = ['#1a110a', '#3b2412', '#6b4423', '#b07a2f', '#d8b66a', '#8d8d8d', '#a8321f'];
function avatarSvg(semilla){
  const h = hashStr('av' + semilla) >>> 0, b = n => (h >>> n) & 7;
  const piel = AV_PIEL[b(0) % AV_PIEL.length], pelo = AV_PELO[b(3) % AV_PELO.length], estilo = b(6) % 4;
  const boca = b(9) % 3 === 0 ? 'M14 27 Q20 31 26 27' : b(9) % 3 === 1 ? 'M15 28 H25' : 'M14 28 Q20 26 26 28';
  const peloSvg = estilo === 0 ? `<path d="M8 19 Q8 5 20 5 Q32 5 32 19 Q28 11 20 11 Q12 11 8 19Z" fill="${pelo}"/>`
    : estilo === 1 ? `<path d="M7 22 Q6 4 20 4 Q34 4 33 22 L30 14 Q20 9 10 14Z" fill="${pelo}"/>`
    : estilo === 2 ? `<path d="M9 16 Q12 6 20 6 Q28 6 31 16 Q20 10 9 16Z" fill="${pelo}"/>` : '';
  const barba = b(12) % 4 === 0 ? `<path d="M11 24 Q20 38 29 24 Q29 33 20 35 Q11 33 11 24Z" fill="${pelo}" opacity=".85"/>` : '';
  const lentes = b(15) % 5 === 0 ? `<g fill="none" stroke="#222" stroke-width="1.3"><circle cx="15" cy="20" r="3.4"/><circle cx="25" cy="20" r="3.4"/><path d="M18.4 20 H21.6"/></g>` : '';
  return `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="20" fill="#2a3552"/><rect x="9" y="30" width="22" height="12" rx="6" fill="var(--gold)"/><circle cx="20" cy="19" r="11" fill="${piel}"/>${barba}${peloSvg}<circle cx="15.5" cy="20" r="1.5" fill="#222"/><circle cx="24.5" cy="20" r="1.5" fill="#222"/>${lentes}<path d="${boca}" stroke="#7a3a2a" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`;
}

/* ---------- retos en la portada ---------- */
function menuExtraHtml(){
  const r = ui.reto && RETOS.indexOf(ui.reto) > 0 ? ui.reto : 'ninguno';
  return `<div class="reto-bloque"><div class="label">${esc(t('reto.titulo'))}</div>
    <div class="tabs sm reto-tabs" role="group" aria-label="${esc(t('reto.titulo'))}">${RETOS.map(x => `<button class="tab ${r === x ? 'on' : ''}" data-act="reto" data-v="${x}" aria-pressed="${r === x}">${esc(t('reto.' + x))}</button>`).join('')}</div>
    <p class="mut">${esc(t('reto.' + r + '.d'))}</p></div>`;
}

/* ---------- botones de la pantalla de eventos ---------- */
function botonesIdeasHtml(){
  const voz = typeof window !== 'undefined' && 'speechSynthesis' in window ? `<button class="btn ghost sm" data-act="leerVoz">🔊 ${esc(t('voz.leer'))}</button>` : '';
  return `<button class="btn ghost sm" data-act="abrirDialogo" data-v="banco">🏦 ${esc(t('banco.btn'))}</button>${typeof botonesDivHtml === 'function' ? botonesDivHtml() : ''}${voz}`;
}

/* ---------- dialogos: banco y sala de trofeos ---------- */
DIALOGOS.banco = () => {
  if(!state) return '';
  const deuda = state.deuda || 0, tope = BANCO_TOPE;
  const pedir = [100, 250].map(n => `<button class="btn sm" data-act="prestamo" data-v="${n}" ${deuda + n > tope ? 'disabled' : ''}>${esc(t('banco.pedir', { n: fmtCaja(n) }))}</button>`).join('');
  const pagar = deuda ? [100, 250].filter(n => n < deuda).map(n => `<button class="btn sm" data-act="pagarDeuda" data-v="${n}" ${state.stats.caja < n ? 'disabled' : ''}>${esc(t('banco.pagar', { n: fmtCaja(n) }))}</button>`).join('')
    + `<button class="btn sm primary" data-act="pagarDeuda" data-v="todo" ${state.stats.caja < deuda ? 'disabled' : ''}>${esc(t('banco.todo'))}</button>` : '';
  return `<h2 id="dlgTit2" tabindex="-1">${esc(t('banco.titulo'))}</h2>
    <div class="hist"><div class="hrow"><span>${esc(t('banco.caja', { n: fmtCaja(state.stats.caja) }))}</span></div>
    <div class="hrow"><span>${esc(deuda ? t('banco.deuda', { n: fmtCaja(deuda), pct: BANCO_TASA }) : t('banco.sinDeuda'))}</span></div></div>
    <div class="rowbtn">${pedir}</div>${pagar ? `<div class="rowbtn">${pagar}</div>` : ''}${cerrarBtn()}`;
};
DIALOGOS.trofeos = () => {
  const h = leerHist().filter(x => x.pos === 1 || x.copa === 'campeon');
  const filas = h.map(x => `<div class="hrow"><span>🏆 ${esc(x.club)}</span><span class="mut">${[x.pos === 1 ? esc(t('trofeos.liga')) : '', x.copa === 'campeon' ? esc(t('trofeos.copa')) : ''].filter(Boolean).join(' · ')}</span></div>`).join('');
  return `<h2 id="dlgTit2" tabindex="-1">${esc(t('trofeos.titulo'))}</h2>${filas ? `<div class="hist">${filas}</div>` : `<p class="mut">${esc(t('trofeos.vacio'))}</p>`}<p class="mut">${esc(t('trofeos.nota'))}</p>${cerrarBtn()}`;
};

/* ---------- voz ---------- */
const VOZ_LANG = { es: 'es-ES', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', it: 'it-IT' };
function leerEventoEnVoz(){
  if(!('speechSynthesis' in window)) return;
  if(speechSynthesis.speaking){ speechSynthesis.cancel(); return; }
  const ev = eventoActual(), ctx = state.ctx; if(!ev || !ctx) return;
  const txt = sustituirTexto(ev.titulo, ctx) + '. ' + sustituirTexto(ev.contexto, ctx) + ' ' + ev.opciones.map((o, i) => (i + 1) + '. ' + sustituirTexto(o.texto, ctx)).join('. ');
  const u = new SpeechSynthesisUtterance(txt); u.lang = VOZ_LANG[LANG] || 'es-ES';
  speechSynthesis.speak(u);
}

/* ---------- historia: rachas y grafico de caja ---------- */
function rachasHtml(){
  const r = rachas();
  if(!r.n) return `<h3 class="sub">${esc(t('rachas.titulo'))}</h3><p class="mut center">${esc(t('rachas.vacio'))}</p>`;
  const fila = txt => `<div class="hrow"><span>${esc(txt)}</span></div>`;
  return `<h3 class="sub">${esc(t('rachas.titulo'))}</h3><div class="hist">${fila(t('rachas.invicto', { n: r.sinPerder }))}${fila(t('rachas.victorias', { n: r.victorias }))}${r.goleada ? fila(t('rachas.goleada', { gf: r.goleada.gf, ga: r.goleada.ga, rival: r.goleada.rival })) : ''}</div>`;
}
function cajaSvg(){
  const c = (state.curva || []).map(p => p.c);
  if(c.length < 2) return '';
  const W = 320, H = 110, px = 34, py = 10, w = W - px - 8, h = H - py * 2;
  const mn = Math.min(0, ...c), mx = Math.max(...c, mn + 10), y = v => py + h - ((v - mn) / (mx - mn)) * h, x = i => px + (w * i) / (c.length - 1);
  const cero = `<line x1="${px}" x2="${W - 8}" y1="${y(0)}" y2="${y(0)}" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="3 3"/><text x="${px - 4}" y="${y(0) + 3}" text-anchor="end" font-size="8" fill="currentColor" opacity=".6">0</text><text x="${px - 4}" y="${y(mx) + 8}" text-anchor="end" font-size="8" fill="currentColor" opacity=".6">${Math.round(mx)}</text>`;
  const linea = `<polyline fill="none" stroke="#35d98c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" points="${c.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ')}"/>`;
  return `<h3 class="sub">${esc(t('caja.grafico'))}</h3><div class="graf"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('caja.grafico') + ': ' + fmtCaja(c[0]) + ' → ' + fmtCaja(c[c.length - 1]))}">${cero}${linea}</svg></div>`;
}

/* ---------- partido: clima y estadisticas ---------- */
function estadPartidoHtml(p){
  const e = estadPartido(p);
  const fila = (k, a, b, suf) => { const tot = (a + b) || 1; return `<div class="estrow"><b>${a}${suf || ''}</b><div class="estbar" role="img" aria-label="${esc(t('est.' + k) + ': ' + a + ' - ' + b)}"><i style="width:${Math.round(a / tot * 100)}%"></i></div><b>${b}${suf || ''}</b><span class="mut">${esc(t('est.' + k))}</span></div>`; };
  return `<div class="nota estad"><b>${esc(t('est.titulo'))}</b>${fila('posesion', e.posesion[0], e.posesion[1], '%')}${fila('remates', e.remates[0], e.remates[1])}${fila('arco', e.arco[0], e.arco[1])}</div>`;
}

/* ---------- acciones ---------- */
function onActIdeas(act, v){
  switch(act){
    case 'reto': ui.reto = RETOS.indexOf(v) > 0 ? v : null; render(); return true;
    case 'prestamo': pedirPrestamo(Number(v)); render(); return true;
    case 'pagarDeuda': pagarDeuda(v); render(); return true;
    case 'leerVoz': leerEventoEnVoz(); return true;
    case 'toggleTouch': A11Y.touch = !A11Y.touch; aplicarA11y(); render(); return true;
    default: return typeof onActDiversion === 'function' ? onActDiversion(act, v) : false;
  }
}

/* ---------- panel de depuracion visible (solo con ?debug=1) ---------- */
function ideasPostRender(){
  if(!DEBUG) return;
  let d = document.getElementById('debugPanel');
  if(!d){ d = document.createElement('pre'); d.id = 'debugPanel'; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); }
  const s = typeof state !== 'undefined' && state;
  d.textContent = s ? `screen ${ui.screen}\nseed ${s.seed}\nevento ${s.idx + 1}/${s.eventos.length}\nreto ${s.reto || '-'}\ndeuda ${s.deuda || 0}\nstats ${JSON.stringify(s.stats)}` : 'screen ' + ui.screen;
}
