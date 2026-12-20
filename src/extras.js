/* ===================== Extras v3: guardados, desafio diario, partido en vivo, historia, tutorial, PWA ===================== */

const VERSION = '3.0.0';
const lsGet = (k, d) => { try{ const v = localStorage.getItem(k); return v === null ? d : v; }catch(e){ return d; } };
const lsSet = (k, v) => { try{ localStorage.setItem(k, v); }catch(e){} };
const DEBUG = /[?&]debug=1/.test(typeof location !== 'undefined' ? location.search : '') || lsGet('vd_debug', '0') === '1';
function dbg(){ if(DEBUG) console.log.apply(console, ['[VD]'].concat([].slice.call(arguments))); }

/* titulos de pantalla para lectores de pantalla */
(function(){
  const P = { es:['Historia','Partido en vivo'], en:['History','Live match'], pt:['Histórico','Jogo ao vivo'], fr:['Historique','Match en direct'], it:['Cronologia','Partita in diretta'] };
  Object.keys(P).forEach(l => { I18N[l] = Object.assign(I18N[l] || {}, { 'pantalla.historia': P[l][0], 'pantalla.partidoVivo': P[l][1] }); });
})();

/* ---------- errores: avisar sin romper la partida ---------- */
(function(){
  let avisado = false;
  const aviso = e => { dbg('error', e && (e.message || e.reason)); if(!avisado){ avisado = true; try{ toast(t('err.generico')); }catch(x){} } };
  window.addEventListener('error', aviso);
  window.addEventListener('unhandledrejection', aviso);
})();

/* ---------- partidas guardadas (3 espacios + autoguardado) ---------- */
const SLOT_N = 3;
function serializarPartida(){
  if(!state || state.fin) return null;
  return { v: 2, f: Date.now(), state: Object.assign({}, state, { rng: state.rng.estado(), rngEv: state.rngEv.estado(), ctx: null, resultado: null }) };
}
function leerSlot(n){
  try{ const g = JSON.parse(localStorage.getItem('vd_slot_' + n)); return g && g.v === 2 && g.state && g.state.club ? g : null; }catch(e){ return null; }
}
function guardarSlot(n){
  const p = serializarPartida();
  if(!p){ toast(t('slot.nada')); return false; }
  lsSet('vd_slot_' + n, JSON.stringify(p)); toast(t('slot.ok')); return true;
}
function cargarSlot(n){
  const g = leerSlot(n); if(!g) return false;
  lsSet(SAVE_KEY, JSON.stringify(g));
  const ok = cargarPartida(); if(ok) toast(t('slot.cargada'));
  return ok;
}
function infoPartida(g){
  const s = g.state;
  return t('slot.info', { club: s.club.nombre, temp: s.temporada || 1, n: Math.min(s.idx + 1, s.eventos.length), total: s.eventos.length });
}
function exportarPartida(){
  const p = serializarPartida() || hayGuardado();
  if(!p){ toast(t('exp.nada')); return; }
  const data = { app: 'volvete-dirigente', version: VERSION, exportado: new Date().toISOString(), partida: p, historial: leerHist() };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = 'volvete-dirigente-partida.json';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 3000);
  toast(t('exp.ok'));
}
function importarTexto(txt){
  try{
    const d = JSON.parse(txt), p = d && d.partida, s = p && p.state;
    if(!d || d.app !== 'volvete-dirigente' || !p || p.v !== 2 || !s || !s.club || typeof s.club.nombre !== 'string' || !Array.isArray(s.plantel) || !Array.isArray(s.eventos) || !s.stats) throw new Error('formato');
    lsSet(SAVE_KEY, JSON.stringify(p));
    if(Array.isArray(d.historial) && d.historial.length && !leerHist().length) lsSet(HIST_KEY, JSON.stringify(d.historial.slice(0, 30)));
    if(cargarPartida()){ toast(t('imp.ok')); render(); return true; }
  }catch(e){ dbg('import', e); }
  toast(t('imp.mal')); return false;
}
function elegirArchivoImportar(){
  let inp = document.getElementById('fileImp');
  if(!inp){
    inp = document.createElement('input'); inp.type = 'file'; inp.id = 'fileImp'; inp.accept = 'application/json,.json'; inp.hidden = true;
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0]; if(!f) return;
      const r = new FileReader(); r.onload = () => importarTexto(String(r.result)); r.readAsText(f); inp.value = '';
    });
    document.body.appendChild(inp);
  }
  inp.click();
}
function borrarTodo(){
  try{ Object.keys(localStorage).filter(k => k.indexOf('vd_') === 0).forEach(k => localStorage.removeItem(k)); }catch(e){}
  try{ if(window.caches) caches.keys().then(ks => ks.forEach(k => caches.delete(k))); }catch(e){}
  toast(t('borrar.ok'));
  setTimeout(() => location.reload(), 700);
}

/* ---------- estadisticas y nivel de dirigente ---------- */
const NIVEL_XP = [0, 120, 300, 550, 900, 1400];
function estadisticasJugador(){
  const h = leerHist().filter(x => x && typeof x.score === 'number');
  const conPos = h.filter(x => x.pos);
  const xp = h.reduce((a, x) => a + Math.max(0, x.score), 0);
  let nivel = 0; NIVEL_XP.forEach((m, i) => { if(xp >= m) nivel = i; });
  let racha = 0, mejor = 0; h.slice().reverse().forEach(x => { if(x.pos === 1){ racha++; mejor = Math.max(mejor, racha); } else racha = 0; });
  return {
    n: h.length, xp, nivel, prox: nivel < NIVEL_XP.length - 1 ? NIVEL_XP[nivel + 1] - xp : 0,
    titulos: conPos.filter(x => x.pos === 1).length, copas: h.filter(x => x.copa === 'campeon').length,
    mejor: h.reduce((a, x) => Math.max(a, x.score), 0), promedio: h.length ? Math.round(xp / h.length) : 0,
    quiebras: h.filter(x => x.fin === 'quiebra').length, destituciones: h.filter(x => x.fin === 'destituido').length, racha: mejor,
  };
}

