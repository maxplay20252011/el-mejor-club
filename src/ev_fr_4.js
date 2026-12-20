/* Événements (eventos2.js et ajouts) — français, partie 4 : les modèles restants */
EVENTOS_I18N.fr = Object.assign(EVENTOS_I18N.fr || {}, {

'dep_arbitraje_polemico': { titulo:'Un arbitrage qui brûle',
  contexto:'Après {FALLO}, l\'entraîneur demande que le club dépose une réclamation officielle. {REACCION}.',
  variables:{ FALLO:['un penalty qui n\'existait pas','un but refusé sans explication','une expulsion douteuse'],
              REACCION:['Le vestiaire est furieux','La presse le repasse en boucle','Les supporters ont déjà lancé les moqueries'] },
  opciones:[
    { texto:'Déposer la réclamation', sub:'Colère institutionnelle', msg:'La réclamation a fait le tour des médias. Elle ne change pas le résultat, mais le groupe s\'est senti soutenu.' },
    { texto:'Baisser le ton', sub:'Tu ménages la ligue', msg:'Tu as choisi la prudence. L\'effectif a pensé que tu ne l\'avais pas défendu.' },
    { texto:'Demander une réunion avec la commission des arbitres', sub:'Peut aider ou aggraver', ok:{ msg:'La réunion a servi : le match suivant a été arbitré de façon équilibrée.' }, mal:{ msg:'Ils l\'ont pris pour une pression indue et le climat avec les arbitres s\'est dégradé.' } },
  ] },

'dep_juvenil_debut': { titulo:'Les débuts d\'un jeune',
  contexto:'L\'entraîneur veut donner sa chance à {JUGADOR}, {JPOS} de {JEDAD} ans, {CONTEXTO_D}. Le gamin est impatient.',
  variables:{ CONTEXTO_D:['dans un match clé','face à un rival direct','comme titulaire en coupe'] },
  opciones:[
    { texto:'Qu\'il débute', sub:'Tu paries sur le centre de formation', msg:'{JUGADOR} a débuté et a répondu avec personnalité. La tribune l\'a adopté tout de suite.' },
    { texto:'Attendre un meilleur moment', sub:'Sans risque', msg:'Tu l\'as gardé pour une autre occasion. Le jeune l\'a vécu comme une porte fermée.' },
    { texto:'Le laisser sur la feuille de match, à disposition', sub:'Entre-deux', ok:{ msg:'Il est entré dans les dernières minutes et a changé le match.' }, mal:{ msg:'Il n\'a pas joué et l\'entraîneur est resté un peu contrarié.' } },
  ] },

'dep_lesion_figura': { titulo:'La star arrive juste',
  contexto:'{JUGADOR} ({JPOS}, niveau {JRATING}) s\'est blessé {GRAVEDAD}. Le staff médical dit qu\'il peut jouer dimanche, mais avec un risque.',
  variables:{ GRAVEDAD:['dans la semaine','à la dernière séance','sans que personne s\'en aperçoive'] },
  opciones:[
    { texto:'Le faire jouer quand même', sub:'Quitte ou double', ok:{ msg:'{JUGADOR} a joué infiltré et a gagné le match à lui seul.' }, mal:{ msg:'{JUGADOR} s\'est blessé plus gravement : il a perdu le match et plusieurs journées.' } },
    { texto:'Le ménager', sub:'On perd le match, on gagne la saison', msg:'{JUGADOR} s\'est reposé. Des points ont été perdus, mais il reviendra en pleine forme.' },
    { texto:'Faire venir un remplaçant en urgence', sub:'Ça coûte, mais tu as une solution', msg:'Tu as réglé ça avec une recrue d\'urgence qui a tenu son rôle.' },
  ] },

'dep_tecnico_ultimatum': { titulo:'L\'entraîneur pose un ultimatum',
  contexto:'L\'entraîneur menace de partir s\'il n\'obtient pas {PEDIDO_T}. Il a le soutien du vestiaire et des tribunes.',
  variables:{ PEDIDO_T:['deux renforts avant la fin du mois','plus de pouvoir de décision','qu\'un dirigeant soit tenu à l\'écart du vestiaire'] },
  opciones:[
    { texto:'Lui céder', sub:'Tu le gardes, ça coûte', msg:'Tu lui as donné satisfaction. L\'entraîneur est resté et l\'effectif a respiré.' },
    { texto:'Négocier un compromis', sub:'Un peu pour chacun', msg:'Vous avez trouvé un accord à moitié. Personne n\'est vraiment satisfait.' },
    { texto:'Accepter qu\'il parte', sub:'Tu affirmes ton autorité', msg:'Tu as laissé partir l\'entraîneur. Les dirigeants ont applaudi, le vestiaire non.' },
  ] },

'dep_amistoso': { titulo:'Offre de match amical international',
  contexto:'Un club de {PAIS_A} propose de venir jouer un match amical à {CLUB} : {OFERTA_A}.',
  variables:{ PAIS_A:['Europe','Brésil','Asie','Mexique'],
              OFERTA_A:['ils paient bien mais ça casse la préparation','c\'est un honneur mais ils ne paient rien','c\'est une belle vitrine pour les jeunes'] },
  opciones:[
    { texto:'Accepter', sub:'Argent et visibilité', msg:'Le match amical a attiré du monde. L\'effectif est resté fatigué.' },
    { texto:'Refuser', sub:'Priorité au championnat', msg:'Tu as refusé l\'offre. L\'entraîneur a apprécié le repos.' },
    { texto:'Négocier la date et le format', sub:'Une option intermédiaire', msg:'Date et conditions ont été ajustées : ça convient à tout le monde.' },
  ] },

'eco_sede_alquiler': { titulo:'Louer le siège pour des événements',
  contexto:'Une entreprise veut louer {ESPACIO} de {CLUB} pour {EVENTO_E}. C\'est de l\'argent frais, mais voisins et adhérents ont leur avis.',
  variables:{ ESPACIO:['la grande salle','les terrains annexes','le parking'],
              EVENTO_E:['un salon de la technologie','un mariage géant','des journées d\'entreprise'] },
  opciones:[
    { texto:'Accepter la location', sub:'Revenu en plus, un peu de bruit', msg:'La location a été un succès commercial, avec quelques plaintes mineures.' },
    { texto:'Refuser', sub:'Le siège appartient au club', msg:'Tu as protégé l\'identité du club. La caisse l\'a remarqué.' },
    { texto:'Accepter sous conditions', sub:'Tu demandes une part des recettes', ok:{ msg:'Tu as obtenu un bon accord avec un pourcentage des recettes.' }, mal:{ msg:'L\'entreprise s\'est retirée et tu n\'as ni l\'événement ni le revenu.' } },
  ] },

'eco_sueldos_atrasados': { titulo:'Salaires en retard',
  contexto:'Le club doit {ATRASO} aux employés. Le syndicat menace de {MEDIDA}.',
  variables:{ ATRASO:['deux mois de salaire','les primes du dernier trimestre','les charges sociales'],
              MEDIDA:['faire grève','porter plainte publiquement','tenir une assemblée devant le siège'] },
  opciones:[
    { texto:'Payer immédiatement', sub:'Le conflit est désamorcé', msg:'Tu as tout payé et le syndicat a levé le conflit.' },
    { texto:'Échéancier de paiement', sub:'Soulagement aujourd\'hui, engagement demain', msg:'Vous avez convenu d\'un échéancier avec intérêts.' },
    { texto:'Tenir face au conflit', sub:'Tu protèges la caisse', msg:'Tu as tenu. La grève a nui à l\'image du club et à l\'effectif.' },
  ] },

'eco_clausula_rescision': { titulo:'Clause libératoire',
  contexto:'Un club de {DESTINO_C} active la clause de {JUGADOR}, {JPOS} de {JEDAD} ans, pour un montant qui {MONTO_C}.',
  variables:{ DESTINO_C:['Mexique','Europe','Moyen-Orient','Brésil'],
              MONTO_C:['est raisonnable','est très bon pour la caisse','est bas pour son niveau'] },
  opciones:[
    { texto:'Le laisser partir', sub:'La caisse respire', msg:'{JUGADOR} est parti. Une fortune est rentrée, mais tu as perdu ta star.' },
    { texto:'Renégocier son contrat', sub:'Tu paies pour le retenir', msg:'Tu as amélioré le contrat de {JUGADOR} et il est resté.' },
    { texto:'Demander plus d\'argent à l\'acheteur', sub:'Ambitieux', ok:{ msg:'L\'acheteur a accepté de payer plus. Belle opération.' }, mal:{ msg:'L\'opération a capoté et {JUGADOR} en veut à la direction.' } },
  ] },

'eco_inundacion': { titulo:'Dégâts au stade',
  contexto:'Un orage a provoqué {DANO}. Les réparations sont urgentes avant le prochain match à domicile.',
  variables:{ DANO:['des infiltrations dans le vestiaire','l\'effondrement d\'une partie de la tribune couverte','une inondation sur la pelouse'] },
  opciones:[
    { texto:'Réparer tout de suite', sub:'Cher mais immédiat', msg:'Tout a été réparé à temps. Le club est en règle.' },
    { texto:'Réparation partielle', sub:'Le minimum pour jouer', msg:'On a fait le minimum. Il reste des détails en suspens.' },
    { texto:'Appeler les adhérents à l\'aide', sub:'Geste communautaire', msg:'Les adhérents se sont mobilisés bénévolement et en sont sortis renforcés.' },
  ] },

'eco_tienda_online': { titulo:'Lancer la boutique en ligne du club',
  contexto:'Une entreprise propose de monter la boutique en ligne de {CLUB} : {PROPUESTA_T}.',
  variables:{ PROPUESTA_T:['avec des livraisons dans tout le pays','avec des maillots personnalisés','avec une collection rétro'] },
  opciones:[
    { texto:'La faire avec l\'entreprise', sub:'Petit investissement, nouveau revenu', msg:'La boutique en ligne a bien démarré et a rapporté des revenus.' },
    { texto:'La faire avec une équipe interne', sub:'Plus de contrôle, plus de coût', msg:'Ils ont monté la boutique en interne. Ça prend plus de temps, mais ça reste à la maison.' },
    { texto:'Reporter le projet', sub:'Ce n\'est pas le moment', msg:'Tu as reporté la boutique. D\'autres clubs l\'ont déjà fait.' },
  ] },

'ins_denuncia_anonima': { titulo:'Dénonciation anonyme',
  contexto:'Une dénonciation anonyme est arrivée au sujet de {TEMA_D}. Personne ne sait si elle est vraie, mais elle circule parmi les adhérents.',
  variables:{ TEMA_D:['des irrégularités dans un contrat','des dépenses injustifiées','du favoritisme envers un fournisseur'] },
  opciones:[
    { texto:'Enquêter à fond', sub:'Transparence, même si ça fait mal', msg:'L\'enquête a dissipé les doutes et montré ton sérieux.' },
    { texto:'Démentir publiquement', sub:'Tu défends ta gestion', msg:'Tu as tout démenti. Certains adhérents gardent un doute.' },
    { texto:'L\'ignorer', sub:'Qu\'elle s\'éteigne d\'elle-même', msg:'Tu as ignoré la dénonciation et elle a pris de l\'ampleur.' },
  ] },

'ins_reforma_estatuto': { titulo:'Réforme des statuts',
  contexto:'Un groupe d\'adhérents propose de réformer les statuts pour {REFORMA}. L\'opposition s\'y oppose durement.',
  variables:{ REFORMA:['limiter les réélections','permettre le vote numérique','créer un comité d\'éthique'] },
  opciones:[
    { texto:'Soutenir la réforme', sub:'Tu modernises le club', msg:'La réforme est passée et le club a gagné en légitimité.' },
    { texto:'La bloquer', sub:'Tu préserves le statu quo', msg:'Tu l\'as bloquée et l\'opposition s\'est radicalisée.' },
    { texto:'Proposer une version modérée', sub:'La voie du milieu', ok:{ msg:'La version modérée a fait consensus.' }, mal:{ msg:'La proposition n\'a convaincu personne.' } },
  ] },

'ins_viaje_dirigentes': { titulo:'Voyage de dirigeants',
  contexto:'Il a fuité qu\'un groupe de dirigeants s\'est rendu {DESTINO_V} avec l\'argent du club. Les adhérents exigent des explications.',
  variables:{ DESTINO_V:['en Europe','aux États-Unis','au Qatar'] },
  opciones:[
    { texto:'Rembourser et présenter des excuses', sub:'Geste fort', msg:'Tu as remboursé l\'argent. Le geste a calmé les esprits.' },
    { texto:'Justifier le voyage', sub:'C\'était pour chercher des sponsors', msg:'La justification n\'a pas convaincu, mais personne n\'a creusé.' },
    { texto:'Désigner l\'opposition', sub:'Contre-attaque', msg:'Tu as accusé l\'opposition d\'avoir monté le scandale. Le fossé s\'est creusé.' },
  ] },

'ins_sede_inauguracion': { titulo:'Inauguration d\'un ouvrage',
  contexto:'{OBRA_I} est terminée et le maire veut couper le ruban. {OBSERVACION}.',
  variables:{ OBRA_I:['La nouvelle buvette','Une tribune rénovée','La salle de sport des catégories de jeunes'],
              OBSERVACION:['Ça a coûté plus cher que prévu','Des voisins ne sont pas contents','L\'opposition dit que c\'est inauguré à moitié'] },
  opciones:[
    { texto:'Faire une grande cérémonie', sub:'Visibilité', msg:'La cérémonie a été un succès médiatique.' },
    { texto:'Inaugurer sans cérémonie', sub:'Austère', msg:'Tu as inauguré en silence. La sobriété a été remarquée.' },
    { texto:'Inviter les adhérents les plus anciens', sub:'Reconnaissance', msg:'Les adhérents anciens ont coupé le ruban. Il y a eu des larmes.' },
  ] },

'ins_tribunal_disciplina': { titulo:'Convocation devant la commission de discipline',
  contexto:'{JUGADOR} est convoqué pour {INFRACCION}. La commission peut infliger une lourde sanction.',
  variables:{ INFRACCION:['une agression verbale envers l\'arbitre','une déclaration polémique','un geste obscène envers la tribune adverse'] },
  opciones:[
    { texto:'Le défendre avec des avocats', sub:'Ça coûte, mais tu le protèges', msg:'Ils ont réussi à réduire la sanction. {JUGADOR} s\'est senti soutenu.' },
    { texto:'Le laisser seul', sub:'Sanction complète', msg:'La sanction est tombée en entier. L\'effectif en a pris note.' },
    { texto:'Lui infliger une amende interne', sub:'Autorité du club', msg:'Tu lui as infligé une amende interne. Ça a remis le groupe en ordre.' },
  ] },

'med_entrevista_exclusiva': { titulo:'Entretien exclusif',
  contexto:'{MEDIO} te propose un entretien exclusif de {DURACION}. C\'est l\'occasion de donner ta version.',
  variables:{ MEDIO:['La chaîne sportive la plus regardée','Une émission de radio historique','Un site très lu'],
              DURACION:['une demi-heure','une heure en direct','un long papier'] },
  opciones:[
    { texto:'Accepter', sub:'Exposition totale', msg:'Tu as été clair et ferme. L\'entretien a eu un écho positif.' },
    { texto:'Accepter et parler franchement', sub:'Tu peux briller ou couler', ok:{ msg:'Tu as été franc et convaincant. Ce fut le meilleur entretien de l\'année.' }, mal:{ msg:'Des déclarations t\'ont échappé et sont devenues virales.' } },
    { texto:'Refuser', sub:'Tu gères ton calendrier', msg:'Tu as refusé l\'entretien. Le média l\'a pris froidement.' },
  ] },

'med_filtracion': { titulo:'Une conversation interne a fuité',
  contexto:'Une conversation entre dirigeants où l\'on parle de {FILTRACION} a fuité. Les réseaux s\'enflamment.',
  variables:{ FILTRACION:['l\'entraîneur et son avenir','une possible recrue','le budget de la saison'] },
  opciones:[
    { texto:'Présenter des excuses', sub:'Humilité', msg:'Tu as présenté des excuses. Le sujet est vite retombé.' },
    { texto:'Enquêter sur l\'auteur de la fuite', sub:'Main de fer', msg:'Tu as ouvert une enquête. La presse y a vu une chasse aux sorcières.' },
    { texto:'Minimiser l\'affaire', sub:'C\'était une discussion privée', msg:'Tu as minimisé. Les médias ont gardé le sujet pendant des jours.' },
  ] },

'med_premio_dirigente': { titulo:'Prix du meilleur club de l\'année',
  contexto:'{ORGANIZADOR} veut récompenser {CLUB} comme {CATEGORIA}. Il faut aller à la cérémonie.',
  variables:{ ORGANIZADOR:['Un magazine sportif','Une chaîne du câble','Une fédération de journalistes'],
              CATEGORIA:['le club le plus innovant','la meilleure gestion','la révélation de l\'année'] },
  opciones:[
    { texto:'Y aller avec l\'effectif', sub:'Briller avec les joueurs', msg:'La cérémonie a été une fête. Le club a remporté le prix.' },
    { texto:'Y aller seul', sub:'Plus sobre', msg:'Tu es allé le recevoir tout seul.' },
    { texto:'Ne pas y aller', sub:'Priorité au sportif', msg:'Tu n\'y es pas allé. Certains y ont vu de l\'arrogance.' },
  ] },

'med_documental_club': { titulo:'Documentaire sur le club',
  contexto:'Une plateforme veut tourner un documentaire sur {CLUB} : {CONDICION_D}.',
  variables:{ CONDICION_D:['ils veulent un accès total au vestiaire','ils demandent à interviewer les dirigeants','ils veulent suivre les jeunes toute l\'année'] },
  opciones:[
    { texto:'Donner un accès total', sub:'Risque et récompense', msg:'Le documentaire a été un succès, même s\'il a montré des moments intimes.' },
    { texto:'Accès limité', sub:'Prudence', msg:'Tu as laissé filmer ce que tu voulais. Le résultat est correct.' },
    { texto:'Refuser', sub:'La vie privée d\'abord', msg:'Tu as protégé l\'intimité de l\'effectif.' },
  ] },

'med_polemica_redes_jugador': { titulo:'Polémique sur les réseaux',
  contexto:'{JUGADOR} a publié {POSTEO} et un scandale a éclaté.',
  variables:{ POSTEO:['une story à 3 heures du matin','un commentaire sur la direction','une photo en soirée'] },
  opciones:[
    { texto:'Le sanctionner', sub:'Tu affirmes ton autorité', msg:'Tu as sanctionné {JUGADOR}. Le groupe s\'est remis en ordre.' },
    { texto:'Lui parler en privé', sub:'Discrétion', msg:'Tu as parlé en privé. L\'affaire est retombée.' },
    { texto:'Le défendre en public', sub:'Soutien total', msg:'Tu l\'as défendu. Le vestiaire t\'en a su gré, la presse non.' },
  ] },

'hin_caravana': { titulo:'Caravane à l\'aéroport',
  contexto:'Les supporters organisent {EVENTO_H} et demandent aux joueurs de s\'y joindre.',
  variables:{ EVENTO_H:['une caravane d\'adieu','un rassemblement de drapeaux avant le derby','une sérénade devant la porte du club'] },
  opciones:[
    { texto:'Que les joueurs y participent', sub:'Proximité', msg:'L\'effectif est sorti saluer. La tribune était émue.' },
    { texto:'Envoyer un message de remerciement', sub:'Une distance prudente', msg:'Tu as envoyé un message. Il a été apprécié.' },
    { texto:'L\'ignorer', sub:'Priorité au travail', msg:'Tu ne t\'es pas manifesté. Certains l\'ont mal pris.' },
  ] },

'hin_peña_ayuda': { titulo:'Un groupe de supporters demande de l\'aide',
  contexto:'Le groupe de supporters de {BARRIO} demande l\'aide du club pour {AYUDA}. C\'est un quartier plein de passion.',
  variables:{ BARRIO:['la zone sud','un village de l\'intérieur','le quartier de l\'usine'],
              AYUDA:['réparer leur local','se déplacer pour un match','monter une cantine solidaire'] },
  opciones:[
    { texto:'Les aider', sub:'Geste solidaire', msg:'Le groupe a reçu l\'aide avec une immense gratitude.' },
    { texto:'Une aide symbolique', sub:'C\'est toujours ça', msg:'Tu leur as donné une aide symbolique.' },
    { texto:'Dire qu\'il n\'y a pas de budget', sub:'Austérité', msg:'Tu leur as dit non. Ils ont paru résignés.' },
  ] },

'hin_clasico': { titulo:'Semaine de derby',
  contexto:'Le derby approche. {SITUACION_C}. Toute la ville parle du match.',
  variables:{ SITUACION_C:['La tension est à son comble','Les supporters veulent un match à quitte ou double','Le rival arrive en meilleure forme'] },
  opciones:[
    { texto:'Motiver l\'effectif', sub:'Leur parler du maillot', msg:'Le discours a enflammé l\'effectif.' },
    { texto:'Défier le rival dans les médias', sub:'Passion ou risque', ok:{ msg:'Tes déclarations ont enflammé le derby. L\'équipe a répondu.' }, mal:{ msg:'Tes déclarations ont énervé le rival et le match a mal tourné.' } },
    { texto:'Faire baisser la tension', sub:'Prudence', msg:'Tu as demandé le calme. Le derby a été équilibré.' },
  ] },

'hin_asamblea_hinchas': { titulo:'Les supporters demandent une réunion',
  contexto:'Un groupe de supporters réclame {RECLAMO_H}. Si tu ne les reçois pas, ils menacent de manifester.',
  variables:{ RECLAMO_H:['de meilleures places pour les supporters visiteurs','une plus grande présence des adhérents dans les décisions','que davantage de matchs se jouent dans le stade du club'] },
  opciones:[
    { texto:'Les recevoir', sub:'Dialogue ouvert', msg:'La réunion a été constructive. La manifestation a été levée.' },
    { texto:'Envoyer un délégué', sub:'Peu de présence', msg:'Tu as envoyé un délégué. Ils sont restés sur leur faim.' },
    { texto:'Ignorer la revendication', sub:'Tu protèges ton autorité', msg:'Tu ne les as pas reçus. La manifestation a été bruyante.' },
  ] },

'hin_homenaje_idolo': { titulo:'Un monument du club s\'éteint',
  contexto:'La mort de {JUGADOR}, ancien {JPOS} du club qui a marqué les supporters, est confirmée. Les adhérents demandent un hommage.',
  opciones:[
    { texto:'Hommage au stade', sub:'Minute de silence et drapeaux', msg:'L\'hommage a été émouvant et a uni toute la ville.' },
    { texto:'Un message institutionnel', sub:'Simple et sincère', msg:'Un message institutionnel a été publié.' },
    { texto:'Laisser les adhérents le faire', sub:'Sans protagonisme', msg:'Les adhérents ont organisé quelque chose eux-mêmes. Certains attendaient plus du club.' },
  ] },

'cad_promesa_arco': { titulo:'Tu promets un renfort à l\'entraîneur',
  contexto:'L\'entraîneur te demande {PEDIDO_R} et veut une parole : y a-t-il un renfort, oui ou non ?',
  variables:{ PEDIDO_R:['un attaquant pour la seconde moitié de saison','un défenseur central d\'expérience','un milieu créatif'] },
  opciones:[
    { texto:'Le promettre', sub:'Parole donnée', msg:'Tu as donné ta parole à l\'entraîneur. Maintenant il faut tenir.' },
    { texto:'Ne rien promettre', sub:'Tu protèges la caisse', msg:'Tu n\'as rien promis. L\'entraîneur s\'est résigné, sans enthousiasme.' },
    { texto:'Lui dire que tu étudies la question', sub:'Esquive diplomatique', msg:'Tu l\'as laissé avec un « on verra ».' },
  ] },

'cad_promesa_cobra': { titulo:'L\'entraîneur te rappelle ta promesse',
  contexto:'{MOMENTO_P}, l\'entraîneur t\'arrête dans le couloir : « Tu m\'avais dit qu\'il y aurait un renfort ».',
  variables:{ MOMENTO_P:['Après une défaite','Avant un match clé','En pleine conférence de presse'] },
  opciones:[
    { texto:'Tenir parole et recruter', sub:'Tu paies ce que tu as promis', msg:'Tu as tenu parole. L\'effectif l\'a beaucoup apprécié.' },
    { texto:'Demander de la patience', sub:'Encore une fois', msg:'Tu as demandé plus de temps. L\'entraîneur a cessé de te croire.' },
    { texto:'Reconnaître que c\'est impossible', sub:'Franchise', msg:'Tu as admis qu\'il n\'y avait pas d\'argent. Ta parole a perdu du poids, mais ton honnêteté a été saluée.' },
  ] },

'cad_obra_promesa': { titulo:'Tu promets un chantier aux adhérents',
  contexto:'En pleine assemblée, quelqu\'un demande {OBRA_P}. La salle attend ta réponse.',
  variables:{ OBRA_P:['d\'éclairer le terrain d\'entraînement','de rénover les vestiaires','de construire une piscine'] },
  opciones:[
    { texto:'T\'engager publiquement', sub:'Applaudissements aujourd\'hui, dette demain', msg:'La salle a applaudi debout. C\'est consigné au procès-verbal.' },
    { texto:'Dire que c\'est à l\'étude', sub:'Prudence', msg:'Tu as dit que c\'était à l\'étude. Personne n\'est reparti content.' },
    { texto:'Refuser, chiffres à l\'appui', sub:'Réalisme', msg:'Tu as montré les comptes. Pas d\'applaudissements, mais du respect.' },
  ] },

'cad_obra_cobra': { titulo:'L\'heure du chantier est venue',
  contexto:'Les adhérents s\'interrogent sur {OBRA_Q}. Le budget est {COSTO_O}.',
  variables:{ OBRA_Q:['le chantier que tu as promis','l\'engagement du procès-verbal','la promesse de l\'assemblée'],
              COSTO_O:['bien plus élevé que prévu','exactement celui estimé','inférieur à ce qui était attendu'] },
  opciones:[
    { texto:'Le faire en entier', sub:'Tu tiens parole', msg:'Le chantier a été inauguré. Tu as tenu parole.' },
    { texto:'Le faire par étapes', sub:'À moitié', msg:'La première étape a été faite. La seconde reste en suspens.' },
    { texto:'Le repousser encore', sub:'Tu perds en crédibilité', msg:'Tu l\'as repoussé. Les adhérents ont commencé à parler de « promesses en l\'air ».' },
  ] },

'cad_tv_negociacion': { titulo:'Tu négocies un accord télévisé',
  contexto:'Une chaîne propose {OFERTA_TV} pour les droits de {CLUB}. Il y a des clauses que même toi ne comprends pas tout à fait.',
  variables:{ OFERTA_TV:['un contrat de trois ans','une exclusivité régionale','un forfait de matchs à la carte'] },
  opciones:[
    { texto:'Signer l\'accord', sub:'Revenu sûr, petits caractères', msg:'Tu as signé l\'accord. L\'argent est vite arrivé.' },
    { texto:'Négocier mieux', sub:'Plus lent', msg:'Tu as négocié quelques points et conclu un peu mieux.' },
    { texto:'Le refuser', sub:'Indépendance', msg:'Tu as refusé l\'accord. D\'autres clubs l\'ont accepté.' },
  ] },

'cad_tv_letra_chica': { titulo:'Les petits caractères de la chaîne',
  contexto:'La chaîne invoque {CLAUSULA_TV} : elle exige des changements d\'horaires et {EXIGENCIA}.',
  variables:{ CLAUSULA_TV:['une clause d\'exclusivité','le point 14 du contrat','les petits caractères de l\'annexe'],
              EXIGENCIA:['des conférences de presse obligatoires','des matchs à des horaires gênants','des mentions de sponsors'] },
  opciones:[
    { texto:'Accepter les changements', sub:'Tu respectes le contrat', msg:'Tu as accepté les conditions. L\'effectif a souffert des horaires.' },
    { texto:'Renégocier avec des avocats', sub:'Ça coûte, tu défends le club', msg:'Les avocats ont obtenu une sortie raisonnable.' },
    { texto:'Camper sur tes positions', sub:'Peut bien ou mal tourner', ok:{ msg:'La chaîne a cédé. Tu es passé pour un négociateur coriace.' }, mal:{ msg:'La chaîne t\'a poursuivi et tu as payé une amende.' } },
  ] },

'cad_denuncia_abierta': { titulo:'Tu ouvres une enquête interne',
  contexto:'Après des rumeurs sur {ASUNTO_I}, un groupe d\'adhérents demande une enquête.',
  variables:{ ASUNTO_I:['les achats du siège','les frais de déplacement de la commission','les contrats de la boutique'] },
  opciones:[
    { texto:'Ouvrir l\'enquête', sub:'Transparence', msg:'L\'enquête a été ouverte. Le siège est en suspens.' },
    { texto:'Demander un audit externe', sub:'Plus sérieux, plus cher', msg:'Tu as engagé des auditeurs externes. La presse l\'a salué.' },
    { texto:'Clore le sujet', sub:'Tu évites le scandale', msg:'Tu as clos le sujet. Les rumeurs continuent.' },
  ] },

'cad_denuncia_resultado': { titulo:'Résultats de l\'enquête',
  contexto:'L\'enquête conclut : {HALLAZGO}. Il faut décider quoi faire.',
  variables:{ HALLAZGO:['il y a eu des irrégularités mineures','il n\'y a rien eu de grave','des erreurs administratives ont été détectées'] },
  opciones:[
    { texto:'Publier le rapport complet', sub:'Transparence totale', msg:'Tu as tout publié. L\'honnêteté a renforcé ton image.' },
    { texto:'Un résumé exécutif', sub:'Prudence', msg:'Tu as publié un résumé. Il y a eu des critiques, mais ça s\'est calmé.' },
    { texto:'Le ranger dans un tiroir', sub:'Risque de fuite', msg:'Tu as rangé le rapport. Quelqu\'un l\'a fait fuiter.' },
  ] },

'cad_peña_ayuda': { titulo:'Tu promets d\'être avec les supporters',
  contexto:'Un groupe de supporters traditionnel t\'invite à {EVENTO_PE} et attend que tu viennes.',
  variables:{ EVENTO_PE:['son anniversaire','un dîner solidaire','un rassemblement de drapeaux dans le quartier'] },
  opciones:[
    { texto:'Confirmer ta présence', sub:'Engagement', msg:'Tu as confirmé. Le groupe s\'est réjoui.' },
    { texto:'Envoyer un représentant', sub:'Distance', msg:'Tu as envoyé un représentant.' },
    { texto:'Décliner avec respect', sub:'Agenda chargé', msg:'Tu as décliné. Ils ont compris, sans grande grâce.' },
  ] },

'cad_peña_cobra': { titulo:'Le groupe de supporters t\'attend',
  contexto:'C\'est le jour de l\'événement et {SITUACION_PE}. Le groupe est prêt, drapeaux compris.',
  variables:{ SITUACION_PE:['tu as une réunion que tu ne peux pas déplacer','l\'entraîneur a besoin de toi au club','les engagements de dernière minute s\'accumulent'] },
  opciones:[
    { texto:'Y aller quand même', sub:'Tu tiens parole', msg:'Tu y es allé. Le groupe s\'en souviendra toujours.' },
    { texto:'Y passer un moment', sub:'Entre-deux', msg:'Tu y es allé un moment et tu as salué tout le monde.' },
    { texto:'Manquer à l\'appel', sub:'Priorités', msg:'Tu n\'y es pas allé. Ça a ressemblé à une trahison.' },
  ] },

'm_dep_pretemp_viaje': { titulo:'Voyage de préparation',
  contexto:'L\'entraîneur propose {DEST_P} pour la préparation d\'avant-saison. {COSTO_P}.',
  variables:{ DEST_P:['une tournée dans l\'intérieur du pays','un stage à la montagne','un voyage à l\'étranger'],
              COSTO_P:['Ça coûte cher mais ça soude le groupe','Le budget ne permet pas grand-chose','Les joueurs sont déjà enthousiastes'] },
  opciones:[
    { texto:'Approuver le voyage', sub:'Investissement dans le groupe', msg:'Le voyage a soudé le groupe et amélioré la préparation.' },
    { texto:'Le faire sur place', sub:'Moins cher, moins d\'enthousiasme', msg:'La préparation s\'est faite au club. Elle a fait le travail, sans éclat.' },
    { texto:'Le réduire de moitié', sub:'Équilibre', msg:'Ils ont fait une version courte du plan.' },
  ] },

'm_dep_nutricion': { titulo:'Équipe de nutrition et de santé',
  contexto:'Le staff médical demande {RECURSO} pour préserver les performances et réduire les blessures.',
  variables:{ RECURSO:['un nutritionniste à plein temps','du matériel de récupération','un psychologue du sport'] },
  opciones:[
    { texto:'Le recruter', sub:'Soin de l\'effectif', msg:'L\'investissement s\'est vu dans les performances.' },
    { texto:'Demander un budget plus petit', sub:'C\'est toujours ça', msg:'Tu as conclu une version réduite.' },
    { texto:'Le reporter', sub:'Économie aujourd\'hui', msg:'Tu l\'as reporté. Le staff médical te l\'a rappelé à chaque blessure.' },
  ] },

'm_dep_recambio': { titulo:'Offre pour un jeune',
  contexto:'Un plus grand club offre {OFERTA_J} pour {JUGADOR}, {JPOS} de {JEDAD} ans. L\'entraîneur compte sur lui.',
  variables:{ OFERTA_J:['une somme modeste tout de suite','un pourcentage de la revente future','un prêt avec option d\'achat'] },
  opciones:[
    { texto:'Le vendre', sub:'Argent et moins de risque', msg:'{JUGADOR} est parti. De l\'argent est rentré, mais l\'entraîneur a perdu une pièce.' },
    { texto:'Le retenir', sub:'Tu paries sur l\'avenir', msg:'Tu as dit non à l\'offre. {JUGADOR} est resté motivé.' },
    { texto:'Demander plus', sub:'Ça peut monter ou capoter', ok:{ msg:'Ils ont accepté de payer plus. Belle affaire.' }, mal:{ msg:'L\'opération a capoté et il en reste un mauvais climat.' } },
  ] },

'm_eco_seguro': { titulo:'Renouveler les assurances du club',
  contexto:'L\'assureur propose {POLIZA}. C\'est une dépense fixe, mais elle évite de plus gros ennuis.',
  variables:{ POLIZA:['une police tous risques','une police pour le stade seulement','une police pour les joueurs'] },
  opciones:[
    { texto:'Prendre la police complète', sub:'Tu couvres tout', msg:'Te voilà couvert face aux imprévus.' },
    { texto:'La minimale', sub:'Tu couvres l\'essentiel', msg:'Tu as souscrit la police de base.' },
    { texto:'Ne pas s\'assurer', sub:'Tu comptes sur la chance', msg:'Tu n\'as pas pris d\'assurance. Tu pries.' },
  ] },

'm_eco_comedor': { titulo:'La cantine du club',
  contexto:'La cantine du club {PROBLEMA_C}. Les employés réclament une solution.',
  variables:{ PROBLEMA_C:['perd de l\'argent','a fermé après une inspection','a besoin d\'une rénovation urgente'] },
  opciones:[
    { texto:'Investir dans une rénovation', sub:'Coûteux, nécessaire', msg:'Tu as rénové la cantine. Les adhérents l\'utilisent davantage.' },
    { texto:'La sous-traiter', sub:'Économie et moins de contrôle', msg:'Tu l\'as sous-traitée. Ça revient moins cher.' },
    { texto:'La fermer', sub:'Tu simplifies', msg:'Tu as fermé la cantine. Certains adhérents l\'ont regretté.' },
  ] },

'm_eco_derechos_imagen': { titulo:'Droits à l\'image',
  contexto:'{JUGADOR} demande de renégocier ses droits à l\'image : il veut {PORCENTAJE}.',
  variables:{ PORCENTAJE:['30 pour cent de plus','un tiers de ce que génère son maillot','une clause de revalorisation'] },
  opciones:[
    { texto:'Accepter', sub:'Content, cher', msg:'{JUGADOR} a signé, satisfait.' },
    { texto:'Contre-proposition', sub:'Négociation dure', msg:'Vous avez trouvé un point d\'équilibre.' },
    { texto:'Refuser', sub:'Main ferme', msg:'{JUGADOR} est parti contrarié.' },
  ] },

'm_ins_voluntarios': { titulo:'Les bénévoles du club',
  contexto:'Un groupe de bénévoles demande {PEDIDO_V}. Sans eux, beaucoup d\'activités ne tiennent pas.',
  variables:{ PEDIDO_V:['une reconnaissance officielle','un espace à eux au siège','d\'être formés'] },
  opciones:[
    { texto:'Accorder', sub:'Tu valorises leur travail', msg:'Les bénévoles se sont sentis valorisés.' },
    { texto:'Un dîner de remerciement', sub:'Geste simple', msg:'Tu as organisé un dîner de remerciement.' },
    { texto:'Ne pas répondre', sub:'Sans ressources', msg:'Personne n\'a répondu. Certains sont partis.' },
  ] },

'm_ins_colegio': { titulo:'Convention avec une école',
  contexto:'Une école propose {CONVENIO}. C\'est une belle action sociale et une vitrine pour les jeunes.',
  variables:{ CONVENIO:['une convention pour entraîner ses élèves','des visites guidées du stade','des bourses sportives'] },
  opciones:[
    { texto:'La signer', sub:'Impact social', msg:'La convention a été signée. La communauté l\'a appréciée.' },
    { texto:'Un projet pilote', sub:'Tu testes d\'abord', msg:'Ils ont mené un projet pilote.' },
    { texto:'Décliner', sub:'Pas la capacité', msg:'Tu as décliné. L\'école a cherché un autre club.' },
  ] },

'm_ins_mujeres': { titulo:'Le football féminin demande du soutien',
  contexto:'L\'équipe féminine de {CLUB} demande {APOYO_F}. Elle progresse sur tous les fronts.',
  variables:{ APOYO_F:['plus de créneaux de terrain','un staff technique complet','des frais de déplacement'] },
  opciones:[
    { texto:'Donner tout le soutien', sub:'Investissement d\'avenir', msg:'L\'équipe féminine a répondu avec des résultats et du public.' },
    { texto:'Un soutien partiel', sub:'C\'est toujours ça', msg:'Tu leur as donné une partie de ce qu\'elles demandaient.' },
    { texto:'Reporter la demande', sub:'Sans ressources', msg:'Tu l\'as reportée. La réaction du public a été forte.' },
  ] },

'm_med_podcast': { titulo:'Podcast du club',
  contexto:'Une société de production propose de faire {PODCAST} sur {CLUB}, accès aux dirigeants compris.',
  variables:{ PODCAST:['un podcast hebdomadaire','une série audio historique','un cycle d\'entretiens'] },
  opciones:[
    { texto:'Accepter', sub:'Plus de présence', msg:'Le podcast a apporté de l\'audience et de la sympathie.' },
    { texto:'Poser des conditions', sub:'Avec contrôle éditorial', msg:'Tu as posé des conditions et un format a été convenu.' },
    { texto:'Refuser', sub:'Tu protèges l\'intimité', msg:'Tu as refusé. Une vitrine a été perdue.' },
  ] },

'm_med_rival': { titulo:'Déclarations du président rival',
  contexto:'Le président d\'un autre club a dit que {DECLARACION}. La presse attend ta réponse.',
  variables:{ DECLARACION:['ton club est une entreprise mal gérée','son équipe est très au-dessus','tu vas être relégué'] },
  opciones:[
    { texto:'Répondre avec fermeté', sub:'Défendre le club', msg:'Ta réponse a été percutante et très partagée.' },
    { texto:'Ignorer', sub:'Mieux vaut ne pas polémiquer', msg:'Tu n\'as pas répondu. Le rival s\'est senti vainqueur.' },
    { texto:'Contre-attaquer avec ironie', sub:'Tu brilles ou tu échoues', ok:{ msg:'Ton ironie a été la plus commentée de la semaine.' }, mal:{ msg:'L\'ironie a mal tourné et c\'était la honte.' } },
  ] },

'm_med_fotografia': { titulo:'Photo officielle de l\'effectif',
  contexto:'La photo officielle approche et il y a {PROBLEMA_F}. Le photographe ne peut pas reporter.',
  variables:{ PROBLEMA_F:['un joueur blessé qui veut y figurer','un conflit à propos de la place sur la photo','le nouveau maillot qui n\'est toujours pas arrivé'] },
  opciones:[
    { texto:'Faire la photo quand même', sub:'Tu tiens la date', msg:'La photo a été faite malgré le problème.' },
    { texto:'Reprogrammer', sub:'Plus de coût', msg:'Tu as reprogrammé. Elle est mieux sortie.' },
    { texto:'Annuler la séance', sub:'Pas de photo', msg:'Tu as annulé. La presse s\'est retrouvée sans image.' },
  ] },

'm_hin_entradas': { titulo:'Billets épuisés',
  contexto:'Pour {PARTIDO_E}, les billets sont partis en quelques minutes et il y a {PROBLEMA_E}.',
  variables:{ PARTIDO_E:['le prochain derby','le match de coupe','l\'adieu d\'une idole'],
              PROBLEMA_E:['de la revente à des prix exorbitants','des plaintes d\'adhérents sans billet','des files gigantesques'] },
  opciones:[
    { texto:'Ouvrir une tribune supplémentaire', sub:'Plus de monde, plus de risque', msg:'Plus de places ont été ouvertes. La fête a été complète.' },
    { texto:'Contrôler la revente', sub:'Ordre et transparence', msg:'Tu as contrôlé la revente et calmé les adhérents.' },
    { texto:'Laisser les choses en l\'état', sub:'Aucun changement', msg:'Tu n\'as rien fait. Il y a eu des scènes aux portes.' },
  ] },

'm_hin_ninos': { titulo:'Entrée gratuite pour les enfants',
  contexto:'Une association propose {PROPUESTA_N} pour remplir le stade d\'enfants et de familles.',
  variables:{ PROPUESTA_N:['des billets gratuits pour les mineurs','une tribune familiale','une journée d\'écoles de foot au stade'] },
  opciones:[
    { texto:'Le faire', sub:'Investissement d\'avenir', msg:'Le stade s\'est rempli de familles. Une génération de supporters naît.' },
    { texto:'Un seul match d\'essai', sub:'Prudence', msg:'Ils ont fait un essai et c\'est bien passé.' },
    { texto:'L\'écarter', sub:'Sans ressources', msg:'Tu l\'as écarté. Ça n\'a rien donné.' },
  ] },

'm_hin_cantico': { titulo:'Un chant polémique',
  contexto:'La tribune a entonné {CANTICO} pendant le match. La ligue menace de sanctionner le club.',
  variables:{ CANTICO:['un chant discriminatoire','des insultes à l\'arbitre','un chant contre la direction'] },
  opciones:[
    { texto:'Le condamner publiquement', sub:'Position claire', msg:'Tu as condamné le chant. Certains supporters se sont froissés, la ligue l\'a apprécié.' },
    { texto:'Parler aux leaders des ultras', sub:'Dialogue', msg:'Tu as parlé aux ultras. Ils ont promis de se tenir.' },
    { texto:'Minimiser', sub:'C\'était de la passion', msg:'Tu as minimisé. La ligue a sanctionné le club.' },
  ] },

});
