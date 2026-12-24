/* ===================== Las 300 (v6) — motor (sin DOM) =====================
   Personalidades, cartas de temporada, mochila de objetos, misiones, sorpresas, oficina, loro, excusas, cantitos, titulares y premios.
   Los textos estan en cosas_<idioma>.js. Todo vive en state.div.cz (memoria), sale de la semilla y no se guarda nada.
   El orden de cada lista tiene que ser el mismo que el de los textos. */

/* efecto: indicadores + especiales: ficha (giros), obj (objetos), mision (cumple una), copa (tribuna encendida) */
const OBJETOS = [
  ['🧉', { vestuario: 2 }], ['👔', { prensa: 3, gestion: -2 }], ['📯', { resultado: 1 }], ['🧦', { resultado: 2, vestuario: -2 }], ['🕶️', { prensa: 2 }], ['💰', { ficha: 1 }],
  ['🧾', { caja: 20 }], ['🧲', { gestion: 2 }], ['🥟', { vestuario: 3, caja: -5 }], ['🦆', { gestion: 1, prensa: 1, vestuario: 1 }], ['📎', { gestion: 2 }], ['🧯', { prensa: 3 }],
  ['💺', { gestion: 3, prensa: -2 }], ['🧴', { vestuario: 2, resultado: 1 }], ['🔔', { resultado: 1, gestion: 1 }], ['🧂', { vestuario: 2, resultado: 1 }], ['🖼️', { prensa: 3, gestion: -1 }], ['🐓', { resultado: 2, vestuario: -3 }],
  ['🧻', { caja: 18, gestion: 1 }], ['🗝️', { obj: 2 }], ['🧿', { gestion: 1, resultado: 1 }], ['🎹', { vestuario: 2, prensa: 1 }], ['📢', { copa: 1 }], ['🧹', { caja: 25, gestion: -1 }],
  ['🍀', { ficha: 1, gestion: 1 }], ['🎩', { mision: 1 }], ['🧃', { resultado: 2, vestuario: -1 }], ['💌', { gestion: 2, vestuario: 1 }], ['🛵', { caja: 10, resultado: 1 }], ['🏺', { caja: 32, gestion: -3 }],
];
const SORPRESAS = [
  ['🐶', { gestion: 2, prensa: 1 }, { resultado: 1, caja: -5 }], ['🐄', { vestuario: 3 }, { caja: 20, gestion: -2 }], ['👩‍🚀', { prensa: 4 }, { prensa: 2, gestion: 1 }], ['🗿', { gestion: 2, caja: -5 }, { prensa: 3 }],
  ['🛏️', { caja: 25, gestion: -2 }, { gestion: 3 }], ['🎤', { gestion: 3 }, { prensa: 1, vestuario: -1 }], ['📺', { gestion: 3 }, { prensa: -3, gestion: 1 }], ['🎀', { vestuario: 3 }, { caja: -5, vestuario: 1 }],
  ['♟️', { resultado: 2 }, { vestuario: 2, resultado: 1 }], ['🚁', { obj: 1 }, { vestuario: 1 }], ['👻', { caja: 20 }, { gestion: 3 }], ['🦜', { gestion: 1 }, { caja: -5, prensa: 2 }],
  ['👩‍🍳', { vestuario: 3 }, { vestuario: 1, gestion: 1 }], ['🐔', { gestion: -1, prensa: 2 }, { gestion: 3 }], ['🚿', { caja: -15, vestuario: 5 }, { vestuario: -2, prensa: 2 }], ['🏨', { caja: 25, gestion: -1 }, { gestion: 2, prensa: 1 }],
  ['👯', { resultado: 3, prensa: -1 }, { prensa: 4, vestuario: -2 }], ['🔮', { caja: -5, ficha: 1 }, { gestion: 1 }], ['🪁', { gestion: 3 }, { prensa: 3, vestuario: -1 }], ['🥪', { gestion: 3, caja: -8 }, { vestuario: 1, gestion: -1 }],
  ['🤖', { prensa: -2, vestuario: 3 }, { prensa: 2 }], ['⏰', { gestion: 1, prensa: 1 }, { caja: 12, prensa: 1 }], ['👕', { caja: 20 }, { gestion: -1, prensa: 2 }], ['🐝', { vestuario: 2 }, { caja: 18 }],
  ['🎳', { vestuario: 3, resultado: 1, caja: -10 }, { gestion: 1, vestuario: -1 }], ['🗺️', { caja: 25, gestion: -1 }, { gestion: 1, vestuario: 1 }], ['🎈', { gestion: 3, caja: -5 }, { prensa: 4 }], ['🧶', { gestion: 3 }, { prensa: 2, gestion: 1 }],
  ['🎭', { prensa: 4, caja: -8 }, { prensa: -1, vestuario: 2 }], ['🚽', { resultado: 2 }, { prensa: 3, resultado: -1 }],
];
/* ini: al empezar · cada: cada 3 decisiones · f: reglas especiales */
const PERSONALIDADES = [
  { ic: '🎙️', cada: { prensa: 2 } }, { ic: '✊', cada: { caja: 12 } }, { ic: '🤗', cada: { vestuario: 2 } }, { ic: '📊', cada: { gestion: 2 } }, { ic: '🎰', ini: { ficha: 2 } },
  { ic: '👖', ini: { obj: 2 } }, { ic: '🌶️', cada: { resultado: 1 } }, { ic: '🕊️', ini: { vestuario: 8 } }, { ic: '🏘️', ini: { gestion: 6 } }, { ic: '🎭', f: ['sorx2'] },
];
const CARTAS = [
  { ic: '🤪', f: ['sorx2'] }, { ic: '🌬️', ini: { ficha: 2 } }, { ic: '🎒', ini: { obj: 2 } }, { ic: '🔥', f: ['minix2'] }, { ic: '📶', f: ['celx2'] },
  { ic: '🙈', ini: { gestion: 4, prensa: 4, vestuario: 4 }, f: ['ciego'] }, { ic: '🏆', f: ['copa'] }, { ic: '📜', ini: { caja: 60 } }, { ic: '💣', ini: { vestuario: -8 }, cada: { vestuario: 4 } }, { ic: '🎁', ini: { caja: -50 }, cada: { caja: 18 } },
  { ic: '🌞', ini: { vestuario: 8, resultado: -1 } }, { ic: '❄️', ini: { prensa: -6, vestuario: 4, gestion: 3 } }, { ic: '🙌', ini: { gestion: 7 } }, { ic: '💛', ini: { prensa: 8 } }, { ic: '🚜', ini: { resultado: -2 }, cada: { resultado: 1 } },
  { ic: '🚀', ini: { resultado: 4 }, cada: { resultado: -1 } }, { ic: '🕯️', ini: { caja: 45, prensa: -4 } }, { ic: '💎', f: ['mis'] }, { ic: '🥁', cada: { vestuario: 2, gestion: 1, caja: -8 } }, { ic: '😐', ini: { gestion: 1, prensa: 1, vestuario: 1 } },
];
const OFICINA = ['💺', '☎️', '🖼️', '🗂️', '🌿', '☕', '🗑️', '🏆', '📅', '🔴', '🧸', '🌇', '📚', '🔒', '🕰️', '🧥', '🖨️', '🥅', '📝', '🎣', '🐟', '🔦', '⌨️', '🧩', '🚪'];
const MINIS_NUEVOS = ['trivia', 'perro', 'puertas', 'espia', 'atajar'];
const SOR_IDX = [1, 4, 7, 12];             // decisiones antes de las que aparece una sorpresa
const MIS_ACTIVAS = 2, EXCUSAS_N = 20;

