/* ===================== Diversion v5 — interfaz =====================
   Minijuegos, copa en vivo, celular, rueda y pelicula. Un solo reloj (ticDiv) que se apaga al cambiar de pantalla. */

ui.vivo = true;
const lento = () => A11Y.rm || A11Y.simple;
function sonar(notas, dur){
  if(!SFX.on) return;
  try{
    const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
    const c = SFX.ctx = SFX.ctx || new AC();
    notas.forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain(), d = dur || 0.16, s = c.currentTime + i * d * 0.8;
      o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.09, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
      o.connect(g); g.connect(c.destination); o.start(s); o.stop(s + d + 0.02);
    });
  }catch(e){}
}
function chipsDiv(d){ return `<div class="chips">${['gestion', 'prensa', 'resultado', 'caja', 'vestuario'].map(k => chipDelta(k, (d || {})[k])).join('')}</div>`; }
function hayCambios(d){ return !!d && Object.keys(d).some(k => d[k]); }
function btnK(act, v, txt, cls){ return `<button class="btn ${cls || ''}" data-k data-act="${act}" data-v="${v}">${txt}</button>`; }
/* redibuja solo el cuerpo (sin repetir la animacion de entrada) y no pierde el foco del teclado */
function refrescarDiv(id, html){
  const c = document.getElementById(id); if(!c) return;
  const a = document.activeElement, dentro = a && c.contains(a), sel = dentro && a.dataset.act ? `[data-act="${a.dataset.act}"][data-v="${a.dataset.v}"]` : '';
  c.innerHTML = html;
  if(dentro){ const b = (sel && c.querySelector(sel)) || c.querySelector('[data-k]'); if(b) b.focus({ preventScroll: true }); }
}

/* ---------- reloj ---------- */
let divTimer = null, divAntes = 0;
function ticDiv(){
  const ahora = performance.now(), dt = Math.min(200, ahora - divAntes); divAntes = ahora;
  if(ui.panel || ui.dialogo || document.hidden) return;
  if(ui.screen === 'minijuego') ticMini(dt);
  else if(ui.screen === 'copaVivo') ticCopa(dt);
  else if(ui.screen === 'pelicula') ticPeli(dt);
}
function divPostRender(p){
  cosasPostRender();
  const usa = p === 'minijuego' || p === 'copaVivo' || p === 'pelicula';
  if(usa && !divTimer){ divAntes = performance.now(); divTimer = setInterval(ticDiv, 40); }
  if(!usa){ if(divTimer){ clearInterval(divTimer); divTimer = null; } ui.mini = null; ui.cv = null; ui.peli = null; }
}

