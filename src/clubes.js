/* ===================== RNG + roster de 45 clubes ===================== */

function hashStr(s){
  let h = 2166136261;
  for(let i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a){
  const f = function(){
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  f.estado = () => a | 0;   // permite guardar y retomar la secuencia exacta
  return f;
}

const DIFICULTAD_INFO = {
  facil:  { label:'Fácil',  desc:'Club histórico: expectativa altísima, la prensa no perdona un mal resultado.',
            pesos:{ mediatico:1.6, hinchada:1.5, deportivo:1, institucional:1, economico:0.6 } },
  medio:  { label:'Medio',  desc:'Club de notoriedad media: todo parejo, sin extremos.',
            pesos:{ mediatico:1, hinchada:1, deportivo:1, institucional:1, economico:1 } },
  dificil:{ label:'Difícil',desc:'Club chico: poca presión mediática, pero la caja y el descenso acechan.',
            pesos:{ economico:1.8, deportivo:1.2, institucional:1, hinchada:0.8, mediatico:0.5 } },
};

function statsIniciales(dif, rng){
  const r = (a,b) => Math.round(a + rng()*(b-a));
  if(dif === 'facil') return { gestion:r(65,70), prensa:r(70,78), resultado:0, caja:r(700,850) };
  if(dif === 'medio') return { gestion:r(50,54), prensa:r(46,56), resultado:0, caja:r(300,340) };
  return { gestion:r(29,32), prensa:r(24,34), resultado:0, caja:r(55,70) };
}

/* Todos los nombres de clubes son inventados (no corresponden a clubes reales).
   El 4º dato son colores que el escudo generado evita, para no parecerse a ningún club existente. */
const CLUBES_BASE = [
  // Argentina — Fácil
  ['Atlético Ribera','AR','facil',['plata','rojo']],
  ['Puerto Unidos','AR','facil',['azul','oro']],
  ['Deportivo Costanera','AR','facil',['celeste','plata']],
  ['Unión Metalúrgica','AR','facil',['rojo','plata']],
  ['Defensores del Plata','AR','facil',['azul','rojo']],
  // Argentina — Medio
  ['Estudiantes de Villa Mar','AR','medio',['plata','rojo']],
  ['Atlético Valle Verde','AR','medio',['plata','azul']],
  ['Tormenta Atlético','AR','medio',['plata','rojo']],
  ['Rosario Metropolitano','AR','medio',['rojo','negro']],
  ['Unión Rosarina del Litoral','AR','medio',['azul','oro']],
  // Argentina — Difícil
  ['Defensa del Sur','AR','dificil',['verde','purpura']],
  ['Deportivo Los Álamos','AR','dificil',['verde','plata']],
  ['Club Barrio Central','AR','dificil',['plata','celeste']],
  ['Cordobesa Unidos','AR','dificil',['negro','plata']],
  ['Cruz del Sur FC','AR','dificil',['azul','plata']],
  // Roster global — Fácil
  ['Real Metropolitano','ES','facil',['plata','oro']],
  ['Northern Rovers United','GB','facil',['rojo','negro']],
  ['FC Alpenland','DE','facil',['rojo','plata']],
  ['Calcio Lombardo','IT','facil',['plata','negro']],
  ['Paris Étoile FC','FR','facil',['azul','rojo']],
  ['Carioca Atlético','BR','facil',['rojo','negro']],
  ['AFC Canal Dorado','NL','facil',['plata','rojo']],
  ['Nilo Sporting','EG','facil',['rojo','plata']],
  ['Bósforo Leones','TR','facil',['oro','rojo']],
  ['Desierto Azul SC','SA','facil',['azul','plata']],
  // Roster global — Medio
  ['Maasstad Rood','NL','medio',['rojo','plata']],
  ['Anatolia United','TR','medio',['oro','azul']],
  ['Club Valle Dorado','MX','medio',['oro','azul']],
  ['Lusitano Verde','PT','medio',['verde','plata']],
  ['Cordillera Deportes','CL','medio',['plata','negro']],
  ['Highveld Corsairs','ZA','medio',['negro','plata']],
  ['Sakura Red Stars','JP','medio',['rojo','negro']],
  ['Ciudad Imperial FC','IR','medio',['rojo','plata']],
  ['Carbón del Este','UA','medio',['naranja','negro']],
  ['Bayside Rangers','AU','medio',['azul','plata']],
  // Roster global — Difícil
  ['Atlético Ría Norte','ES','dificil',['verde','plata']],
  ['Hartfield Town','GB','dificil',['rojo','plata']],
  ['Kustens IF','SE','dificil',['azul','plata']],
  ['Ararat Valley FC','AM','dificil',null],
  ['Valea Petrol Sport','RO','dificil',['oro','azul']],
  ['Union Minette','LU','dificil',null],
  ['Delta Jackals','NG','dificil',null],
  ['Isaan Elephants FC','TH','dificil',null],
  ['Port Bay Athletic','AU','dificil',['azul','plata']],
  ['Benue Comets','NG','dificil',null],
];

function firmaCrest(c){ return [c.shapeId,c.fieldTincture,c.divisionId,c.ordinaryId,c.ordinaryTincture,c.chargeId,c.chargeTincture].join('|'); }

function construirClubes(){
  const firmas = new Set();
  return CLUBES_BASE.map(([nombre, paisCode, dif, real]) => {
    const stRng = mulberry32(hashStr('stats:' + nombre));
    let crest, sal = 0;
    do {
      const rng = mulberry32(hashStr('crest:' + nombre + ':' + sal));
      crest = randomCrest(paisCode, rng, { modo:'libre', evitarCampo: real || [] });
      crest.nombre = null;
      crest.stars = dif === 'facil' ? Math.max(crest.stars, 1) : crest.stars;
      sal++;
    } while((firmas.has(firmaCrest(crest)) || crest.atrapadoEnBloqueo) && sal < 60);
    firmas.add(firmaCrest(crest));
    return { nombre, paisCode, dif, real, stats: statsIniciales(dif, stRng), crest };
  });
}
const CLUBES = construirClubes();