MINIS.push(...MINIS_NUEVOS);
Object.assign(MENSAJES, {
  chofer: { ic: '🚌', r: [{ vestuario: 1 }, { vestuario: 3, resultado: -1 }] }, medico: { ic: '🩺', r: [{ vestuario: 3, resultado: -1 }, { resultado: 1, vestuario: -1 }] },
  cocinera: { ic: '👩‍🍳', r: [{ vestuario: 2 }, { vestuario: 2, caja: -5 }] }, loro: { ic: '🦜', r: [{ prensa: 1 }, { caja: -4, gestion: 2 }] },
  primo: { ic: '🎸', r: [{ vestuario: 2, prensa: -1 }, { gestion: 1 }] }, vecina: { ic: '🏡', r: [{ caja: 10, vestuario: 1 }, { gestion: 3 }] },
  influencer: { ic: '🤳', r: [{ prensa: 4, vestuario: -1 }, { prensa: 2 }] }, tupper: { ic: '👵', r: [{ gestion: 1 }, { vestuario: 4 }] },
  canchero: { ic: '🌱', r: [{ resultado: 1, prensa: -1 }, { gestion: 1, prensa: 1 }] }, boda: { ic: '💍', r: [{ gestion: 2 }, { gestion: 3, caja: -5 }] },
});
Object.assign(ESCENAS_COPA, {
  viento: { ok: 'calma', mal: 'aguanten' }, barro: { ok: 'garra', mal: 'calma' }, visco: { ok: 'arriba', mal: 'aguanten' }, diez: { ok: 'aguanten', mal: 'arriba' }, peinado: { ok: 'garra', mal: 'calma' },
  choque: { ok: 'calma', mal: 'garra' }, baile: { ok: 'arriba', mal: 'aguanten' }, corner: { ok: 'aguanten', mal: 'arriba' }, bostezo: { ok: 'arriba', mal: 'calma' }, lejos: { ok: 'calma', mal: 'arriba' },
});
/* textos al diccionario comun */
Object.keys(COSAS_T).forEach(l => {
  const x = COSAS_T[l], d = I18N[l] = Object.assign(I18N[l] || {}, x.ui);
  Object.keys(x.msg).forEach(id => { MENSAJES[id].de = id; d['cel.de.' + id] = x.msg[id][0]; ['m', '0', '1', '0r', '1r'].forEach((s, i) => { d['cel.' + id + '.' + s] = x.msg[id][i + 1]; }); });
  Object.keys(x.esc).forEach(k => { d['cv.e.' + k] = x.esc[k]; });
});
/* partes de un texto de las 300: cosa('obj', 3) -> [nombre, descripcion] */
function cosa(tipo, i){ return (COSAS_T[LANG] || COSAS_T.es)[tipo][i].split('|'); }
const cuantasCosas = () => ['obj', 'sor', 'mis', 'per', 'car', 'pre', 'ofi', 'tri', 'can', 'exc', 'tit', 'loro'].reduce((n, k) => n + COSAS_T.es[k].length, 0) + Object.keys(COSAS_T.es.msg).length + Object.keys(COSAS_T.es.esc).length + MINIS_NUEVOS.length;

