/* Modèles d’événements de eventos3.js, en français. */
EVENTOS_I18N.fr = Object.assign(EVENTOS_I18N.fr || {}, {

  "ins3_vice_traidor": { titulo:"Ton vice-président monte sa propre liste",
    contexto:"{QUIEN} rencontre {GRUPO} et, dans les couloirs, on dit qu’il veut ton fauteuil avant les prochaines élections.",
    variables:{ QUIEN:["Le vice-président","Le secrétaire général","Le trésorier"], GRUPO:["des responsables de groupes de supporters","un homme d’affaires de la région","d’anciens présidents du club"] },
    opciones:[
      { texto:"L’écarter du comité", sub:"Main de fer, mais ça fait du bruit", msg:"Tu l’as écarté du comité. Ton autorité est claire, et un nouvel ennemi aussi." },
      { texto:"Lui offrir un secrétariat avec plus de pouvoir", sub:"Tu l’achètes, mais ça coûte cher", msg:"Il a accepté le poste et baissé le ton. La trésorerie l’a senti." },
      { texto:"L’affronter à la prochaine assemblée", sub:"Quitte ou double", ok:{ msg:"Tu l’as laissé sans arguments devant tout le monde et l’assemblée t’a applaudi." }, mal:{ msg:"L’affrontement a mal tourné : tu es apparu comme un président peu sûr de lui." } },
    ] },

  "ins3_auditoria": { titulo:"Audit surprise au club",
    contexto:"Un organisme de contrôle a annoncé un audit portant sur {AREA}. {CLIMA}.",
    variables:{ AREA:["les comptes de l’an dernier","les contrats de sponsoring","les commissions de transfert"], CLIMA:["Le personnel est nerveux","La presse a déjà demandé les documents","Les membres attendent des explications"] },
    opciones:[
      { texto:"Tout remettre immédiatement", sub:"Transparence, coûte du temps et de l’argent", msg:"Tu as tout remis dans les temps. L’audit n’a rien trouvé de grave." },
      { texto:"Demander un délai", sub:"Tu gagnes du temps, tu éveilles les soupçons", msg:"Le délai t’a donné de l’air, mais la presse a parlé de « quelque chose à cacher »." },
      { texto:"Engager un cabinet comptable externe", sub:"Cher, peut te sauver", ok:{ msg:"Le cabinet a mis les documents en ordre et l’audit s’est terminé sans heurts." }, mal:{ msg:"Le cabinet a trouvé de vieilles irrégularités et il a fallu les expliquer en public." } },
    ] },

  "med3_rumor_falso": { titulo:"Une fausse rumeur circule sur le club",
    contexto:"Un compte anonyme a affirmé que {RUMOR}. Rien de cela n’est vrai, mais ça circule déjà dans les groupes de discussion.",
    variables:{ RUMOR:["le club vendrait sa vedette pour payer une dette","l’entraîneur démissionnerait cette semaine","la tribune populaire fermerait faute de paiements"] },
    opciones:[
      { texto:"Démentir par un communiqué officiel", sub:"Tu coupes la rumeur, mais tu lui donnes du poids", msg:"Le communiqué a freiné la rumeur, même si certains ont dit qu’« il y avait quelque chose »." },
      { texto:"La laisser s’éteindre toute seule", sub:"Tu économises ton énergie, la rumeur grossit", msg:"Tu t’es tu et la rumeur s’est installée : pendant des jours, on n’a parlé que de ça." },
      { texto:"Répondre avec humour sur les réseaux", sub:"Peut devenir viral en bien ou en mal", ok:{ msg:"Ta réponse pleine d’humour est devenue virale et la rumeur est tombée dans le ridicule." }, mal:{ msg:"La blague est mal passée et on t’a accusé de prendre le sujet à la légère." } },
    ] },

  "dep3_carta_documento": { titulo:"Mise en demeure de {JUGADOR}",
    contexto:"L’avocat de {JUGADOR} ({JPOS}, niveau {JRATING}) a envoyé une mise en demeure réclamant {RECLAMO}.",
    variables:{ RECLAMO:["des primes en retard","une amélioration de contrat promise","le paiement de droits à l’image"] },
    opciones:[
      { texto:"Payer ce qu’il réclame", sub:"L’affaire est close, ça coûte de l’argent", msg:"Tu as payé et {JUGADOR} a retiré sa demande. Le vestiaire l’a bien pris." },
      { texto:"Négocier un accord", sub:"Prend du temps et crée de la tension", msg:"Vous êtes arrivés à un accord intermédiaire : personne n’est tout à fait satisfait." },
      { texto:"Aller au procès", sub:"Risque élevé", ok:{ msg:"La justice t’a donné raison et la direction en sort renforcée." }, mal:{ msg:"Tu as perdu le procès : tu as tout payé avec les frais et {JUGADOR} est rancunier." } },
    ] },

  "dep3_representante": { titulo:"L’agent de {JUGADOR} joue sur deux tableaux",
    contexto:"L’agent de {JUGADOR} ({JPOS}) assure que {INTERES} le veut, mais personne n’a vu d’offre écrite. {NOTA}.",
    variables:{ INTERES:["un grand club étranger","un club du championnat voisin","un club richissime du Golfe"], NOTA:["Ça sent le bluff, mais tu n’en es pas sûr","Ce qu’il veut, c’est améliorer son salaire","Le joueur semble mal à l’aise"] },
    opciones:[
      { texto:"Augmenter son salaire", sub:"Si c’était un bluff, tu as trop payé", msg:"Tu as augmenté son salaire et {JUGADOR} s’est montré reconnaissant." },
      { texto:"Demander une offre officielle", sub:"Tu testes le bluff", ok:{ msg:"Il n’y avait pas d’offre : l’agent est resté penaud et personne ne t’a plus pressé." }, mal:{ msg:"L’offre était réelle : {JUGADOR} a envie de partir et le vestiaire en a souffert." } },
      { texto:"Écouter les offres", sub:"Si c’est réel, de l’argent rentre", msg:"Tu as écouté les offres et conclu la vente de {JUGADOR}." },
    ] },

  "hin3_donacion": { titulo:"Un membre historique veut faire un don",
    contexto:"{SOCIO}, membre depuis plus de quarante ans, offre un don au club à une condition : {CONDICION}.",
    variables:{ SOCIO:["Don Aníbal","Doña Clara","Le vieux Ferrari"], CONDICION:["qu’une tribune porte son nom","qu’on chante l’hymne avant chaque match","que le club ne vende jamais le stade"] },
    opciones:[
      { texto:"Accepter la condition", sub:"De l’argent et de l’affection, mais tu te lies les mains", msg:"Tu as accepté. Le don est arrivé et le membre a pleuré d’émotion à l’assemblée." },
      { texto:"Remercier sans condition", sub:"Tu reçois moins, mais tu restes libre", msg:"Tu as remercié pour sa gentillesse et accepté un don plus modeste, sans condition." },
      { texto:"Négocier une autre condition", sub:"Peut très bien se terminer", ok:{ msg:"Vous vous êtes mis d’accord sur une autre condition : tout le monde est content." }, mal:{ msg:"Le membre s’est vexé et a retiré son offre." } },
    ] },

});