/* ---------- minijuegos ---------- */
const MINI_IC = { penal: '🥅', regateo: '🤝', conferencia: '🎤', memo: '📋', asado: '🔥' };
const MEMO_IC = ['📄', '☕', '🥪', '🔨'], ASADO_IC = ['🌭', '🥩', '🧀'], REG_CARA = ['😀', '😐', '⌚', '😬', '🧥'];
const REG_OFERTA = [10, 17, 25, 35, 45], REG_RIESGO = [0.08, 0.18, 0.3, 0.42], REG_ESTRELLAS = [1, 1, 2, 2, 3];
const ZONA = [62, 80];
const lista = k => t(k).split('|');
const MINI_EXTRA = {};                      // minijuegos de cosas_ui.js: { nuevo, cuerpo, tic, jugar }
function nuevoMini(){
  const id = state.miniActual || 'penal', rng = divRng('m' + state.idx), m = { id, rng, fase: 'intro', msg: '', pts: 0, pausa: 0 };
  if(MINI_EXTRA[id]) MINI_EXTRA[id].nuevo(m);
  if(id === 'penal') Object.assign(m, { n: 0, x: 0, dir: 1, fase0: rng() * 6, tt: 0, k: 50, res: [] });
  if(id === 'regateo') m.p = 0;
  if(id === 'conferencia'){
    const r = mezclar([0, 1, 2, 3, 4], rng), x = mezclar([0, 1, 2, 3, 4], rng), b = rng() < 0.5 ? 3 : 2;
    m.q = mezclar(r.slice(0, b).map(i => ['r', i]).concat(x.slice(0, 5 - b).map(i => ['x', i])), rng); m.n = 0; m.left = 1; m.res = [];
  }
  if(id === 'memo') Object.assign(m, { ronda: 0, seq: [], ver: -1, tt: 0, i: 0 });
  if(id === 'asado') m.c = mezclar([0.011, 0.016, 0.022], rng).map(v => ({ v, x: 0, r: null }));
  return m;
}
function empezarMini(){
  const m = ui.mini; m.fase = 'juego';
  if(m.id === 'memo') rondaMemo();
  sonar([440, 660]);
}
function finMini(e, premio){
  const m = ui.mini; m.fase = 'fin'; m.e = e; m.d = terminarMini(m.id, e, premio);
  feedback(e >= 2); if(e === 3) confeti(40);
  render(); anunciar(t('mini.fin.' + e) + ' ' + t('mini.estrellas', { n: e }));
  const b = app.querySelector('[data-act="miniSeguir"]'); if(b) b.focus({ preventScroll: true });
}
function rondaMemo(){
  const m = ui.mini; m.ronda++; m.i = 0; m.ver = 0; m.tt = 0;
  m.seq = Array.from({ length: m.ronda + 2 }, () => Math.floor(m.rng() * 4));
}
const enAsado = c => c.x < ZONA[0] ? 'crudo' : c.x <= ZONA[1] ? 'punto' : 'quemado';
function cuerpoMini(){
  const m = ui.mini, id = m.id, msg = `<div class="minimsg" role="status">${m.msg ? esc(m.msg) : '&nbsp;'}</div>`;
  if(MINI_EXTRA[id]) return MINI_EXTRA[id].cuerpo(m);
  if(id === 'penal') return `<div class="arco" aria-hidden="true"><i class="red"></i><span id="mArq" style="left:${m.k}%">🧤</span><span id="mMira" style="left:${m.x}%">🎯</span>${m.tiro != null ? `<b class="tiro" style="left:${m.tiro}%">⚽</b>` : ''}</div>
    <div class="marcas" aria-hidden="true">${[0, 1, 2].map(i => m.res[i] === undefined ? '⚪' : m.res[i] ? '⚽' : '❌').join(' ')}</div>${msg}${btnK('mini', 'tirar', esc(t('mini.penal.btn')), 'primary grande')}`;
  if(id === 'regateo') return `<div class="cara" aria-hidden="true">${REG_CARA[m.p]}</div><div class="minimsg" role="status">${esc(lista('mini.regateo.c')[m.p])}</div><div class="big small">${esc(t('mini.regateo.o', { n: fmtCaja(plataDiv(REG_OFERTA[m.p])) }))}</div>
    ${btnK('mini', 'cerrar', esc(t('mini.regateo.ok')), 'primary')}${m.p < 4 ? btnK('mini', 'mas', esc(t('mini.regateo.mas'))) : ''}`;
  if(id === 'conferencia'){
    const q = m.q[Math.min(m.n, 4)];
    return `<div class="marcas" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => m.res[i] === undefined ? '⚪' : m.res[i] ? '✅' : '❌').join(' ')}</div><div class="evcard pregunta" data-cat="mediatico"><span aria-hidden="true">🎙</span><p class="ctx" role="status">${esc(lista('mini.conferencia.' + q[0])[q[1]])}</p></div>
    <div class="estbar"><i id="mTiempo" style="width:${m.left * 100}%"></i></div>${msg}<div class="row">${btnK('mini', 'r', esc(t('mini.conferencia.resp')), 'primary')}${btnK('mini', 'x', esc(t('mini.conferencia.esq')))}</div>`;
  }
  if(id === 'memo'){
    const viendo = m.ver >= 0, on = viendo ? Math.floor(m.ver) : -1, prendida = viendo && m.ver % 1 < 0.7 ? m.seq[on] : -1, n = lista('mini.memo.i');
    return `<div class="marcas" aria-hidden="true">${[1, 2, 3].map(i => i <= m.pts ? '⭐' : '⚪').join(' ')}</div><div class="minimsg" role="status">${esc(m.msg || t(viendo ? 'mini.memo.mira' : 'mini.memo.repeti'))}${viendo && prendida >= 0 ? `<span class="sr"> ${esc(n[prendida])}</span>` : ''}</div>
    <div class="memo">${MEMO_IC.map((ic, i) => `<button class="btn ${prendida === i ? 'on' : ''}" data-k data-act="mini" data-v="${i}" ${viendo || m.pausa ? 'aria-disabled="true"' : ''} aria-label="${esc(n[i])}">${ic}</button>`).join('')}</div>
    <div class="marcas" aria-hidden="true">${viendo ? '&nbsp;' : m.seq.map((s, i) => i < m.i ? MEMO_IC[s] : '▫️').join(' ')}</div>`;
  }
  return `<div class="parrilla">${m.c.map((c, i) => `<div class="corte"><span aria-hidden="true">${c.r === 'quemado' ? '⚫' : ASADO_IC[i]}</span><div class="coccion"><b style="left:${ZONA[0]}%;width:${ZONA[1] - ZONA[0]}%"></b><i id="mC${i}" style="width:${c.x}%"></i></div>${c.r ? `<em class="${c.r}">${esc(t('mini.asado.' + c.r))}</em>` : `<button class="btn sm primary" data-k data-act="mini" data-v="${i}" aria-label="${esc(t('mini.asado.sacar') + ': ' + lista('mini.asado.c')[i])}">${esc(t('mini.asado.sacar'))}</button>`}</div>`).join('')}</div>${msg}`;
}
function pantallaMinijuego(){
  if(!ui.mini) ui.mini = nuevoMini();
  const m = ui.mini, k = 'mini.' + m.id;
  const cab = `<div class="mut center">🕹 ${esc(t('mini.cab'))}</div><h2 tabindex="-1" class="center">${MINI_IC[m.id]} ${esc(t(k + '.t'))}</h2>`;
  if(m.fase === 'intro') return `<div class="screen">${hud()}${cab}<div class="evcard mini-intro"><span aria-hidden="true">${MINI_IC[m.id]}</span><p class="ctx">${esc(t(k + '.d'))}</p></div>
    ${btnK('miniJugar', '', esc(t('mini.jugar')), 'primary')}${btnK('miniSeguir', '', esc(t('mini.saltar')), 'ghost')}</div>`;
  if(m.fase === 'juego') return `<div class="screen">${cab}<div id="miniBody" class="minibody">${cuerpoMini()}</div></div>`;
  return `<div class="screen center">${hud()}${cab}<div class="estrellas" role="img" aria-label="${esc(t('mini.estrellas', { n: m.e }))}">${[1, 2, 3].map(i => `<span class="${i <= m.e ? 'on' : ''}">★</span>`).join('')}</div>
    <p class="ctx">${esc(m.id === 'regateo' && !m.e ? t('mini.regateo.roto') : t('mini.fin.' + m.e))}</p>${hayCambios(m.d) ? chipsDiv(m.d) : `<p class="mut">${esc(t('mini.sin'))}</p>`}
    ${btnK('miniSeguir', '', esc(t('btn.continuar')), 'primary')}</div>`;
}
function dibujarMini(){ refrescarDiv('miniBody', cuerpoMini()); }
function ticMini(dt){
  const m = ui.mini; if(!m || m.fase !== 'juego') return;
  const v = lento() ? 0.55 : 1;
  if(m.pausa){ m.pausa -= dt; if(m.pausa <= 0){ m.pausa = 0; const f = m.luego; m.luego = null; if(f) f(); } return; }
  if(MINI_EXTRA[m.id]){ if(MINI_EXTRA[m.id].tic) MINI_EXTRA[m.id].tic(m, dt); return; }
  if(m.id === 'penal'){
    m.tt += dt * v; const vel = [0.055, 0.075, 0.095][m.n];
    m.x += m.dir * dt * v * vel; if(m.x >= 100){ m.x = 100; m.dir = -1; } if(m.x <= 0){ m.x = 0; m.dir = 1; }
    m.k = 50 + Math.sin(m.fase0 + m.tt / 620) * 30;
    const a = document.getElementById('mMira'), b = document.getElementById('mArq'); if(a) a.style.left = m.x + '%'; if(b) b.style.left = m.k + '%';
  } else if(m.id === 'conferencia'){
    m.left -= dt / (lento() ? 12000 : 6000);
    const b = document.getElementById('mTiempo'); if(b) b.style.width = Math.max(0, m.left * 100) + '%';
    if(m.left <= 0) jugadaMini('');
  } else if(m.id === 'memo' && m.ver >= 0){
    const a = Math.floor(m.ver * 10); m.ver += dt / (lento() ? 1100 : 750);
    if(m.ver >= m.seq.length){ m.ver = -1; dibujarMini(); }
    else if(Math.floor(m.ver * 10) !== a && (Math.floor(m.ver * 10) % 10 === 7 || Math.floor(m.ver * 10) % 10 === 0)){ if(m.ver % 1 < 0.7) sonar([330 + 110 * m.seq[Math.floor(m.ver)]]); dibujarMini(); }
  } else if(m.id === 'asado'){
    m.c.forEach((c, i) => { if(c.r) return; c.x = Math.min(100, c.x + c.v * dt * v); const b = document.getElementById('mC' + i); if(b){ b.style.width = c.x + '%'; b.className = enAsado(c); } if(c.x >= 100) sacarCorte(i); });
  }
}
function esperarMini(ms, f){ ui.mini.pausa = ms; ui.mini.luego = f; }
function sacarCorte(i){
  const m = ui.mini, c = m.c[i]; if(!c || c.r) return;
  c.r = enAsado(c); if(c.r === 'punto') m.pts++;
  m.msg = lista('mini.asado.c')[i] + ': ' + t('mini.asado.' + c.r); sonar(c.r === 'punto' ? [523, 784] : [196]);
  dibujarMini();
  if(m.c.every(x => x.r)) esperarMini(900, () => finMini(m.pts));
}
function jugadaMini(v){
  const m = ui.mini; if(!m || m.fase !== 'juego') return;
  if(m.id === 'asado'){ sacarCorte(Number(v)); return; }
  if(m.pausa) return;
  if(MINI_EXTRA[m.id]){ MINI_EXTRA[m.id].jugar(m, v); return; }
  if(m.id === 'penal'){
    const fuera = m.x < 9 || m.x > 91, gol = !fuera && Math.abs(m.x - m.k) > 13;
    m.res.push(gol); if(gol) m.pts++; m.tiro = m.x; m.msg = t('mini.penal.' + (fuera ? 'afuera' : gol ? 'gol' : 'ataja'));
    feedback(gol); dibujarMini();
    esperarMini(1000, () => { m.n++; m.tiro = null; m.msg = ''; if(m.n >= 3) finMini(m.pts); else dibujarMini(); });
  } else if(m.id === 'regateo'){
    if(v === 'cerrar'){ finMini(REG_ESTRELLAS[m.p], { caja: plataDiv(REG_OFERTA[m.p]) }); return; }
    if(m.p >= 4) return;
    if(m.rng() < REG_RIESGO[m.p]){ finMini(0); return; }
    m.p++; sonar([392 + m.p * 60]); dibujarMini();
  } else if(m.id === 'conferencia'){
    const ok = v === m.q[m.n][0]; m.res.push(ok); if(ok) m.pts++; m.msg = t(ok ? 'mini.bien' : 'mini.mal'); sonar(ok ? [523, 659] : [196]); dibujarMini();
    esperarMini(650, () => { m.n++; m.left = 1; m.msg = ''; if(m.n >= 5) finMini(Math.max(0, m.pts - 2)); else dibujarMini(); });
  } else if(m.id === 'memo'){
    if(m.ver >= 0) return;
    const n = Number(v); sonar([330 + 110 * n]);
    if(n !== m.seq[m.i]){ m.msg = t('mini.mal'); m.pausa = 1; dibujarMini(); esperarMini(900, () => finMini(m.pts)); return; }
    m.i++;
    if(m.i < m.seq.length){ dibujarMini(); return; }
    m.pts++; m.msg = t('mini.bien'); m.pausa = 1; dibujarMini();
    esperarMini(800, () => { m.msg = ''; if(m.pts >= 3) finMini(3); else { rondaMemo(); dibujarMini(); } });
  }
}

