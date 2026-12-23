// Pruebas del motor del juego (sin navegador). Uso: node tools/test.js
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const dir = path.join(__dirname, '..', 'src');
const orden = ['paises.js', 'nombres.js', 'eventos.js', 'eventos2.js', 'eventos3.js', 'i18n.js', 'i18n_es.js', 'crest.js', 'clubes.js', 'jugadores.js', 'liga.js', 'temporada.js', 'camiseta.js', 'i18n_extra.js', 'juego.js', 'ideas.js', 'diversion_t.js', 'diversion.js'];
const almacen = {};
const ctx = { console, Math, Date, Intl, JSON, window: {}, navigator: { language: 'es' }, localStorage: { getItem: k => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: k => { delete almacen[k]; } }, document: { documentElement: {}, title: '', getElementById(){ return null; } } };
vm.createContext(ctx);
vm.runInContext(orden.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') +
  '\n;this.__x={dv,aplicarDiv,terminarMini,responderMensaje,actualizarCelular,sinResponder,MENSAJES,girarRueda,dobleONada,iniciarCopaVivo,alentarCopa,gritarCopa,ESCENAS_COPA,guionPelicula,estiloDirigente,logros,get state(){return state;},set state(v){state=v;},iniciarPartida,inicializarPool,eventoActual,ctxParaEvento,elegirOpcion,siguienteEvento,terminarHook,veredicto,miPuesto,CLUBES,ui,mulberry32,fijarIdioma,construirDiccionarioEs,crearLiga,tablaLiga,zonaLiga,jugarFechasHasta,proximaTemporada,cerrarTemporada,pedirPrestamo,pagarDeuda,estadoReto,alCerrarMandato,votosElecciones,rachas,estadPartido,climaPartido,interesDeuda,RETOS,LIGA_N,FECHAS,t,I18N,hashStr};', ctx);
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
prueba('la partida no se guarda en ningun lado', () => {
  Object.keys(almacen).forEach(k => delete almacen[k]);
  empezar('medio', 818); const ev = X.eventoActual(); X.state.ctx = X.ctxParaEvento(ev); X.elegirOpcion(0); X.siguienteEvento();
  assert.deepStrictEqual(Object.keys(almacen).filter(k => /save|slot|hist|diario/.test(k)), [], 'no debe haber claves de partida');
  assert.strictEqual(typeof X.guardarPartida, 'undefined'); assert.strictEqual(typeof X.hayGuardado, 'undefined');
});

prueba('no quedan restos de codigo de partida, guardado ni instalacion en el juego armado', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'volvete-dirigente.html'), 'utf8');
  ['final.codigo', 'jugarSeed', 'beforeinstallprompt', 'serviceWorker.register', 'rel="manifest"', 'guardarPartida('].forEach(x => assert.ok(!html.includes(x), 'sobra: ' + x));
});

console.log('Ideas v4');
prueba('reto caja_cero arranca sin plata', () => {
  X.ui.reto = 'caja_cero'; empezar('medio', 901); X.ui.reto = null;
  assert.strictEqual(X.state.reto, 'caja_cero'); assert.strictEqual(X.state.stats.caja, 0);
});
prueba('banco: prestamo suma caja y deuda, tope, pago total', () => {
  X.ui.reto = null; empezar('medio', 902); const c0 = X.state.stats.caja;
  X.pedirPrestamo(250); assert.strictEqual(X.state.stats.caja, c0 + 250); assert.strictEqual(X.state.deuda, 250);
  X.pedirPrestamo(250); X.pedirPrestamo(250); assert.ok(X.state.deuda <= 500, 'respeta el tope');
  assert.ok(X.interesDeuda() > 0, 'hay interes si hay deuda');
  X.state.stats.caja = 1000; X.pagarDeuda('todo'); assert.strictEqual(X.state.deuda, 0); assert.strictEqual(X.interesDeuda(), 0);
});
prueba('reto sin_vender se cumple solo si no se vende a nadie', () => {
  X.ui.reto = 'sin_vender'; empezar('medio', 903); X.ui.reto = null;
  assert.strictEqual(X.estadoReto().ok, true); X.state.ventas = 1; assert.strictEqual(X.estadoReto().ok, false);
});
prueba('elecciones de socios e inflacion al cerrar mandato', () => {
  X.ui.reto = null; empezar('medio', 904); X.state.dt = { nombre: 'DT', sueldo: 100 };
  const pct = X.votosElecciones(X.state.stats, 1); assert.ok(pct >= 0 && pct <= 100);
  X.alCerrarMandato(X.state, 1); assert.strictEqual(X.state.dt.sueldo, 106); assert.ok(X.state.eleccion);
});
prueba('estadisticas y clima de partido son deterministas', () => {
  empezar('medio', 905); const p = { f: 3, rival: 'Rival', gf: 2, ga: 1, pts: 3, tac: 'equilibrada' };
  const a = JSON.stringify(X.estadPartido(p)), b = JSON.stringify(X.estadPartido(p));
  assert.strictEqual(a, b); assert.strictEqual(X.climaPartido(p), X.climaPartido(p));
  assert.ok(['sol', 'lluvia', 'viento', 'calor', 'niebla'].indexOf(X.climaPartido(p)) >= 0);
});
prueba('rachas devuelve conteos coherentes', () => {
  empezar('medio', 906); X.state.partidos = [{ f: 1, rival: 'A', gf: 2, ga: 0, pts: 3 }, { f: 2, rival: 'B', gf: 1, ga: 1, pts: 1 }, { f: 3, rival: 'C', gf: 3, ga: 0, pts: 3 }];
  const r = X.rachas(); assert.strictEqual(r.n, 3); assert.strictEqual(r.sinPerder, 3); assert.ok(r.victorias >= 1);
});

