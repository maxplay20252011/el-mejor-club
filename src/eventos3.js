/* Eventos 3 — nuevas decisiones: vicepresidente, auditoria, rumores, carta documento, representantes y donaciones.
   Se carga despues de eventos2.js y usa sus helpers (D, O, A, VENDE). */

PLANTILLAS_EVENTOS.push(

{ id:'ins3_vice_traidor', cat:'institucional', jugador:null,
  titulo:'Tu vicepresidente arma una lista propia',
  contexto:'{QUIEN} anda reuniéndose con {GRUPO} y en los pasillos se dice que quiere tu silla antes de las próximas elecciones.',
  variables:{ QUIEN:['El vicepresidente','El secretario general','El tesorero'], GRUPO:['dirigentes de las peñas','un empresario de la zona','ex presidentes del club'] },
  opciones:[
    O('Desplazarlo de la comisión','Mano dura, pero hace ruido',D(3,-3,0,0,-2),'Lo sacaste de la comisión. Quedó clara tu autoridad, y también un nuevo enemigo.'),
    O('Ofrecerle una secretaría con más poder','Lo comprás, pero sale caro',D(1,0,0,-60,1),'Aceptó el cargo y bajó el tono. La tesorería lo sintió.'),
    A('Confrontarlo en la próxima asamblea','Todo o nada',0.5,D(6,3,0,0,2),'Lo dejaste sin argumentos delante de todos y la asamblea te aplaudió.',D(-7,-4,0,0,-3),'La confrontación salió mal: quedaste como un presidente inseguro.'),
  ] },

{ id:'ins3_auditoria', cat:'institucional', jugador:null,
  titulo:'Auditoría sorpresa en el club',
  contexto:'Un organismo de control anunció una auditoría sobre {AREA}. {CLIMA}.',
  variables:{ AREA:['las cuentas del último año','los contratos con sponsors','las comisiones por pases'], CLIMA:['Los empleados están nerviosos','La prensa ya pidió los papeles','Los socios esperan explicaciones'] },
  opciones:[
    O('Entregar todo de inmediato','Transparencia, cuesta tiempo y plata',D(3,2,0,-40),'Entregaste todo en tiempo y forma. La auditoría no encontró nada grave.'),
    O('Pedir una prórroga','Ganás tiempo, levanta sospechas',D(-2,-4,0,0),'La prórroga te dio aire, pero la prensa habló de «algo que ocultar».'),
    A('Contratar un estudio contable externo','Caro, puede salvarte',0.6,D(4,3,0,-80),'El estudio ordenó los papeles y la auditoría terminó sin sobresaltos.',D(-5,-4,0,-80),'El estudio encontró irregularidades viejas y hubo que explicarlas en público.'),
  ] },

{ id:'med3_rumor_falso', cat:'mediatico', jugador:null,
  titulo:'Corre un rumor falso sobre el club',
  contexto:'Una cuenta anónima difundió que {RUMOR}. Nada de eso es cierto, pero ya circula por los grupos de mensajes.',
  variables:{ RUMOR:['el club vendería a su figura por una deuda','el técnico renunciaría esta semana','la tribuna popular se cierra por falta de pagos'] },
  opciones:[
    O('Desmentirlo con un comunicado oficial','Cortás el rumor, pero le das entidad',D(1,2,0,0),'El comunicado frenó el rumor, aunque algunos dijeron que «algo había».'),
    O('Dejar que se apague solo','Ahorrás energía, el rumor crece',D(-2,-4,0,0),'Callaste y el rumor se instaló: durante días no se habló de otra cosa.'),
    A('Responder con humor en las redes','Puede viralizarse bien o mal',0.5,D(3,6,0,0),'Tu respuesta con humor se hizo viral y el rumor quedó en ridículo.',D(-3,-6,0,0),'La broma cayó mal y te acusaron de tomarte el tema a la ligera.'),
  ] },

{ id:'dep3_carta_documento', cat:'deportivo', jugador:'figura',
  titulo:'Carta documento de {JUGADOR}',
  contexto:'El abogado de {JUGADOR} ({JPOS}, nivel {JRATING}) mandó una carta documento reclamando {RECLAMO}.',
  variables:{ RECLAMO:['primas atrasadas','una mejora de contrato prometida','el pago de derechos de imagen'] },
  opciones:[
    O('Pagar lo que reclama','Cerrás el tema, sale plata',D(1,0,1,-90,4),'Pagaste y {JUGADOR} retiró el reclamo. El vestuario lo tomó bien.'),
    O('Negociar un acuerdo','Lleva tiempo y tensión',D(0,-1,0,-40,1),'Llegaron a un acuerdo intermedio: nadie quedó del todo conforme.'),
    A('Ir a juicio','Alto riesgo',0.4,D(4,2,0,0,-2),'La justicia te dio la razón y la dirigencia salió fortalecida.',D(-5,-4,-2,-120,-8),'Perdiste el juicio: pagaste todo con costas y {JUGADOR} quedó resentido.'),
  ] },

{ id:'dep3_representante', cat:'deportivo', jugador:'figura',
  titulo:'El representante de {JUGADOR} juega a dos puntas',
  contexto:'El representante de {JUGADOR} ({JPOS}) asegura que {INTERES} lo quiere, pero nadie vio una oferta por escrito. {NOTA}.',
  variables:{ INTERES:['un grande del exterior','un club de la liga vecina','un equipo millonario del Golfo'], NOTA:['Huele a bluff, pero no estás seguro','Lo que quiere es mejorar su sueldo','El jugador se muestra incómodo'] },
  opciones:[
    O('Subirle el sueldo','Si era un bluff, pagaste de más',D(0,0,1,-70,3),'Le subiste el sueldo y {JUGADOR} se mostró agradecido.'),
    A('Pedir una oferta formal','Ponés a prueba el bluff',0.5,D(2,1,0,60,0),'No había oferta: el representante se llevó el chasco y nadie te volvió a apurar.',D(-3,-2,-3,0,-6),'La oferta era real: {JUGADOR} se quedó con ganas de irse y el vestuario se resintió.'),
    O('Escuchar ofertas','Si es real, entra plata',D(0,0,-3,140),'Escuchaste ofertas y concretaste la venta de {JUGADOR}.',VENDE),
  ] },

{ id:'hin3_donacion', cat:'hinchada', jugador:null,
  titulo:'Un socio histórico quiere dejar una donación',
  contexto:'{SOCIO}, socio desde hace más de cuarenta años, ofrece una donación al club con una condición: {CONDICION}.',
  variables:{ SOCIO:['Don Aníbal','Doña Clara','El viejo Ferrari'], CONDICION:['que una tribuna lleve su nombre','que se cante el himno antes de cada partido','que el club no venda nunca el estadio'] },
  opciones:[
    O('Aceptar la condición','Plata y cariño, pero te atás las manos',D(3,2,0,100),'Aceptaste. La donación llegó y el socio lloró de emoción en la asamblea.'),
    O('Agradecer sin condiciones','Recibís menos, pero quedás libre',D(2,1,0,25),'Agradeciste la gentileza y aceptaste una donación más chica, sin condiciones.'),
    A('Negociar otra condición','Puede salir redondo',0.5,D(3,2,0,80),'Se pusieron de acuerdo en otra condición: ambos quedaron contentos.',D(-1,-1,0,0),'El socio se ofendió y retiró la oferta.'),
  ] },

);
