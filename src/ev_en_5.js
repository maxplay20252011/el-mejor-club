/* Event templates from eventos3.js, in English. */
EVENTOS_I18N.en = Object.assign(EVENTOS_I18N.en || {}, {

  "ins3_vice_traidor": { titulo:"Your vice-chairman is building his own slate",
    contexto:"{QUIEN} has been meeting {GRUPO} and the corridors say he wants your seat before the next election.",
    variables:{ QUIEN:["The vice-chairman","The general secretary","The treasurer"], GRUPO:["leaders of the supporters’ groups","a local businessman","former club chairmen"] },
    opciones:[
      { texto:"Remove him from the board", sub:"A firm hand, but it makes noise", msg:"You removed him from the board. Your authority is clear, and so is a new enemy." },
      { texto:"Offer him a secretaryship with more power", sub:"You buy him off, at a price", msg:"He took the post and toned it down. The treasury felt it." },
      { texto:"Confront him at the next assembly", sub:"All or nothing", ok:{ msg:"You left him without arguments in front of everyone and the assembly applauded you." }, mal:{ msg:"The confrontation went wrong: you came across as an insecure chairman." } },
    ] },

  "ins3_auditoria": { titulo:"Surprise audit at the club",
    contexto:"A watchdog has announced an audit of {AREA}. {CLIMA}.",
    variables:{ AREA:["last year’s accounts","the sponsor contracts","the transfer commissions"], CLIMA:["Staff are nervous","The press has already asked for the papers","The members expect explanations"] },
    opciones:[
      { texto:"Hand everything over at once", sub:"Transparency, costs time and money", msg:"You handed everything over on time. The audit found nothing serious." },
      { texto:"Ask for an extension", sub:"You gain time, it raises suspicion", msg:"The extension gave you breathing room, but the press spoke of “something to hide”." },
      { texto:"Hire an outside accounting firm", sub:"Expensive, might save you", ok:{ msg:"The firm tidied up the papers and the audit ended without a fuss." }, mal:{ msg:"The firm found old irregularities and they had to be explained in public." } },
    ] },

  "med3_rumor_falso": { titulo:"A false rumour spreads about the club",
    contexto:"An anonymous account claimed that {RUMOR}. None of it is true, but it is already doing the rounds in the group chats.",
    variables:{ RUMOR:["the club would sell its star to cover a debt","the manager is about to resign this week","the popular stand will close for lack of payments"] },
    opciones:[
      { texto:"Deny it in an official statement", sub:"You stop the rumour, but give it weight", msg:"The statement stopped the rumour, although some said “there must be something to it”." },
      { texto:"Let it die down by itself", sub:"You save energy, the rumour grows", msg:"You stayed silent and the rumour took hold: for days nothing else was discussed." },
      { texto:"Answer with humour on social media", sub:"Could go viral for better or worse", ok:{ msg:"Your humorous reply went viral and the rumour looked ridiculous." }, mal:{ msg:"The joke landed badly and you were accused of not taking it seriously." } },
    ] },

  "dep3_carta_documento": { titulo:"A formal legal letter from {JUGADOR}",
    contexto:"{JUGADOR}’s lawyer ({JPOS}, rated {JRATING}) has sent a formal letter demanding {RECLAMO}.",
    variables:{ RECLAMO:["overdue bonuses","a promised contract improvement","payment of image rights"] },
    opciones:[
      { texto:"Pay what he demands", sub:"The matter closes, it costs money", msg:"You paid and {JUGADOR} withdrew the claim. The dressing room took it well." },
      { texto:"Negotiate a settlement", sub:"Takes time and tension", msg:"You reached a middle-ground deal: nobody was entirely happy." },
      { texto:"Go to court", sub:"High risk", ok:{ msg:"The court sided with you and the board came out stronger." }, mal:{ msg:"You lost the case: you paid everything plus costs and {JUGADOR} is resentful." } },
    ] },

  "dep3_representante": { titulo:"{JUGADOR}’s agent is playing both sides",
    contexto:"{JUGADOR}’s agent ({JPOS}) insists that {INTERES} wants him, but nobody has seen a written offer. {NOTA}.",
    variables:{ INTERES:["a big club abroad","a club from the neighbouring league","a wealthy side from the Gulf"], NOTA:["It smells like a bluff, but you are not sure","What he really wants is a better wage","The player looks uncomfortable"] },
    opciones:[
      { texto:"Raise his wage", sub:"If it was a bluff, you overpaid", msg:"You raised his wage and {JUGADOR} was grateful." },
      { texto:"Ask for a formal offer", sub:"You test the bluff", ok:{ msg:"There was no offer: the agent was left red-faced and nobody pressured you again." }, mal:{ msg:"The offer was real: {JUGADOR} is itching to leave and the dressing room suffered." } },
      { texto:"Listen to offers", sub:"If it is real, money comes in", msg:"You listened to offers and sold {JUGADOR}." },
    ] },

  "hin3_donacion": { titulo:"A lifelong member wants to make a donation",
    contexto:"{SOCIO}, a member for over forty years, offers the club a donation on one condition: {CONDICION}.",
    variables:{ SOCIO:["Don Aníbal","Doña Clara","Old Ferrari"], CONDICION:["that a stand carries his name","that the anthem is sung before every match","that the club never sells the stadium"] },
    opciones:[
      { texto:"Accept the condition", sub:"Money and affection, but your hands are tied", msg:"You accepted. The donation arrived and the member wept with emotion at the assembly." },
      { texto:"Thank him with no conditions", sub:"You receive less, but stay free", msg:"You thanked him for his kindness and accepted a smaller donation with no strings." },
      { texto:"Negotiate a different condition", sub:"Could work out perfectly", ok:{ msg:"You agreed on a different condition: both sides were happy." }, mal:{ msg:"The member took offence and withdrew the offer." } },
    ] },

});