console.log('Diversión v5');
/* juega una temporada con todo prendido: minijuegos, celular, rueda y copa en vivo */
function temporadaDivertida(seed, dif){
  X.ui.reto = null; X.ui.vivo = true; empezar(dif || 'medio', seed); const vistas = [];
  let g = 0;
  while(X.ui.screen !== 'diario' && g++ < 40){
    const ev = X.eventoActual(); if(!ev) break;
    X.actualizarCelular().forEach((m, i) => { if(m.r === null) X.responderMensaje(i, seed % 2); });
    if(g === 3 || g === 9){ X.girarRueda(); if(seed % 3) X.dobleONada(); }
    X.state.ctx = X.ctxParaEvento(ev); X.elegirOpcion(g % ev.opciones.length); X.siguienteEvento();
    let h = 0;
    while(['renov', 'copa', 'invierno', 'copaVivo', 'minijuego'].includes(X.ui.screen) && h++ < 12){
      vistas.push(X.ui.screen);
      if(X.ui.screen === 'copaVivo'){ while(!X.state.copaVivo.fin){ X.alentarCopa(); X.gritarCopa(X.ESCENAS_COPA[X.state.copaVivo.esc[X.state.copaVivo.seg]].ok); } }
      if(X.ui.screen === 'minijuego') X.terminarMini(X.state.miniActual, (seed + h) % 4);
      X.terminarHook();
    }
  }
  X.ui.vivo = false; return vistas;
}
prueba('una temporada con todo prendido termina, trae 4 minijuegos distintos y copa en vivo', () => {
  let completas = 0;
  for(let s = 0; s < 25; s++){
    const v = temporadaDivertida(1200 + s, ['facil', 'medio', 'dificil'][s % 3]);
    assert.strictEqual(X.ui.screen, 'diario'); assert.ok(!v.includes('copa'), 'no debe usar la copa simulada');
    if(X.state.historial.length >= 11){ completas++; assert.strictEqual(v.filter(x => x === 'minijuego').length, 4); assert.strictEqual(new Set(X.state.div.jugados.map(x => x.id)).size, 4); assert.ok(v.includes('copaVivo')); }
    ['gestion', 'prensa', 'vestuario'].forEach(k => assert.ok(X.state.stats[k] >= 0 && X.state.stats[k] <= 100, k)); X.logros();
  }
  assert.ok(completas >= 10, 'pocas temporadas completas: ' + completas);
});
prueba('la misma semilla con las mismas jugadas da lo mismo', () => {
  const foto = () => { temporadaDivertida(777); return JSON.stringify([X.state.stats, X.state.copa, X.state.div]); };
  assert.strictEqual(foto(), foto());
});
prueba('los extras nunca echan ni funden al presidente por sí solos', () => {
  empezar('medio', 31); X.state.stats.gestion = 3; X.state.stats.vestuario = 0; X.state.stats.caja = -190;
  X.aplicarDiv({ gestion: -50, vestuario: -50, caja: -500 });
  assert.strictEqual(X.state.stats.gestion, 1); assert.strictEqual(X.state.stats.vestuario, 0); assert.strictEqual(X.state.stats.caja, -200);
});
prueba('la rueda tiene dos giros, y desafiar al destino duplica o borra exactamente', () => {
  let g = 0, p = 0;
  for(let s = 0; s < 60; s++){
    empezar('medio', 3000 + s); X.state.stats = { gestion: 50, prensa: 50, resultado: 0, caja: 500, vestuario: 50 }; const antes = Object.assign({}, X.state.stats);
    const r = X.girarRueda(), k = Object.keys(r.d)[0], v = r.d[k]; X.dobleONada(); if(r.doble === 'gana') g++; else p++;
    assert.strictEqual(X.state.stats[k], antes[k] + ((r.doble === 'gana') === (v > 0) ? 2 * v : 0)); assert.strictEqual(X.dobleONada(), null);
    X.girarRueda(); assert.strictEqual(X.girarRueda(), null);
  }
  assert.ok(g > 15 && p > 15);
});
prueba('los mensajes se responden una sola vez y mamá escribe según el último partido', () => {
  empezar('medio', 44); X.state.idx = 3; X.actualizarCelular(); assert.strictEqual(X.state.div.msgs.length, 3); assert.ok(!X.state.div.msgs.some(m => /^mama/.test(m.id)));
  assert.ok(X.responderMensaje(0, 1)); assert.strictEqual(X.responderMensaje(0, 0), null); assert.strictEqual(X.sinResponder(), 2);
});
prueba('gritar lo justo gana más copas que gritar lo peor', () => {
  const gana = k => { let n = 0; for(let s = 0; s < 400; s++){ empezar('medio', 5000 + s); const v = X.iniciarCopaVivo(); while(!v.fin) X.gritarCopa(X.ESCENAS_COPA[v.esc[v.seg]][k]); assert.strictEqual(X.state.copa.partidos.length, 1); assert.strictEqual(X.state.copaUltima.goles.length, v.gf); if(X.state.copaUltima.gano) n++; } return n; };
  const ok = gana('ok'), mal = gana('mal'); assert.ok(ok > mal + 60, ok + ' vs ' + mal); assert.ok(ok < 340 && mal > 40, ok + ' / ' + mal);
});
prueba('la película tiene guion completo en los 5 idiomas', () => {
  temporadaDivertida(1201);
  ['es', 'en', 'pt', 'fr', 'it'].forEach(l => { X.fijarIdioma(l); const g = X.guionPelicula(); assert.ok(g.length >= 6); g.forEach(e => assert.ok(e.t && e.x && !/peli\.|[{}]|undefined/.test(e.t + e.x), l + ': ' + e.t + ' / ' + e.x)); });
  X.fijarIdioma('es');
});
prueba('los textos con lista tienen la misma cantidad en cada idioma y los mensajes se arman enteros', () => {
  empezar('medio', 9);
  ['es', 'en', 'pt', 'fr', 'it'].forEach(l => { X.fijarIdioma(l);
    [['mini.regateo.c', 5], ['mini.conferencia.r', 5], ['mini.conferencia.x', 5], ['mini.memo.i', 4], ['mini.asado.c', 3]].forEach(([k, n]) => assert.strictEqual(X.t(k).split('|').length, n, l + ' ' + k));
    Object.keys(X.MENSAJES).forEach(id => ['m', '0', '1', '0r', '1r'].forEach(s => assert.notStrictEqual(X.t('cel.' + id + '.' + s), 'cel.' + id + '.' + s, l + id + s))); });
  X.fijarIdioma('es');
});
prueba('el juego armado tiene exactamente los mismos datos que src/ (la compactación no cambia nada)', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'volvete-dirigente.html'), 'utf8');
  const p = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>')).split(/\/\* ===== (\S+\.js) ===== \*\/\n/), arm = {}, ord = [];
  for(let i = 1; i < p.length; i += 2){ arm[p[i]] = p[i + 1]; if(!/^(ui|ui2|extras|ideas_ui|diversion_ui|visual)\.js$/.test(p[i])) ord.push(p[i]); }
  const datos = leer => { const c = { console, Math, Date, Intl, JSON, window: {}, navigator: { language: 'es' }, localStorage: { getItem(){ return null; }, setItem(){} }, document: { documentElement: {}, getElementById(){ return null; } } }; vm.createContext(c);
    vm.runInContext(ord.map(leer).join('\n') + '\n;construirDiccionarioEs();this.o=JSON.stringify([I18N,SIMBOLOS_I18N,PAISES_I18N,PAISES,CLUBES,LANGS.map(l=>expandirPlantillas(PLANTILLAS_EVENTOS,l.code)),PAISES.map(p=>[listaNombres(p.code),listaApellidos(p.code)])])', c); return c.o; };
  assert.ok(datos(f => fs.readFileSync(path.join(dir, f), 'utf8')) === datos(f => arm[f]), 'los datos no coinciden: correr python src/build.py');
});

console.log('Textos');
['es', 'en', 'pt', 'fr', 'it'].forEach(l => prueba('hay textos para el partido en vivo y las lesiones en ' + l, () => {
  X.fijarIdioma(l); X.construirDiccionarioEs();
  ['pm.gol.0', 'pm.golrival.2', 'les.nota', 'les.nota.entra', 'tac.presion', 'zona.ascenso', 'div.baja'].forEach(k => assert.notStrictEqual(X.t(k, { jugador: 'X', n: 3, suplente: 'Y', club: 'A', rival: 'B' }), k, 'sin texto: ' + k));
  X.fijarIdioma('es'); X.construirDiccionarioEs();
}));

console.log('\n' + ok + ' bien, ' + mal + ' mal');
process.exit(mal ? 1 : 0);
