/* ===================== Ideas v4 — motor (sin DOM) =====================
   Retos y reglas, banco, elecciones e inflacion, rachas, clima y estadisticas de partido,
   logros nuevos, textos en 5 idiomas. Nada de esto se guarda: vive en memoria. */

const IDEAS_T = {
  es: {
    'reto.titulo':'Reto de la partida', 'reto.activo':'Reto: {nombre}',
    'reto.ninguno':'Sin reto', 'reto.sin_vender':'Sin vender', 'reto.sin_escandalos':'Sin escándalos', 'reto.caja_cero':'Caja cero', 'reto.relajado':'Relajado', 'reto.duro':'Modo duro',
    'reto.ninguno.d':'Las reglas de siempre.',
    'reto.sin_vender.d':'Terminá la temporada sin vender a ningún jugador.',
    'reto.sin_escandalos.d':'Ninguna decisión puede hundir tu prensa 5 puntos o más de un golpe.',
    'reto.caja_cero.d':'Arrancás sin un peso y tenés que cerrar con la caja en positivo y sin deudas.',
    'reto.relajado.d':'Los golpes duelen la mitad y no te pueden destituir. Tu puntaje final baja 8 puntos.',
    'reto.duro.d':'Todo lo malo pega un 30% más y no hay deshacer. Tu puntaje sube 4 puntos, y 8 más si cumplís el objetivo.',
    'reto.ok':'Reto cumplido ({nombre}): +8 puntos.', 'reto.no':'Reto fallado ({nombre}).',
    'banco.btn':'Banco', 'banco.titulo':'Banco del club', 'banco.caja':'Caja: {n}', 'banco.deuda':'Deuda: {n} (interés del {pct}% por decisión)',
    'banco.pedir':'Pedir {n}', 'banco.pagar':'Pagar {n}', 'banco.todo':'Pagar toda la deuda',
    'banco.tope':'El banco no te presta más: el tope de deuda es {n}.', 'banco.sinplata':'La caja no alcanza para pagar eso.', 'banco.sinDeuda':'No tenés deudas.',
    'banco.pedido':'Préstamo aprobado', 'banco.pagado':'Deuda pagada', 'nota.interes':'Intereses del banco: −{n}',
    'elec.gana':'Elecciones de socios: ganaste con el {n}% de los votos y tu gestión sale reforzada.',
    'elec.pierde':'Elecciones de socios: sacaste el {n}% y la oposición te marca la cancha.',
    'infl.nota':'La inflación sube los sueldos un {n}%.',
    'rachas.titulo':'Rachas de la temporada', 'rachas.invicto':'Mejor racha sin perder: {n}', 'rachas.victorias':'Más victorias seguidas: {n}', 'rachas.goleada':'Mayor goleada: {gf}-{ga} a {rival}', 'rachas.vacio':'Todavía no se jugaron partidos.',
    'caja.grafico':'Evolución de la caja',
    'pm.clima.sol':'Día soleado y cancha en perfectas condiciones.', 'pm.clima.lluvia':'Llueve y la pelota viaja rápido en una cancha pesada.', 'pm.clima.viento':'Hay mucho viento: cuesta controlar los pases largos.', 'pm.clima.calor':'Un calor sofocante: se espera un segundo tiempo de piernas pesadas.', 'pm.clima.niebla':'Niebla espesa: casi no se ve de un arco al otro.',
    'est.titulo':'Estadísticas del partido', 'est.posesion':'Posesión', 'est.remates':'Remates', 'est.arco':'Al arco',
    'trofeos.btn':'Sala de trofeos', 'trofeos.titulo':'Sala de trofeos', 'trofeos.vacio':'Todavía no ganaste nada en esta visita.', 'trofeos.liga':'Campeón de liga', 'trofeos.copa':'Campeón de copa', 'trofeos.nota':'La sala se vacía al cerrar la página: no se guarda nada.',
    'tema.retro':'Retro', 'tema.diario':'Diario', 'tema.tv':'TV', 'a11y.touch':'Botones grandes',
    'voz.leer':'Leer en voz alta', 'voz.parar':'Parar la lectura',
    'sec.invicto3':'Encadenar 3 partidos sin perder', 'sec.sinDeuda':'Cerrar la temporada sin deudas', 'sec.sinVentas':'No vender a ningún jugador', 'sec.socios':'Llenar el estadio al 70% o más',
    'logro.reto.t':'Palabra cumplida', 'logro.reto.d':'Cumpliste el reto que te pusiste.',
    'logro.banquero.t':'Banquero', 'logro.banquero.d':'Pediste plata al banco y la devolviste entera.',
    'logro.espartano.t':'Espartano (secreto)', 'logro.espartano.d':'Campeón sin comprar ni vender a nadie.',
  },
  en: {
    'reto.titulo':'Game challenge', 'reto.activo':'Challenge: {nombre}',
    'reto.ninguno':'No challenge', 'reto.sin_vender':'No selling', 'reto.sin_escandalos':'No scandals', 'reto.caja_cero':'Zero cash', 'reto.relajado':'Relaxed', 'reto.duro':'Hard mode',
    'reto.ninguno.d':'The usual rules.',
    'reto.sin_vender.d':'Finish the season without selling a single player.',
    'reto.sin_escandalos.d':'No decision may sink your press rating by 5 points or more in one go.',
    'reto.caja_cero.d':'You start with no cash and must finish with positive cash and no debt.',
    'reto.relajado.d':'Setbacks hurt half as much and you cannot be sacked. Your final score drops 8 points.',
    'reto.duro.d':'Everything bad hits 30% harder and there is no undo. Your score rises 4 points, plus 8 if you meet the objective.',
    'reto.ok':'Challenge completed ({nombre}): +8 points.', 'reto.no':'Challenge failed ({nombre}).',
    'banco.btn':'Bank', 'banco.titulo':'Club bank', 'banco.caja':'Cash: {n}', 'banco.deuda':'Debt: {n} ({pct}% interest per decision)',
    'banco.pedir':'Borrow {n}', 'banco.pagar':'Repay {n}', 'banco.todo':'Repay all the debt',
    'banco.tope':'The bank will not lend you more: the debt limit is {n}.', 'banco.sinplata':'You do not have enough cash to repay that.', 'banco.sinDeuda':'You have no debt.',
    'banco.pedido':'Loan approved', 'banco.pagado':'Debt repaid', 'nota.interes':'Bank interest: −{n}',
    'elec.gana':'Members’ election: you won with {n}% of the vote and your leadership is strengthened.',
    'elec.pierde':'Members’ election: you got {n}% and the opposition is circling.',
    'infl.nota':'Inflation pushes wages up by {n}%.',
    'rachas.titulo':'Season streaks', 'rachas.invicto':'Longest unbeaten run: {n}', 'rachas.victorias':'Most wins in a row: {n}', 'rachas.goleada':'Biggest win: {gf}-{ga} against {rival}', 'rachas.vacio':'No matches have been played yet.',
    'caja.grafico':'Cash over time',
    'pm.clima.sol':'A sunny day and the pitch is in perfect condition.', 'pm.clima.lluvia':'It is raining and the ball runs fast on a heavy pitch.', 'pm.clima.viento':'It is very windy: long passes are hard to control.', 'pm.clima.calor':'Stifling heat: expect a second half on heavy legs.', 'pm.clima.niebla':'Thick fog: you can hardly see from one goal to the other.',
    'est.titulo':'Match statistics', 'est.posesion':'Possession', 'est.remates':'Shots', 'est.arco':'On target',
    'trofeos.btn':'Trophy room', 'trofeos.titulo':'Trophy room', 'trofeos.vacio':'You have not won anything in this visit yet.', 'trofeos.liga':'League champion', 'trofeos.copa':'Cup champion', 'trofeos.nota':'The room empties when you close the page: nothing is saved.',
    'tema.retro':'Retro', 'tema.diario':'Newspaper', 'tema.tv':'TV', 'a11y.touch':'Large buttons',
    'voz.leer':'Read aloud', 'voz.parar':'Stop reading',
    'sec.invicto3':'Go 3 matches unbeaten', 'sec.sinDeuda':'Finish the season debt-free', 'sec.sinVentas':'Do not sell any player', 'sec.socios':'Fill the stadium to 70% or more',
    'logro.reto.t':'Word kept', 'logro.reto.d':'You completed the challenge you set yourself.',
    'logro.banquero.t':'Banker', 'logro.banquero.d':'You borrowed from the bank and paid it all back.',
    'logro.espartano.t':'Spartan (secret)', 'logro.espartano.d':'Champions without buying or selling anyone.',
  },
  pt: {
    'reto.titulo':'Desafio da partida', 'reto.activo':'Desafio: {nombre}',
    'reto.ninguno':'Sem desafio', 'reto.sin_vender':'Sem vender', 'reto.sin_escandalos':'Sem escândalos', 'reto.caja_cero':'Caixa zero', 'reto.relajado':'Relaxado', 'reto.duro':'Modo difícil',
    'reto.ninguno.d':'As regras de sempre.',
    'reto.sin_vender.d':'Termine a temporada sem vender nenhum jogador.',
    'reto.sin_escandalos.d':'Nenhuma decisão pode derrubar sua imprensa 5 pontos ou mais de uma vez.',
    'reto.caja_cero.d':'Você começa sem um centavo e precisa fechar com o caixa positivo e sem dívidas.',
    'reto.relajado.d':'Os golpes doem pela metade e você não pode ser demitido. Sua pontuação final cai 8 pontos.',
    'reto.duro.d':'Tudo o que é ruim pega 30% mais forte e não há desfazer. Sua pontuação sobe 4 pontos, e mais 8 se cumprir o objetivo.',
    'reto.ok':'Desafio cumprido ({nombre}): +8 pontos.', 'reto.no':'Desafio falhado ({nombre}).',
    'banco.btn':'Banco', 'banco.titulo':'Banco do clube', 'banco.caja':'Caixa: {n}', 'banco.deuda':'Dívida: {n} (juros de {pct}% por decisão)',
    'banco.pedir':'Pedir {n}', 'banco.pagar':'Pagar {n}', 'banco.todo':'Pagar toda a dívida',
    'banco.tope':'O banco não empresta mais: o limite de dívida é {n}.', 'banco.sinplata':'O caixa não dá para pagar isso.', 'banco.sinDeuda':'Você não tem dívidas.',
    'banco.pedido':'Empréstimo aprovado', 'banco.pagado':'Dívida paga', 'nota.interes':'Juros do banco: −{n}',
    'elec.gana':'Eleição de sócios: você ganhou com {n}% dos votos e sua gestão sai reforçada.',
    'elec.pierde':'Eleição de sócios: você teve {n}% e a oposição já está de olho.',
    'infl.nota':'A inflação sobe os salários em {n}%.',
    'rachas.titulo':'Sequências da temporada', 'rachas.invicto':'Maior sequência sem perder: {n}', 'rachas.victorias':'Mais vitórias seguidas: {n}', 'rachas.goleada':'Maior goleada: {gf}-{ga} contra {rival}', 'rachas.vacio':'Ainda não houve jogos.',
    'caja.grafico':'Evolução do caixa',
    'pm.clima.sol':'Dia de sol e gramado em perfeitas condições.', 'pm.clima.lluvia':'Chove e a bola corre rápido num gramado pesado.', 'pm.clima.viento':'Venta muito: os passes longos são difíceis de controlar.', 'pm.clima.calor':'Calor sufocante: espere um segundo tempo de pernas pesadas.', 'pm.clima.niebla':'Neblina espessa: mal se vê de um gol ao outro.',
    'est.titulo':'Estatísticas da partida', 'est.posesion':'Posse de bola', 'est.remates':'Finalizações', 'est.arco':'No gol',
    'trofeos.btn':'Sala de troféus', 'trofeos.titulo':'Sala de troféus', 'trofeos.vacio':'Você ainda não ganhou nada nesta visita.', 'trofeos.liga':'Campeão da liga', 'trofeos.copa':'Campeão da copa', 'trofeos.nota':'A sala se esvazia ao fechar a página: nada é salvo.',
    'tema.retro':'Retrô', 'tema.diario':'Jornal', 'tema.tv':'TV', 'a11y.touch':'Botões grandes',
    'voz.leer':'Ler em voz alta', 'voz.parar':'Parar a leitura',
    'sec.invicto3':'Emendar 3 jogos sem perder', 'sec.sinDeuda':'Fechar a temporada sem dívidas', 'sec.sinVentas':'Não vender nenhum jogador', 'sec.socios':'Encher o estádio a 70% ou mais',
    'logro.reto.t':'Palavra cumprida', 'logro.reto.d':'Você cumpriu o desafio que se impôs.',
    'logro.banquero.t':'Banqueiro', 'logro.banquero.d':'Pediu dinheiro ao banco e devolveu tudo.',
    'logro.espartano.t':'Espartano (secreto)', 'logro.espartano.d':'Campeão sem comprar nem vender ninguém.',
  },
  fr: {
    'reto.titulo':'Défi de la partie', 'reto.activo':'Défi : {nombre}',
    'reto.ninguno':'Aucun défi', 'reto.sin_vender':'Sans vendre', 'reto.sin_escandalos':'Sans scandale', 'reto.caja_cero':'Caisse zéro', 'reto.relajado':'Détendu', 'reto.duro':'Mode difficile',
    'reto.ninguno.d':'Les règles habituelles.',
    'reto.sin_vender.d':'Terminez la saison sans vendre aucun joueur.',
    'reto.sin_escandalos.d':'Aucune décision ne doit faire chuter ta presse de 5 points ou plus d’un coup.',
    'reto.caja_cero.d':'Tu pars sans un sou et tu dois finir avec une caisse positive et sans dette.',
    'reto.relajado.d':'Les coups font deux fois moins mal et tu ne peux pas être renvoyé. Ton score final baisse de 8 points.',
    'reto.duro.d':'Tout ce qui est mauvais frappe 30 % plus fort et il n’y a pas d’annulation. Ton score monte de 4 points, plus 8 si tu atteins l’objectif.',
    'reto.ok':'Défi réussi ({nombre}) : +8 points.', 'reto.no':'Défi raté ({nombre}).',
    'banco.btn':'Banque', 'banco.titulo':'Banque du club', 'banco.caja':'Caisse : {n}', 'banco.deuda':'Dette : {n} (intérêt de {pct} % par décision)',
    'banco.pedir':'Emprunter {n}', 'banco.pagar':'Rembourser {n}', 'banco.todo':'Rembourser toute la dette',
    'banco.tope':'La banque ne te prête plus : le plafond de dette est {n}.', 'banco.sinplata':'La caisse ne suffit pas pour rembourser cela.', 'banco.sinDeuda':'Tu n’as pas de dette.',
    'banco.pedido':'Prêt accordé', 'banco.pagado':'Dette remboursée', 'nota.interes':'Intérêts de la banque : −{n}',
    'elec.gana':'Élections des membres : tu gagnes avec {n} % des voix et ta gestion sort renforcée.',
    'elec.pierde':'Élections des membres : tu fais {n} % et l’opposition te guette.',
    'infl.nota':'L’inflation fait grimper les salaires de {n} %.',
    'rachas.titulo':'Séries de la saison', 'rachas.invicto':'Plus longue série sans défaite : {n}', 'rachas.victorias':'Plus de victoires d’affilée : {n}', 'rachas.goleada':'Plus grosse victoire : {gf}-{ga} contre {rival}', 'rachas.vacio':'Aucun match n’a encore été joué.',
    'caja.grafico':'Évolution de la caisse',
    'pm.clima.sol':'Journée ensoleillée et pelouse en parfait état.', 'pm.clima.lluvia':'Il pleut et le ballon file sur une pelouse lourde.', 'pm.clima.viento':'Il y a beaucoup de vent : les longues passes sont difficiles à maîtriser.', 'pm.clima.calor':'Chaleur étouffante : attends-toi à une seconde période aux jambes lourdes.', 'pm.clima.niebla':'Brouillard épais : on voit à peine d’un but à l’autre.',
    'est.titulo':'Statistiques du match', 'est.posesion':'Possession', 'est.remates':'Tirs', 'est.arco':'Cadrés',
    'trofeos.btn':'Salle des trophées', 'trofeos.titulo':'Salle des trophées', 'trofeos.vacio':'Tu n’as encore rien gagné pendant cette visite.', 'trofeos.liga':'Champion de ligue', 'trofeos.copa':'Vainqueur de coupe', 'trofeos.nota':'La salle se vide à la fermeture de la page : rien n’est sauvegardé.',
    'tema.retro':'Rétro', 'tema.diario':'Journal', 'tema.tv':'TV', 'a11y.touch':'Gros boutons',
    'voz.leer':'Lire à voix haute', 'voz.parar':'Arrêter la lecture',
    'sec.invicto3':'Enchaîner 3 matchs sans défaite', 'sec.sinDeuda':'Finir la saison sans dette', 'sec.sinVentas':'Ne vendre aucun joueur', 'sec.socios':'Remplir le stade à 70 % ou plus',
    'logro.reto.t':'Parole tenue', 'logro.reto.d':'Tu as réussi le défi que tu t’étais fixé.',
    'logro.banquero.t':'Banquier', 'logro.banquero.d':'Tu as emprunté à la banque et tout remboursé.',
    'logro.espartano.t':'Spartiate (secret)', 'logro.espartano.d':'Champion sans acheter ni vendre personne.',
  },
  it: {
    'reto.titulo':'Sfida della partita', 'reto.activo':'Sfida: {nombre}',
    'reto.ninguno':'Nessuna sfida', 'reto.sin_vender':'Senza vendere', 'reto.sin_escandalos':'Senza scandali', 'reto.caja_cero':'Cassa zero', 'reto.relajado':'Rilassato', 'reto.duro':'Modalità dura',
    'reto.ninguno.d':'Le regole di sempre.',
    'reto.sin_vender.d':'Chiudi la stagione senza vendere nessun giocatore.',
    'reto.sin_escandalos.d':'Nessuna decisione può far crollare la stampa di 5 punti o più in un colpo solo.',
    'reto.caja_cero.d':'Parti senza un soldo e devi chiudere con la cassa in positivo e senza debiti.',
    'reto.relajado.d':'I colpi fanno male la metà e non ti possono esonerare. Il punteggio finale cala di 8 punti.',
    'reto.duro.d':'Tutto ciò che è negativo colpisce il 30% più forte e non c’è annulla. Il punteggio sale di 4 punti, più 8 se raggiungi l’obiettivo.',
    'reto.ok':'Sfida riuscita ({nombre}): +8 punti.', 'reto.no':'Sfida fallita ({nombre}).',
    'banco.btn':'Banca', 'banco.titulo':'Banca del club', 'banco.caja':'Cassa: {n}', 'banco.deuda':'Debito: {n} (interessi del {pct}% a decisione)',
    'banco.pedir':'Prendi {n}', 'banco.pagar':'Restituisci {n}', 'banco.todo':'Estingui tutto il debito',
    'banco.tope':'La banca non ti presta di più: il limite di debito è {n}.', 'banco.sinplata':'La cassa non basta per pagare questo.', 'banco.sinDeuda':'Non hai debiti.',
    'banco.pedido':'Prestito approvato', 'banco.pagado':'Debito pagato', 'nota.interes':'Interessi della banca: −{n}',
    'elec.gana':'Elezioni dei soci: hai vinto con il {n}% dei voti e la tua gestione ne esce rafforzata.',
    'elec.pierde':'Elezioni dei soci: hai preso il {n}% e l’opposizione ti sta addosso.',
    'infl.nota':'L’inflazione fa salire gli stipendi del {n}%.',
    'rachas.titulo':'Serie della stagione', 'rachas.invicto':'Serie più lunga senza sconfitte: {n}', 'rachas.victorias':'Più vittorie di fila: {n}', 'rachas.goleada':'Vittoria più larga: {gf}-{ga} contro {rival}', 'rachas.vacio':'Non si è ancora giocata nessuna partita.',
    'caja.grafico':'Andamento della cassa',
    'pm.clima.sol':'Giornata di sole e campo in condizioni perfette.', 'pm.clima.lluvia':'Piove e il pallone corre veloce su un campo pesante.', 'pm.clima.viento':'C’è molto vento: i lanci lunghi sono difficili da controllare.', 'pm.clima.calor':'Caldo soffocante: aspettati un secondo tempo a gambe pesanti.', 'pm.clima.niebla':'Nebbia fitta: si vede a stento da una porta all’altra.',
    'est.titulo':'Statistiche della partita', 'est.posesion':'Possesso', 'est.remates':'Tiri', 'est.arco':'In porta',
    'trofeos.btn':'Sala dei trofei', 'trofeos.titulo':'Sala dei trofei', 'trofeos.vacio':'Non hai ancora vinto nulla in questa visita.', 'trofeos.liga':'Campione di lega', 'trofeos.copa':'Campione di coppa', 'trofeos.nota':'La sala si svuota chiudendo la pagina: non viene salvato nulla.',
    'tema.retro':'Retrò', 'tema.diario':'Giornale', 'tema.tv':'TV', 'a11y.touch':'Pulsanti grandi',
    'voz.leer':'Leggi ad alta voce', 'voz.parar':'Ferma la lettura',
    'sec.invicto3':'Fare 3 partite senza perdere', 'sec.sinDeuda':'Chiudere la stagione senza debiti', 'sec.sinVentas':'Non vendere nessun giocatore', 'sec.socios':'Riempire lo stadio al 70% o più',
    'logro.reto.t':'Parola mantenuta', 'logro.reto.d':'Hai superato la sfida che ti eri dato.',
    'logro.banquero.t':'Banchiere', 'logro.banquero.d':'Hai chiesto soldi alla banca e li hai restituiti tutti.',
    'logro.espartano.t':'Spartano (segreto)', 'logro.espartano.d':'Campione senza comprare né vendere nessuno.',
  },
};
Object.keys(IDEAS_T).forEach(l => { I18N[l] = Object.assign(I18N[l] || {}, IDEAS_T[l]); });