/* ---------- estado (por temporada) ---------- */
function cz(){
  const d = dv();
  if(!d.cz){
    const orden = (l, tag) => mezclar(l.map((x, i) => i), divRng(tag));
    d.cz = { listo: false, per: null, carta: null, pers: orden(PERSONALIDADES, 'per').slice(0, 4), cartas: orden(CARTAS, 'car'), objs: [], mazo: orden(OBJETOS, 'obj'), usados: 0,
      mis: [], colaMis: orden(COSAS_T.es.mis, 'mis'), hechas: [], sor: orden(SORPRESAS, 'sor'), sorAct: null, sorHechas: 0, ofi: [], tesoro: Math.floor(divRng('tesoro')() * OFICINA.length), loro: Math.floor(divRng('loro')() * 20),
      exc: {}, excN: 0, excUlt: null, elegidas: [], minG: 100, copa: false, desafio: false, cada: null, avisos: [] };
  }
  return d.cz;
}
/* reglas prendidas por la personalidad y la carta */
function regla(f){ const c = cz(), de = x => !!x && (x.f || []).indexOf(f) >= 0; return de(PERSONALIDADES[c.per]) || de(CARTAS[c.carta]); }
function cosasCiego(){ return diversionActiva() && !!state && regla('ciego'); }
function porDos(e){ const o = {}; Object.keys(e).forEach(k => { o[k] = e[k] * 2; }); return o; }
/* aplica un efecto con especiales. Devuelve { d: cambios reales, x: claves de los especiales } */
function aplicarCosa(e, exacto){
  const n = Object.assign({}, e), x = [];
  ['ficha', 'obj', 'mision', 'copa'].forEach(k => { delete n[k]; });
  if(n.caja) n.caja = plataDiv(n.caja);
  /* cuanto mejor vas, menos te ayuda la suerte: asi las 300 divierten sin regalar la temporada. Lo que promete una carta se cumple exacto */
  if(!exacto) ['gestion', 'prensa', 'vestuario'].forEach(k => { if(n[k] > 1){ const v = state.stats[k]; n[k] = Math.ceil(n[k] / (v >= 75 ? 3 : v >= 60 ? 2 : 1)); } });
  const r = { d: aplicarDiv(n), x };
  if(e.ficha){ dv().fichas += e.ficha; x.push(e.ficha > 1 ? 'fichas' : 'ficha'); }
  if(e.obj){ for(let i = 0; i < e.obj; i++) ganarObjeto(true); x.push(e.obj > 1 ? 'dos' : 'obj'); }
  if(e.copa){ cz().copa = true; x.push('copa'); }
  if(e.mision && cz().mis.length){ cumplirMision(cz().mis[0]); reponerMisiones(); x.push('mision'); }
  return r;
}

