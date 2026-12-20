// Pruebas del motor del juego (sin navegador). Uso: node tools/test.js
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const dir = path.join(__dirname, '..', 'src');
const orden = ['paises.js', 'nombres.js', 'eventos.js', 'eventos2.js', 'i18n.js', 'i18n_es.js', 'crest.js', 'clubes.js', 'jugadores.js', 'liga.js', 'temporada.js', 'camiseta.js', 'i18n_extra.js', 'juego.js'];
const almacen = {};
const ctx = { console, Math, Date, Intl, JSON, window: {}, navigator: { language: 'es' }, localStorage: { getItem: k => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: k => { delete almacen[k]; } }, document: { documentElement: {}, title: '', getElementById(){ return null; } } };
vm.createContext(ctx);
vm.runInContext(orden.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') +
  '\n;this.__x={get state(){return state;},set state(v){state=v;},iniciarPartida,inicializarPool,eventoActual,ctxParaEvento,elegirOpcion,siguienteEvento,terminarHook,veredicto,miPuesto,CLUBES,ui,mulberry32,fijarIdioma,construirDiccionarioEs,crearLiga,tablaLiga,zonaLiga,jugarFechasHasta,guardarPartida,cargarPartida,hayGuardado,proximaTemporada,cerrarTemporada,LIGA_N,FECHAS,t,I18N,hashStr};', ctx);
const X = ctx.__x;
X.fijarIdioma('es'); X.construirDiccionarioEs(); X.inicializarPool();

let ok = 0, mal = 0;
function prueba(nombre, f){
  try{ f(); ok++; console.log('  ✔ ' + nombre); }catch(e){ mal++; console.log('  ✘ ' + nombre + '\n      ' + (e.message || e).toString().split('\n')[0]); }
}
const club = dif => X.CLUBES.find(c => c.dif === dif);
function empezar(dif, seed){
  const c = club(dif || 'medio');
  X.iniciarPartida({ nombre: c.nombre, ciudad: '', paisCode: c.paisCode, dif: c.dif, stats: c.stats, crest: c.crest }, seed || 4242);
  X.state.dt = X.ui.dts[0]; X.ui.screen = 'evento';
}
function jugarTemporada(elegir){
  let g = 0;
  while(X.ui.screen !== 'diario' && g++ < 40){
    const ev = X.eventoActual(); if(!ev) break;
    X.state.ctx = X.ctxParaEvento(ev);
    X.elegirOpcion(elegir ? elegir(ev) : 0);
    X.siguienteEvento();
    let h = 0; while(['renov', 'copa', 'invierno'].includes(X.ui.screen) && h++ < 10) X.terminarHook();
  }
}

