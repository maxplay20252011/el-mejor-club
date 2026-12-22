// Plantillas de eventos sin traducción por idioma. Uso: node tools/ev_cobertura.js [--lista]
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..', 'src');
const base = ['paises.js', 'nombres.js', 'eventos.js', 'eventos2.js', 'eventos3.js', 'i18n.js'];
const ctx = { console, Math, Date, JSON, window: {}, navigator: { language: 'es' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, document: { documentElement: {}, title: '' } };
vm.createContext(ctx);
const lenguas = ['en', 'pt', 'fr', 'it'];
const archivos = [...base];
for (const l of lenguas) for (let i = 1; i <= 9; i++) { const f = `ev_${l}_${i}.js`; if (fs.existsSync(path.join(dir, f))) archivos.push(f); }
vm.runInContext(archivos.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') + '\n;this.__x={POOL_BASE: typeof EVENTOS_BASE!=="undefined"?EVENTOS_BASE:null, EV: EVENTOS_I18N, P: PLANTILLAS_EVENTOS, T: _traducirPlantilla};', ctx);
const src = fs.readFileSync(path.join(dir, 'eventos.js'), 'utf8') + fs.readFileSync(path.join(dir, 'eventos2.js'), 'utf8');
const ids = [...new Set(ctx.__x.P.map(p => p.id))];
const EV = ctx.__x.EV; let hay = false;
console.log('plantillas con id en el código:', ids.length);
for (const l of lenguas) {
  const t = EV[l] || {}; const falta = ids.filter(id => !t[id]);
  console.log(l + ': traducidas ' + (ids.length - falta.length) + ', faltan ' + falta.length);
  if (falta.length) hay = true;
  if (process.argv.includes('--lista')) console.log('   ' + falta.join(', '));
}
// ¿Se aplican de verdad? (si las variables no coinciden, el motor vuelve al español en silencio)
const { P, T } = ctx.__x; let malas = 0;
for (const l of lenguas) {
  const t = EV[l] || {};
  for (const p of P) {
    const tr = t[p.id]; if (!tr) continue;
    const q = T(p, tr); const prob = [];
    if (q === p) prob.push('las variables no coinciden');
    else {
      if (tr.opciones && tr.opciones.length !== p.opciones.length) prob.push('cantidad de opciones distinta');
      p.opciones.forEach((o, i) => { const x = (tr.opciones || [])[i]; if (!x) prob.push('falta la opción ' + (i + 1)); else if (o.azar ? !(x.ok && x.mal) : !x.msg) prob.push('falta el mensaje de la opción ' + (i + 1)); });
      const usadas = s => new Set((JSON.stringify(s).match(/\{[A-Z_]+\}/g) || []));
      const orig = usadas([p.contexto, p.opciones]), nueva = usadas([tr.contexto, tr.opciones]);
      for (const v of orig) if (!nueva.has(v) && /^\{(JUGADOR|CLUB|JPOS|JEDAD|JRATING)\}$/.test(v) && JSON.stringify(tr).includes('{') === false) prob.push('falta ' + v);
    }
    if (prob.length) { malas++; console.log('  ✘ ' + l + ' ' + p.id + ': ' + prob.join(', ')); }
  }
}
console.log(malas ? malas + ' traducciones con problemas' : 'todas las traducciones se aplican');
process.exit(malas ? 1 : 0);