function avisoIdeas(msg){ try{ if(typeof toast === 'function') toast(msg); }catch(e){} }

/* ---------- retos y reglas de la partida ---------- */
const RETOS = ['ninguno', 'sin_vender', 'sin_escandalos', 'caja_cero', 'relajado', 'duro'];
const BANCO_TOPE = 500, BANCO_TASA = 5;
function retoActual(){ return state && state.reto ? state.reto : null; }
function alIniciarPartida(){
  state.reto = RETOS.indexOf(ui.reto) > 0 ? ui.reto : null;
  state.deuda = 0; state.escandalos = 0; state.prestamos = 0;
  if(state.reto === 'caja_cero'){ state.stats.caja = 0; state.cajaInicial = 0; }
}
function ajusteReglas(d){
  const r = retoActual(), f = r === 'relajado' ? 0.5 : r === 'duro' ? 1.3 : 1;
  if(f === 1) return;
  ['gestion', 'prensa', 'resultado', 'caja'].forEach(k => { if(d[k] < 0) d[k] = Math.round(d[k] * f); });
}
function alElegirOpcion(ev, res){ if(res && res.d && res.d.prensa <= -5) state.escandalos = (state.escandalos || 0) + 1; }
function estadoReto(){
  const r = retoActual(); if(!r) return null;
  const ok = { sin_vender: () => state.ventas === 0, sin_escandalos: () => !(state.escandalos > 0), caja_cero: () => state.stats.caja >= 0 && !state.deuda,
    duro: () => !state.fin && objetivo().cumplido, relajado: () => null }[r]();
  return { id: r, ok };
}
function ajusteScore(){
  const r = estadoReto(); let a = 0;
  if(r){ if(r.ok === true) a += 8; if(r.id === 'duro') a += 4; if(r.id === 'relajado') a -= 8; }
  a -= Math.min(7, (state.deuda || 0) / 80);
  if(typeof diversionActiva === 'function' && diversionActiva()) a -= 6;   // con objetos, sorpresas y minijuegos hay mas ayuda: los socios exigen mas
  return a;
}
function textoReto(){
  const r = estadoReto();
  if(!r || r.ok === null) return '';
  return t(r.ok ? 'reto.ok' : 'reto.no', { nombre: t('reto.' + r.id) });
}

