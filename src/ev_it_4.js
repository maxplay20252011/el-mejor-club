/* Eventi (eventos2.js e aggiunte) — italiano, parte 4: i modelli rimanenti */
EVENTOS_I18N.it = Object.assign(EVENTOS_I18N.it || {}, {

'dep_arbitraje_polemico': { titulo:'Un arbitraggio che brucia',
  contexto:'Dopo {FALLO}, l\'allenatore chiede che il club presenti un reclamo formale. {REACCION}.',
  variables:{ FALLO:['un rigore che non c\'era','un gol annullato senza spiegazioni','un\'espulsione dubbia'],
              REACCION:['Lo spogliatoio è furioso','La stampa lo ripropone in loop','I tifosi hanno già iniziato a prendere in giro'] },
  opciones:[
    { texto:'Presentare il reclamo', sub:'Rabbia istituzionale', msg:'Il reclamo è finito su tutti i media. Non cambia il risultato, ma il gruppo si è sentito sostenuto.' },
    { texto:'Abbassare i toni', sub:'Tieni buoni i rapporti con la lega', msg:'Hai scelto la cautela. La rosa ha pensato che non l\'avessi difesa.' },
    { texto:'Chiedere un incontro con la commissione arbitri', sub:'Può migliorare o peggiorare', ok:{ msg:'L\'incontro è servito: la partita successiva è stata arbitrata in modo equilibrato.' }, mal:{ msg:'L\'hanno preso come una pressione indebita e il clima con gli arbitri è peggiorato.' } },
  ] },

'dep_juvenil_debut': { titulo:'L\'esordio di un giovane',
  contexto:'L\'allenatore vuole dare una chance a {JUGADOR}, {JPOS} di {JEDAD} anni, {CONTEXTO_D}. Il ragazzo è teso.',
  variables:{ CONTEXTO_D:['in una partita chiave','contro un rivale diretto','da titolare in coppa'] },
  opciones:[
    { texto:'Che esordisca', sub:'Punti sul vivaio', msg:'{JUGADOR} ha esordito e ha risposto con personalità. La tribuna lo ha adottato subito.' },
    { texto:'Aspettare un momento migliore', sub:'Senza rischi', msg:'Lo hai tenuto per un\'altra occasione. Il giovane l\'ha vissuta come una porta chiusa.' },
    { texto:'Lasciarlo in panchina, a disposizione', sub:'Via di mezzo', ok:{ msg:'È entrato negli ultimi minuti e ha cambiato la partita.' }, mal:{ msg:'Non ha giocato e l\'allenatore è rimasto un po\' scocciato.' } },
  ] },

'dep_lesion_figura': { titulo:'La stella arriva al limite',
  contexto:'{JUGADOR} ({JPOS}, livello {JRATING}) si è infortunato {GRAVEDAD}. Lo staff medico dice che può giocare domenica, ma con un rischio.',
  variables:{ GRAVEDAD:['durante la settimana','nell\'ultimo allenamento','senza che nessuno se ne accorgesse'] },
  opciones:[
    { texto:'Schierarlo comunque', sub:'Tutto o niente', ok:{ msg:'{JUGADOR} ha giocato infiltrato e ha vinto la partita da solo.' }, mal:{ msg:'{JUGADOR} si è fatto più male: ha perso la partita e diverse giornate.' } },
    { texto:'Preservarlo', sub:'Perdi la partita, vinci la stagione', msg:'{JUGADOR} ha riposato. Si sono persi punti, ma tornerà in forma.' },
    { texto:'Portare un sostituto in fretta', sub:'Costa, ma hai una soluzione', msg:'Hai risolto con un acquisto d\'emergenza che ha fatto il suo dovere.' },
  ] },

'dep_tecnico_ultimatum': { titulo:'L\'allenatore pone un ultimatum',
  contexto:'L\'allenatore minaccia di andarsene se non ottiene {PEDIDO_T}. Ha l\'appoggio dello spogliatoio e delle tribune.',
  variables:{ PEDIDO_T:['due rinforzi entro fine mese','più potere decisionale','che un dirigente sia tenuto lontano dallo spogliatoio'] },
  opciones:[
    { texto:'Cedere a ciò che chiede', sub:'Lo tieni, costa', msg:'Gli hai dato ciò che voleva. L\'allenatore è rimasto e la rosa ha respirato.' },
    { texto:'Negoziare una via di mezzo', sub:'Qualcosa per ciascuno', msg:'Avete raggiunto un accordo a metà. Nessuno è del tutto soddisfatto.' },
    { texto:'Accettare che se ne vada', sub:'Affermi la tua autorità', msg:'Hai lasciato andare l\'allenatore. I dirigenti hanno applaudito, lo spogliatoio no.' },
  ] },

'dep_amistoso': { titulo:'Offerta per un\'amichevole internazionale',
  contexto:'Un club di {PAIS_A} si offre di venire a giocare un\'amichevole a {CLUB}: {OFERTA_A}.',
  variables:{ PAIS_A:['Europa','Brasile','Asia','Messico'],
              OFERTA_A:['pagano bene ma rovina il ritiro','è un onore ma non pagano nulla','è un\'ottima vetrina per i giovani'] },
  opciones:[
    { texto:'Accettare', sub:'Soldi e visibilità', msg:'L\'amichevole ha avuto una buona affluenza. La rosa è rimasta stanca.' },
    { texto:'Rifiutare', sub:'Concentrazione sul campionato', msg:'Hai rifiutato l\'offerta. L\'allenatore ha apprezzato il riposo.' },
    { texto:'Negoziare data e formato', sub:'Un\'opzione intermedia', msg:'Data e condizioni sono state aggiustate: va bene per tutti.' },
  ] },

'eco_sede_alquiler': { titulo:'Affittare la sede per eventi',
  contexto:'Un\'azienda vuole affittare {ESPACIO} di {CLUB} per {EVENTO_E}. Sono soldi freschi, ma vicini e soci hanno da dire.',
  variables:{ ESPACIO:['il salone principale','i campi ausiliari','il parcheggio'],
              EVENTO_E:['una fiera della tecnologia','un matrimonio enorme','delle giornate aziendali'] },
  opciones:[
    { texto:'Accettare l\'affitto', sub:'Entrata extra, un po\' di rumore', msg:'L\'affitto è stato un successo commerciale, con qualche lamentela minore.' },
    { texto:'Rifiutare', sub:'La sede è del club', msg:'Hai protetto l\'identità del club. La cassa se n\'è accorta.' },
    { texto:'Accettare con condizioni', sub:'Chiedi una parte dell\'incasso', ok:{ msg:'Hai ottenuto un buon accordo con una percentuale dell\'incasso.' }, mal:{ msg:'L\'azienda si è ritirata e sei rimasto senza evento e senza entrata.' } },
  ] },

'eco_sueldos_atrasados': { titulo:'Stipendi arretrati',
  contexto:'Il club deve {ATRASO} ai dipendenti. Il sindacato minaccia {MEDIDA}.',
  variables:{ ATRASO:['due mesi di stipendio','i premi dell\'ultimo trimestre','i contributi previdenziali'],
              MEDIDA:['uno sciopero','una denuncia pubblica','un\'assemblea davanti alla sede'] },
  opciones:[
    { texto:'Pagare subito', sub:'Il conflitto si disinnesca', msg:'Hai pagato tutto e il sindacato ha ritirato la protesta.' },
    { texto:'Piano di pagamento', sub:'Sollievo oggi, impegno domani', msg:'Avete concordato un piano di pagamento con interessi.' },
    { texto:'Reggere il conflitto', sub:'Proteggi la cassa', msg:'Hai retto. Lo sciopero ha danneggiato l\'immagine del club e la rosa.' },
  ] },

'eco_clausula_rescision': { titulo:'Clausola rescissoria',
  contexto:'Un club di {DESTINO_C} attiva la clausola di {JUGADOR}, {JPOS} di {JEDAD} anni, per una cifra che {MONTO_C}.',
  variables:{ DESTINO_C:['Messico','Europa','Medio Oriente','Brasile'],
              MONTO_C:['è ragionevole','è molto buona per la cassa','è bassa per il suo livello'] },
  opciones:[
    { texto:'Lasciarlo andare', sub:'La cassa respira', msg:'{JUGADOR} se n\'è andato. È entrata una fortuna, ma hai perso la tua stella.' },
    { texto:'Rinegoziare il contratto', sub:'Paghi per trattenerlo', msg:'Hai migliorato il contratto di {JUGADOR} ed è rimasto.' },
    { texto:'Chiedere più soldi all\'acquirente', sub:'Ambizioso', ok:{ msg:'L\'acquirente ha accettato di pagare di più. Un grande affare.' }, mal:{ msg:'L\'operazione è saltata e {JUGADOR} è rimasto rancoroso verso la gestione.' } },
  ] },

'eco_inundacion': { titulo:'Danni allo stadio',
  contexto:'Un temporale ha provocato {DANO}. Le riparazioni sono urgenti prima della prossima partita in casa.',
  variables:{ DANO:['infiltrazioni nello spogliatoio','il crollo di parte della tribuna coperta','un allagamento del campo'] },
  opciones:[
    { texto:'Riparare subito', sub:'Costoso ma immediato', msg:'Hanno sistemato tutto in tempo. Il club è in regola.' },
    { texto:'Riparazione parziale', sub:'Il minimo per giocare', msg:'Si è fatto il minimo. Restano dettagli in sospeso.' },
    { texto:'Chiamare i soci ad aiutare', sub:'Gesto comunitario', msg:'I soci si sono uniti come volontari e ne sono usciti rafforzati.' },
  ] },

'eco_tienda_online': { titulo:'Lanciare il negozio online del club',
  contexto:'Un\'azienda propone di creare il negozio online di {CLUB}: {PROPUESTA_T}.',
  variables:{ PROPUESTA_T:['con consegne in tutto il paese','con maglie personalizzate','con una collezione retrò'] },
  opciones:[
    { texto:'Farlo con l\'azienda', sub:'Investimento minore, entrata nuova', msg:'Il negozio online è partito bene e ha portato entrate.' },
    { texto:'Farlo con un team interno', sub:'Più controllo, più costi', msg:'Hanno creato il negozio con un team interno. Ci vuole più tempo, ma resta in casa.' },
    { texto:'Rimandare il progetto', sub:'Non è il momento', msg:'Hai rimandato il negozio. Altri club l\'hanno già fatto.' },
  ] },

'ins_denuncia_anonima': { titulo:'Denuncia anonima',
  contexto:'È arrivata una denuncia anonima su {TEMA_D}. Nessuno sa se sia vera, ma circola tra i soci.',
  variables:{ TEMA_D:['irregolarità in un contratto','spese ingiustificate','favoritismi verso un fornitore'] },
  opciones:[
    { texto:'Indagare a fondo', sub:'Trasparenza, anche se fa male', msg:'L\'indagine ha dissipato i dubbi e ha mostrato serietà.' },
    { texto:'Smentire pubblicamente', sub:'Difendi la gestione', msg:'Hai smentito tutto. Alcuni soci hanno ancora dei dubbi.' },
    { texto:'Ignorarla', sub:'Che si spenga da sola', msg:'Hai ignorato la denuncia ed è cresciuta come una palla di neve.' },
  ] },

'ins_reforma_estatuto': { titulo:'Riforma dello statuto',
  contexto:'Un gruppo di soci propone di riformare lo statuto per {REFORMA}. L\'opposizione si oppone con durezza.',
  variables:{ REFORMA:['limitare le rielezioni','consentire il voto digitale','creare un comitato etico'] },
  opciones:[
    { texto:'Sostenere la riforma', sub:'Modernizzi il club', msg:'La riforma è passata e il club ha guadagnato legittimità.' },
    { texto:'Bloccarla', sub:'Preservi lo status quo', msg:'L\'hai bloccata e l\'opposizione si è radicalizzata.' },
    { texto:'Proporre una versione moderata', sub:'La via di mezzo', ok:{ msg:'La versione moderata ha ottenuto consenso.' }, mal:{ msg:'La proposta non ha convinto nessuno.' } },
  ] },

'ins_viaje_dirigentes': { titulo:'Viaggio dei dirigenti',
  contexto:'È trapelato che un gruppo di dirigenti ha viaggiato {DESTINO_V} con fondi del club. I soci chiedono spiegazioni.',
  variables:{ DESTINO_V:['in Europa','negli Stati Uniti','in Qatar'] },
  opciones:[
    { texto:'Restituire i soldi e chiedere scusa', sub:'Gesto forte', msg:'Hai restituito i soldi. Il gesto ha calmato gli animi.' },
    { texto:'Giustificare il viaggio', sub:'Serviva a cercare sponsor', msg:'La giustificazione non ha convinto, ma nessuno ha approfondito.' },
    { texto:'Puntare il dito sull\'opposizione', sub:'Contrattacco', msg:'Hai accusato l\'opposizione di aver montato lo scandalo. La frattura si è approfondita.' },
  ] },

'ins_sede_inauguracion': { titulo:'Inaugurazione di un\'opera',
  contexto:'I lavori per {OBRA_I} sono finiti e il sindaco vuole tagliare il nastro. {OBSERVACION}.',
  variables:{ OBRA_I:['il nuovo bar','una tribuna rinnovata','la palestra delle giovanili'],
              OBSERVACION:['L\'opera è costata più del previsto','Ci sono vicini che non sono contenti','L\'opposizione dice che è stata inaugurata a metà'] },
  opciones:[
    { texto:'Fare una grande cerimonia', sub:'Visibilità', msg:'La cerimonia è stata un successo mediatico.' },
    { texto:'Inaugurare senza cerimonia', sub:'Austero', msg:'Hai inaugurato in silenzio. La sobrietà è stata notata.' },
    { texto:'Invitare i soci veterani', sub:'Riconoscimento', msg:'I soci veterani hanno tagliato il nastro. C\'erano le lacrime.' },
  ] },

'ins_tribunal_disciplina': { titulo:'Convocazione davanti al giudice sportivo',
  contexto:'{JUGADOR} è stato convocato per {INFRACCION}. Il giudice può applicare una sanzione pesante.',
  variables:{ INFRACCION:['un\'aggressione verbale all\'arbitro','una dichiarazione polemica','un gesto osceno alla tribuna rivale'] },
  opciones:[
    { texto:'Difenderlo con gli avvocati', sub:'Costa, lo proteggi', msg:'Sono riusciti a ridurre la sanzione. {JUGADOR} si è sentito sostenuto.' },
    { texto:'Lasciarlo solo', sub:'Sanzione completa', msg:'La sanzione è arrivata per intero. La rosa ha preso nota.' },
    { texto:'Multarlo internamente', sub:'Autorità del club', msg:'Gli hai dato una multa interna. Ha rimesso in ordine il gruppo.' },
  ] },

'med_entrevista_exclusiva': { titulo:'Intervista esclusiva',
  contexto:'{MEDIO} ti offre un\'intervista esclusiva di {DURACION}. È la tua occasione per raccontare la tua versione.',
  variables:{ MEDIO:['Il canale sportivo più visto','Un programma radiofonico storico','Un portale molto letto'],
              DURACION:['mezz\'ora','un\'ora in diretta','un lungo articolo'] },
  opciones:[
    { texto:'Accettare', sub:'Esposizione totale', msg:'Sei stato chiaro e fermo. L\'intervista ha avuto un\'eco positiva.' },
    { texto:'Accettare ed essere diretto', sub:'Puoi brillare o affondare', ok:{ msg:'Sei stato diretto e convincente. È rimasta come la migliore intervista dell\'anno.' }, mal:{ msg:'Ti sono sfuggite dichiarazioni che sono diventate virali.' } },
    { texto:'Rifiutare', sub:'Curi i tempi', msg:'Hai rifiutato l\'intervista. Il media l\'ha presa con freddezza.' },
  ] },

'med_filtracion': { titulo:'È trapelata una chat interna',
  contexto:'È trapelata una chat di dirigenti in cui si parla di {FILTRACION}. I social sono in fiamme.',
  variables:{ FILTRACION:['l\'allenatore e il suo futuro','un possibile acquisto','il budget della stagione'] },
  opciones:[
    { texto:'Chiedere scusa', sub:'Umiltà', msg:'Hai chiesto scusa. La questione si è raffreddata in fretta.' },
    { texto:'Indagare su chi ha fatto la soffiata', sub:'Mano dura', msg:'Hai aperto un\'indagine. La stampa l\'ha vista come una caccia alle streghe.' },
    { texto:'Minimizzare la questione', sub:'Era una chiacchierata privata', msg:'Hai minimizzato. I media sono andati avanti per giorni.' },
  ] },

'med_premio_dirigente': { titulo:'Premio per il miglior club dell\'anno',
  contexto:'{ORGANIZADOR} vuole premiare {CLUB} come {CATEGORIA}. Bisogna andare alla serata di gala.',
  variables:{ ORGANIZADOR:['Una rivista sportiva','Un canale via cavo','Un\'associazione di giornalisti'],
              CATEGORIA:['il club più innovativo','la migliore gestione','la rivelazione dell\'anno'] },
  opciones:[
    { texto:'Andare con la rosa', sub:'Brillare insieme ai giocatori', msg:'La serata è stata una festa. Il club ha portato a casa il premio.' },
    { texto:'Andare da solo', sub:'Più sobrio', msg:'Sei andato a ritirarlo da solo.' },
    { texto:'Non andare', sub:'Concentrazione sul campo', msg:'Non sei andato. Qualcuno l\'ha interpretato come arroganza.' },
  ] },

'med_documental_club': { titulo:'Documentario sul club',
  contexto:'Una piattaforma vuole girare un documentario su {CLUB}: {CONDICION_D}.',
  variables:{ CONDICION_D:['vogliono accesso totale allo spogliatoio','chiedono di intervistare i dirigenti','vogliono seguire i giovani tutto l\'anno'] },
  opciones:[
    { texto:'Dare accesso totale', sub:'Rischio e premio', msg:'Il documentario è stato un successo, anche se ha mostrato momenti intimi.' },
    { texto:'Accesso limitato', sub:'Prudenza', msg:'Hai lasciato girare ciò che hai voluto. È venuto bene.' },
    { texto:'Rifiutare', sub:'Prima la privacy', msg:'Hai protetto l\'intimità della rosa.' },
  ] },

'med_polemica_redes_jugador': { titulo:'Polemica sui social',
  contexto:'{JUGADOR} ha pubblicato {POSTEO} ed è scoppiato uno scandalo.',
  variables:{ POSTEO:['una storia alle 3 di notte','un commento sulla dirigenza','una foto a una festa'] },
  opciones:[
    { texto:'Sanzionarlo', sub:'Affermi l\'autorità', msg:'Hai sanzionato {JUGADOR}. Il gruppo si è rimesso in riga.' },
    { texto:'Parlargli in privato', sub:'Discrezione', msg:'Hai parlato in privato. La questione si è raffreddata.' },
    { texto:'Difenderlo in pubblico', sub:'Sostegno totale', msg:'Lo hai difeso. Lo spogliatoio ha apprezzato, la stampa no.' },
  ] },

'hin_caravana': { titulo:'Carovana all\'aeroporto',
  contexto:'I tifosi organizzano {EVENTO_H} e chiedono ai giocatori di unirsi.',
  variables:{ EVENTO_H:['una carovana d\'addio','una sventolata di bandiere prima del derby','una serenata davanti al club'] },
  opciones:[
    { texto:'Che i giocatori partecipino', sub:'Vicinanza', msg:'La rosa è uscita a salutare. La tribuna era commossa.' },
    { texto:'Mandare un messaggio di ringraziamento', sub:'Distanza prudente', msg:'Hai mandato un messaggio. È stato apprezzato.' },
    { texto:'Ignorarlo', sub:'Concentrazione sul lavoro', msg:'Non ti sei fatto vedere. Alcuni l\'hanno presa male.' },
  ] },

'hin_peña_ayuda': { titulo:'Un gruppo di tifosi chiede aiuto',
  contexto:'Il gruppo di tifosi di {BARRIO} chiede aiuto al club per {AYUDA}. È un quartiere pieno di passione.',
  variables:{ BARRIO:['la zona sud','un paese dell\'entroterra','il quartiere della fabbrica'],
              AYUDA:['sistemare la loro sede','viaggiare per una partita','allestire una mensa solidale'] },
  opciones:[
    { texto:'Aiutarli', sub:'Gesto solidale', msg:'Il gruppo ha ricevuto l\'aiuto con enorme gratitudine.' },
    { texto:'Un aiuto simbolico', sub:'Meglio di niente', msg:'Hai dato loro un aiuto simbolico.' },
    { texto:'Dire che non c\'è budget', sub:'Austerità', msg:'Hai detto loro di no. Sono sembrati rassegnati.' },
  ] },

'hin_clasico': { titulo:'Settimana di derby',
  contexto:'Arriva il derby. {SITUACION_C}. L\'intera città parla della partita.',
  variables:{ SITUACION_C:['La tensione è al massimo','I tifosi chiedono una partita da dentro o fuori','Il rivale arriva meglio'] },
  opciones:[
    { texto:'Motivare la rosa', sub:'Parlare loro della maglia', msg:'Il discorso ha acceso la rosa.' },
    { texto:'Sfidare il rivale sui media', sub:'Passione o rischio', ok:{ msg:'Le tue dichiarazioni hanno acceso il derby. La squadra ha risposto.' }, mal:{ msg:'Le tue dichiarazioni hanno scaldato il rivale e la partita è andata male.' } },
    { texto:'Abbassare la tensione', sub:'Prudenza', msg:'Hai chiesto calma. Il derby è stato equilibrato.' },
  ] },

'hin_asamblea_hinchas': { titulo:'I tifosi chiedono un incontro',
  contexto:'Un gruppo di tifosi reclama {RECLAMO_H}. Se non li ricevi, minacciano una protesta.',
  variables:{ RECLAMO_H:['biglietti migliori per i tifosi ospiti','una maggiore presenza dei soci nelle decisioni','che si giochino più partite nello stadio di casa'] },
  opciones:[
    { texto:'Riceverli', sub:'Dialogo aperto', msg:'L\'incontro è stato costruttivo. La protesta è stata ritirata.' },
    { texto:'Mandare un delegato', sub:'Poca presenza', msg:'Hai mandato un delegato. Sono rimasti con l\'amaro in bocca.' },
    { texto:'Ignorare la richiesta', sub:'Difendi l\'autorità', msg:'Non li hai ricevuti. La protesta è stata rumorosa.' },
  ] },

'hin_homenaje_idolo': { titulo:'Muore una bandiera del club',
  contexto:'È stata confermata la morte di {JUGADOR}, ex {JPOS} del club che ha lasciato il segno nei tifosi. I soci chiedono un omaggio.',
  opciones:[
    { texto:'Omaggio allo stadio', sub:'Minuto di silenzio e bandiere', msg:'L\'omaggio è stato commovente e ha unito tutta la città.' },
    { texto:'Un messaggio istituzionale', sub:'Semplice e sentito', msg:'È stato pubblicato un messaggio istituzionale.' },
    { texto:'Lasciare che lo facciano i soci', sub:'Senza protagonismo', msg:'I soci hanno organizzato qualcosa di proprio. Alcuni si aspettavano di più dal club.' },
  ] },

'cad_promesa_arco': { titulo:'Prometti un rinforzo all\'allenatore',
  contexto:'L\'allenatore ti chiede {PEDIDO_R} e vuole una parola: c\'è il rinforzo o no?',
  variables:{ PEDIDO_R:['un attaccante per il girone di ritorno','un difensore centrale d\'esperienza','un centrocampista creativo'] },
  opciones:[
    { texto:'Prometterlo', sub:'Parola data', msg:'Hai dato la tua parola all\'allenatore. Ora bisogna mantenerla.' },
    { texto:'Non promettere nulla', sub:'Proteggi la cassa', msg:'Non hai promesso nulla. L\'allenatore si è rassegnato, senza entusiasmo.' },
    { texto:'Dirgli che valuterai', sub:'Evasiva diplomatica', msg:'Lo hai lasciato con un «vedremo».' },
  ] },

'cad_promesa_cobra': { titulo:'L\'allenatore ti ricorda la promessa',
  contexto:'{MOMENTO_P}, l\'allenatore ti ferma nel corridoio: «Mi avevi detto che ci sarebbe stato un rinforzo».',
  variables:{ MOMENTO_P:['Dopo una sconfitta','Prima di una partita chiave','In piena conferenza stampa'] },
  opciones:[
    { texto:'Mantenere la parola e acquistare', sub:'Paghi ciò che hai promesso', msg:'Hai mantenuto la parola. La rosa l\'ha apprezzato molto.' },
    { texto:'Chiedere pazienza', sub:'Ancora una volta', msg:'Hai chiesto altro tempo. L\'allenatore ha smesso di crederti.' },
    { texto:'Riconoscere che non si può', sub:'Franchezza', msg:'Hai ammesso che non ci sono soldi. La tua parola ha perso peso, ma l\'onestà è stata apprezzata.' },
  ] },

'cad_obra_promesa': { titulo:'Prometti un\'opera ai soci',
  contexto:'In piena assemblea, qualcuno chiede {OBRA_P}. La sala attende la tua risposta.',
  variables:{ OBRA_P:['di illuminare il campo d\'allenamento','di rinnovare gli spogliatoi','di costruire una piscina'] },
  opciones:[
    { texto:'Impegnarti pubblicamente', sub:'Applausi oggi, debito domani', msg:'La sala ha applaudito in piedi. È rimasto a verbale.' },
    { texto:'Dire che si sta valutando', sub:'Prudenza', msg:'Hai detto che si sta valutando. Nessuno è uscito contento.' },
    { texto:'Rifiutare, con i numeri', sub:'Realismo', msg:'Hai mostrato i conti. Non ci sono stati applausi, ma c\'è stato rispetto.' },
  ] },

'cad_obra_cobra': { titulo:'È arrivata l\'ora dell\'opera',
  contexto:'{OBRA_Q}: i soci vogliono sapere a che punto siamo. C\'è un preventivo {COSTO_O}.',
  variables:{ OBRA_Q:['L\'opera che hai promesso','L\'impegno messo a verbale','La promessa dell\'assemblea'],
              COSTO_O:['molto più caro del previsto','esattamente come stimato','inferiore al previsto'] },
  opciones:[
    { texto:'Farla completa', sub:'Mantieni la parola', msg:'L\'opera è stata inaugurata. Hai mantenuto la parola.' },
    { texto:'Farla a tappe', sub:'A metà', msg:'È stata fatta la prima tappa. La seconda resta in sospeso.' },
    { texto:'Rimandarla ancora', sub:'Perdi credibilità', msg:'L\'hai rimandata. I soci hanno cominciato a parlare di «promesse vuote».' },
  ] },

'cad_tv_negociacion': { titulo:'Negozi un accordo televisivo',
  contexto:'Un canale offre {OFERTA_TV} per i diritti di {CLUB}. Ci sono clausole che nemmeno tu capisci fino in fondo.',
  variables:{ OFERTA_TV:['un contratto triennale','un\'esclusiva regionale','un pacchetto con partite a la carte'] },
  opciones:[
    { texto:'Firmare l\'accordo', sub:'Entrata sicura, lettere piccole', msg:'Hai firmato l\'accordo. I soldi sono arrivati presto.' },
    { texto:'Negoziare meglio', sub:'Più lento', msg:'Hai negoziato alcuni punti e chiuso qualcosa di meglio.' },
    { texto:'Rifiutarlo', sub:'Indipendenza', msg:'Hai rifiutato l\'accordo. Altri club l\'hanno accettato.' },
  ] },

'cad_tv_letra_chica': { titulo:'Le lettere piccole del canale',
  contexto:'Il canale invoca {CLAUSULA_TV}: ti chiede cambi di orario e {EXIGENCIA}.',
  variables:{ CLAUSULA_TV:['una clausola di esclusiva','il punto 14 del contratto','le lettere piccole dell\'allegato'],
              EXIGENCIA:['conferenze stampa obbligatorie','partite in orari scomodi','menzioni degli sponsor'] },
  opciones:[
    { texto:'Accettare i cambiamenti', sub:'Rispetti il contratto', msg:'Hai accettato le condizioni. La rosa ha sofferto gli orari.' },
    { texto:'Rinegoziare con gli avvocati', sub:'Costa, difendi il club', msg:'Gli avvocati hanno ottenuto una via d\'uscita ragionevole.' },
    { texto:'Puntare i piedi', sub:'Può andare bene o male', ok:{ msg:'Il canale ha ceduto. Sei passato per un negoziatore duro.' }, mal:{ msg:'Il canale ti ha fatto causa e hai pagato una multa.' } },
  ] },

'cad_denuncia_abierta': { titulo:'Apri un\'indagine interna',
  contexto:'Dopo le voci su {ASUNTO_I}, un gruppo di soci chiede un\'indagine.',
  variables:{ ASUNTO_I:['gli acquisti della sede','le trasferte della commissione','i contratti del negozio'] },
  opciones:[
    { texto:'Aprire l\'indagine', sub:'Trasparenza', msg:'L\'indagine è stata aperta. La sede è rimasta col fiato sospeso.' },
    { texto:'Chiedere un audit esterno', sub:'Più serio, più caro', msg:'Hai assunto revisori esterni. La stampa l\'ha apprezzato.' },
    { texto:'Chiudere la questione', sub:'Eviti lo scandalo', msg:'Hai chiuso la questione. Le voci continuano.' },
  ] },

'cad_denuncia_resultado': { titulo:'Risultati dell\'indagine',
  contexto:'L\'indagine conclude: {HALLAZGO}. Bisogna decidere cosa fare.',
  variables:{ HALLAZGO:['ci sono state irregolarità minori','non c\'è stato nulla di grave','sono stati rilevati errori amministrativi'] },
  opciones:[
    { texto:'Pubblicare il rapporto completo', sub:'Trasparenza totale', msg:'Hai pubblicato tutto. L\'onestà ha rafforzato la tua immagine.' },
    { texto:'Un riassunto esecutivo', sub:'Prudenza', msg:'Hai pubblicato un riassunto. Ci sono state critiche, ma si è calmato.' },
    { texto:'Metterlo in un cassetto', sub:'Rischio di fuga di notizie', msg:'Hai riposto il rapporto. Qualcuno l\'ha fatto trapelare.' },
  ] },

'cad_peña_ayuda': { titulo:'Prometti di stare con i tifosi',
  contexto:'Un gruppo di tifosi storico ti invita a {EVENTO_PE} e si aspetta che tu vada.',
  variables:{ EVENTO_PE:['il suo anniversario','una cena solidale','una sventolata di bandiere nel quartiere'] },
  opciones:[
    { texto:'Confermare la presenza', sub:'Impegno', msg:'Hai confermato. Il gruppo si è illuso.' },
    { texto:'Mandare un rappresentante', sub:'Distanza', msg:'Hai mandato un rappresentante.' },
    { texto:'Declinare con rispetto', sub:'Agenda piena', msg:'Hai declinato. Hanno capito, senza troppa grazia.' },
  ] },

'cad_peña_cobra': { titulo:'Il gruppo di tifosi ti aspetta',
  contexto:'È il giorno dell\'evento e {SITUACION_PE}. Il gruppo è pronto, con tanto di bandiere.',
  variables:{ SITUACION_PE:['hai una riunione che non puoi spostare','l\'allenatore ha bisogno di te al club','si sono accumulati impegni dell\'ultimo minuto'] },
  opciones:[
    { texto:'Andare comunque', sub:'Mantieni la parola', msg:'Sei andato. Il gruppo se lo ricorderà per sempre.' },
    { texto:'Andare per un po\'', sub:'Via di mezzo', msg:'Sei andato per un po\' e hai salutato tutti.' },
    { texto:'Mancare', sub:'Priorità', msg:'Sei mancato. Si è sentito come un tradimento.' },
  ] },

'm_dep_pretemp_viaje': { titulo:'Viaggio di preparazione',
  contexto:'L\'allenatore propone {DEST_P} per il ritiro precampionato. {COSTO_P}.',
  variables:{ DEST_P:['un tour nell\'entroterra','un campus in montagna','un viaggio all\'estero'],
              COSTO_P:['Costa caro ma unisce il gruppo','Il budget non basta per molto','I giocatori sono già entusiasti'] },
  opciones:[
    { texto:'Approvare il viaggio', sub:'Investimento nel gruppo', msg:'Il viaggio ha unito il gruppo e migliorato la preparazione.' },
    { texto:'Farlo in casa', sub:'Più economico, meno entusiasmo', msg:'Il ritiro si è fatto al club. Ha fatto il suo, senza brillare.' },
    { texto:'Dimezzarlo', sub:'Equilibrio', msg:'Hanno fatto una versione breve del piano.' },
  ] },

'm_dep_nutricion': { titulo:'Team di nutrizione e salute',
  contexto:'Lo staff medico chiede {RECURSO} per tutelare il rendimento e ridurre gli infortuni.',
  variables:{ RECURSO:['un nutrizionista a tempo pieno','attrezzature per il recupero','uno psicologo dello sport'] },
  opciones:[
    { texto:'Assumerlo', sub:'Cura della rosa', msg:'L\'investimento si è visto nel rendimento.' },
    { texto:'Chiedere un budget minore', sub:'Meglio di niente', msg:'Hai chiuso una versione ridotta.' },
    { texto:'Rimandarlo', sub:'Risparmio oggi', msg:'Lo hai rimandato. Lo staff medico te l\'ha ricordato a ogni infortunio.' },
  ] },

'm_dep_recambio': { titulo:'Offerta per un giovane',
  contexto:'Un club più grande offre {OFERTA_J} per {JUGADOR}, {JPOS} di {JEDAD} anni. L\'allenatore conta su di lui.',
  variables:{ OFERTA_J:['una cifra modesta subito','una percentuale della futura rivendita','un prestito con opzione'] },
  opciones:[
    { texto:'Venderlo', sub:'Soldi e meno rischio', msg:'{JUGADOR} se n\'è andato. Sono entrati soldi, ma l\'allenatore ha perso un tassello.' },
    { texto:'Trattenerlo', sub:'Punti sul futuro', msg:'Hai detto no all\'offerta. {JUGADOR} è rimasto motivato.' },
    { texto:'Chiedere di più', sub:'Può salire o saltare', ok:{ msg:'Hanno accettato di pagare di più. Grande affare.' }, mal:{ msg:'L\'operazione è saltata ed è rimasto un brutto clima.' } },
  ] },

'm_eco_seguro': { titulo:'Rinnovare le assicurazioni del club',
  contexto:'L\'assicuratore propone {POLIZA}. È una spesa fissa, ma evita brutte sorprese.',
  variables:{ POLIZA:['una polizza completa','una polizza solo per lo stadio','una polizza per i giocatori'] },
  opciones:[
    { texto:'Sottoscrivere quella completa', sub:'Copri tutto', msg:'Sei coperto contro gli imprevisti.' },
    { texto:'La minima', sub:'Copri l\'essenziale', msg:'Hai sottoscritto la polizza base.' },
    { texto:'Non assicurarsi', sub:'Ti affidi alla fortuna', msg:'Non hai sottoscritto nessuna assicurazione. Ora si prega.' },
  ] },

'm_eco_comedor': { titulo:'La mensa del club',
  contexto:'La mensa del club {PROBLEMA_C}. I dipendenti chiedono una soluzione.',
  variables:{ PROBLEMA_C:['è in perdita','ha chiuso per un\'ispezione','ha bisogno di un rinnovo urgente'] },
  opciones:[
    { texto:'Investire nel rinnovo', sub:'Costoso, necessario', msg:'Hai rinnovato la mensa. I soci la usano di più.' },
    { texto:'Esternalizzarla', sub:'Risparmio e meno controllo', msg:'L\'hai esternalizzata. È costata meno.' },
    { texto:'Chiuderla', sub:'Semplifichi', msg:'Hai chiuso la mensa. Alcuni soci l\'hanno rimpianta.' },
  ] },

'm_eco_derechos_imagen': { titulo:'Diritti d\'immagine',
  contexto:'{JUGADOR} chiede di rinegoziare i suoi diritti d\'immagine: vuole {PORCENTAJE}.',
  variables:{ PORCENTAJE:['il 30 per cento in più','un terzo di ciò che genera la sua maglia','una clausola di rivalutazione'] },
  opciones:[
    { texto:'Accettare', sub:'Contento, caro', msg:'{JUGADOR} ha firmato soddisfatto.' },
    { texto:'Controfferta', sub:'Trattativa dura', msg:'Hanno chiuso a metà strada.' },
    { texto:'Rifiutare', sub:'Mano ferma', msg:'{JUGADOR} se n\'è andato scontento.' },
  ] },

'm_ins_voluntarios': { titulo:'I volontari del club',
  contexto:'Un gruppo di volontari chiede {PEDIDO_V}. Senza di loro, molte attività non reggono.',
  variables:{ PEDIDO_V:['un riconoscimento ufficiale','uno spazio proprio nella sede','di essere formati'] },
  opciones:[
    { texto:'Concederlo', sub:'Valorizzi il loro lavoro', msg:'I volontari si sono sentiti valorizzati.' },
    { texto:'Una cena di ringraziamento', sub:'Gesto semplice', msg:'Hai organizzato una cena di ringraziamento.' },
    { texto:'Non rispondere', sub:'Senza risorse', msg:'Nessuno ha risposto. Alcuni se ne sono andati.' },
  ] },

'm_ins_colegio': { titulo:'Convenzione con una scuola',
  contexto:'Una scuola propone {CONVENIO}. È una buona opera sociale e una vetrina per le giovanili.',
  variables:{ CONVENIO:['una convenzione per allenare i suoi alunni','visite guidate allo stadio','borse di studio sportive'] },
  opciones:[
    { texto:'Firmarla', sub:'Impatto sociale', msg:'La convenzione è stata firmata. La comunità l\'ha apprezzata.' },
    { texto:'Un progetto pilota', sub:'Prima provi', msg:'Hanno fatto un progetto pilota.' },
    { texto:'Declinare', sub:'Nessuna capacità', msg:'Hai declinato. La scuola ha cercato un altro club.' },
  ] },

'm_ins_mujeres': { titulo:'Il calcio femminile chiede sostegno',
  contexto:'La squadra femminile di {CLUB} chiede {APOYO_F}. Sta crescendo su tutti i fronti.',
  variables:{ APOYO_F:['più orari di campo','uno staff tecnico completo','rimborsi per le trasferte'] },
  opciones:[
    { texto:'Dare tutto il sostegno', sub:'Investimento sul futuro', msg:'La squadra femminile ha risposto con risultati e pubblico.' },
    { texto:'Un sostegno parziale', sub:'Meglio di niente', msg:'Hai dato loro parte di ciò che chiedevano.' },
    { texto:'Rimandare la richiesta', sub:'Senza risorse', msg:'L\'hai rimandata. La reazione del pubblico è stata forte.' },
  ] },

'm_med_podcast': { titulo:'Podcast del club',
  contexto:'Una casa di produzione si offre di fare {PODCAST} su {CLUB}, con accesso ai dirigenti incluso.',
  variables:{ PODCAST:['un podcast settimanale','una serie audio storica','un ciclo di interviste'] },
  opciones:[
    { texto:'Accettare', sub:'Più presenza', msg:'Il podcast ha portato pubblico e simpatia.' },
    { texto:'Porre condizioni', sub:'Con controllo editoriale', msg:'Hai posto condizioni ed è stato concordato un formato.' },
    { texto:'Rifiutare', sub:'Proteggi l\'intimità', msg:'Hai rifiutato. Si è persa una vetrina.' },
  ] },

'm_med_rival': { titulo:'Dichiarazioni del presidente rivale',
  contexto:'Il presidente di un altro club ha detto che {DECLARACION}. La stampa attende la tua risposta.',
  variables:{ DECLARACION:['il tuo club è un\'azienda mal gestita','la sua squadra è molto più forte','retrocederai'] },
  opciones:[
    { texto:'Rispondere con fermezza', sub:'Difendere il club', msg:'La tua risposta è stata decisa e molto condivisa.' },
    { texto:'Ignorare', sub:'Meglio non discutere', msg:'Non hai risposto. Il rivale si è sentito vincitore.' },
    { texto:'Contrattaccare con ironia', sub:'Brilli o fallisci', ok:{ msg:'La tua ironia è stata la più commentata della settimana.' }, mal:{ msg:'L\'ironia è andata male ed è stata una figuraccia.' } },
  ] },

'm_med_fotografia': { titulo:'Foto ufficiale della rosa',
  contexto:'Si avvicina la foto ufficiale e c\'è {PROBLEMA_F}. Il fotografo non può spostare la data.',
  variables:{ PROBLEMA_F:['un giocatore infortunato che vuole esserci','un litigio per il posto nella foto','la nuova maglia che non è ancora arrivata'] },
  opciones:[
    { texto:'Fare la foto comunque', sub:'Rispetti la data', msg:'La foto è stata fatta nonostante il problema.' },
    { texto:'Riprogrammare', sub:'Più costo', msg:'Hai riprogrammato. È venuta meglio.' },
    { texto:'Annullare la sessione', sub:'Niente foto', msg:'Hai annullato. La stampa è rimasta senza immagine.' },
  ] },

'm_hin_entradas': { titulo:'Biglietti esauriti',
  contexto:'Per {PARTIDO_E} i biglietti sono finiti in pochi minuti e c\'è {PROBLEMA_E}.',
  variables:{ PARTIDO_E:['il prossimo derby','la partita di coppa','l\'addio di un idolo'],
              PROBLEMA_E:['bagarinaggio a prezzi altissimi','proteste dei soci senza biglietto','code gigantesche'] },
  opciones:[
    { texto:'Aprire un settore extra', sub:'Più gente, più rischio', msg:'È stato aperto più spazio. La festa è stata completa.' },
    { texto:'Controllare il bagarinaggio', sub:'Ordine e trasparenza', msg:'Hai controllato il bagarinaggio e calmato i soci.' },
    { texto:'Lasciare tutto com\'è', sub:'Nessun cambiamento', msg:'Non hai fatto nulla. Ci sono state scene ai cancelli.' },
  ] },

'm_hin_ninos': { titulo:'Ingresso gratis per i bambini',
  contexto:'Un\'associazione propone {PROPUESTA_N} per riempire lo stadio di bambini e famiglie.',
  variables:{ PROPUESTA_N:['biglietti gratis per i minori','un settore famiglie','una giornata di scuole calcio allo stadio'] },
  opciones:[
    { texto:'Farlo', sub:'Investimento sul futuro', msg:'Lo stadio si è riempito di famiglie. Nasce una generazione di tifosi.' },
    { texto:'Solo una partita di prova', sub:'Prudenza', msg:'Hanno fatto una prova ed è andata bene.' },
    { texto:'Scartarlo', sub:'Senza risorse', msg:'L\'hai scartato. È finito nel nulla.' },
  ] },

'm_hin_cantico': { titulo:'Un coro polemico',
  contexto:'La tribuna ha cantato {CANTICO} durante la partita. La lega minaccia di sanzionare il club.',
  variables:{ CANTICO:['un coro discriminatorio','insulti all\'arbitro','un coro contro la dirigenza'] },
  opciones:[
    { texto:'Condannarlo pubblicamente', sub:'Posizione chiara', msg:'Hai condannato il coro. Alcuni tifosi si sono offesi, la lega ha apprezzato.' },
    { texto:'Parlare con i capi degli ultras', sub:'Dialogo', msg:'Hai parlato con gli ultras. Hanno promesso di darsi una regolata.' },
    { texto:'Minimizzare', sub:'Era passione', msg:'Hai minimizzato. La lega ha sanzionato il club.' },
  ] },

});
