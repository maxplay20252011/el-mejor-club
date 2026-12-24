// Revisa que cada idioma tenga todas las claves del español y que el código no use claves inexistentes.
// Uso: node tools/i18n_check.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..', 'src');
const LANGS = ['en', 'pt', 'fr', 'it'];
const base = ['paises.js', 'nombres.js', 'eventos.js', 'eventos2.js', 'eventos3.js', 'i18n.js', 'i18n_es.js', 'crest.js', 'clubes.js', 'jugadores.js', 'liga.js', 'temporada.js', 'camiseta.js'];
const extra = [];
LANGS.forEach(l => ['i18n_%s.js', 'sim_%s.js', 'ev_%s_1.js', 'ev_%s_2.js', 'ev_%s_3.js', 'ev_%s_4.js', 'ev_%s_5.js'].forEach(f => { const n = f.replace('%s', l); if(fs.existsSync(path.join(dir, n))) extra.push(n); }));
const orden = base.concat(extra, ['i18n_extra.js', 'juego.js', 'ideas.js', 'diversion_t.js', 'diversion.js', 'cosas_es.js', 'cosas_en.js', 'cosas_pt.js', 'cosas_fr.js', 'cosas_it.js', 'cosas.js']);
const ctx = { console, Math, Date, Intl, window: {}, navigator: { language: 'es' }, localStorage: { getItem(){ return null; }, setItem(){} }, document: { documentElement: {}, title: '', getElementById(){ return null; } } };
vm.createContext(ctx);
vm.runInContext(orden.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') + '\n;this.__x={I18N,fijarIdioma,construirDiccionarioEs,inicializarPool,get POOL(){return POOL;}};', ctx);
const X = ctx.__x;
X.fijarIdioma('es'); X.construirDiccionarioEs(); X.inicializarPool();
let fallos = 0;
const es = X.I18N.es;
const clavesEs = Object.keys(es);
LANGS.forEach(l => {
  const d = X.I18N[l] || {};
  const faltan = clavesEs.filter(k => !(k in d));
  const sobran = Object.keys(d).filter(k => !(k in es));
  console.log(l + ': ' + Object.keys(d).length + ' claves, faltan ' + faltan.length + ', de más ' + sobran.length);
  if(faltan.length){ fallos += faltan.length; console.log('   faltan: ' + faltan.slice(0, 15).join(', ') + (faltan.length > 15 ? ' …' : '')); }
});
// claves usadas por el código con texto fijo
const usadas = new Set();
['ui.js', 'ui2.js', 'extras.js', 'ideas.js', 'ideas_ui.js', 'diversion.js', 'diversion_ui.js', 'cosas.js', 'cosas_ui.js', 'visual.js', 'juego.js', 'temporada.js', 'liga.js'].forEach(f => {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const re = /\bt\('([a-zA-Z0-9_.]+)'(?!\s*\+)/g; let m;
  while((m = re.exec(src))) usadas.add(m[1]);
});
const dinamicas = k => /\.$/.test(k);
const sinClave = [...usadas].filter(k => !dinamicas(k) && !(k in es));
console.log('claves usadas en código: ' + usadas.size + ', inexistentes en es: ' + sinClave.length);
if(sinClave.length){ fallos += sinClave.length; console.log('   ' + sinClave.join(', ')); }
// claves dinámicas conocidas
const dyn = [['tac.', ['equilibrada', 'presion', 'contra', 'pelota']], ['nivel.', [0, 1, 2, 3, 4, 5]], ['tuto.', ['1.t', '1.b', '2.t', '2.b', '3.t', '3.b', '4.t', '4.b']], ['sec.', ['caja', 'prensa', 'vestuario', 'cantera', 'copa', 'goleador']], ['liga.div.', [1, 2]], ['pm.tac.', ['presion', 'contra', 'pelota', 'equilibrada']]];
dyn.forEach(([p, ks]) => ks.forEach(k => { if(!((p + k) in es)){ fallos++; console.log('   falta dinámica: ' + p + k); } }));
['gol', 'golrival', 'ocasion', 'atajada', 'palo', 'amarilla', 'corner', 'var', 'lesion'].forEach(tp => [0, 1, 2].forEach(i => { if(!(('pm.' + tp + '.' + i) in es)){ fallos++; console.log('   falta: pm.' + tp + '.' + i); } }));
console.log(fallos ? 'FALLÓ: ' + fallos + ' problemas' : 'OK');
process.exit(fallos ? 1 : 0);