/* ---------- desafio del dia y retos con codigo ---------- */
function claveHoy(){ const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function semillaDia(k){ return (hashStr('vd-dia-' + k) >>> 0) || 1; }
function clubDelDia(k){
  const rng = mulberry32(semillaDia(k)), lista = CLUBES.filter(c => c.dif === 'medio');
  return lista[Math.floor(rng() * lista.length)];
}
function leerDiario(){ try{ return JSON.parse(lsGet('vd_diario', '{}')) || {}; }catch(e){ return {}; } }
function registrarDiario(k, v){
  const d = leerDiario();
  if(!d[k] || v.score > d[k].score) d[k] = { score: v.score, titulo: v.titulo };
  const claves = Object.keys(d).sort().slice(-30), out = {}; claves.forEach(c => { out[c] = d[c]; });
  lsSet('vd_diario', JSON.stringify(out));
}
function desafioDiarioHtml(){
  const k = claveHoy(), c = clubDelDia(k), hecho = leerDiario()[k];
  return `<button class="diario-card" data-act="jugarDiario"><span class="em" aria-hidden="true">🗓</span><span><b>${esc(t('dia.titulo'))}</b>
    <small class="mut">${esc(hecho ? t('dia.hecho', hecho) : t('dia.desc', { fecha: k }))}</small><br><small class="mut">${esc(t('dia.club', { club: c.nombre }))}${hecho ? ' · ' + esc(t('dia.mejorar')) : ''}</small></span></button>`;
}
function menuExtraHtml(){
  return `<div class="row" style="align-items:stretch"><input class="in" data-in="seedcode" inputmode="numeric" maxlength="10" placeholder="${esc(t('seed.ph'))}" aria-label="${esc(t('seed.titulo'))}" value="${esc(ui.seedTxt || '')}">
    <button class="btn" data-act="jugarSeed" aria-describedby="seedAyuda">${esc(t('seed.jugar'))}</button></div><div class="mut" id="seedAyuda">${esc(t('seed.ayuda'))}</div>`;
}
function piePortadaHtml(){
  const st = estadisticasJugador();
  const pills = st.n ? `<div class="chip-fila"><span class="pill">${esc(t('stats.nivel', { n: st.nivel + 1, nombre: t('nivel.' + st.nivel) }))}</span><span class="pill">🏆 ${st.titulos}</span><span class="pill">⭐ ${st.mejor}</span></div>` : '';
  const inst = ui.instalable && lsGet('vd_pwa_no', '0') !== '1' ? `<div class="instalar" role="region" aria-label="${esc(t('pwa.boton'))}"><span>${esc(t('pwa.instalar'))}</span><button class="btn sm primary" data-act="instalarPwa">${esc(t('pwa.boton'))}</button><button class="btn sm ghost" data-act="pwaNo">${esc(t('pwa.no'))}</button></div>` : '';
  return `${pills}
    <div class="enlaces"><button data-act="abrirDialogo" data-v="guardados">${esc(t('aj.guardados'))}</button><button data-act="abrirDialogo" data-v="stats">${esc(t('aj.stats'))}</button><button data-act="abrirDialogo" data-v="privacidad">${esc(t('aj.privacidad'))}</button><button data-act="abrirDialogo" data-v="terminos">${esc(t('aj.terminos'))}</button><button data-act="abrirDialogo" data-v="licencias">${esc(t('aj.licencias'))}</button></div>
    <div class="version">v${VERSION}</div>${inst}`;
}

/* ---------- ajustes ---------- */
function panelExtraHtml(){
  const sw = (act, on, label) => `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${!!on}" data-act="${act}"><span>${esc(label)}</span><b>${esc(on ? t('a11y.on') : t('a11y.off'))}</b></button>`;
  const temas = [['oscuro', t('tema.oscuro')], ['claro', t('tema.claro')], ['club', t('tema.club')]];
  const btn = (v, txt) => `<button class="btn ghost" data-act="abrirDialogo" data-v="${v}">${esc(txt)}</button>`;
  return `<div class="label">${esc(t('tema.titulo'))}</div>
    <div class="tabs sm">${temas.map(([v, l]) => `<button class="tab ${A11Y.tema === v ? 'on' : ''}" data-act="tema" data-v="${v}" aria-pressed="${A11Y.tema === v}">${esc(l)}</button>`).join('')}</div>
    ${sw('toggleDalto', A11Y.dalto, t('a11y.dalto'))}${sw('toggleDisl', A11Y.disl, t('a11y.disl'))}${sw('toggleSimple', A11Y.simple, t('a11y.simple'))}
    <div class="label">${esc(t('aj.datos'))}</div>
    ${btn('guardados', t('aj.guardados'))}
    <button class="btn ghost" data-act="exportar">${esc(t('aj.exportar'))}</button>
    <button class="btn ghost" data-act="importar">${esc(t('aj.importar'))}</button>
    ${btn('stats', t('aj.stats'))}${btn('tutorial', t('aj.tutorial'))}${btn('atajos', t('aj.atajos'))}
    ${document.fullscreenEnabled ? `<button class="btn ghost" data-act="pantallaCompleta">${esc(t('aj.pantalla'))}</button>` : ''}
    ${btn('privacidad', t('aj.privacidad'))}${btn('terminos', t('aj.terminos'))}${btn('licencias', t('aj.licencias'))}
    <button class="btn ghost" data-act="abrirDialogo" data-v="borrar" style="color:var(--bad)">${esc(t('aj.borrar'))}</button>
    <div class="version">${esc(t('aj.version', { v: VERSION }))}</div>`;
}

/* ---------- dialogos ---------- */
const DIALOGOS = {
  privacidad: () => `<h2 id="dlgTit2" tabindex="-1">${esc(t('priv.titulo'))}</h2><div class="legal">${[1,2,3,4].map(i => `<p>${esc(t('priv.p' + i))}</p>`).join('')}</div>${cerrarBtn()}`,
  licencias: () => `<h2 id="dlgTit2" tabindex="-1">${esc(t('lic.titulo'))}</h2><div class="legal">${[1,2,3,4,5].map(i => `<p>${esc(t('lic.p' + i))}</p>`).join('')}</div>${cerrarBtn()}`,
  terminos: () => `<h2 id="dlgTit2" tabindex="-1">${esc(t('terms.titulo'))}</h2><div class="legal">${[1,2,3,4,5,6].map(i => `<p>${esc(t('terms.p' + i))}</p>`).join('')}</div>${cerrarBtn()}`,
  atajos: () => `<h2 id="dlgTit2" tabindex="-1">${esc(t('atajos.titulo'))}</h2><div class="legal">${[1,2,3,4,5,6].map(i => `<p>${esc(t('atajos.' + i))}</p>`).join('')}</div>${cerrarBtn()}`,
  borrar: () => `<h2 id="dlgTit2" tabindex="-1">${esc(t('borrar.titulo'))}</h2><p>${esc(t('borrar.conf'))}</p>
    <button class="btn primary" style="background:var(--bad);color:#fff" data-act="borrarTodo">${esc(t('borrar.si'))}</button><button class="btn" data-act="cerrarDialogo">${esc(t('borrar.no'))}</button>`,
  guardados: () => {
    const auto = hayGuardado();
    const fila = (titulo, g, n) => `<div class="slotsave"><div class="grow"><b>${esc(titulo)}</b><br><span class="mut">${g ? esc(infoPartida(g)) : esc(t('slot.vacio'))}</span></div>
      ${n ? `<button class="btn sm" data-act="slotGuardar" data-v="${n}">${esc(t('slot.guardar'))}</button>` : ''}
      ${g ? `<button class="btn sm primary" data-act="${n ? 'slotCargar' : 'cargarAuto'}" data-v="${n}">${esc(t('slot.cargar'))}</button>` : ''}
      ${g && n ? `<button class="btn sm ghost" data-act="slotBorrar" data-v="${n}" aria-label="${esc(t('slot.borrar'))}">🗑</button>` : ''}</div>`;
    return `<h2 id="dlgTit2" tabindex="-1">${esc(t('slot.titulo'))}</h2>${fila(t('slot.auto'), auto, 0)}${[1, 2, 3].map(n => fila(t('slot.n', { n }), leerSlot(n), n)).join('')}${cerrarBtn()}`;
  },
  stats: () => {
    const s = estadisticasJugador();
    if(!s.n) return `<h2 id="dlgTit2" tabindex="-1">${esc(t('stats.titulo'))}</h2><p class="mut">${esc(t('stats.vacio'))}</p>${cerrarBtn()}`;
    const fila = (k, v) => `<div class="hrow"><span>${esc(t('stats.' + k))}</span><b>${v}</b></div>`;
    return `<h2 id="dlgTit2" tabindex="-1">${esc(t('stats.titulo'))}</h2>
      <div class="nota"><b>${esc(t('stats.nivel', { n: s.nivel + 1, nombre: t('nivel.' + s.nivel) }))}</b><br><span class="mut">${esc(t('stats.xp', { n: s.xp }))}${s.prox > 0 ? ' · ' + esc(t('stats.prox', { n: s.prox })) : ''}</span></div>
      <div class="hist">${fila('partidas', s.n)}${fila('titulos', s.titulos)}${fila('copas', s.copas)}${fila('mejor', s.mejor)}${fila('promedio', s.promedio)}${fila('racha', s.racha)}${fila('quiebras', s.quiebras)}${fila('destituciones', s.destituciones)}</div>${cerrarBtn()}`;
  },
  tutorial: () => {
    const n = ui.tuto || 1;
    return `<h2 id="dlgTit2" tabindex="-1">${esc(t('tuto.' + n + '.t'))}</h2><p>${esc(t('tuto.' + n + '.b'))}</p>
      <div class="puntos" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</div>
      ${n < 4 ? `<button class="btn primary" data-act="tutoSig">${esc(t('tuto.sig'))}</button><button class="btn ghost" data-act="tutoFin">${esc(t('tuto.saltar'))}</button>` : `<button class="btn primary" data-act="tutoFin">${esc(t('tuto.listo'))}</button>`}`;
  },
};
function cerrarBtn(){ return `<button class="btn primary" data-act="cerrarDialogo">${esc(t('a11y.cerrar'))}</button>`; }
function dialogoHtml(){
  const f = DIALOGOS[ui.dialogo]; if(!f) return '';
  const tuto = ui.dialogo === 'tutorial';
  return `<div class="overlay ${tuto ? 'tutorial' : ''}" id="overlay" data-act="${tuto ? 'noop' : 'cerrarDialogo'}"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgTit2">${f()}</div></div>`;
}
function mostrarTutorial(forzar){
  if(!forzar && lsGet('vd_tuto', '0') === '1') return;
  ui.tuto = 1; ui.dialogo = 'tutorial';
}

/* ---------- historia: curva de indicadores y linea de tiempo ---------- */
const SERIES = [['g', 'gestion', '#e8c56b', ''], ['p', 'prensa', '#c79bff', '6 4'], ['r', 'resultado', '#35d98c', '2 3'], ['v', 'vestuario', '#5ec9ff', '10 3 2 3']];
function curvaSvg(){
  const c = state.curva || [];
  if(c.length < 2) return `<p class="mut center">${esc(t('hist.vacio'))}</p>`;
  const W = 320, H = 150, px = 26, py = 10, w = W - px - 8, h = H - py * 2;
  const x = i => px + (w * i) / (c.length - 1), y = v => py + h - (clamp(v, 0, 100) / 100) * h;
  const val = (k, p) => k === 'r' ? clamp(50 + p.r * 4, 0, 100) : p[k];
  const grid = [0, 25, 50, 75, 100].map(v => `<line x1="${px}" x2="${W - 8}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity=".13"/><text x="${px - 4}" y="${y(v) + 3}" text-anchor="end" font-size="8" fill="currentColor" opacity=".55">${v}</text>`).join('');
  const lines = SERIES.map(([k, , col, dash]) => `<polyline fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" ${A11Y.dalto && dash ? `stroke-dasharray="${dash}"` : ''} points="${c.map((p, i) => x(i).toFixed(1) + ',' + y(val(k, p)).toFixed(1)).join(' ')}"/>`).join('');
  const resumen = SERIES.map(([k, n]) => t('hud.' + n) + ' ' + val(k, c[c.length - 1])).join(', ');
  return `<div class="graf"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('hist.curva') + ': ' + resumen)}">${grid}${lines}</svg>
    <div class="leyenda">${SERIES.map(([, n, col]) => `<span><i style="background:${col}"></i>${esc(t('hud.' + n))}</span>`).join('')}</div></div>`;
}
function objetivoSecundario(){
  const ids = ['caja', 'prensa', 'vestuario', 'cantera', 'copa', 'goleador'];
  const id = ids[(state.seed >>> 0) % ids.length], s = state.stats, g = goleadorDelEquipo();
  const ok = { caja: s.caja > state.cajaInicial, prensa: s.prensa >= 60, vestuario: s.vestuario >= 60, cantera: state.cantera >= 2, copa: state.copa.estado === 'campeon' || state.copa.ronda >= 2, goleador: !!g && g.goles >= 8 }[id];
  return { id, ok };
}
function objetivoSecundarioHtml(){
  const o = objetivoSecundario();
  return `<div class="nota"><b>${esc(t('sec.titulo'))}:</b> ${esc(t('sec.' + o.id))} · <b>${esc(o.ok ? t('sec.si') : t('sec.no'))}</b></div>`;
}
function pantallaHistoria(){
  const h = state.historial || [];
  const items = h.map(x => {
    const tot = (x.d.gestion || 0) + (x.d.prensa || 0) + (x.d.resultado || 0) + (x.d.vestuario || 0);
    return `<div class="it ${tot > 1 ? 'pos' : tot < -1 ? 'neg' : ''}"><b>${esc(x.titulo)}</b><small>${esc(x.opcion)}</small><div class="chips">${chipDelta('gestion', x.d.gestion)}${chipDelta('prensa', x.d.prensa)}${chipDelta('resultado', x.d.resultado)}${chipDelta('caja', x.d.caja)}${chipDelta('vestuario', x.d.vestuario)}</div></div>`;
  }).join('');
  return `<div class="screen">${hud()}<div class="top"><button class="btn ghost sm" data-act="volver">${esc(t('btn.volver'))}</button><h2 tabindex="-1">${esc(t('hist.titulo'))}</h2></div>
    <h3 class="sub">${esc(t('hist.curva'))}</h3>${curvaSvg()}
    ${objetivoSecundarioHtml()}
    <h3 class="sub">${esc(t('hist.linea'))}</h3>
    ${items ? `<div class="linea">${items}</div>` : `<p class="mut center">${esc(t('hist.vacio'))}</p>`}</div>`;
}
function botonesEventoExtra(){ return `<button class="btn ghost sm" data-act="irHistoria">${esc(t('btn.historia'))}</button>`; }

/* ---------- deshacer (solo en dificultad facil) ---------- */
function preOpcion(){
  ui.undo = null;
  if(!state || state.club.dif !== 'facil' || (state.usosDeshacer || 0) >= 3) return;
  try{ ui.undo = JSON.stringify(Object.assign({}, state, { rng: state.rng.estado(), rngEv: state.rngEv.estado(), resultado: null })); }catch(e){ ui.undo = null; }
}
function deshacerDecision(){
  if(!ui.undo) return false;
  const usos = (state.usosDeshacer || 0) + 1, s = JSON.parse(ui.undo);
  s.rng = mulberry32(s.rng); s.rngEv = mulberry32(s.rngEv); s.usosDeshacer = usos;
  if(s.ctx && s.ctx.jugador && !s.ctx.esNuevo){ const j = jugadorPorNombre(s.plantel, s.ctx.jugador.nombreCompleto); if(j) s.ctx.jugador = j; }
  state = s; ui.undo = null; ui.screen = 'evento'; guardarPartida(); toast(t('undo.ok'));
  return true;
}
function botonesResultadoExtra(){
  if(!ui.undo || !state) return '';
  return `<button class="btn ghost" data-act="deshacer">${esc(t('btn.deshacer', { n: 3 - (state.usosDeshacer || 0) }))}</button>`;
}

/* ---------- tarjeta vertical 9:16 ---------- */
function tarjetaVertical(cb){
  tarjetaCanvas(src => {
    const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0b1426'); gr.addColorStop(.55, '#0a0f1c'); gr.addColorStop(1, '#0d2a1a');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    [[140, 0], [940, 0]].forEach(([x, y]) => { const r = g.createRadialGradient(x, y, 10, x, y, 620); r.addColorStop(0, 'rgba(255,240,190,.5)'); r.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = r; g.fillRect(0, 0, W, 900); });
    g.drawImage(src, 0, 285);
    g.textAlign = 'center'; g.fillStyle = '#e8c56b'; g.font = '900 64px Georgia, serif'; g.fillText('VOLVETE DIRIGENTE', W / 2, 190);
    g.fillStyle = '#9aa6bd'; g.font = '700 34px Georgia, serif'; g.fillText(urlDelJuego() ? urlDelJuego().replace(/^https?:\/\//, '') : t('card.ficcion'), W / 2, 1790);
    cb(cv);
  });
}
function descargarHistoria(){
  tarjetaVertical(cv => { const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'volvete-dirigente-historia.png'; document.body.appendChild(a); a.click(); a.remove(); });
}
function botonesFinalExtra(){
  return `<button class="btn" data-act="descargarHistoria">${esc(t('final.historia'))}</button><button class="btn ghost" data-act="irHistoria">${esc(t('btn.historia'))}</button>`;
}
function extraFinalHtml(){
  if(!state) return '';
  let h = objetivoSecundarioHtml();
  h += `<div class="nota">${esc(t('final.codigo', { n: state.seed }))}</div>`;
  const pos = miPuesto();
  if(!state.fin){
    if((state.division || 1) === 1 && pos >= LIGA_N - 1) h += `<div class="aviso show">${esc(t('div.aviso.baja'))}</div>`;
    if(state.division === 2 && pos <= 2) h += `<div class="nota">${esc(t('div.aviso.sube'))}</div>`;
  }
  return h;
}

/* ---------- escudo: enlace, deshacer y rehacer ---------- */
function codificarEscudo(c){ return btoa(unescape(encodeURIComponent(JSON.stringify(c)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function decodificarEscudo(s){
  const b = s.replace(/-/g, '+').replace(/_/g, '/'); const c = JSON.parse(decodeURIComponent(escape(atob(b + '==='.slice((b.length + 3) % 4)))));
  if(!c || typeof c !== 'object' || !SHAPES.includes(c.shapeId) || !TINCTURE_HEX[c.fieldTincture]) throw new Error('escudo');
  return c;
}
function copiarEnlaceEscudo(){
  const url = (urlDelJuego() || location.href.split('#')[0].replace(/[^/]*$/, '')) + 'volvete-dirigente.html#e=' + codificarEscudo(crestDelCfg());
  try{ navigator.clipboard.writeText(url).then(() => toast(t('escudo.copiado')), () => toast(url)); }catch(e){ toast(url); }
}
function crestToolsHtml(){
  const u = (ui.crestUndo || []).length, r = (ui.crestRedo || []).length;
  return `<div class="row"><button class="btn ghost sm" data-act="deshacerCrest" ${u ? '' : 'disabled'}>${esc(t('escudo.deshacer'))}</button><button class="btn ghost sm" data-act="rehacerCrest" ${r ? '' : 'disabled'}>${esc(t('escudo.rehacer'))}</button></div>
    <button class="btn ghost sm" data-act="copiarEnlaceEscudo">${esc(t('escudo.enlace'))}</button>`;
}
function snapshotCrest(){
  if(!ui.cfg) return;
  (ui.crestUndo = ui.crestUndo || []).push(JSON.stringify(ui.cfg.crest));
  if(ui.crestUndo.length > 40) ui.crestUndo.shift();
  ui.crestRedo = [];
}
function conSeguimientoCrest(act, fn){
  if(ui.screen !== 'crear' || !ui.cfg || ['deshacerCrest', 'rehacerCrest'].includes(act)){ fn(); return; }
  const antes = JSON.stringify(ui.cfg.crest);
  fn();
  if(ui.screen === 'crear' && ui.cfg && JSON.stringify(ui.cfg.crest) !== antes){ (ui.crestUndo = ui.crestUndo || []).push(antes); if(ui.crestUndo.length > 40) ui.crestUndo.shift(); ui.crestRedo = []; }
}

/* ---------- filtros y comparador de jugadores ---------- */
function filtrosHtml(){
  const f = ui.fil = ui.fil || { q: '', pos: '', ord: 'rating' };
  const pos = [['', t('fil.todas')]].concat(['ARQ', 'DEF', 'MED', 'DEL'].map(p => [p, t('pos.' + p)]));
  const ord = [['rating', t('fil.orden.rating')], ['edad', t('fil.orden.edad')], ['valor', t('fil.orden.valor')], ['nombre', t('fil.orden.nombre')]];
  const sel = (k, o) => `<select data-fil="${k}" aria-label="${esc(k)}">${o.map(([v, l]) => `<option value="${v}" ${f[k] === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  return `<div class="filtros"><input class="in" data-fil="q" placeholder="${esc(t('fil.buscar'))}" aria-label="${esc(t('fil.buscar'))}" value="${esc(f.q)}" autocomplete="off">${sel('pos', pos)}${sel('ord', ord)}</div>`;
}
function filtrarJugadores(lista){
  const f = ui.fil || { q: '', pos: '', ord: 'rating' }, q = f.q.trim().toLowerCase();
  let out = lista.filter(j => (!f.pos || j.pos === f.pos) && (!q || j.nombreCompleto.toLowerCase().indexOf(q) >= 0));
  const cmp = { rating: (a, b) => b.rating - a.rating, edad: (a, b) => a.edad - b.edad, valor: (a, b) => b.valor - a.valor, nombre: (a, b) => a.nombreCompleto.localeCompare(b.nombreCompleto) }[f.ord] || (() => 0);
  return out.sort(cmp);
}
function jugadorPorNombreAmplio(n){ return state.plantel.concat(ui.mercado || []).find(j => j.nombreCompleto === n) || null; }
function comparadorHtml(){
  const sel = (ui.cmp || []).map(jugadorPorNombreAmplio).filter(Boolean);
  if(sel.length < 2) return sel.length ? `<div class="nota">${esc(sel[0].nombreCompleto)} · <button class="btn ghost sm" data-act="cmpQuitar">${esc(t('cmp.quitar'))}</button></div>` : '';
  const [a, b] = sel;
  const fila = (k, va, vb, num) => { const ma = num && va > vb ? 'mejor' : '', mb = num && vb > va ? 'mejor' : ''; return `<div class="${ma}">${va}</div><div class="et">${esc(t('cmp.' + k))}</div><div class="${mb}">${vb}</div>`; };
  return `<div class="graf"><b>${esc(t('cmp.titulo'))}</b><div class="cmp"><div><b>${esc(a.nombreCompleto)}</b></div><div></div><div><b>${esc(b.nombreCompleto)}</b></div>
    ${fila('nivel', a.rating, b.rating, true)}${fila('edad', a.edad, b.edad, false)}${fila('valor', fmtCaja(a.valor), fmtCaja(b.valor), false)}${fila('pos', esc(t('pos.' + a.pos)), esc(t('pos.' + b.pos)), false)}${fila('contrato', Math.max(0, a.contrato || 0), Math.max(0, b.contrato || 0), false)}</div>
    <button class="btn ghost sm" data-act="cmpQuitar">${esc(t('cmp.quitar'))}</button></div>`;
}

/* ---------- partido en vivo ---------- */
function apellido(n){ return String(n).split(' ').slice(-1)[0]; }
function lineasPartido(p){
  const rng = mulberry32((hashStr('pm' + state.seed + ':' + (p.f || 'c' + p.ronda)) >>> 0) || 1);
  const club = state.club.nombre, rival = p.rival, rnd = a => a[Math.floor(rng() * a.length)], k3 = () => Math.floor(rng() * 3);
  const campo = state.plantel.filter(j => j.pos !== 'ARQ'), delanteros = state.plantel.filter(j => j.pos === 'DEL' || j.pos === 'MED');
  const nombre = () => apellido((rnd(delanteros.length ? delanteros : campo) || { nombreCompleto: club }).nombreCompleto);
  const usados = new Set(), minuto = () => { let m, g = 0; do { m = 3 + Math.floor(rng() * 86); } while(usados.has(m) && g++ < 50); usados.add(m); return m; };
  const ev = [];
  (p.goles && p.goles.length === p.gf ? p.goles.map(apellido) : Array.from({ length: p.gf }, nombre)).forEach(j => ev.push({ min: minuto(), tipo: 'gol', texto: t('pm.gol.' + k3(), { jugador: j, club, rival }), mio: true }));
  for(let i = 0; i < p.ga; i++) ev.push({ min: minuto(), tipo: 'golrival', texto: t('pm.golrival.' + k3(), { jugador: '', club, rival }), mio: false });
  const rel = ['ocasion', 'atajada', 'palo', 'amarilla', 'corner', 'var'];
  for(let i = 0; i < 5; i++){ const tp = rnd(rel); ev.push({ min: minuto(), tipo: tp, texto: t('pm.' + tp + '.' + k3(), { jugador: nombre(), club, rival }) }); }
  (state.notasLesion || []).filter(n => n.fecha === p.f).forEach(n => ev.push({ min: minuto(), tipo: 'lesion', texto: t('pm.lesion.' + k3(), { jugador: apellido(n.jugador) }) }));
  ev.sort((a, b) => a.min - b.min);
  const out = [{ min: 0, tipo: 'inicio', texto: t('pm.inicio', { club, rival }) }];
  if(p.clasico) out.push({ min: 0, tipo: 'inicio', texto: t('pm.clasico') });
  out.push({ min: 0, tipo: 'tac', texto: t('pm.tac.' + (p.tac || 'equilibrada'), { club }) });
  let medio = false;
  ev.forEach(e => { if(!medio && e.min > 45){ out.push({ min: 45, tipo: 'medio', texto: t('pm.medio') }); medio = true; } out.push(e); });
  if(!medio) out.push({ min: 45, tipo: 'medio', texto: t('pm.medio') });
  out.push({ min: 90, tipo: 'fin', texto: t('pm.fin', { club, rival, gf: p.gf, ga: p.ga }) });
  if(p.pen) out.push({ min: 120, tipo: 'fin', texto: t('pm.pen', { a: p.pen[0], b: p.pen[1] }) });
  let a = 0, b = 0;
  out.forEach(l => { if(l.tipo === 'gol') a++; if(l.tipo === 'golrival') b++; l.a = a; l.b = b; if(l.tipo === 'gol' || l.tipo === 'golrival') l.texto += ' (' + a + '-' + b + ')'; });
  return out;
}
function abrirPartido(v){
  const [tipo, i] = String(v).split(':');
  const p = tipo === 'copa' ? state.copa.partidos[Number(i)] : state.partidos[Number(i)];
  if(!p) return;
  ui.pvVolver = ui.screen;
  ui.pv = { p, lineas: lineasPartido(p), n: 1 };
  ui.screen = 'partidoVivo';
}
function cuerpoPartidoVivo(){
  const pv = ui.pv, ls = pv.lineas.slice(0, pv.n), ult = ls[ls.length - 1], fin = pv.n >= pv.lineas.length;
  const a = ult.a, b = ult.b;
  return `<div class="marcador"><div class="eq"><span aria-hidden="true">🛡</span>${esc(state.club.nombre)}</div><div class="goles" aria-live="off">${a} - ${b}</div><div class="eq"><span aria-hidden="true">⚔</span>${esc(pv.p.rival)}</div></div>
    <div class="minuto">${ult.min ? esc(t('pm.min', { n: ult.min })) : '—'}${pv.p.tac ? ' · ' + esc(t('pm.tac', { tac: t('tac.' + pv.p.tac) })) : ''}</div>
    <div class="relato" role="log" aria-live="polite">${ls.slice().reverse().map(l => `<div class="l ${l.tipo === 'gol' ? 'gol' : l.tipo === 'golrival' ? 'gol-rival' : l.tipo}"><b>${l.min ? l.min + '′' : '·'}</b>${esc(l.texto)}</div>`).join('')}</div>
    ${fin ? `<button class="btn primary" data-act="pvCerrar">${esc(t('pm.cerrar'))}</button>` : `<button class="btn" data-act="pvSaltar">${esc(t('pm.saltar'))}</button>`}`;
}
function pantallaPartidoVivo(){
  if(!ui.pv) return pantallaInicio();
  return `<div class="screen"><h2 tabindex="-1">${esc(t('pm.titulo'))}</h2><div id="pvBody" class="screen" style="animation:none">${cuerpoPartidoVivo()}</div></div>`;
}
function ticPartido(){
  if(ui.screen !== 'partidoVivo' || !ui.pv){ clearInterval(ui.pvTimer); ui.pvTimer = null; return; }
  if(ui.pv.n >= ui.pv.lineas.length){ clearInterval(ui.pvTimer); ui.pvTimer = null; return; }
  ui.pv.n++;
  const c = document.getElementById('pvBody'); if(c) c.innerHTML = cuerpoPartidoVivo();
  if(ui.pv.n >= ui.pv.lineas.length){ clearInterval(ui.pvTimer); ui.pvTimer = null; }
}
function gestionarTimerPartido(){
  if(ui.screen === 'partidoVivo' && ui.pv && ui.pv.n < ui.pv.lineas.length && !ui.pvTimer) ui.pvTimer = setInterval(ticPartido, 1300);
  else if(ui.screen !== 'partidoVivo' && ui.pvTimer){ clearInterval(ui.pvTimer); ui.pvTimer = null; }
}
function botonPartido(tipo, i){ return `<button class="btn sm ghost" data-act="verPartido" data-v="${tipo}:${i}" aria-label="${esc(t('pm.titulo'))}">${esc(t('btn.verpartido'))}</button>`; }
function tacticaHtml(){
  const tc = state.tactica || 'equilibrada';
  return `<h3 class="sub">${esc(t('tac.titulo'))}</h3>${tabsHtml(TACTICAS.map(x => [x, esc(t('tac.' + x))]), tc, 'tactica', true)}
    <p class="mut">${esc(t('tac.' + tc + '.d'))}</p><p class="mut">${esc(t('tac.nota'))}</p>`;
}

/* ---------- acciones ---------- */
function onActMas(act, v, el){
  switch(act){
    case 'noop': return true;
    case 'tema': A11Y.tema = v; aplicarA11y(); break;
    case 'toggleDalto': A11Y.dalto = !A11Y.dalto; aplicarA11y(); break;
    case 'toggleDisl': A11Y.disl = !A11Y.disl; aplicarA11y(); break;
    case 'toggleSimple': A11Y.simple = !A11Y.simple; aplicarA11y(); break;
    case 'abrirDialogo': ui.panel = false; ui.dialogo = v; if(v === 'tutorial') ui.tuto = 1; break;
    case 'cerrarDialogo': ui.dialogo = null; break;
    case 'tutoSig': ui.tuto = Math.min(4, (ui.tuto || 1) + 1); break;
    case 'tutoFin': lsSet('vd_tuto', '1'); ui.dialogo = null; break;
    case 'slotGuardar': guardarSlot(Number(v)); break;
    case 'slotCargar': if(cargarSlot(Number(v))) ui.dialogo = null; break;
    case 'cargarAuto': if(cargarPartida()) ui.dialogo = null; break;
    case 'slotBorrar': try{ localStorage.removeItem('vd_slot_' + v); }catch(e){} break;
    case 'exportar': exportarPartida(); return true;
    case 'importar': elegirArchivoImportar(); return true;
    case 'borrarTodo': borrarTodo(); return true;
    case 'pantallaCompleta': try{ if(document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }catch(e){} return true;
    case 'jugarDiario': {
      const k = claveHoy(), c = clubDelDia(k);
      iniciarPartida({ nombre: c.nombre, ciudad: '', paisCode: c.paisCode, dif: c.dif, stats: c.stats, crest: c.crest }, semillaDia(k));
      state.diario = k; break; }
    case 'jugarSeed': {
      const n = Number(String(ui.seedTxt || '').replace(/\D/g, ''));
      if(!n){ toast(t('seed.ph')); return true; }
      ui.seed = n; ui.screen = 'elegir'; break; }
    case 'irHistoria': ui.volverA = ui.screen; ui.screen = 'historia'; break;
    case 'deshacer': if(!deshacerDecision()) return true; break;
    case 'descargarHistoria': descargarHistoria(); return true;
    case 'instalarPwa': { const e = ui.instalable; if(e){ e.prompt(); e.userChoice.finally(() => { ui.instalable = null; render(); }); } return true; }
    case 'pwaNo': lsSet('vd_pwa_no', '1'); break;
    case 'verPartido': abrirPartido(v); break;
    case 'pvSaltar': ui.pv.n = ui.pv.lineas.length; break;
    case 'pvCerrar': ui.screen = ui.pvVolver || 'partidos'; ui.pv = null; break;
    case 'tactica': state.tactica = v; break;
    case 'cmp': { const c = ui.cmp = ui.cmp || []; const i = c.indexOf(v); if(i >= 0) c.splice(i, 1); else { c.push(v); if(c.length > 2) c.shift(); } break; }
    case 'cmpQuitar': ui.cmp = []; break;
    case 'deshacerCrest': { const h = ui.crestUndo || []; if(!h.length) return true; (ui.crestRedo = ui.crestRedo || []).push(JSON.stringify(ui.cfg.crest)); ui.cfg.crest = JSON.parse(h.pop()); ui.cfg.aviso = false; break; }
    case 'rehacerCrest': { const h = ui.crestRedo || []; if(!h.length) return true; (ui.crestUndo = ui.crestUndo || []).push(JSON.stringify(ui.cfg.crest)); ui.cfg.crest = JSON.parse(h.pop()); ui.cfg.aviso = false; break; }
    case 'copiarEnlaceEscudo': copiarEnlaceEscudo(); return true;
    default: return false;
  }
  render();
  return true;
}

/* ---------- arranque: enlaces, PWA, teclado, entradas ---------- */
function alArrancar(){
  const m = /[#&]e=([A-Za-z0-9_-]+)/.exec(location.hash || '');
  if(m){
    try{ const c = decodificarEscudo(m[1]); ui.cfg = nuevoCfg(); ui.cfg.crest = Object.assign(ui.cfg.crest, c); normalizarTinturas(ui.cfg.crest); ui.cfg.aviso = false; ui.screen = 'crear'; setTimeout(() => toast(t('escudo.recibido')), 400); history.replaceState(null, '', location.pathname + location.search); }catch(e){ dbg('hash', e); }
  }
  const sp = /[?&]seed=(\d+)/.exec(location.search || ''); if(sp) ui.seed = Number(sp[1]);
  if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        reg.addEventListener('updatefound', () => { const w = reg.installing; if(w) w.addEventListener('statechange', () => { if(w.state === 'installed' && navigator.serviceWorker.controller) toast(t('pwa.nuevo')); }); });
      }).catch(e => dbg('sw', e));
    });
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ui.instalable = e; if(ui.screen === 'inicio') render(); });
  const bar = () => { let b = document.getElementById('offline'); if(!navigator.onLine && !b){ b = document.createElement('div'); b.id = 'offline'; b.className = 'bajoconexion'; b.textContent = t('off.msg'); document.body.appendChild(b); } else if(navigator.onLine && b) b.remove(); };
  window.addEventListener('online', bar); window.addEventListener('offline', bar); bar();
}
document.addEventListener('input', e => {
  const el = e.target;
  if(el.dataset && el.dataset.in === 'seedcode'){ ui.seedTxt = el.value; return; }
  if(el.dataset && el.dataset.fil){
    (ui.fil = ui.fil || { q: '', pos: '', ord: 'rating' })[el.dataset.fil] = el.value;
    const c = document.getElementById('listaJug');
    if(c) c.innerHTML = ui.screen === 'mercado' ? listaMercadoHtml() : listaPlantelHtml();
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if(el.dataset && el.dataset.fil && el.tagName === 'SELECT'){
    (ui.fil = ui.fil || { q: '', pos: '', ord: 'rating' })[el.dataset.fil] = el.value;
    const c = document.getElementById('listaJug');
    if(c) c.innerHTML = ui.screen === 'mercado' ? listaMercadoHtml() : listaPlantelHtml();
  }
});
document.addEventListener('keydown', e => {
  if(e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '')) return;
  if(ui.dialogo){ if(e.key === 'Escape' && ui.dialogo !== 'tutorial'){ ui.dialogo = null; render(); } return; }
  if(ui.panel) return;
  const clic = a => { const b = app.querySelector('[data-act="' + a + '"]'); if(b){ e.preventDefault(); b.click(); return true; } return false; };
  if(e.key === '?'){ e.preventDefault(); ui.dialogo = 'atajos'; render(); return; }
  if(ui.screen === 'evento'){
    const m = { t: 'irTabla', p: 'irPlantel', m: 'irMercado', f: 'irFormacion', c: 'irClub', h: 'irHistoria' }[e.key.toLowerCase()];
    if(m) clic(m);
  } else if(e.key === 'Escape'){ clic('volver') || clic('pvCerrar'); }
});