/* ---------- copa en vivo ---------- */
function lineaCopa(l){ return t(l.k, l.v) + (l.a !== undefined ? ' (' + l.a + '-' + l.b + ')' : ''); }
function cuerpoCopa(){
  const v = state.copaVivo, ls = v.log.slice(0, ui.cv.n), listo = ui.cv.n >= v.log.length, ult = ls[ls.length - 1];
  let a = 0, b = 0; ls.forEach(l => { if(l.a !== undefined){ a = l.a; b = l.b; } });
  const clase = { gol: 'gol', golrival: 'gol-rival', grito: 'grito' };
  const juego = listo && !v.fin ? `<div class="evcard escena-copa" data-cat="deportivo"><p class="ctx" role="status">${esc(t('cv.e.' + v.esc[v.seg]))}</p></div>
    <div class="aliento"><span class="mut">${esc(t('cv.aliento'))}</span><div class="estbar"><i id="cvAliento" style="width:${v.aliento}%"></i></div><button class="btn sm" data-act="cvAlentar">📣 ${esc(t('cv.alentar'))}</button></div>
    <div class="label">${esc(t('cv.grita'))}</div><div class="row">${GRITOS.map(g => btnK('cvGrito', g, esc(t('cv.g.' + g)))).join('')}</div>
    <p class="mut">${esc(t('cv.nota'))}</p><button class="btn ghost sm" data-act="cvAuto">${esc(t('cv.auto'))}</button>` : '';
  return `<div class="marcador"><div class="eq"><span aria-hidden="true">🛡</span>${esc(state.club.nombre)}</div><div class="goles">${a} - ${b}</div><div class="eq"><span aria-hidden="true">⚔</span>${esc(v.rival)}</div></div>
    <div class="minuto">${esc(t('pm.min', { n: Math.max(ult.min, listo && !v.fin ? v.seg * 30 : 0) }))}</div>${juego}
    ${listo && v.fin ? btnK('cvSeguir', '', esc(t('btn.continuar')), 'primary') : ''}
    <div class="relato" role="log" aria-live="polite">${ls.slice().reverse().map(l => `<div class="l ${clase[l.tipo] || ''}"><b>${l.min ? l.min + '′' : '·'}</b>${l.tipo === 'grito' ? '📣 ' : ''}${esc(lineaCopa(l))}</div>`).join('')}</div>`;
}
function pantallaCopaVivo(){
  const v = state.copaVivo;
  if(!ui.cv) ui.cv = { n: v.log.length, tt: 0 };
  return `<div class="screen"><div class="mut center">🏆 ${esc(t('cv.titulo'))}</div><h2 tabindex="-1" class="center">${esc(t('copa.ronda.' + v.ronda))}</h2><div id="cvBody" class="minibody">${cuerpoCopa()}</div></div>`;
}
function ticCopa(dt){
  const v = state.copaVivo, c = ui.cv; if(!v || !c) return;
  if(c.n < v.log.length){
    c.tt += dt; if(c.tt < 850) return;
    c.tt = 0; const l = v.log[c.n++];
    if(l.tipo === 'gol'){ feedback(true); confeti(30); } else if(l.tipo === 'golrival') feedback(false); else if(l.tipo === 'fin') sonar([880, 880, 660], 0.25);
    refrescarDiv('cvBody', cuerpoCopa()); return;
  }
  if(!v.fin && v.aliento > 0){ v.aliento = Math.max(0, v.aliento - dt * 0.012); const b = document.getElementById('cvAliento'); if(b) b.style.width = v.aliento + '%'; }
}
function gritoUI(g){
  const v = state.copaVivo; if(!v || !ui.cv || ui.cv.n < v.log.length) return;
  gritarCopa(g); ui.cv.tt = 0; ui.cv.n++; sonar([294, 440], 0.12); refrescarDiv('cvBody', cuerpoCopa());
  if(!document.activeElement || document.activeElement === document.body){ const h = app.querySelector('h2'); if(h) h.focus({ preventScroll: true }); }
}