/* ---------- banco ---------- */
function interesDeuda(){ return Math.round((state.deuda || 0) * BANCO_TASA / 100); }
function pedirPrestamo(n){
  n = Number(n);
  if((state.deuda || 0) + n > BANCO_TOPE){ avisoIdeas(t('banco.tope', { n: fmtCaja(BANCO_TOPE) })); return false; }
  state.deuda = (state.deuda || 0) + n; state.stats.caja += n; state.prestamos = (state.prestamos || 0) + 1;
  avisoIdeas(t('banco.pedido')); return true;
}
function pagarDeuda(n){
  const deuda = state.deuda || 0;
  n = n === 'todo' ? deuda : Math.min(Number(n), deuda);
  if(n <= 0){ avisoIdeas(t('banco.sinDeuda')); return false; }
  if(state.stats.caja < n){ avisoIdeas(t('banco.sinplata')); return false; }
  state.stats.caja -= n; state.deuda = deuda - n;
  avisoIdeas(t('banco.pagado')); return true;
}

/* ---------- elecciones de socios e inflacion (al cerrar cada mandato) ---------- */
function votosElecciones(st, pos){
  return Math.round(clamp(22 + st.gestion * 0.45 + st.resultado * 0.9 + (st.prensa - 50) * 0.15 + (st.vestuario - 50) * 0.1 + (pos <= 3 ? 4 : pos >= LIGA_N - 1 ? -6 : 0), 8, 92));
}
function alCerrarMandato(s, pos){
  const st = s.stats, pct = votosElecciones(st, pos), gana = pct >= 50;
  st.gestion = clamp(st.gestion + (gana ? 4 : -8), 0, 100);
  const infl = 6;
  if(s.dt) s.dt.sueldo = Math.round(s.dt.sueldo * (1 + infl / 100));
  s.escandalos = 0; s.eleccion = { pct, gana };
  if(typeof setTimeout === 'function') setTimeout(() => avisoIdeas(t(gana ? 'elec.gana' : 'elec.pierde', { n: pct }) + ' ' + t('infl.nota', { n: infl })), 700);
}

