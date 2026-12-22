/* Modelli di eventi di eventos3.js, in italiano. */
EVENTOS_I18N.it = Object.assign(EVENTOS_I18N.it || {}, {

  "ins3_vice_traidor": { titulo:"Il tuo vicepresidente prepara una lista tutta sua",
    contexto:"{QUIEN} si incontra con {GRUPO} e nei corridoi si dice che voglia la tua poltrona prima delle prossime elezioni.",
    variables:{ QUIEN:["Il vicepresidente","Il segretario generale","Il tesoriere"], GRUPO:["i capi dei gruppi di tifosi","un imprenditore della zona","ex presidenti del club"] },
    opciones:[
      { texto:"Estrometterlo dal consiglio", sub:"Pugno di ferro, ma fa rumore", msg:"Lo hai tolto dal consiglio. La tua autorità è chiara, e anche un nuovo nemico." },
      { texto:"Offrirgli una segreteria con più potere", sub:"Lo compri, ma costa caro", msg:"Ha accettato l’incarico e ha abbassato i toni. La tesoreria se n’è accorta." },
      { texto:"Affrontarlo alla prossima assemblea", sub:"O tutto o niente", ok:{ msg:"Lo hai lasciato senza argomenti davanti a tutti e l’assemblea ti ha applaudito." }, mal:{ msg:"Lo scontro è andato male: sei apparso un presidente insicuro." } },
    ] },

  "ins3_auditoria": { titulo:"Revisione a sorpresa al club",
    contexto:"Un ente di controllo ha annunciato una revisione su {AREA}. {CLIMA}.",
    variables:{ AREA:["i conti dell’ultimo anno","i contratti con gli sponsor","le commissioni sui trasferimenti"], CLIMA:["I dipendenti sono nervosi","La stampa ha già chiesto le carte","I soci aspettano spiegazioni"] },
    opciones:[
      { texto:"Consegnare tutto subito", sub:"Trasparenza, costa tempo e denaro", msg:"Hai consegnato tutto nei tempi. La revisione non ha trovato nulla di grave." },
      { texto:"Chiedere una proroga", sub:"Guadagni tempo, alimenti sospetti", msg:"La proroga ti ha dato respiro, ma la stampa ha parlato di «qualcosa da nascondere»." },
      { texto:"Assumere uno studio contabile esterno", sub:"Costoso, può salvarti", ok:{ msg:"Lo studio ha messo in ordine le carte e la revisione si è chiusa senza scosse." }, mal:{ msg:"Lo studio ha trovato vecchie irregolarità e c’è voluto spiegarle in pubblico." } },
    ] },

  "med3_rumor_falso": { titulo:"Gira una voce falsa sul club",
    contexto:"Un account anonimo ha diffuso che {RUMOR}. Niente di tutto ciò è vero, ma circola già nelle chat di gruppo.",
    variables:{ RUMOR:["il club venderebbe la sua stella per un debito","l’allenatore si dimetterebbe questa settimana","la tribuna popolare chiude per mancanza di pagamenti"] },
    opciones:[
      { texto:"Smentire con un comunicato ufficiale", sub:"Tagli la voce, ma le dai peso", msg:"Il comunicato ha frenato la voce, anche se qualcuno ha detto che «qualcosa c’era»." },
      { texto:"Lasciare che si spenga da sola", sub:"Risparmi energie, la voce cresce", msg:"Hai taciuto e la voce si è radicata: per giorni non si è parlato d’altro." },
      { texto:"Rispondere con ironia sui social", sub:"Può diventare virale nel bene o nel male", ok:{ msg:"La tua risposta ironica è diventata virale e la voce è apparsa ridicola." }, mal:{ msg:"La battuta è caduta male e ti hanno accusato di prendere il tema alla leggera." } },
    ] },

  "dep3_carta_documento": { titulo:"Diffida legale di {JUGADOR}",
    contexto:"L’avvocato di {JUGADOR} ({JPOS}, livello {JRATING}) ha inviato una diffida legale chiedendo {RECLAMO}.",
    variables:{ RECLAMO:["premi arretrati","un miglioramento di contratto promesso","il pagamento dei diritti d’immagine"] },
    opciones:[
      { texto:"Pagare quanto chiede", sub:"Chiudi la questione, costa denaro", msg:"Hai pagato e {JUGADOR} ha ritirato la richiesta. Lo spogliatoio l’ha presa bene." },
      { texto:"Negoziare un accordo", sub:"Richiede tempo e tensione", msg:"Avete raggiunto un accordo a metà: nessuno è del tutto soddisfatto." },
      { texto:"Andare in tribunale", sub:"Rischio alto", ok:{ msg:"Il tribunale ti ha dato ragione e la dirigenza ne esce rafforzata." }, mal:{ msg:"Hai perso la causa: hai pagato tutto più le spese e {JUGADOR} è rancoroso." } },
    ] },

  "dep3_representante": { titulo:"Il procuratore di {JUGADOR} gioca su due tavoli",
    contexto:"Il procuratore di {JUGADOR} ({JPOS}) assicura che {INTERES} lo vuole, ma nessuno ha visto un’offerta scritta. {NOTA}.",
    variables:{ INTERES:["un grande club estero","un club del campionato vicino","una squadra miliardaria del Golfo"], NOTA:["Sa di bluff, ma non ne sei sicuro","Quello che vuole è migliorare l’ingaggio","Il giocatore sembra a disagio"] },
    opciones:[
      { texto:"Aumentargli lo stipendio", sub:"Se era un bluff, hai pagato troppo", msg:"Gli hai aumentato lo stipendio e {JUGADOR} si è mostrato riconoscente." },
      { texto:"Chiedere un’offerta formale", sub:"Metti alla prova il bluff", ok:{ msg:"Non c’era nessuna offerta: il procuratore ha fatto una brutta figura e nessuno ti ha più messo fretta." }, mal:{ msg:"L’offerta era vera: {JUGADOR} ha voglia di andarsene e lo spogliatoio ne ha risentito." } },
      { texto:"Ascoltare le offerte", sub:"Se è vero, entrano soldi", msg:"Hai ascoltato le offerte e hai concluso la cessione di {JUGADOR}." },
    ] },

  "hin3_donacion": { titulo:"Un socio storico vuole fare una donazione",
    contexto:"{SOCIO}, socio da più di quarant’anni, offre una donazione al club a una condizione: {CONDICION}.",
    variables:{ SOCIO:["Don Aníbal","Doña Clara","Il vecchio Ferrari"], CONDICION:["che una tribuna porti il suo nome","che si canti l’inno prima di ogni partita","che il club non venda mai lo stadio"] },
    opciones:[
      { texto:"Accettare la condizione", sub:"Denaro e affetto, ma ti leghi le mani", msg:"Hai accettato. La donazione è arrivata e il socio ha pianto di emozione all’assemblea." },
      { texto:"Ringraziare senza condizioni", sub:"Ricevi meno, ma resti libero", msg:"Hai ringraziato per la gentilezza e accettato una donazione più piccola, senza condizioni." },
      { texto:"Negoziare un’altra condizione", sub:"Può andare benissimo", ok:{ msg:"Vi siete accordati su un’altra condizione: entrambi contenti." }, mal:{ msg:"Il socio si è offeso e ha ritirato l’offerta." } },
    ] },

});