/* ---------- celular ---------- */
function botonesDivHtml(){
  const n = sinResponder(), f = dv().fichas;
  return `<button class="btn ghost sm" data-act="abrirDialogo" data-v="celular">📱 ${esc(t('cel.btn'))}${n ? ` <b class="globo" aria-label="${esc(t('cel.sin', { n }))}">${n}</b>` : ''}</button><button class="btn ghost sm" data-act="abrirDialogo" data-v="rueda">🎡 ${esc(t('rueda.btn'))}${f ? ` <b class="globo oro">${f}</b>` : ''}</button>` + botonesCosasHtml();
}
function avisoCelularHtml(){
  const ms = actualizarCelular(), m = ms[ms.length - 1];
  if(!m || m.r !== null) return '';
  const x = MENSAJES[m.id], d = datosMsg();
  return `<button class="notif" data-act="abrirDialogo" data-v="celular"><span aria-hidden="true">${x.ic}</span><span class="grow"><b>${esc(t('cel.de.' + x.de, d))}</b><small>${esc(t('cel.' + m.id + '.m', d))}</small></span><i aria-hidden="true">📱</i></button>`;
}
DIALOGOS.celular = () => {
  if(!state) return '';
  const ms = dv().msgs, d = datosMsg();
  const chats = ms.map((m, i) => {
    const x = MENSAJES[m.id], k = 'cel.' + m.id + '.';
    return `<div class="chat"><div class="de"><span aria-hidden="true">${x.ic}</span> ${esc(t('cel.de.' + x.de, d))}</div><p class="bur">${esc(t(k + 'm', d))}</p>
      ${m.r === null ? `<div class="resp">${[0, 1].map(r => `<button class="btn sm" data-act="celResp" data-v="${i}:${r}">${esc(t(k + r, d))}</button>`).join('')}</div>`
        : `<p class="bur yo"><span class="sr">${esc(t('cel.vos'))}: </span>${esc(t(k + m.r, d))}</p><p class="bur">${esc(t(k + m.r + 'r', d))}</p>${chipsDiv(m.d)}`}</div>`;
  }).reverse().join('');
  return `<h2 id="dlgTit2" tabindex="-1">📱 ${esc(t('cel.titulo'))}</h2><div class="celu">${chats || `<p class="mut center">${esc(t('cel.vacio'))}</p>`}</div>${cerrarBtn()}`;
};