/* ---------- rachas, clima y estadisticas de partido ---------- */
function rachas(){
  const ps = (state && state.partidos) || [];
  let sinPerder = 0, mejorSinPerder = 0, gana = 0, mejorGana = 0, goleada = null;
  ps.forEach(p => {
    if(p.gf >= p.ga){ sinPerder++; mejorSinPerder = Math.max(mejorSinPerder, sinPerder); } else sinPerder = 0;
    if(p.gf > p.ga){ gana++; mejorGana = Math.max(mejorGana, gana); if(!goleada || p.gf - p.ga > goleada.gf - goleada.ga) goleada = p; } else gana = 0;
  });
  return { n: ps.length, sinPerder: mejorSinPerder, victorias: mejorGana, goleada };
}
function climaPartido(p){ return ['sol', 'sol', 'lluvia', 'viento', 'calor', 'niebla'][(hashStr('clima' + state.seed + ':' + (p.f || 'c' + p.ronda)) >>> 0) % 6]; }
function estadPartido(p){
  const rng = mulberry32((hashStr('est' + state.seed + ':' + (p.f || 'c' + p.ronda)) >>> 0) || 1);
  const mod = { presion: 4, pelota: 6, contra: -6, equilibrada: 0 }[p.tac || 'equilibrada'] || 0;
  const pos = Math.round(clamp(50 + (p.gf - p.ga) * 4 + mod + (rng() - 0.5) * 10, 28, 72));
  const rem = [p.gf * 3 + 3 + Math.floor(rng() * 5), p.ga * 3 + 3 + Math.floor(rng() * 5)];
  const arco = [Math.min(rem[0], p.gf + 1 + Math.floor(rng() * 4)), Math.min(rem[1], p.ga + 1 + Math.floor(rng() * 4))];
  return { posesion: [pos, 100 - pos], remates: rem, arco };
}

/* ---------- logros nuevos ---------- */
function logrosIdeas(L, add, fin, pos){
  const r = estadoReto();
  if(!fin && r && r.ok === true && r.id !== 'duro') add('🎖', 'reto');
  if(!fin && (state.prestamos || 0) > 0 && !state.deuda) add('🏦', 'banquero');
  if(!fin && pos === 1 && state.fichajes === 0 && state.ventas === 0) L.push(['🤫', t('logro.espartano.t'), t('logro.espartano.d')]);
}
