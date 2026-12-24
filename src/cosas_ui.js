/* ===================== Las 300 (v6) — interfaz =====================
   Arranque de temporada, sorpresas, mochila, misiones, oficina, excusas y 5 minijuegos nuevos. */

const F_IC = { ficha: '🎡', fichas: '🎡', obj: '🎒', dos: '🎒', sorx2: '🎉', minix2: '🕹', celx2: '📱', copa: '📢', ciego: '🙈', mis: '🎯', mision: '🎯' };
function chipsF(l){ return (l || []).map(f => `<span class="chip pos"><span aria-hidden="true">${F_IC[f]}</span> ${esc(t('cosas.f.' + f))}</span>`).join(''); }
/* chips de un resultado ya aplicado: { d, x } */
function chipsCosa(r){
  const k = ['gestion', 'prensa', 'resultado', 'caja', 'vestuario'].map(q => chipDelta(q, (r.d || {})[q])).join('') + chipsF(r.x);
  return k ? `<div class="chips">${k}</div>` : `<p class="mut center">${esc(t('mini.sin'))}</p>`;
}
/* chips de lo que promete una personalidad o una carta, antes de aplicarla */
function chipsPromesa(p){
  const de = e => { const n = Object.assign({}, e), x = []; if(n.caja) n.caja = plataDiv(n.caja); if(n.ficha) x.push('fichas'); if(n.obj) x.push('dos'); return ['gestion', 'prensa', 'resultado', 'caja', 'vestuario'].map(q => chipDelta(q, n[q])).join('') + chipsF(x); };
  return `<span class="chips">${p.ini ? de(p.ini) : ''}${chipsF(p.f)}${p.cada ? `<small class="mut">${esc(t('cosas.cada'))}:</small>${de(p.cada)}` : ''}</span>`;
}
/* redibuja solo el dialogo abierto: no repite la animacion ni pierde el lugar */
function refrescarDialogo(foco){
  const d = document.querySelector('.dialog'); if(!d || !DIALOGOS[ui.dialogo]){ render(); return; }
  const y = d.scrollTop; d.innerHTML = DIALOGOS[ui.dialogo](); d.scrollTop = y;
  enfocar(foco); if(!d.contains(document.activeElement)) enfocar('#dlgTit2');
}
const enfocar = sel => { const b = document.querySelector(sel); if(b) b.focus({ preventScroll: true }); };

/* ---------- arranque de temporada ---------- */
function pantallaArranque(){
  const c = cz();
  if(c.per === null) return `<div class="screen"><h2 tabindex="-1" class="center">${esc(t('cosas.per.t'))}</h2><p class="mut center">${esc(t('cosas.per.d'))}</p>
    <div class="list">${c.pers.map(i => { const x = cosa('per', i); return `<button class="opt per" data-k data-act="czPer" data-v="${i}"><span class="ico" aria-hidden="true">${PERSONALIDADES[i].ic}</span><b>${esc(x[0])}</b><span>${esc(x[1])}</span>${chipsPromesa(PERSONALIDADES[i])}</button>`; }).join('')}</div>
    <button class="btn ghost" data-act="czSaltar">${esc(t('cosas.saltar'))}</button></div>`;
  const mesa = ui.mesa || cartasEnMesa(), hecho = c.carta !== null;
  const cartas = mesa.map((i, n) => hecho ? `<div class="naipe abierta ${i === c.carta ? 'mia' : ''}"><span aria-hidden="true">${CARTAS[i].ic}</span><b>${esc(cosa('car', i)[0])}</b></div>`
    : `<button class="naipe" data-k data-act="czCarta" data-v="${n}" aria-label="${esc(t('cosas.carta.n', { n: n + 1 }))}"><span aria-hidden="true">⚽</span></button>`).join('');
  return `<div class="screen"><h2 tabindex="-1" class="center">${esc(t('cosas.carta.t'))}</h2>${hecho ? '' : `<p class="mut center">${esc(t('cosas.carta.d'))}</p>`}
    <div class="naipes">${cartas}</div>
    ${hecho ? `<div class="evcard center" role="status"><h3>${CARTAS[c.carta].ic} ${esc(cosa('car', c.carta)[0])}</h3><p class="ctx">${esc(cosa('car', c.carta)[1])}</p>${chipsPromesa(CARTAS[c.carta])}</div>${btnK('czListo', '', esc(t('cosas.jugar')), 'primary')}`
      : `<button class="btn ghost" data-act="czSaltar">${esc(t('cosas.saltar'))}</button>`}</div>`;
}