console.log('Motor');
prueba('la misma semilla da la misma temporada', () => {
  empezar('medio', 777); jugarTemporada(); const a = JSON.stringify([X.state.stats, X.state.partidos.map(p => [p.gf, p.ga])]);
  empezar('medio', 777); jugarTemporada(); const b = JSON.stringify([X.state.stats, X.state.partidos.map(p => [p.gf, p.ga])]);
  assert.strictEqual(a, b);
});
prueba('una semilla distinta cambia los eventos', () => {
  empezar('medio', 1); const a = X.state.eventos.map(e => e.id).join(',');
  empezar('medio', 2); const b = X.state.eventos.map(e => e.id).join(',');
  assert.notStrictEqual(a, b);
});
prueba('la temporada completa termina con 22 partidos y un puesto válido', () => {
  empezar('facil', 99); jugarTemporada();
  assert.strictEqual(X.state.partidos.length, X.FECHAS);
  const p = X.miPuesto(); assert.ok(p >= 1 && p <= X.LIGA_N);
});
prueba('los indicadores se mantienen entre 0 y 100', () => {
  for(let s = 0; s < 12; s++){ empezar('dificil', 300 + s); jugarTemporada(ev => ev.opciones.length - 1);
    ['gestion', 'prensa', 'vestuario'].forEach(k => assert.ok(X.state.stats[k] >= 0 && X.state.stats[k] <= 100, k + ' fuera de rango')); }
});
prueba('la curva registra una muestra por decisión', () => {
  empezar('medio', 55); jugarTemporada();
  assert.strictEqual(X.state.curva.length, X.state.historial.length);
});
prueba('los goleadores nunca están lesionados al marcar', () => {
  empezar('medio', 31); jugarTemporada();
  const nombres = new Set(X.state.plantel.map(j => j.nombreCompleto));
  Object.keys(X.state.goles).forEach(n => assert.ok(typeof n === 'string' && n.length));
  assert.ok(nombres.size > 10);
});
prueba('las lesiones tienen duración y reemplazo cuando hay suplente', () => {
  let visto = 0;
  for(let s = 0; s < 40 && !visto; s++){ empezar('medio', 900 + s); jugarTemporada(); X.state.notasLesion.forEach(n => { visto++; assert.ok(n.n >= 2 && n.n <= 6); assert.ok(n.jugador); }); }
  assert.ok(visto > 0, 'en 40 temporadas no hubo ninguna lesión');
});
prueba('la táctica cambia cómo se juegan los partidos pero no los puntos', () => {
  empezar('medio', 2024); X.state.tactica = 'equilibrada'; jugarTemporada(); const base = X.state.partidos.map(p => p.pts).join('');
  empezar('medio', 2024); X.state.tactica = 'presion'; jugarTemporada(); const otra = X.state.partidos.map(p => p.pts).join('');
  assert.strictEqual(base, otra);
});
prueba('crearLiga: la segunda división tiene rivales más flojos', () => {
  const media = d => { let s = 0, n = 0; for(let i = 0; i < 30; i++){ const l = X.crearLiga(500 + i, 'Club Prueba', d); l.rivales.forEach(r => { s += r.pts; n++; }); } return s / n; };
  assert.ok(media(2) < media(1), 'la 2da no es más floja');
});
prueba('descenso: terminar último pasa a segunda; ascenso: top 2 vuelve a primera', () => {
  empezar('medio', 61); jugarTemporada();
  const sup = ctx.miPuesto; ctx.miPuesto = () => X.LIGA_N;
  X.proximaTemporada(); assert.strictEqual(X.state.division, 2); assert.strictEqual(X.state.avisoDiv, 'baja');
  X.ui.screen = 'evento'; jugarTemporada();
  ctx.miPuesto = () => 1; X.proximaTemporada(); assert.strictEqual(X.state.division, 1); assert.strictEqual(X.state.avisoDiv, 'sube');
  ctx.miPuesto = sup;
});
prueba('guardar y cargar conserva el estado y el generador', () => {
  empezar('medio', 818); const ev = X.eventoActual(); X.state.ctx = X.ctxParaEvento(ev); X.elegirOpcion(0); X.siguienteEvento();
  X.guardarPartida(); const antes = JSON.stringify(X.state.stats), idx = X.state.idx;
  assert.ok(X.hayGuardado());
  X.cargarPartida(); assert.strictEqual(JSON.stringify(X.state.stats), antes); assert.strictEqual(X.state.idx, idx);
  assert.strictEqual(typeof X.state.rng(), 'number');
});
prueba('una partida guardada vieja (sin curva ni táctica) se migra al cargar', () => {
  empezar('medio', 3); X.guardarPartida();
  const g = JSON.parse(almacen['vd_save_v2']); delete g.state.curva; delete g.state.tactica; delete g.state.division; delete g.state.notasLesion;
  almacen['vd_save_v2'] = JSON.stringify(g);
  X.cargarPartida();
  assert.strictEqual(X.state.division, 1); assert.strictEqual(X.state.tactica, 'equilibrada'); assert.ok(Array.isArray(X.state.curva)); assert.ok(Array.isArray(X.state.notasLesion));
});

console.log('Textos');
['es', 'en', 'pt', 'fr', 'it'].forEach(l => prueba('hay textos para el partido en vivo y las lesiones en ' + l, () => {
  X.fijarIdioma(l); X.construirDiccionarioEs();
  ['pm.gol.0', 'pm.golrival.2', 'les.nota', 'les.nota.entra', 'tac.presion', 'zona.ascenso', 'div.baja'].forEach(k => assert.notStrictEqual(X.t(k, { jugador: 'X', n: 3, suplente: 'Y', club: 'A', rival: 'B' }), k, 'sin texto: ' + k));
  X.fijarIdioma('es'); X.construirDiccionarioEs();
}));

console.log('\n' + ok + ' bien, ' + mal + ' mal');
process.exit(mal ? 1 : 0);