/* ---------- arranque de temporada ---------- */
function cartasEnMesa(){ const c = cz(); return c.cartas.filter(i => !(c.per === 9 && i === 0)).slice(0, 3); }
function elegirPersonalidad(i){
  const c = cz(); if(c.per !== null || c.pers.indexOf(i) < 0) return null;
  c.per = i; return aplicarCosa(PERSONALIDADES[i].ini || {}, true);
}
function elegirCarta(n){
  const c = cz(), i = cartasEnMesa()[n]; if(c.carta !== null || i === undefined) return null;
  c.carta = i; return aplicarCosa(CARTAS[i].ini || {}, true);
}

/* ---------- mochila ---------- */
function ganarObjeto(callado){
  const c = cz();
  if(!c.mazo.length) c.mazo = mezclar(OBJETOS.map((x, i) => i), divRng('obj' + c.usados));
  const i = c.mazo.shift(); c.objs.push(i);
  if(!callado) avisar(t('moc.gano', { x: OBJETOS[i][0] + ' ' + cosa('obj', i)[0] }));
  return i;
}
function usarObjeto(n){
  const c = cz(), i = c.objs[n]; if(i === undefined) return null;
  c.objs.splice(n, 1); c.usados++;
  c.ultObj = Object.assign({ i }, aplicarCosa(OBJETOS[i][1]));
  return c.ultObj;
}
function avisar(txt){ const a = cz().avisos; a.push(txt); if(a.length > 3) a.shift(); }