/* ---------- sorpresas ---------- */
function pantallaSorpresa(){
  const s = cz().sorAct, x = cosa('sor', s.i), ya = s.r !== null;
  return `<div class="screen">${hud()}<h2 tabindex="-1" class="center">🎉 ${esc(t('sor.t'))}</h2><div class="evcard mini-intro sorpresa"><span aria-hidden="true">${SORPRESAS[s.i][0]}</span><p class="ctx" role="status">${esc(ya ? x[3 + s.r] : x[0])}</p>${ya ? chipsCosa(s) : ''}</div>
    ${ya ? btnK('czSorListo', '', esc(t('btn.continuar')), 'primary') : btnK('czSor', 0, esc(x[1]), 'primary') + btnK('czSor', 1, esc(x[2]))}</div>`;
}

/* ---------- botones y dialogos ---------- */
function botonesCosasHtml(){
  revisarMisiones();
  const c = cz(), b = (d, ic, k, n) => `<button class="btn ghost sm" data-act="abrirDialogo" data-v="${d}">${ic} ${esc(t(k))}${n ? ` <b class="globo oro">${n}</b>` : ''}</button>`;
  return b('mochila', '🎒', 'moc.btn', c.objs.length) + b('misiones', '🎯', 'mis.btn', 0) + b('oficina', '🏢', 'ofi.btn', 0);
}
DIALOGOS.mochila = () => {
  if(!state) return '';
  const c = cz(), u = ui.dlgRes;
  return `<h2 id="dlgTit2" tabindex="-1">🎒 ${esc(t('moc.t'))}</h2><p class="mut">${esc(t('moc.d'))}</p>
    ${u ? `<div class="nota" role="status">${esc(t('moc.uso', { x: OBJETOS[u.i][0] + ' ' + cosa('obj', u.i)[0] }))}</div>${chipsCosa(u)}` : ''}
    ${c.objs.length ? `<div class="hist mochila">${c.objs.map((i, n) => { const x = cosa('obj', i); return `<div class="hrow"><span class="ico" aria-hidden="true">${OBJETOS[i][0]}</span><span class="grow"><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span><button class="btn sm primary" data-act="czUsar" data-v="${n}" aria-label="${esc(t('moc.usar') + ': ' + x[0])}">${esc(t('moc.usar'))}</button></div>`; }).join('')}</div>` : `<p class="mut center">${esc(t('moc.vacia'))}</p>`}${cerrarBtn()}`;
};
DIALOGOS.misiones = () => {
  if(!state) return '';
  revisarMisiones(); const c = cz();
  return `<h2 id="dlgTit2" tabindex="-1">🎯 ${esc(t('mis.t'))}</h2><p class="mut">${esc(t('mis.d'))}</p>
    ${c.mis.length ? `<div class="hist">${c.mis.map(i => `<div class="hrow"><span>⬜ ${esc(cosa('mis', i)[0])}</span></div>`).join('')}</div>` : `<p class="mut center">${esc(t('mis.fin'))}</p>`}
    ${c.hechas.length ? `<div class="label">${esc(t('mis.hechas', { n: c.hechas.length }))}</div><div class="hist">${c.hechas.map(i => `<div class="hrow"><span>✅ ${esc(cosa('mis', i)[0])}</span></div>`).join('')}</div>` : ''}${cerrarBtn()}`;
};
DIALOGOS.oficina = () => {
  if(!state) return '';
  const c = cz(), r = ui.dlgRes;
  const txt = !r ? t('ofi.d') : r.loro !== undefined ? '🦜 ' + cosa('loro', r.loro)[0] : OFICINA[r.i] + ' ' + cosa('ofi', r.i)[0];
  return `<h2 id="dlgTit2" tabindex="-1">🏢 ${esc(t('ofi.t'))}</h2><div class="evcard ofi-txt"><p class="ctx" role="status">${esc(txt)}</p></div>
    ${r && r.obj !== undefined && r.obj !== null ? `<div class="nota">${esc(t('ofi.tesoro', { x: OBJETOS[r.obj][0] + ' ' + cosa('obj', r.obj)[0] }))}</div>` : ''}
    <div class="oficina">${OFICINA.map((ic, i) => `<button class="${c.ofi.indexOf(i) >= 0 ? 'vista' : ''}" data-act="czOfi" data-v="${i}" aria-label="${esc(t('ofi.cosa', { n: i + 1 }))}">${ic}</button>`).join('')}</div>
    <p class="mut center">${esc(t('ofi.n', { n: c.ofi.length, total: OFICINA.length }))}</p><button class="btn" data-act="czLoro">🦜 ${esc(t('ofi.loro'))}</button>${cerrarBtn()}`;
};
DIALOGOS.excusas = () => {
  if(!state) return '';
  const r = cz().exc[state.idx];
  if(r) return `<h2 id="dlgTit2" tabindex="-1">🎙️ «${esc(cosa('exc', r.e)[0])}»</h2><p class="ctx" role="status">${esc(t(r.bien ? 'exc.b' : 'exc.m'))}</p>${chipsCosa(r)}${cerrarBtn()}`;
  return `<h2 id="dlgTit2" tabindex="-1">🎙️ ${esc(t('exc.t'))}</h2><p class="mut">${esc(t('exc.d'))}</p>
    <div class="list">${excusasDeHoy().map(e => `<button class="opt" data-act="czExc" data-v="${e}"><b>${esc(cosa('exc', e)[0])}</b></button>`).join('')}</div>${cerrarBtn()}`;
};
/* debajo del resultado de cada decision: rueda de prensa tras perder, y cantito o titular */
function cosasResultadoHtml(){
  if(!diversionActiva()) return '';
  const c = cz(), k = ticker(), p = ultimoPartido();
  const cada = c.cada && hayCambios(c.cada) ? `<div class="nota cada">${[PERSONALIDADES[c.per], CARTAS[c.carta]].filter(x => x && x.cada).map(x => x.ic).join(' ')} ${esc(t('cosas.cada'))} ${chipsDiv(c.cada)}</div>` : '';
  const exc = puedeExcusarse() ? `<button class="notif" data-act="abrirDialogo" data-v="excusas"><span aria-hidden="true">🎙️</span><span class="grow"><b>${esc(t('exc.aviso', { gf: p.gf, ga: p.ga, rival: p.rival }))}</b><small>${esc(t('exc.aviso.d'))}</small></span></button>` : '';
  return cada + exc + `<div class="ticker"><b>${k.k === 'can' ? '🥁 ' + esc(t('tic.canto')) : '🗞️ ' + esc(t('tic.diario'))}</b><span>${esc(cosa(k.k, k.i)[0].replace('{club}', () => state.club.nombre))}</span></div>`;
}
/* los avisos salen de a uno, juntos, despues de dibujar */
function cosasPostRender(){
  if(!state || !state.div || !state.div.cz || !diversionActiva()) return;
  const a = state.div.cz.avisos; if(!a.length) return;
  const txt = a.splice(0).join(' · '); toast(txt); sonar([659, 784, 988], 0.12);
}