/* ---------- rueda ---------- */
DIALOGOS.rueda = () => {
  if(!state) return '';
  const d = dv(), r = d.rueda, girando = ui.ruedaGira;
  const res = r && !girando ? `<div class="nota" role="status">${RUEDA[r.k].ic} ${esc(t('rueda.' + r.k))}</div>${chipsDiv(r.d)}${r.doble ? `<div class="nota" role="status">${esc(t('rueda.' + r.doble))}</div>${chipsDiv(r.d2)}` : `<button class="btn" data-act="ruedaDoble">${esc(t('rueda.desafiar'))}</button><p class="mut">${esc(t('rueda.desafiar.d'))}</p>`}` : '';
  return `<h2 id="dlgTit2" tabindex="-1">🎡 ${esc(t('rueda.titulo'))}</h2><p class="mut">${esc(t('rueda.desc'))}</p>
    <div class="rueda" aria-hidden="true"><i class="flecha">▼</i><div id="ruedaDisco" style="transform:rotate(${ui.ruedaAng || 0}deg)">${RUEDA.map((x, i) => `<span style="transform:rotate(${i * 45}deg)"><b>${x.ic}</b></span>`).join('')}</div></div>
    ${res}${d.fichas > 0 ? `<button class="btn primary" data-act="ruedaGirar" ${girando ? 'disabled' : ''}>${esc(t('rueda.girar', { n: d.fichas }))}</button>` : girando ? '' : `<p class="mut center">${esc(t('rueda.sin'))}</p>`}${cerrarBtn()}`;
};
function girarUI(){
  if(ui.ruedaGira) return;
  const r = girarRueda(); if(!r) return;
  const fin = () => { ui.ruedaGira = false; feedback(RUEDA[r.k].n > 0); anunciar(t('rueda.' + r.k)); if(ui.dialogo === 'rueda') render(); };
  const base = Math.ceil((ui.ruedaAng || 0) / 360) * 360; ui.ruedaAng = base + 1440 - r.k * 45;
  const disco = document.getElementById('ruedaDisco');
  if(A11Y.rm || !disco){ fin(); return; }
  ui.ruedaGira = true;
  const res = disco.closest('.dialog'); res.querySelectorAll('.nota,.chips,[data-act="ruedaDoble"]').forEach(x => x.remove());
  const b = res.querySelector('[data-act="ruedaGirar"]'); if(b) b.disabled = true;
  disco.style.transition = 'transform 3s cubic-bezier(.12,.7,.1,1)'; void disco.offsetWidth; disco.style.transform = `rotate(${ui.ruedaAng}deg)`;
  sonar([523, 587, 659, 698, 784, 698, 659, 587, 523], 0.3);
  setTimeout(fin, 3100);
}