/* ---------- misiones ---------- */
const enCopa = f => (state.copa.partidos || []).some(f);
const minisCon = e => dv().jugados.filter(x => x.e >= e).length;
const respondidos = () => dv().msgs.filter(m => m.r !== null).length;
const MISION_OK = [
  () => rachas().victorias >= 2, () => rachas().victorias >= 3, () => rachas().sinPerder >= 4, () => { const g = rachas().goleada; return !!g && g.gf - g.ga >= 3; }, () => state.partidos.some(p => p.gf + p.ga >= 5), () => state.partidos.filter(p => p.ga === 0).length >= 3,
  () => state.stats.prensa >= 70, () => state.stats.gestion >= 70, () => state.stats.vestuario >= 75, () => state.stats.caja >= state.cajaInicial * 1.2 && state.stats.caja > 0, () => Math.min(state.stats.gestion, state.stats.prensa, state.stats.vestuario) >= 55, () => minisCon(3) >= 1,
  () => minisCon(2) >= 2, () => respondidos() >= 4, () => respondidos() >= 8, () => dv().giros >= 1, () => cz().desafio, () => dv().gritosOk >= 1,
  () => dv().gritosOk >= 3, () => enCopa(p => p.gano), () => cz().usados >= 1, () => cz().usados >= 3, () => cz().ofi.length >= 10, () => cz().ofi.length >= OFICINA.length,
  () => cz().excN >= 2, () => /(\d),\1,\1/.test(cz().elegidas.join(',')), () => /0,1,2/.test(cz().elegidas.join(',')), () => state.partidos.length > 0 && miPuesto() <= 4, () => state.stats.gestion - cz().minG >= 10, () => cz().sorHechas >= 2,
];
/* ya no se puede cumplir: se cambia por otra sin castigo */
function misionImposible(i){
  if(i >= 17 && i <= 19) return state.copa.estado !== 'activa';
  if(i === 11 || i === 12) return state.idx > MINI_IDX[MINI_IDX.length - 1];
  return false;
}
function reponerMisiones(){
  const c = cz();
  c.mis = c.mis.filter(i => !misionImposible(i));
  for(let n = 0; n < c.colaMis.length && c.mis.length < MIS_ACTIVAS;){
    const i = c.colaMis[n];
    if(misionImposible(i) || MISION_OK[i]()) n++; else c.mis.push(c.colaMis.splice(n, 1)[0]);
  }
}
function cumplirMision(i){
  const c = cz();
  c.mis = c.mis.filter(x => x !== i); c.hechas.push(i);
  const gano = [ganarObjeto(true)]; if(regla('mis')) gano.push(ganarObjeto(true));
  avisar(t('mis.ok', { x: gano.map(o => OBJETOS[o][0] + ' ' + cosa('obj', o)[0]).join(' + ') }));
}
/* se llama despues de cada decision y al dibujar la pantalla de eventos */
function revisarMisiones(){
  const c = cz(), r = dv().rueda;
  if(r && r.doble) c.desafio = true;
  c.minG = Math.min(c.minG, state.stats.gestion);
  const ok = c.mis.filter(i => MISION_OK[i]());
  ok.forEach(cumplirMision); reponerMisiones();
  return ok;
}

/* ---------- sorpresas ---------- */
function hookCosas(){
  const n = SOR_IDX.indexOf(state.idx);
  if(n < 0 || state.hooks['sor' + n]) return null;
  state.hooks['sor' + n] = true;
  const c = cz(); if(!c.sor.length) return null;
  c.sorAct = { i: c.sor.shift(), r: null, d: null, x: [] };
  return 'sorpresa';
}
function resolverSorpresa(r){
  const c = cz(), s = c.sorAct; if(!s || s.r !== null || (r !== 0 && r !== 1)) return null;
  let e = SORPRESAS[s.i][r + 1]; if(regla('sorx2')) e = porDos(e);
  s.r = r; Object.assign(s, aplicarCosa(e)); c.sorHechas++;
  return s;
}

/* ---------- oficina y loro ---------- */
function tocarOficina(i){
  const c = cz(); if(!OFICINA[i]) return null;
  c.ofiUlt = i; if(c.ofi.indexOf(i) >= 0) return { i, nuevo: false, obj: null };
  c.ofi.push(i);
  return { i, nuevo: true, obj: i === c.tesoro ? ganarObjeto(true) : null };
}
function hablarLoro(){ const c = cz(); c.loro = (c.loro + 1) % COSAS_T.es.loro.length; return c.loro; }