/* ---------- minijuegos nuevos ---------- */
Object.assign(MINI_IC, { trivia: '🎓', perro: '🐶', puertas: '🚪', espia: '🕵️', atajar: '🧤' });
const PERRO_MS = 14000, ESPIA_MS = 22000, TRIVIA_MS = 12000;
const ESPIAS = [['🙂', '🙃'], ['👷', '👮'], ['😀', '😎'], ['👨‍🦰', '👨‍🦱'], ['🧔', '👴'], ['😐', '😑'], ['👩‍🍳', '👩‍🌾']];
const barraTiempo = n => `<div class="estbar"><i id="mTiempo" style="width:${Math.max(0, n * 100)}%"></i></div>`;
const marcas3 = m => `<div class="marcas" aria-hidden="true">${[0, 1, 2].map(i => m.res[i] === undefined ? '⚪' : m.res[i] ? '✅' : '❌').join(' ')}</div>`;
const avisoMini = m => `<div class="minimsg" role="status">${m.msg ? esc(m.msg) : '&nbsp;'}</div>`;
function pintarTiempo(n){ const b = document.getElementById('mTiempo'); if(b) b.style.width = Math.max(0, n * 100) + '%'; }
function nuevaRonda(m){ const g = [8, 12, 16][m.pts]; m.g = g; m.par = m.pares[m.pts]; m.quien = Math.floor(m.rng() * g); }
function saltaPerro(m){ let n; do{ n = Math.floor(m.rng() * 9); }while(n === m.pos); m.pos = n; m.tt = 0; }
function pintarPerro(){
  const m = ui.mini; document.querySelectorAll('.perrera button').forEach((b, i) => { b.textContent = i === m.pos ? '🐶' : ''; b.classList.toggle('on', i === m.pos); b.setAttribute('aria-label', t('mini.perro.c', { n: i + 1 }) + (i === m.pos ? ' 🐶' : '')); });
  const c = document.getElementById('mPerro'); if(c) c.textContent = t('mini.perro.n', { n: m.pts });
}
Object.assign(MINI_EXTRA, {
  trivia: {
    nuevo: m => { m.q = mezclar(COSAS_T.es.tri.map((x, i) => i), m.rng).slice(0, 3).map(i => ({ i, o: mezclar([1, 2, 3], m.rng) })); m.n = 0; m.left = 1; m.res = []; m.eleg = null; },
    cuerpo: m => { const q = m.q[Math.min(m.n, 2)], x = cosa('tri', q.i); return `${marcas3(m)}<div class="evcard pregunta" data-cat="social"><span aria-hidden="true">👵</span><p class="ctx" role="status">${esc(x[0])}</p></div>${barraTiempo(m.left)}${avisoMini(m)}<div class="list">${q.o.map(o => btnK('mini', o, esc(x[o]), m.eleg === null ? '' : o === 1 ? 'primary' : '')).join('')}</div>`; },
    tic: (m, dt) => { m.left -= dt / (TRIVIA_MS * (lento() ? 2 : 1)); pintarTiempo(m.left); if(m.left <= 0) MINI_EXTRA.trivia.jugar(m, '0'); },
    jugar: (m, v) => { const ok = v === '1'; m.eleg = v; m.res.push(ok); if(ok) m.pts++; m.msg = t(ok ? 'mini.bien' : 'mini.mal'); sonar(ok ? [523, 659] : [196]); dibujarMini();
      esperarMini(1300, () => { m.n++; m.left = 1; m.msg = ''; m.eleg = null; if(m.n >= 3) finMini(m.pts); else dibujarMini(); }); },
  },
  perro: {
    nuevo: m => { m.pos = -1; m.left = 1; saltaPerro(m); },
    cuerpo: m => `<div class="big small center" id="mPerro" role="status">${esc(t('mini.perro.n', { n: m.pts }))}</div>${barraTiempo(m.left)}<div class="perrera">${Array.from({ length: 9 }, (x, i) => `<button data-k data-act="mini" data-v="${i}" class="${i === m.pos ? 'on' : ''}" aria-label="${esc(t('mini.perro.c', { n: i + 1 }))}${i === m.pos ? ' 🐶' : ''}">${i === m.pos ? '🐶' : ''}</button>`).join('')}</div>`,
    tic: (m, dt) => { m.left -= dt / PERRO_MS; m.tt += dt; pintarTiempo(m.left); if(m.left <= 0){ finMini(m.pts >= 13 ? 3 : m.pts >= 9 ? 2 : m.pts >= 5 ? 1 : 0); return; } if(m.tt > (lento() ? 2200 : 1150 - Math.min(350, m.pts * 35))){ saltaPerro(m); pintarPerro(); } },
    jugar: (m, v) => { if(Number(v) !== m.pos) return; m.pts++; sonar([440 + m.pts * 40], 0.09); saltaPerro(m); pintarPerro(); },
  },
  puertas: {
    nuevo: m => { m.cheque = Math.floor(m.rng() * 3); m.mia = null; m.abierta = null; m.fin = false; },
    cuerpo: m => { const x = i => m.fin || i === m.abierta ? (i === m.cheque ? '💰' : '🐐') : '🚪';
      return `<div class="minimsg" role="status">${esc(m.fin ? t(m.mia === m.cheque ? 'mini.puertas.premio' : 'mini.puertas.cabra') : m.mia === null ? t('mini.puertas.elegi') : t('mini.puertas.cambia', { n: m.abierta + 1 }))}</div>
      <div class="puertas">${[0, 1, 2].map(i => `<button ${m.mia === null ? 'data-k' : ''} data-act="mini" data-v="${i}" class="${i === m.mia ? 'on' : ''}" ${m.mia === null ? '' : 'aria-disabled="true"'} aria-label="${esc(t('mini.puertas.n', { n: i + 1 }))}"><span>${x(i)}</span><b>${i + 1}</b></button>`).join('')}</div>${m.mia !== null && !m.fin ? `<div class="row">${btnK('mini', 'quedo', esc(t('mini.puertas.quedo')))}${btnK('mini', 'cambio', esc(t('mini.puertas.cambio')), 'primary')}</div>` : ''}`; },
    jugar: (m, v) => {
      if(m.fin) return;
      if(m.mia === null){ if(!/^[0-2]$/.test(v)) return; m.mia = Number(v); const op = [0, 1, 2].filter(i => i !== m.mia && i !== m.cheque); m.abierta = op[Math.floor(m.rng() * op.length)]; sonar([330, 262]); dibujarMini(); return; }
      if(v !== 'quedo' && v !== 'cambio') return;
      if(v === 'cambio') m.mia = 3 - m.mia - m.abierta;
      m.fin = true; const ok = m.mia === m.cheque; feedback(ok); dibujarMini(); esperarMini(1500, () => finMini(ok ? 3 : 1));
    },
  },
  espia: {
    nuevo: m => { m.pares = mezclar(ESPIAS, m.rng).slice(0, 3); m.left = 1; nuevaRonda(m); },
    cuerpo: m => `<div class="marcas" aria-hidden="true">${[1, 2, 3].map(i => i <= m.pts ? '🕵️' : '⚪').join(' ')}</div>${barraTiempo(m.left)}${avisoMini(m)}<div class="grupo">${Array.from({ length: m.g }, (x, i) => { const p = m.par[i === m.quien ? 1 : 0]; return `<button data-k data-act="mini" data-v="${i}" aria-label="${esc(t('mini.espia.c', { n: i + 1 }))} ${p}">${p}</button>`; }).join('')}</div>`,
    tic: (m, dt) => { m.left -= dt / (ESPIA_MS * (lento() ? 2 : 1)); pintarTiempo(m.left); if(m.left <= 0) finMini(m.pts); },
    jugar: (m, v) => {
      if(Number(v) !== m.quien){ m.left -= 0.12; m.msg = t('mini.mal'); sonar([196]); dibujarMini(); return; }
      m.pts++; m.msg = t('mini.bien'); sonar([523, 784]);
      if(m.pts >= 3){ dibujarMiniFin(m); return; } nuevaRonda(m); dibujarMini();
    },
  },
  atajar: {
    nuevo: m => { m.t = [0, 1, 2].map(() => { const mira = Math.floor(m.rng() * 3), va = m.rng() < 0.68 ? mira : (mira + 1 + Math.floor(m.rng() * 2)) % 3; return { mira, va }; }); m.n = 0; m.res = []; m.yo = null; },
    cuerpo: m => { const x = m.t[Math.min(m.n, 2)], z = lista('mini.atajar.z'), pos = [22, 50, 78];
      return `<div class="arco" aria-hidden="true"><i class="red"></i><span style="left:${pos[m.yo === null ? 1 : m.yo]}%">🧤</span>${m.yo !== null ? `<b class="tiro" style="left:${pos[x.va]}%">⚽</b>` : ''}</div>${marcas3(m)}<div class="minimsg" role="status">${esc(m.msg || '👀 ' + lista('mini.atajar.p')[x.mira])}</div><div class="tres">${z.map((q, i) => btnK('mini', i, esc(q), 'primary')).join('')}</div>`; },
    jugar: (m, v) => { const i = Number(v), x = m.t[m.n]; if(!(i >= 0 && i <= 2)) return; const ok = i === x.va; m.yo = i; m.res.push(ok); if(ok) m.pts++; m.msg = t(ok ? 'mini.atajar.si' : 'mini.atajar.no'); feedback(ok); dibujarMini();
      esperarMini(1300, () => { m.n++; m.yo = null; m.msg = ''; if(m.n >= 3) finMini(m.pts); else dibujarMini(); }); },
  },
});
function dibujarMiniFin(m){ refrescarDiv('miniBody', MINI_EXTRA[m.id].cuerpo(m)); esperarMini(600, () => finMini(m.pts)); }