/* ---------- pelicula ---------- */
const PELI_IC = { mejor: '👏 🎉 👏', peor: '🙈 💥 🔥', premio: '🏆', helicoptero: '🚁', vuelta: '🏃 🏆 🏃', micro: '🚌', atardecer: '🌇', fin: '🎬' };
function escenaHtml(e){
  const p = state.personajes || {}, g = goleadorDelEquipo();
  const actor = e.s === 'titulo' ? crestSvg(state.club.crest, 'sm') : e.s === 'gol' ? `<div class="actor">${avatarSvg(g.nombre)}</div><b>⚽</b>`
    : e.s === 'epilogo' ? ['hincha', 'periodista', 'empresario'].map(k => `<div class="actor">${avatarSvg(p[k] || k)}</div>`).join('') : `<b>${PELI_IC[e.s]}</b>`;
  return `<div class="cine s-${e.s}"><div class="foco" aria-hidden="true">${actor}</div><h2 tabindex="-1">${esc(e.t)}</h2><p>${esc(e.x)}</p></div>`;
}
function pantallaPelicula(){
  const g = guionPelicula();
  if(!ui.peli) ui.peli = { i: 0, tt: 0 };
  const p = ui.peli; p.n = g.length; p.i = Math.min(p.i, p.n - 1); p.dura = 3200 + (g[p.i].t.length + g[p.i].x.length) * 48;
  const ult = p.i >= p.n - 1;
  return `<div class="screen"><div class="tramos" aria-hidden="true">${g.map((x, i) => `<i><b ${i === p.i ? 'id="peliBar"' : ''} style="width:${i < p.i ? 100 : 0}%"></b></i>`).join('')}</div>${escenaHtml(g[p.i])}
    ${ult ? btnK('peliFin', '', esc(t('diario.ver')), 'primary') : btnK('peliSig', '', esc(t('peli.sig')), 'primary') + btnK('peliFin', '', esc(t('peli.saltar')), 'ghost')}</div>`;
}
function ticPeli(dt){
  const p = ui.peli; if(!p || lento() || p.i >= p.n - 1) return;
  p.tt += dt; const b = document.getElementById('peliBar'); if(b) b.style.width = Math.min(100, p.tt / p.dura * 100) + '%';
  if(p.tt >= p.dura) escenaSig();
}
function escenaSig(){
  const p = ui.peli; p.i++; p.tt = 0; render();
  sonar([[392, 494, 587], [294, 233], [523, 659, 784], [440, 554, 659]][p.i % 4], 0.22);
  const e = guionPelicula()[p.i]; anunciar(e.t + '. ' + e.x);
  const b = app.querySelector('[data-k]'); if(b) b.focus({ preventScroll: true });
}