/* ---------- excusas, cantitos y titulares ---------- */
function perdioRecien(){ const p = ultimoPartido(); return !!p && p.pts === 0; }
function puedeExcusarse(){ return perdioRecien() && !state.fin && !cz().exc[state.idx]; }
function excusasDeHoy(){ return mezclar(Array.from({ length: EXCUSAS_N }, (x, i) => i), divRng('exc' + state.idx)).slice(0, 3); }
function ponerExcusa(e){
  const c = cz(); if(!puedeExcusarse() || excusasDeHoy().indexOf(e) < 0) return null;
  const bien = divRng('excr' + state.idx + ':' + e)() < 0.55;
  c.excN++; c.excUlt = e;
  c.exc[state.idx] = { e, bien, d: aplicarDiv(bien ? { prensa: 2 } : { prensa: -1, vestuario: 2 }) };
  return c.exc[state.idx];
}
function ticker(){
  const p = ultimoPartido(), n = Math.floor(divRng('tic' + state.idx)() * 20);
  return p && p.pts === 3 ? { k: 'can', i: n } : { k: 'tit', i: n };
}

/* ---------- despues de cada decision ---------- */
function cosasTrasDecision(i){
  if(!diversionActiva()) return;
  const c = cz(), s = state.stats; c.elegidas.push(i); c.cada = null;
  if(s.gestion <= 0 || s.vestuario <= 0 || s.caja <= -250) return;      // si ya lo echaron, nada lo salva
  if(c.elegidas.length % 3 === 0){
    const d = {}; [PERSONALIDADES[c.per], CARTAS[c.carta]].forEach(x => { if(x && x.cada) Object.keys(x.cada).forEach(k => { d[k] = (d[k] || 0) + x.cada[k]; }); });
    if(Object.keys(d).length) c.cada = aplicarCosa(d, true).d;
  }
  revisarMisiones();
}
/* premio extra y ventaja de copa */
function cosasCopa(v){ const c = cz(); if(c.copa || regla('copa')){ v.aliento = 70; v.p = Math.min(0.9, v.p + 0.06); v.ventaja = true; c.copa = false; } }
function premioMiniNuevo(id, e){
  return { trivia: { gestion: [-1, 1, 3, 5][e] }, perro: { vestuario: [0, 1, 3, 5][e] }, puertas: { caja: plataDiv([0, 5, 25, 45][e]) }, espia: { gestion: [0, 1, 2, 4][e] }, atajar: { prensa: [-1, 1, 3, 5][e] } }[id];
}

/* ---------- premios absurdos de la pelicula ---------- */
const PREMIO_SI = [
  () => cz().excUlt !== null, () => { const e = cz().elegidas; return e.length >= 8 && [0, 1, 2, 3].some(k => e.filter(x => x === k).length >= e.length * 0.6); }, () => sinResponder() >= 3, () => dv().msgs.length >= 8 && !sinResponder(), () => cz().objs.length >= 3,
  () => cz().desafio, () => dv().jugados.some(x => x.e === 0), () => dv().gritosOk >= 4, () => state.stats.caja > state.cajaInicial, () => state.stats.caja < 0,
  () => state.stats.prensa >= 70, () => state.stats.prensa < 35, () => state.stats.vestuario >= 75, () => state.stats.gestion >= 70, () => state.stats.gestion < 45,
];
function premiosAbsurdos(){
  const rng = divRng('premios'), van = PREMIO_SI.map((f, i) => i).filter(i => PREMIO_SI[i]());
  const out = van.length ? [van[Math.floor(rng() * van.length)]] : [];
  out.push(PREMIO_SI.length + Math.floor(rng() * (COSAS_T.es.pre.length - PREMIO_SI.length)));
  return out.map(i => ({ i, t: cosa('pre', i)[0].replace('{x}', () => cz().excUlt !== null ? cosa('exc', cz().excUlt)[0].replace(/\.$/, '') : '') }));
}
function logrosCosas(add){
  const c = cz();
  if(c.usados >= 5) add('🎒', 'mochila');
  if(c.hechas.length >= 5) add('🎯', 'misiones');
  if(c.ofi.length >= OFICINA.length) add('🔎', 'oficina');
}