/* ---------- registro y acciones ---------- */
Object.assign(PANTALLAS_EXTRA, { arranque: pantallaArranque, sorpresa: pantallaSorpresa });
function onActCosas(act, v){
  let foco = '';
  switch(act){
    case 'arrancar': ui.volverA = 'evento'; ui.mesa = null; ui.screen = diversionActiva() && !cz().listo ? 'arranque' : 'evento'; break;
    case 'czPer': elegirPersonalidad(Number(v)); sonar([440, 554]); render(); { const h = app.querySelector('h2'); if(h) h.focus({ preventScroll: true }); window.scrollTo(0, 0); } return true;
    case 'czCarta': ui.mesa = cartasEnMesa(); if(elegirCarta(Number(v))){ sonar([392, 494, 587, 784], 0.12); confeti(24); foco = '[data-act="czListo"]'; } break;
    case 'czSaltar': case 'czListo': cz().listo = true; ui.mesa = null; ui.screen = 'evento'; break;
    case 'czSor': { const s = resolverSorpresa(Number(v)); if(s) sonar([523, 659, 784], 0.1); foco = '[data-act="czSorListo"]'; break; }
    case 'czSorListo': terminarHook(); break;
    case 'czUsar': ui.dlgRes = usarObjeto(Number(v)); sonar([587, 880], 0.12); refrescarDialogo('#dlgTit2'); return true;
    case 'czOfi': ui.dlgRes = tocarOficina(Number(v)); if(ui.dlgRes && ui.dlgRes.obj !== null){ confeti(30); feedback(true); } else sonar([523], 0.07); refrescarDialogo(`[data-act="czOfi"][data-v="${v}"]`); return true;
    case 'czLoro': ui.dlgRes = { loro: hablarLoro() }; sonar([988, 1175, 880], 0.07); refrescarDialogo('[data-act="czLoro"]'); return true;
    case 'czExc': { const r = ponerExcusa(Number(v)); if(r) feedback(r.bien); refrescarDialogo('#dlgTit2'); return true; }
    default: return false;
  }
  render(); if(foco) enfocar(foco);
  return true;
}
