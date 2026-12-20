/* Event templates (eventos2.js and later additions) translated to English. Part 4: the remaining templates. */
EVENTOS_I18N.en = Object.assign(EVENTOS_I18N.en || {}, {

  "dep_arbitraje_polemico": { titulo:"A refereeing decision that burns",
    contexto:"After {FALLO}, the manager wants the club to lodge a formal complaint. {REACCION}.",
    variables:{ FALLO:["a penalty that never was","a goal disallowed without explanation","a dubious sending-off"],
                REACCION:["The dressing room is furious","The press is replaying it on a loop","The fans have already started the mockery"] },
    opciones:[
      { texto:"Lodge the complaint", sub:"Institutional anger", msg:"The complaint made every outlet. It doesn't change the result, but the squad felt backed." },
      { texto:"Tone it down", sub:"You protect your relationship with the league", msg:"You chose caution. The squad felt you had not defended them." },
      { texto:"Ask for a meeting with the referees' committee", sub:"Could improve things or make them worse", ok:{ msg:"The meeting worked: the next match was refereed even-handedly." }, mal:{ msg:"They took it as undue pressure and the atmosphere with the referees got worse." } },
    ] },

  "dep_juvenil_debut": { titulo:"A youngster's debut",
    contexto:"The manager wants to give {JUGADOR}, {JPOS} aged {JEDAD}, a chance {CONTEXTO_D}. The kid is on edge.",
    variables:{ CONTEXTO_D:["in a key match","against a direct rival","as a starter in the cup"] },
    opciones:[
      { texto:"Let him debut", sub:"You back the academy", msg:"{JUGADOR} made his debut and showed character. The stands took to him straight away." },
      { texto:"Wait for a better moment", sub:"No risk", msg:"You saved him for another occasion. The youngster felt a door had been closed." },
      { texto:"Keep him on the bench, available", sub:"Halfway house", ok:{ msg:"He came on in the closing minutes and changed the match." }, mal:{ msg:"He didn't play and the manager was slightly annoyed." } },
    ] },

  "dep_lesion_figura": { titulo:"The star is only just fit",
    contexto:"{JUGADOR} ({JPOS}, rated {JRATING}) picked up an injury {GRAVEDAD}. The medical staff say he can play on Sunday, but at a risk.",
    variables:{ GRAVEDAD:["during the week","in the last training session","without anyone noticing"] },
    opciones:[
      { texto:"Play him anyway", sub:"All or nothing", ok:{ msg:"{JUGADOR} played with painkillers and won the match on his own." }, mal:{ msg:"{JUGADOR} made the injury worse: he lost the match and several weeks." } },
      { texto:"Look after him", sub:"Lose the match, win the season", msg:"{JUGADOR} rested. Points were lost, but he will return fully fit." },
      { texto:"Bring in a replacement in a hurry", sub:"It costs money, but you get cover", msg:"You solved it with an emergency signing who delivered." },
    ] },

  "dep_tecnico_ultimatum": { titulo:"The manager issues an ultimatum",
    contexto:"The manager threatens to leave unless he gets {PEDIDO_T}. He has the backing of the dressing room and the stands.",
    variables:{ PEDIDO_T:["two signings before the end of the month","more decision-making power","a club official kept away from the dressing room"] },
    opciones:[
      { texto:"Give him what he wants", sub:"You keep him, at a price", msg:"You gave in. The manager stayed and the squad breathed again." },
      { texto:"Negotiate a middle ground", sub:"Something for each side", msg:"You reached a half-way deal. Nobody was fully happy." },
      { texto:"Let him go", sub:"You assert your authority", msg:"You let the manager leave. The board applauded; the dressing room did not." },
    ] },

  "dep_amistoso": { titulo:"Offer for an international friendly",
    contexto:"A club from {PAIS_A} offers to come and play a friendly at {CLUB}: {OFERTA_A}.",
    variables:{ PAIS_A:["Europe","Brazil","Asia","Mexico"],
                OFERTA_A:["they pay well but it wrecks the pre-season","it is an honour but they pay nothing","it is a great shop window for the youngsters"] },
    opciones:[
      { texto:"Accept", sub:"Money and visibility", msg:"The friendly drew a good crowd. The squad ended up tired." },
      { texto:"Decline", sub:"Focus on the league", msg:"You turned down the offer. The manager was grateful for the rest." },
      { texto:"Negotiate date and format", sub:"A middle option", msg:"Date and terms were adjusted: it worked out for everyone." },
    ] },

  "eco_sede_alquiler": { titulo:"Renting out the clubhouse for events",
    contexto:"A company wants to rent {ESPACIO} at {CLUB} for {EVENTO_E}. It is fresh money, but neighbours and members have opinions.",
    variables:{ ESPACIO:["the main hall","the training pitches","the car park"],
                EVENTO_E:["a technology fair","a huge wedding","a corporate conference"] },
    opciones:[
      { texto:"Accept the rental", sub:"Extra income, some noise", msg:"The rental was a commercial success, with a few minor complaints." },
      { texto:"Refuse", sub:"The clubhouse belongs to the club", msg:"You protected the club's identity. The accounts noticed." },
      { texto:"Accept with conditions", sub:"You ask for a share of the takings", ok:{ msg:"You secured a good deal with a percentage of the takings." }, mal:{ msg:"The company pulled out and you were left with neither the event nor the income." } },
    ] },

  "eco_sueldos_atrasados": { titulo:"Unpaid wages",
    contexto:"The club owes staff {ATRASO}. The union is threatening {MEDIDA}.",
    variables:{ ATRASO:["two months of wages","the bonuses from the last quarter","social security contributions"],
                MEDIDA:["a strike","a public complaint","a rally outside the clubhouse"] },
    opciones:[
      { texto:"Pay immediately", sub:"The conflict is defused", msg:"You paid everything and the union called off the dispute." },
      { texto:"Payment plan", sub:"Relief today, commitment tomorrow", msg:"You agreed a payment plan with interest." },
      { texto:"Weather the dispute", sub:"You protect the cash", msg:"You held out. The strike hurt the club's image and the squad." },
    ] },

  "eco_clausula_rescision": { titulo:"Release clause",
    contexto:"A club from {DESTINO_C} triggers the release clause of {JUGADOR}, {JPOS} aged {JEDAD}, for a sum that {MONTO_C}.",
    variables:{ DESTINO_C:["Mexico","Europe","the Middle East","Brazil"],
                MONTO_C:["is reasonable","is very good for the accounts","is low for his level"] },
    opciones:[
      { texto:"Let him go", sub:"The accounts breathe", msg:"{JUGADOR} left. A fortune came in, but you lost your star." },
      { texto:"Renegotiate his contract", sub:"You pay to keep him", msg:"You improved {JUGADOR}'s contract and he stayed." },
      { texto:"Ask the buyer for more money", sub:"Ambitious", ok:{ msg:"The buyer agreed to pay more. A great piece of business." }, mal:{ msg:"The deal collapsed and {JUGADOR} resented the way it was handled." } },
    ] },

  "eco_inundacion": { titulo:"Damage to the stadium",
    contexto:"A storm caused {DANO}. Repairs are urgent before the next home match.",
    variables:{ DANO:["leaks in the dressing room","part of the covered stand to collapse","flooding on the pitch"] },
    opciones:[
      { texto:"Repair it now", sub:"Expensive but immediate", msg:"Everything was fixed in time. The club was back in order." },
      { texto:"Partial repair", sub:"The bare minimum to play", msg:"Only the minimum was done. Some details are still pending." },
      { texto:"Call on the members to help", sub:"A community gesture", msg:"Members pitched in as volunteers and came out of it stronger." },
    ] },

  "eco_tienda_online": { titulo:"Launching the club's online shop",
    contexto:"A company offers to build the online shop for {CLUB}: {PROPUESTA_T}.",
    variables:{ PROPUESTA_T:["with delivery nationwide","with personalised shirts","with a retro collection"] },
    opciones:[
      { texto:"Do it with the company", sub:"Small investment, new income", msg:"The online shop got off to a good start and brought in income." },
      { texto:"Do it in-house", sub:"More control, more cost", msg:"They built the shop in-house. It took longer, but it stays with the club." },
      { texto:"Postpone the project", sub:"Not the right time", msg:"You postponed the shop. Other clubs have already done it." },
    ] },

  "ins_denuncia_anonima": { titulo:"Anonymous complaint",
    contexto:"An anonymous complaint arrived about {TEMA_D}. Nobody knows whether it is true, but it is going round the members.",
    variables:{ TEMA_D:["irregularities in a contract","unjustified spending","favouritism towards a supplier"] },
    opciones:[
      { texto:"Investigate thoroughly", sub:"Transparency, even if it hurts", msg:"The investigation cleared up the doubts and showed you were serious." },
      { texto:"Deny it publicly", sub:"You defend your record", msg:"You denied everything. Some members still have their doubts." },
      { texto:"Ignore it", sub:"Let it die down by itself", msg:"You ignored the complaint and it snowballed." },
    ] },

  "ins_reforma_estatuto": { titulo:"Reform of the statutes",
    contexto:"A group of members proposes reforming the statutes to {REFORMA}. The opposition is fiercely against.",
    variables:{ REFORMA:["limit re-election","allow digital voting","create an ethics committee"] },
    opciones:[
      { texto:"Support the reform", sub:"You modernise the club", msg:"The reform passed and the club gained legitimacy." },
      { texto:"Block it", sub:"You preserve the status quo", msg:"You blocked it and the opposition hardened." },
      { texto:"Propose a moderate version", sub:"The middle road", ok:{ msg:"The moderate version won consensus." }, mal:{ msg:"The proposal convinced nobody." } },
    ] },

  "ins_viaje_dirigentes": { titulo:"Officials' trip",
    contexto:"It leaked that a group of officials travelled to {DESTINO_V} using club funds. Members demand explanations.",
    variables:{ DESTINO_V:["Europe","the United States","Qatar"] },
    opciones:[
      { texto:"Return the money and apologise", sub:"A strong gesture", msg:"You returned the money. The gesture calmed things down." },
      { texto:"Justify the trip", sub:"It was to look for sponsors", msg:"The justification didn't convince anyone, but nobody dug deeper." },
      { texto:"Point at the opposition", sub:"Counter-attack", msg:"You accused the opposition of stirring up the scandal. The rift deepened." },
    ] },

  "ins_sede_inauguracion": { titulo:"Opening of a new facility",
    contexto:"{OBRA_I} is finished and the mayor wants to cut the ribbon. {OBSERVACION}.",
    variables:{ OBRA_I:["The new canteen","A renovated stand","The youth teams' gym"],
                OBSERVACION:["It cost more than planned","Some neighbours are unhappy","The opposition says it opened half-finished"] },
    opciones:[
      { texto:"Hold a big ceremony", sub:"Visibility", msg:"The ceremony was a media success." },
      { texto:"Open without ceremony", sub:"Austere", msg:"You opened quietly. The sobriety was noticed." },
      { texto:"Invite the longest-standing members", sub:"Recognition", msg:"The veteran members cut the ribbon. There were tears." },
    ] },

  "ins_tribunal_disciplina": { titulo:"Summoned by the disciplinary committee",
    contexto:"{JUGADOR} has been summoned for {INFRACCION}. The committee could impose a heavy sanction.",
    variables:{ INFRACCION:["verbal abuse of the referee","a controversial statement","an obscene gesture at the rival fans"] },
    opciones:[
      { texto:"Defend him with lawyers", sub:"It costs, but you protect him", msg:"They managed to reduce the sanction. {JUGADOR} felt backed." },
      { texto:"Leave him on his own", sub:"Full sanction", msg:"The full sanction came down. The squad took note." },
      { texto:"Fine him internally", sub:"The club's authority", msg:"You imposed an internal fine. It brought the group into line." },
    ] },

  "med_entrevista_exclusiva": { titulo:"Exclusive interview",
    contexto:"{MEDIO} offers you an exclusive interview of {DURACION}. It is your chance to tell your side.",
    variables:{ MEDIO:["The most-watched sports channel","A historic radio show","A widely read news site"],
                DURACION:["half an hour","an hour live","a long feature"] },
    opciones:[
      { texto:"Accept", sub:"Full exposure", msg:"You were clear and firm. The interview had a positive impact." },
      { texto:"Accept and be blunt", sub:"You could shine or sink", ok:{ msg:"You were blunt and convincing. It was remembered as the interview of the year." }, mal:{ msg:"Some remarks slipped out and went viral." } },
      { texto:"Decline", sub:"You protect your timing", msg:"You turned the interview down. The outlet took it coldly." },
    ] },

  "med_filtracion": { titulo:"An internal chat leaked",
    contexto:"A chat between officials leaked in which they talk about {FILTRACION}. Social media is on fire.",
    variables:{ FILTRACION:["the manager and whether he stays","a possible signing","the season's budget"] },
    opciones:[
      { texto:"Apologise", sub:"Humility", msg:"You apologised. The story cooled quickly." },
      { texto:"Investigate the leaker", sub:"Hard line", msg:"You opened an investigation. The press saw it as a witch-hunt." },
      { texto:"Play it down", sub:"It was a private chat", msg:"You played it down. The media kept at it for days." },
    ] },

  "med_premio_dirigente": { titulo:"Club of the year award",
    contexto:"{ORGANIZADOR} wants to honour {CLUB} as {CATEGORIA}. You have to attend the gala.",
    variables:{ ORGANIZADOR:["A sports magazine","A cable channel","A journalists' federation"],
                CATEGORIA:["the most innovative club","the best-run club","the breakthrough of the year"] },
    opciones:[
      { texto:"Go with the squad", sub:"Shine alongside the players", msg:"The gala was a party. The club took the prize." },
      { texto:"Go alone", sub:"More sober", msg:"You went to collect it on your own." },
      { texto:"Don't go", sub:"Focus on the football", msg:"You didn't go. Someone read it as arrogance." },
    ] },

  "med_documental_club": { titulo:"A documentary about the club",
    contexto:"A streaming platform wants to film a documentary about {CLUB}: {CONDICION_D}.",
    variables:{ CONDICION_D:["they want full access to the dressing room","they ask to interview the officials","they want to follow the youngsters all year"] },
    opciones:[
      { texto:"Give full access", sub:"Risk and reward", msg:"The documentary was a success, though it showed private moments." },
      { texto:"Limited access", sub:"Careful", msg:"You let them film what you chose. It turned out fine." },
      { texto:"Decline", sub:"Privacy first", msg:"You protected the squad's privacy." },
    ] },

  "med_polemica_redes_jugador": { titulo:"Social media row",
    contexto:"{JUGADOR} posted {POSTEO} and a scandal erupted.",
    variables:{ POSTEO:["a story at 3 a.m.","a comment about the board","a photo from a party"] },
    opciones:[
      { texto:"Sanction him", sub:"You assert authority", msg:"You sanctioned {JUGADOR}. The group fell into line." },
      { texto:"Talk to him in private", sub:"Discretion", msg:"You talked in private. The matter cooled." },
      { texto:"Defend him in public", sub:"Total backing", msg:"You defended him. The dressing room was grateful; the press was not." },
    ] },

  "hin_caravana": { titulo:"Convoy to the airport",
    contexto:"The fans are organising {EVENTO_H} and ask the players to join in.",
    variables:{ EVENTO_H:["a farewell convoy","a flag-waving rally before the derby","a serenade at the club gates"] },
    opciones:[
      { texto:"Let the players take part", sub:"Closeness", msg:"The squad came out to greet them. The stands were moved." },
      { texto:"Send a message of thanks", sub:"A prudent distance", msg:"You sent a message. It was appreciated." },
      { texto:"Ignore it", sub:"Focus on the work", msg:"You didn't show up. Some took it badly." },
    ] },

  "hin_peña_ayuda": { titulo:"A supporters' group asks for help",
    contexto:"The supporters' group from {BARRIO} asks the club for help to {AYUDA}. It is a neighbourhood full of passion.",
    variables:{ BARRIO:["the south side","a country town","the factory district"],
                AYUDA:["fix up their clubhouse","travel to a match","set up a soup kitchen"] },
    opciones:[
      { texto:"Help them", sub:"A gesture of solidarity", msg:"The group received the help with enormous gratitude." },
      { texto:"Symbolic help", sub:"Something is something", msg:"You gave them a symbolic contribution." },
      { texto:"Say there is no budget", sub:"Austerity", msg:"You told them no. They looked resigned." },
    ] },

  "hin_clasico": { titulo:"Derby week",
    contexto:"The derby is coming. {SITUACION_C}. The whole city is talking about the match.",
    variables:{ SITUACION_C:["Tension is at its peak","The fans want an all-or-nothing performance","The rival arrives in better form"] },
    opciones:[
      { texto:"Motivate the squad", sub:"Talk to them about the shirt", msg:"The speech fired up the squad." },
      { texto:"Taunt the rival in the media", sub:"Passion or risk", ok:{ msg:"Your words lit up the derby. The team responded." }, mal:{ msg:"Your words wound up the rival and the match went badly." } },
      { texto:"Lower the tension", sub:"Prudence", msg:"You asked for calm. The derby was an even contest." },
    ] },

  "hin_asamblea_hinchas": { titulo:"The fans ask for a meeting",
    contexto:"A group of fans demands {RECLAMO_H}. If you don't receive them, they threaten a protest.",
    variables:{ RECLAMO_H:["better tickets for away fans","more say for members in decisions","more matches played at the club's own stadium"] },
    opciones:[
      { texto:"Receive them", sub:"Open dialogue", msg:"The meeting was constructive. The protest was called off." },
      { texto:"Send a delegate", sub:"Little presence", msg:"You sent a delegate. They were left wanting more." },
      { texto:"Ignore the demand", sub:"You protect your authority", msg:"You didn't receive them. The protest was noisy." },
    ] },

  "hin_homenaje_idolo": { titulo:"A club legend passes away",
    contexto:"The death of {JUGADOR}, a former {JPOS} for the club who left his mark on the fans, has been confirmed. Members ask for a tribute.",
    opciones:[
      { texto:"Tribute at the stadium", sub:"A minute's silence and banners", msg:"The tribute was moving and united the whole city." },
      { texto:"An official statement", sub:"Simple and heartfelt", msg:"An official statement was published." },
      { texto:"Let the members do it", sub:"No spotlight", msg:"The members organised their own. Some expected more from the club." },
    ] },

  "cad_promesa_arco": { titulo:"You promise the manager a signing",
    contexto:"The manager asks you for {PEDIDO_R} and wants your word: is there a signing or not?",
    variables:{ PEDIDO_R:["a striker for the second half of the season","an experienced centre-back","a creative midfielder"] },
    opciones:[
      { texto:"Promise it", sub:"Word given", msg:"You gave the manager your word. Now you have to deliver." },
      { texto:"Promise nothing", sub:"You protect the cash", msg:"You promised nothing. The manager resigned himself to it, without enthusiasm." },
      { texto:"Tell him you will look into it", sub:"A diplomatic dodge", msg:"You left him with a \"we'll see\"." },
    ] },

  "cad_promesa_cobra": { titulo:"The manager reminds you of the promise",
    contexto:"{MOMENTO_P}, the manager stops you in the corridor: \"You told me there would be a signing\".",
    variables:{ MOMENTO_P:["After a defeat","Before a key match","Right in the middle of a press conference"] },
    opciones:[
      { texto:"Deliver and sign", sub:"You pay what you promised", msg:"You kept your word. The squad valued it greatly." },
      { texto:"Ask for patience", sub:"Once again", msg:"You asked for more time. The manager stopped believing you." },
      { texto:"Admit it can't be done", sub:"Frankness", msg:"You admitted there is no money. Your word lost weight, but your honesty was valued." },
    ] },

  "cad_obra_promesa": { titulo:"You promise the members a project",
    contexto:"In the middle of the assembly, someone asks for {OBRA_P}. The room awaits your answer.",
    variables:{ OBRA_P:["floodlights for the training pitch","a refit of the dressing rooms","building a swimming pool"] },
    opciones:[
      { texto:"Commit publicly", sub:"Applause today, debt tomorrow", msg:"The room gave a standing ovation. It went into the minutes." },
      { texto:"Say it is being studied", sub:"Prudence", msg:"You said it is being studied. Nobody left happy." },
      { texto:"Refuse, with figures", sub:"Realism", msg:"You showed the accounts. There was no applause, but there was respect." },
    ] },

  "cad_obra_cobra": { titulo:"Time to deliver the project",
    contexto:"Members ask about {OBRA_Q}. The budget comes in {COSTO_O}.",
    variables:{ OBRA_Q:["the project you promised","the commitment in the minutes","the promise made at the assembly"],
                COSTO_O:["far higher than expected","exactly as estimated","lower than expected"] },
    opciones:[
      { texto:"Build it in full", sub:"You deliver", msg:"The project was opened. You kept your word." },
      { texto:"Build it in stages", sub:"Half measures", msg:"The first stage was built. The second is on hold." },
      { texto:"Postpone it again", sub:"You lose credibility", msg:"You postponed it. Members began talking about \"empty promises\"." },
    ] },

  "cad_tv_negociacion": { titulo:"Negotiating a television deal",
    contexto:"A channel offers {OFERTA_TV} for the rights to {CLUB}. There are clauses even you don't fully understand.",
    variables:{ OFERTA_TV:["a three-year contract","regional exclusivity","a pick-and-choose package of matches"] },
    opciones:[
      { texto:"Sign the deal", sub:"Guaranteed income, small print", msg:"You signed the deal. The money arrived quickly." },
      { texto:"Negotiate better terms", sub:"Slower", msg:"You negotiated a few points and closed a slightly better deal." },
      { texto:"Reject it", sub:"Independence", msg:"You rejected the deal. Other clubs accepted it." },
    ] },

  "cad_tv_letra_chica": { titulo:"The channel's small print",
    contexto:"The channel invokes {CLAUSULA_TV}: it demands schedule changes and {EXIGENCIA}.",
    variables:{ CLAUSULA_TV:["an exclusivity clause","point 14 of the contract","the small print of the annex"],
                EXIGENCIA:["compulsory press conferences","matches at awkward times","sponsor mentions"] },
    opciones:[
      { texto:"Accept the changes", sub:"You honour the contract", msg:"You accepted the conditions. The squad suffered the schedules." },
      { texto:"Renegotiate with lawyers", sub:"It costs, you defend the club", msg:"The lawyers found a reasonable way out." },
      { texto:"Dig in your heels", sub:"Could go well or badly", ok:{ msg:"The channel backed down. You came out as a tough negotiator." }, mal:{ msg:"The channel sued you and you paid a fine." } },
    ] },

  "cad_denuncia_abierta": { titulo:"You open an internal investigation",
    contexto:"After rumours about {ASUNTO_I}, a group of members demands an investigation.",
    variables:{ ASUNTO_I:["the clubhouse purchases","the committee's expenses","the shop contracts"] },
    opciones:[
      { texto:"Open the investigation", sub:"Transparency", msg:"The investigation was opened. The clubhouse is on edge." },
      { texto:"Call for an external audit", sub:"More serious, more expensive", msg:"You hired external auditors. The press valued it." },
      { texto:"Close the matter", sub:"You avoid the scandal", msg:"You closed the matter. The rumours continue." },
    ] },

  "cad_denuncia_resultado": { titulo:"Investigation results",
    contexto:"The investigation concludes: {HALLAZGO}. You have to decide what to do.",
    variables:{ HALLAZGO:["there were minor irregularities","nothing serious was found","administrative errors were detected"] },
    opciones:[
      { texto:"Publish the full report", sub:"Total transparency", msg:"You published everything. Honesty strengthened your image." },
      { texto:"An executive summary", sub:"Prudence", msg:"You published a summary. There was criticism, but it calmed down." },
      { texto:"Put it in a drawer", sub:"Risk of a leak", msg:"You shelved the report. Someone leaked it." },
    ] },

  "cad_peña_ayuda": { titulo:"You promise to stand with the fans",
    contexto:"A traditional supporters' group invites you to {EVENTO_PE} and expects you to come.",
    variables:{ EVENTO_PE:["their anniversary","a charity dinner","a flag-waving rally in the neighbourhood"] },
    opciones:[
      { texto:"Confirm you will be there", sub:"Commitment", msg:"You confirmed. The group got its hopes up." },
      { texto:"Send a representative", sub:"Distance", msg:"You sent a representative." },
      { texto:"Decline respectfully", sub:"Full diary", msg:"You declined. They understood, without much grace." },
    ] },

  "cad_peña_cobra": { titulo:"The supporters' group is waiting",
    contexto:"It is the day of the event and {SITUACION_PE}. The group is ready, flags and all.",
    variables:{ SITUACION_PE:["you have a meeting you can't move","the manager needs you at the club","last-minute commitments have piled up"] },
    opciones:[
      { texto:"Go anyway", sub:"You keep your word", msg:"You went. The group will remember it forever." },
      { texto:"Go for a while", sub:"Halfway house", msg:"You went for a while and greeted everyone." },
      { texto:"Don't show up", sub:"Priorities", msg:"You didn't come. It felt like a betrayal." },
    ] },

  "m_dep_pretemp_viaje": { titulo:"Pre-season trip",
    contexto:"The manager proposes {DEST_P} for the pre-season. {COSTO_P}.",
    variables:{ DEST_P:["a tour of the provinces","a mountain training camp","a trip abroad"],
                COSTO_P:["It is expensive but bonds the group","The budget won't stretch far","The players are already excited"] },
    opciones:[
      { texto:"Approve the trip", sub:"Investing in the group", msg:"The trip brought the group together and improved preparation." },
      { texto:"Do it at home", sub:"Cheaper, less excitement", msg:"The pre-season was held at the club. It did the job, without sparkle." },
      { texto:"Cut it in half", sub:"Balance", msg:"They ran a shortened version of the plan." },
    ] },

  "m_dep_nutricion": { titulo:"Nutrition and health team",
    contexto:"The medical staff ask for {RECURSO} to protect performance and reduce injuries.",
    variables:{ RECURSO:["a full-time nutritionist","recovery equipment","a sports psychologist"] },
    opciones:[
      { texto:"Hire them", sub:"Caring for the squad", msg:"The investment showed in performance." },
      { texto:"Ask for a smaller budget", sub:"Something is something", msg:"You closed a reduced version." },
      { texto:"Postpone it", sub:"Savings today", msg:"You postponed it. The medical staff reminded you every time someone got injured." },
    ] },

  "m_dep_recambio": { titulo:"Offer for a youngster",
    contexto:"A bigger club offers {OFERTA_J} for {JUGADOR}, {JPOS} aged {JEDAD}. The manager has him in his plans.",
    variables:{ OFERTA_J:["a modest sum now","a percentage of a future sale","a loan with an option to buy"] },
    opciones:[
      { texto:"Sell him", sub:"Money and less risk", msg:"{JUGADOR} left. Money came in, but the manager lost a piece." },
      { texto:"Keep him", sub:"You bet on the future", msg:"You turned the offer down. {JUGADOR} stayed, motivated." },
      { texto:"Ask for more", sub:"Could go up or fall through", ok:{ msg:"They agreed to pay more. A great piece of business." }, mal:{ msg:"The deal fell through and left a bad atmosphere." } },
    ] },

  "m_eco_seguro": { titulo:"Renewing the club's insurance",
    contexto:"The insurer proposes {POLIZA}. It is a fixed cost, but it avoids bigger scares.",
    variables:{ POLIZA:["a comprehensive policy","a policy for the stadium only","a policy for the players"] },
    opciones:[
      { texto:"Take the comprehensive one", sub:"You cover everything", msg:"You are covered against the unexpected." },
      { texto:"The minimum", sub:"You cover the basics", msg:"You took out the basic policy." },
      { texto:"Don't insure", sub:"You trust to luck", msg:"You took out no insurance. You are praying." },
    ] },

  "m_eco_comedor": { titulo:"The club canteen",
    contexto:"The club canteen {PROBLEMA_C}. Staff demand a solution.",
    variables:{ PROBLEMA_C:["is losing money","was shut down after an inspection","urgently needs refurbishing"] },
    opciones:[
      { texto:"Invest in refurbishing it", sub:"Costly, necessary", msg:"You refurbished the canteen. Members use it more." },
      { texto:"Outsource it", sub:"Savings, less control", msg:"You outsourced it. It came out cheaper." },
      { texto:"Close it", sub:"You simplify", msg:"You closed the canteen. Some members regretted it." },
    ] },

  "m_eco_derechos_imagen": { titulo:"Image rights",
    contexto:"{JUGADOR} asks to renegotiate his image rights: he wants {PORCENTAJE}.",
    variables:{ PORCENTAJE:["30 per cent more","a third of what his shirt earns","a resale-value clause"] },
    opciones:[
      { texto:"Accept", sub:"Happy, expensive", msg:"{JUGADOR} signed, satisfied." },
      { texto:"Counter-offer", sub:"Hard bargaining", msg:"They settled on a middle point." },
      { texto:"Refuse", sub:"A firm hand", msg:"{JUGADOR} left upset." },
    ] },

  "m_ins_voluntarios": { titulo:"The club's volunteers",
    contexto:"A group of volunteers asks for {PEDIDO_V}. Without them, many activities can't keep going.",
    variables:{ PEDIDO_V:["official recognition","a space of their own at the clubhouse","training for them"] },
    opciones:[
      { texto:"Grant it", sub:"You value their work", msg:"The volunteers felt valued." },
      { texto:"A thank-you dinner", sub:"A simple gesture", msg:"You held a thank-you dinner." },
      { texto:"Don't reply", sub:"No resources", msg:"Nobody answered. Some left." },
    ] },

  "m_ins_colegio": { titulo:"Agreement with a school",
    contexto:"A school proposes {CONVENIO}. It is good social work and a shop window for the youth teams.",
    variables:{ CONVENIO:["an agreement to coach its pupils","guided tours of the stadium","sports scholarships"] },
    opciones:[
      { texto:"Sign it", sub:"Social impact", msg:"The agreement was signed. The community valued it." },
      { texto:"A pilot scheme", sub:"You test first", msg:"They ran a pilot scheme." },
      { texto:"Decline", sub:"No capacity", msg:"You declined. The school looked for another club." },
    ] },

  "m_ins_mujeres": { titulo:"Women's football asks for support",
    contexto:"The women's team at {CLUB} asks for {APOYO_F}. It has been growing on every front.",
    variables:{ APOYO_F:["more pitch time","a full coaching staff","travel allowances"] },
    opciones:[
      { texto:"Give full support", sub:"Investment for the future", msg:"The women's team responded with results and crowds." },
      { texto:"Partial support", sub:"Something is something", msg:"You gave them part of what they asked for." },
      { texto:"Postpone the request", sub:"No resources", msg:"You postponed it. The public reaction was strong." },
    ] },

  "m_med_podcast": { titulo:"Club podcast",
    contexto:"A production company offers to make {PODCAST} about {CLUB}, with access to the officials included.",
    variables:{ PODCAST:["a weekly podcast","a historical audio series","a series of interviews"] },
    opciones:[
      { texto:"Accept", sub:"More presence", msg:"The podcast brought in listeners and goodwill." },
      { texto:"Set conditions", sub:"With editorial control", msg:"You set conditions and a format was agreed." },
      { texto:"Decline", sub:"You protect privacy", msg:"You declined. A shop window was lost." },
    ] },

  "m_med_rival": { titulo:"Remarks from the rival chairman",
    contexto:"The chairman of another club said that {DECLARACION}. The press is waiting for your reply.",
    variables:{ DECLARACION:["your club is a badly run business","his team is far above yours","you are going to be relegated"] },
    opciones:[
      { texto:"Respond firmly", sub:"Defend the club", msg:"Your reply was forceful and widely shared." },
      { texto:"Ignore it", sub:"Better not to argue", msg:"You didn't respond. The rival felt like the winner." },
      { texto:"Hit back with irony", sub:"You shine or you flop", ok:{ msg:"Your irony was the talk of the week." }, mal:{ msg:"The irony backfired and it was an embarrassment." } },
    ] },

  "m_med_fotografia": { titulo:"Official squad photo",
    contexto:"The official photo is coming up and there is {PROBLEMA_F}. The photographer can't be rescheduled.",
    variables:{ PROBLEMA_F:["an injured player who wants to be in it","a dispute over places in the photo","the new kit still not delivered"] },
    opciones:[
      { texto:"Take the photo anyway", sub:"You keep the date", msg:"The photo was taken despite the problem." },
      { texto:"Reschedule", sub:"More cost", msg:"You rescheduled. It came out better." },
      { texto:"Cancel the session", sub:"No photo", msg:"You cancelled. The press was left without an image." },
    ] },

  "m_hin_entradas": { titulo:"Sold-out tickets",
    contexto:"Tickets for {PARTIDO_E} sold out in minutes and there is {PROBLEMA_E}.",
    variables:{ PARTIDO_E:["the next derby","the cup match","a legend's farewell"],
                PROBLEMA_E:["touting at sky-high prices","complaints from members without a ticket","huge queues"] },
    opciones:[
      { texto:"Open an extra stand", sub:"More people, more risk", msg:"More space was opened up. The occasion was a full celebration." },
      { texto:"Crack down on touting", sub:"Order and transparency", msg:"You cracked down on touting and calmed the members." },
      { texto:"Leave everything as it is", sub:"No change", msg:"You did nothing. There were scenes at the gates." },
    ] },

  "m_hin_ninos": { titulo:"Free entry for kids",
    contexto:"A fan group proposes {PROPUESTA_N} to fill the ground with children and families.",
    variables:{ PROPUESTA_N:["free tickets for under-age fans","a family section","a day of kids' football schools at the ground"] },
    opciones:[
      { texto:"Do it", sub:"Investment for the future", msg:"The ground filled with families. A new generation of fans is born." },
      { texto:"Just a trial match", sub:"Prudence", msg:"They ran a trial and it went well." },
      { texto:"Drop it", sub:"No resources", msg:"You dropped it. It came to nothing." },
    ] },

  "m_hin_cantico": { titulo:"A controversial chant",
    contexto:"The stands sang {CANTICO} during the match. The league threatens to sanction the club.",
    variables:{ CANTICO:["a discriminatory chant","abuse aimed at the referee","a chant against the board"] },
    opciones:[
      { texto:"Condemn it publicly", sub:"A clear stance", msg:"You condemned the chant. Some fans were upset; the league appreciated it." },
      { texto:"Talk to the ultras' leaders", sub:"Dialogue", msg:"You spoke to the ultras. They promised to behave." },
      { texto:"Play it down", sub:"It was passion", msg:"You played it down. The league sanctioned the club." },
    ] },

});
