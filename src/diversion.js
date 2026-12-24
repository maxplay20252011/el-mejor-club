/* ===================== Diversion v5 — motor (sin DOM) =====================
   Minijuegos, celular del presidente, rueda del destino, copa en vivo y pelicula final.
   Todo vive en state.div (memoria) y sale de la semilla: no se guarda nada y no gasta el azar de la partida. */

const MINIS = ['penal', 'regateo', 'conferencia', 'memo', 'asado'];
const MINI_IDX = [2, 5, 8, 10];            // decisiones antes de las que aparece un minijuego (no chocan con copa, renovaciones ni invierno)
const FICHAS_RUEDA = 2;

/* ui.vivo lo prende la interfaz; sin navegador (pruebas) queda apagado salvo que se pida */
function diversionActiva(){ return !!ui.vivo && (typeof A11Y === 'undefined' || A11Y.juegos !== false); }
function divRng(tag){ return mulberry32((hashStr('div' + state.seed + ':' + tag) >>> 0) || 1); }
function mezclar(lista, rng){
  const a = lista.slice();
  for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/* estado de la diversion: se rehace solo cuando cambia la semilla (cada temporada) */
function dv(){
  if(!state.div || state.div.seed !== state.seed){
    state.div = { seed: state.seed, minis: mezclar(MINIS, divRng('minis')), jugados: [], fichas: FICHAS_RUEDA, giros: 0, rueda: null,
      cola: mezclar(Object.keys(MENSAJES), divRng('cel')), msgs: [], ultimoIdx: 0, gritos: 0, gritosOk: 0 };
  }
  return state.div;
}
/* aplica un efecto chico respetando las reglas del reto; nunca destituye por si solo. Devuelve lo que cambio de verdad. */
function aplicarDiv(d){
  const e = Object.assign({}, d), s = state.stats, real = {};
  if(typeof ajusteReglas === 'function') ajusteReglas(e);
  Object.keys(e).forEach(k => {
    if(!e[k]) return;
    const antes = s[k];
    s[k] = k === 'resultado' ? antes + e[k] : k === 'caja' ? Math.max(antes + e[k], Math.min(antes, -200)) : clamp(antes + e[k], Math.min(antes, 1), 100);
    if(s[k] !== antes) real[k] = s[k] - antes;
  });
  return real;
}
function plataDiv(n){ return Math.round(n * (MULT_DIF[state.club.dif] || 1)); }

/* ---------- minijuegos ---------- */
function hookDiversion(){
  if(!diversionActiva()) return null;
  const n = MINI_IDX.indexOf(state.idx);
  if(n < 0 || state.hooks['mini' + n]) return typeof hookCosas === 'function' ? hookCosas() : null;
  state.hooks['mini' + n] = true;
  state.miniActual = dv().minis[n % MINIS.length];
  return 'minijuego';
}
function premioMini(id, estrellas){
  const e = clamp(estrellas, 0, 3);
  return { penal: { gestion: [-1, 1, 3, 5][e] }, regateo: { caja: plataDiv([0, 10, 25, 45][e]) }, conferencia: { prensa: [-2, 1, 3, 5][e] },
    memo: { gestion: [0, 1, 2, 4][e] }, asado: { vestuario: [-2, 1, 4, 6][e] } }[id] || premioMiniNuevo(id, e);
}
function terminarMini(id, estrellas, premio){
  const d = dv();
  d.jugados.push({ id, e: estrellas });
  let p = premio || premioMini(id, estrellas);
  if(estrellas > 0 && regla('minix2')) p = porDos(p);
  if(estrellas >= 2) ganarObjeto();
  return aplicarDiv(p);
}

/* ---------- celular ---------- */
const ultimoPartido = () => state.partidos[state.partidos.length - 1];
const MENSAJES = {
  mama_derrota: { de: 'mama', ic: '👵', si: () => ultimoPartido() && ultimoPartido().pts === 0, r: [{ vestuario: 1 }, { gestion: -1 }] },
  mama_victoria: { de: 'mama', ic: '👵', si: () => ultimoPartido() && ultimoPartido().pts === 3, r: [{ vestuario: 2 }, { prensa: 1, vestuario: -1 }] },
  tio: { de: 'tio', ic: '🧔', r: [{ resultado: 1, vestuario: -2 }, { gestion: 1 }] },
  pizzas: { de: 'comision', ic: '👥', r: [{ caja: -8, vestuario: 3 }, { gestion: 1, vestuario: -1 }] },
  estafa: { de: 'desconocido', ic: '❓', r: [{ caja: -12, prensa: -1 }, { gestion: 2 }] },
  rival: { de: 'rival', ic: '😈', r: [{ prensa: 2 }, { vestuario: 2, prensa: -2 }] },
  dt3am: { de: 'dt', ic: '🧢', r: [{ vestuario: 1 }, { resultado: 1, gestion: -1 }] },
  periodista: { de: 'periodista', ic: '📰', r: [{ gestion: 1, prensa: -1 }, { prensa: 3, caja: -4 }] },
  bandera: { de: 'hincha', ic: '📣', r: [{ gestion: 3 }, { gestion: -1, prensa: 1 }] },
  rosa: { de: 'utilero', ic: '🧺', r: [{ prensa: 3, vestuario: -1 }, { caja: -12, vestuario: 2 }] },
  impresora: { de: 'contador', ic: '🧾', r: [{ gestion: 2 }, { caja: -6, prensa: 1 }] },
  grupo: { de: 'plantel', ic: '⚽', r: [{ prensa: -2, vestuario: -1 }, { vestuario: 2, gestion: -1 }] },
  mascota: { de: 'mascota', ic: '🦫', r: [{ caja: -4, gestion: 2 }, { gestion: -2, prensa: 1 }] },
  abrazos: { de: 'arquero', ic: '🧤', r: [{ vestuario: 3 }, { caja: -5, vestuario: 1 }] },
  rotonda: { de: 'intendente', ic: '🎀', r: [{ prensa: 2, vestuario: -1 }, { vestuario: 2, prensa: -1 }] },
  fundadora: { de: 'fundadora', ic: '👑', r: [{ gestion: 3, caja: -3 }, { gestion: -3, prensa: 1 }] },
};
/* llega un mensaje por decision (desde la segunda) */
function actualizarCelular(){
  const d = dv();
  while(d.ultimoIdx < state.idx){
    d.ultimoIdx++;
    const i = d.cola.findIndex(id => !MENSAJES[id].si || MENSAJES[id].si());
    if(i >= 0) d.msgs.push({ id: d.cola.splice(i, 1)[0], r: null });
  }
  return d.msgs;
}
function sinResponder(){ return dv().msgs.filter(m => m.r === null).length; }
function responderMensaje(n, i){
  const m = dv().msgs[n];
  if(!m || m.r !== null || !MENSAJES[m.id].r[i]) return null;
  const e = Object.assign({}, MENSAJES[m.id].r[i]);
  if(e.caja) e.caja = plataDiv(e.caja);
  m.r = i; m.d = aplicarDiv(regla('celx2') ? porDos(e) : e);
  return m;
}
function datosMsg(){
  const p = state.personajes || {}, c = jugadorArquero();
  return { club: state.club.nombre, dt: state.dt ? state.dt.nombre : '', rival: state.liga.rivales[0].nombre, hincha: p.hincha || '', periodista: p.periodista || '', arquero: c ? c.nombreCompleto : '' };
}
function jugadorArquero(){ return state.plantel.find(j => j.pos === 'ARQ') || null; }

/* ---------- rueda del destino ---------- */
const RUEDA = [
  { ic: '🎁', k: 'caja', n: 60 }, { ic: '😡', k: 'gestion', n: -5 }, { ic: '🎉', k: 'vestuario', n: 8 }, { ic: '🗞', k: 'prensa', n: -6 },
  { ic: '⭐', k: 'gestion', n: 6 }, { ic: '🧾', k: 'caja', n: -50 }, { ic: '📸', k: 'prensa', n: 7 }, { ic: '🤒', k: 'vestuario', n: -7 },
];
function efectoRueda(k){ const x = RUEDA[k]; return { [x.k]: x.k === 'caja' ? plataDiv(x.n) : x.n }; }
function girarRueda(){
  const d = dv();
  if(d.fichas <= 0) return null;
  d.fichas--; d.giros++;
  const k = Math.floor(divRng('rueda' + d.giros)() * RUEDA.length);
  d.rueda = { k, d: aplicarDiv(efectoRueda(k)), doble: null };
  return d.rueda;
}
/* doble o nada: si sale bien, lo bueno vale doble y lo malo se borra; si sale mal, al reves */
function dobleONada(){
  const d = dv(), r = d.rueda;
  if(!r || r.doble) return null;
  const gana = divRng('doble' + d.giros)() < 0.5, bueno = RUEDA[r.k].n > 0;
  if(gana === bueno) r.d2 = aplicarDiv(efectoRueda(r.k));
  else { r.d2 = {}; Object.keys(r.d).forEach(k => { state.stats[k] -= r.d[k]; r.d2[k] = -r.d[k]; }); }
  r.doble = gana ? 'gana' : 'pierde';
  return r;
}

/* ---------- copa en vivo: tus gritos cambian el partido ---------- */
const GRITOS = ['arriba', 'aguanten', 'calma', 'garra'];
const ESCENAS_COPA = {
  presion: { ok: 'calma', mal: 'arriba' }, fundidos: { ok: 'arriba', mal: 'aguanten' }, asedio: { ok: 'aguanten', mal: 'arriba' },
  dormidos: { ok: 'garra', mal: 'calma' }, nervios: { ok: 'calma', mal: 'garra' }, hueco: { ok: 'arriba', mal: 'calma' },
};
function iniciarCopaVivo(){
  const f = fuerzaCopa(divRng('rival' + state.copa.ronda));
  state.copaVivo = { ronda: state.copa.ronda, rival: f.nombre, p: f.p, seg: 0, gf: 0, ga: 0, goles: [], aliento: 0, log: [{ min: 0, tipo: 'inicio', k: 'pm.inicio', v: { club: state.club.nombre, rival: f.nombre } }],
    esc: mezclar(Object.keys(ESCENAS_COPA), divRng('esc' + state.copa.ronda)).slice(0, 3), fin: false, ult: null };
  cosasCopa(state.copaVivo);
  return state.copaVivo;
}
function alentarCopa(){ const v = state.copaVivo; if(v && !v.fin) v.aliento = Math.min(100, v.aliento + 9); return v ? v.aliento : 0; }
function gritarCopa(g){
  const v = state.copaVivo;
  if(!v || v.fin || GRITOS.indexOf(g) < 0) return null;
  const rng = divRng('copa' + v.ronda + ':' + v.seg + ':' + g), esc = ESCENAS_COPA[v.esc[v.seg]], d = dv();
  const calidad = g === esc.ok ? 1 : g === esc.mal ? -1 : 0;
  const q = clamp(v.p + calidad * 0.12 + v.aliento / 100 * 0.06, 0.06, 0.94);
  const base = v.seg * 30, club = state.club.nombre, rival = v.rival;
  d.gritos++; if(calidad > 0) d.gritosOk++;
  v.log.push({ min: base + 1, tipo: 'grito', k: 'cv.g.' + g, v: {} });
  v.log.push({ min: base + 2, tipo: 'reac', k: 'cv.r.' + (calidad > 0 ? 'bien' : calidad < 0 ? 'mal' : 'medio'), v: { dt: state.dt ? state.dt.nombre : '' } });
  const mins = [4 + Math.floor(rng() * 11), 17 + Math.floor(rng() * 12)];
  let hubo = false;
  mins.forEach(m => {
    if(rng() >= 0.36) return;
    hubo = true;
    if(rng() < q){
      const j = elegirGoleador(rng).nombreCompleto; v.gf++; v.goles.push(j);
      v.log.push({ min: base + m, tipo: 'gol', k: 'pm.gol.' + Math.floor(rng() * 3), v: { jugador: j.split(' ').slice(-1)[0], club, rival }, a: v.gf, b: v.ga });
    } else { v.ga++; v.log.push({ min: base + m, tipo: 'golrival', k: 'pm.golrival.' + Math.floor(rng() * 3), v: { jugador: '', club, rival }, a: v.gf, b: v.ga }); }
  });
  if(!hubo) v.log.push({ min: base + 20, tipo: 'nada', k: 'cv.nada.' + Math.floor(rng() * 3), v: { club, rival } });
  v.ult = calidad; v.aliento = 0; v.seg++;
  if(v.seg >= 3){
    v.fin = true;
    let pen = null, gano = v.gf > v.ga;
    if(v.gf === v.ga){ gano = rng() < q; const a = 3 + Math.floor(rng() * 3), b = Math.max(1, a - 1 - Math.floor(rng() * 2)); pen = gano ? [a, b] : [b, a]; }
    v.log.push({ min: 90, tipo: 'fin', k: 'pm.fin', v: { club, rival, gf: v.gf, ga: v.ga } });
    if(pen) v.log.push({ min: 120, tipo: 'fin', k: 'pm.pen', v: { a: pen[0], b: pen[1] } });
    cerrarCopa({ ronda: v.ronda, rival, gf: v.gf, ga: v.ga, pen, gano, goles: v.goles.slice() });
  }
  return calidad;
}

/* ---------- pelicula final ---------- */
function sumaDecision(h){ return h.d.gestion + h.d.prensa + h.d.resultado + (h.d.vestuario || 0) + h.d.caja / 50; }
function generoPelicula(){
  const pos = miPuesto();
  if(state.fin) return { quiebra: 'terror', destituido: 'drama', motin: 'guerra' }[state.fin] || 'drama';
  if(pos === 1 || state.copa.estado === 'campeon') return 'epica';
  return pos <= LIGA_N / 2 ? 'aventura' : 'comedia';
}
function cierrePelicula(){
  const pos = miPuesto();
  if(state.fin) return 'helicoptero';
  if(pos === 1 || state.copa.estado === 'campeon') return 'vuelta';
  return zonaLiga(pos) === 'descenso' ? 'micro' : 'atardecer';
}
function estiloDirigente(){
  const s = state.stats, d = dv();
  if(d.giros >= FICHAS_RUEDA && d.gritos >= 3) return 'show';
  if(s.prensa >= 65 && s.resultado < 3) return 'humo';
  if(state.fichajes >= 3) return 'chequera';
  if(s.caja > state.cajaInicial * 1.3 && s.caja > 0) return 'tacano';
  if(s.vestuario >= 75) return 'corazon';
  return s.resultado >= 5 ? 'cerebro' : 'equilibrista';
}
function guionPelicula(){
  const h = state.historial.slice().sort((a, b) => sumaDecision(b) - sumaDecision(a)), rng = divRng('peli');
  const p = state.personajes || {}, g = goleadorDelEquipo(), club = state.club.nombre, feliz = !state.fin && veredicto().score >= 46;
  const limpio = x => String(x).replace(/[.!?…]+$/, '');
  const out = [{ s: 'titulo', t: t('peli.gen.' + generoPelicula()), x: t('peli.presenta', { club }) }];
  if(h.length) out.push({ s: 'mejor', t: t('peli.mejor'), x: t('peli.momento', { titulo: limpio(h[0].titulo), opcion: limpio(h[0].opcion) }) });
  if(h.length > 1) out.push({ s: 'peor', t: t('peli.peor'), x: t('peli.momento', { titulo: limpio(h[h.length - 1].titulo), opcion: limpio(h[h.length - 1].opcion) }) });
  if(g) out.push({ s: 'gol', t: t('peli.heroe'), x: t('peli.heroe.x', { jugador: g.nombre, n: g.goles }) });
  out.push({ s: 'premio', t: t('peli.premio'), x: t('peli.premio.' + Math.floor(rng() * 6)) });
  premiosAbsurdos().forEach(p => out.push({ s: 'premio', t: t('peli.premio'), x: p.t }));
  out.push({ s: 'epilogo', t: t('peli.epilogo'), x: ['hincha', 'periodista', 'empresario'].map(k => t('peli.ep.' + k + (feliz ? '.b' : '.m'), { nombre: p[k] || '' })).join(' ') });
  out.push({ s: cierrePelicula(), t: t('peli.cierre'), x: t('peli.fin.' + cierrePelicula(), { club }) });
  out.push({ s: 'fin', t: t('peli.fin'), x: t('peli.estilo', { estilo: t('peli.est.' + estiloDirigente()) }) });
  return out;
}

/* ---------- logros ---------- */
function logrosDiversion(add){
  const d = dv();
  if(d.jugados.some(x => x.e === 3)) add('🕹', 'mini');
  if(d.msgs.length >= 8 && !sinResponder()) add('📱', 'celular');
  if(d.gritosOk >= 4) add('📣', 'gritos');
  if(d.rueda && d.rueda.doble === 'gana') add('🎡', 'rueda');
  logrosCosas(add);
}