/* ---------- registro y acciones ---------- */
Object.assign(PANTALLAS_EXTRA, { minijuego: pantallaMinijuego, copaVivo: pantallaCopaVivo, pelicula: pantallaPelicula });
function onActDiversion(act, v){
  switch(act){
    case 'miniJugar': empezarMini(); break;
    case 'mini': jugadaMini(v); return true;
    case 'miniSeguir': ui.mini = null; terminarHook(); break;
    case 'cvAlentar': { const a = alentarCopa(), b = document.getElementById('cvAliento'); if(b) b.style.width = a + '%'; sonar([196 + a * 3], 0.08); return true; }
    case 'cvGrito': gritoUI(v); return true;
    case 'cvAuto': { const x = state.copaVivo; while(!x.fin){ const e = ESCENAS_COPA[x.esc[x.seg]]; gritarCopa(GRITOS.find(g => g !== e.ok && g !== e.mal)); } ui.cv.n = x.log.length; refrescarDiv('cvBody', cuerpoCopa()); return true; }
    case 'cvSeguir': ui.screen = 'copa'; break;
    case 'celResp': { const [n, r] = v.split(':').map(Number), m = responderMensaje(n, r); if(m){ sonar([659, 880], 0.1); anunciar(t('cel.' + m.id + '.' + r + 'r', datosMsg())); } break; }
    case 'ruedaGirar': girarUI(); if(ui.ruedaGira) return true; break;
    case 'ruedaDoble': { const r = dobleONada(); if(r){ feedback(r.doble === 'gana'); anunciar(t('rueda.' + r.doble)); } break; }
    case 'irFinal': guardarHist(); ui.screen = diversionActiva() ? 'pelicula' : 'final'; break;
    case 'irPelicula': ui.screen = 'pelicula'; break;
    case 'peliSig': escenaSig(); return true;
    case 'peliFin': ui.screen = 'final'; break;
    case 'toggleJuegos': A11Y.juegos = A11Y.juegos === false; aplicarA11y(); break;
    default: return onActCosas(act, v);
  }
  render();
  return true;
}
document.addEventListener('keydown', e => {
  if(e.ctrlKey || e.metaKey || e.altKey || ui.dialogo || ui.panel) return;
  if(['minijuego', 'copaVivo', 'sorpresa', 'arranque'].indexOf(ui.screen) >= 0 && /^[1-9]$/.test(e.key)){ const b = app.querySelectorAll('[data-k]')[Number(e.key) - 1]; if(b){ e.preventDefault(); b.click(); } }
});
