// Simula N temporadas por club/política y reporta finales. Uso: node tools/simular.js [N] [extras]  (con "extras" juega también minijuegos, celular, rueda y copa en vivo al azar)
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..', 'src');
const orden = ['paises.js','nombres.js','eventos.js','eventos2.js','eventos3.js','i18n.js','i18n_es.js','crest.js','clubes.js','jugadores.js','liga.js','temporada.js','camiseta.js','juego.js','ideas.js', 'diversion_t.js', 'diversion.js', 'cosas_es.js', 'cosas_en.js', 'cosas_pt.js', 'cosas_fr.js', 'cosas_it.js', 'cosas.js'];
const ctx = { console, Math, Date, Intl, window:{}, navigator:{ language:'es' }, localStorage:{ getItem(){return null;}, setItem(){} }, document:{ documentElement:{}, title:'', getElementById(){ return null; } } };
vm.createContext(ctx);
vm.runInContext(orden.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') +
  '\n;this.__x={cz,elegirPersonalidad,elegirCarta,revisarMisiones,usarObjeto,resolverSorpresa,puedeExcusarse,excusasDeHoy,ponerExcusa,actualizarCelular,responderMensaje,girarRueda,terminarMini,gritarCopa,GRITOS,get state(){return state;},iniciarPartida,inicializarPool,eventoActual,ctxParaEvento,elegirOpcion,siguienteEvento,terminarHook,veredicto,miPuesto,CLUBES,ui,get POOL(){return POOL;},mulberry32,auditarEventos,fijarIdioma,construirDiccionarioEs};', ctx);
const X = ctx.__x;
const N = Number(process.argv[2]) || 300, EXTRAS = process.argv[3] === 'extras';
X.fijarIdioma('es'); X.construirDiccionarioEs();
X.inicializarPool();
const suma = d => d.gestion + d.prensa + d.resultado + (d.vestuario || 0) + d.caja / 100;
const D0 = { gestion:0, prensa:0, resultado:0, caja:0, vestuario:0 };
const politicas = {
  azar: (ops, rnd) => Math.floor(rnd() * ops.length),
  prudente: (ops) => { let b = 0, bv = -1e9; ops.forEach((o, i) => { const d = o.azar ? o.azar.mal.d : o.d; const v = suma(Object.assign({}, D0, d)); if(v > bv){ bv = v; b = i; } }); return b; },
  ahorrador: (ops) => { let b = 0, bv = -1e9; ops.forEach((o, i) => { const d = o.azar ? o.azar.ok.d : o.d; if((d.caja || 0) > bv){ bv = d.caja || 0; b = i; } }); return b; },
};
const res = {};
for(const dif of ['facil','medio','dificil']){
  const clubes = X.CLUBES.filter(c => c.dif === dif);
  for(const [pn, pol] of Object.entries(politicas)){
    const r = { n:0, fin:{}, score:0, largo:0, vest:0, enc:0, pos:0, copas:0 };
    for(let i = 0; i < N; i++){
      const c = clubes[i % clubes.length];
      const seed = 1000 + i * 7919, rnd = X.mulberry32(seed ^ 0xABCDEF);
      X.iniciarPartida({ nombre:c.nombre, ciudad:'', paisCode:c.paisCode, dif:c.dif, stats:c.stats, crest:c.crest }, seed);
      X.state.dt = X.ui.dts[0]; X.ui.screen = 'evento'; X.ui.vivo = EXTRAS;
      if(EXTRAS){ X.elegirPersonalidad(X.cz().pers[Math.floor(rnd() * 4)]); X.elegirCarta(Math.floor(rnd() * 3)); }
      let guard = 0;
      while(X.ui.screen !== 'diario' && guard++ < 40){
        const ev = X.eventoActual();
        if(!ev) break;
        if(EXTRAS){ X.revisarMisiones(); while(X.cz().objs.length) X.usarObjeto(0); if(X.puedeExcusarse() && rnd() < 0.5) X.ponerExcusa(X.excusasDeHoy()[0]); X.actualizarCelular().forEach((m, i) => X.responderMensaje(i, Math.floor(rnd() * 2))); if(rnd() < 0.2) X.girarRueda(); }
        const st = X.state; st.ctx = X.ctxParaEvento(ev);
        X.elegirOpcion(pol(ev.opciones, rnd));
        X.siguienteEvento();
        let h = 0; while(['renov','copa','invierno','copaVivo','minijuego','sorpresa'].includes(X.ui.screen) && h++ < 10){
          if(X.ui.screen === 'copaVivo') while(!X.state.copaVivo.fin) X.gritarCopa(X.GRITOS[Math.floor(rnd() * 4)]);
          if(X.ui.screen === 'sorpresa') X.resolverSorpresa(Math.floor(rnd() * 2));
          if(X.ui.screen === 'minijuego') X.terminarMini(X.state.miniActual, Math.floor(rnd() * 4));
          X.terminarHook();
        }
      }
      const v = X.veredicto(), st = X.state;
      const k = st.fin || 'completa'; r.fin[k] = (r.fin[k] || 0) + 1; r.score += v.score; r.n++; r.largo += st.historial.length; r.vest += st.stats.vestuario; r.enc += st.encadenados; r.pos += v.puesto; r.copas += st.copa.estado === 'campeon' ? 1 : 0;
    }
    res[dif + ' / ' + pn] = { partidas:r.n, 'score medio':Math.round(r.score / r.n), 'puesto medio':+(r.pos / r.n).toFixed(1), 'eventos medios':+(r.largo / r.n).toFixed(1), 'vestuario medio':Math.round(r.vest / r.n), 'encadenados medios':+(r.enc / r.n).toFixed(2), 'copas %':Math.round(100 * r.copas / r.n), finales:Object.entries(r.fin).map(([k, n]) => k + ' ' + Math.round(100 * n / r.n) + '%').join(', ') };
  }
}
console.table(res);
const a = X.auditarEventos(X.POOL);
console.log('Eventos:', a.total, '| dup ids:', a.idsDuplicados.length, '| tokens desconocidos:', a.tokensDesconocidos.length, '| opciones inválidas:', a.opcionesInvalidas.length, '| cadenas setea:', a.cadenas.setea.length, '| requiere:', a.cadenas.requiere.length);
if(a.idsDuplicados.length || a.tokensDesconocidos.length || a.opcionesInvalidas.length) process.exit(1);
