/* Modelos de eventos de eventos3.js, em português. */
EVENTOS_I18N.pt = Object.assign(EVENTOS_I18N.pt || {}, {

  "ins3_vice_traidor": { titulo:"Seu vice-presidente monta uma chapa própria",
    contexto:"{QUIEN} anda se reunindo com {GRUPO} e nos corredores se diz que ele quer a sua cadeira antes das próximas eleições.",
    variables:{ QUIEN:["O vice-presidente","O secretário-geral","O tesoureiro"], GRUPO:["dirigentes das torcidas","um empresário da região","ex-presidentes do clube"] },
    opciones:[
      { texto:"Afastá-lo da diretoria", sub:"Mão firme, mas faz barulho", msg:"Você o tirou da diretoria. Ficou clara a sua autoridade, e também um novo inimigo." },
      { texto:"Oferecer uma secretaria com mais poder", sub:"Você o compra, mas sai caro", msg:"Ele aceitou o cargo e baixou o tom. A tesouraria sentiu." },
      { texto:"Confrontá-lo na próxima assembleia", sub:"Tudo ou nada", ok:{ msg:"Você o deixou sem argumentos diante de todos e a assembleia o aplaudiu." }, mal:{ msg:"O confronto deu errado: você passou por um presidente inseguro." } },
    ] },

  "ins3_auditoria": { titulo:"Auditoria surpresa no clube",
    contexto:"Um órgão de controle anunciou uma auditoria sobre {AREA}. {CLIMA}.",
    variables:{ AREA:["as contas do último ano","os contratos com patrocinadores","as comissões por transferências"], CLIMA:["Os funcionários estão nervosos","A imprensa já pediu os papéis","Os sócios esperam explicações"] },
    opciones:[
      { texto:"Entregar tudo imediatamente", sub:"Transparência, custa tempo e dinheiro", msg:"Você entregou tudo dentro do prazo. A auditoria não encontrou nada grave." },
      { texto:"Pedir uma prorrogação", sub:"Você ganha tempo, levanta suspeitas", msg:"A prorrogação deu fôlego, mas a imprensa falou em «algo a esconder»." },
      { texto:"Contratar uma auditoria externa", sub:"Caro, pode te salvar", ok:{ msg:"O escritório organizou os papéis e a auditoria terminou sem sobressaltos." }, mal:{ msg:"O escritório achou irregularidades antigas e foi preciso explicá-las em público." } },
    ] },

  "med3_rumor_falso": { titulo:"Corre um boato falso sobre o clube",
    contexto:"Uma conta anônima espalhou que {RUMOR}. Nada disso é verdade, mas já circula pelos grupos de mensagens.",
    variables:{ RUMOR:["o clube venderia sua estrela para pagar uma dívida","o técnico pediria demissão esta semana","a arquibancada popular será fechada por falta de pagamento"] },
    opciones:[
      { texto:"Desmentir com um comunicado oficial", sub:"Você corta o boato, mas dá peso a ele", msg:"O comunicado freou o boato, embora alguns dissessem que «alguma coisa havia»." },
      { texto:"Deixar que se apague sozinho", sub:"Você poupa energia, o boato cresce", msg:"Você se calou e o boato pegou: por dias não se falou de outra coisa." },
      { texto:"Responder com humor nas redes", sub:"Pode viralizar bem ou mal", ok:{ msg:"Sua resposta com humor viralizou e o boato ficou ridículo." }, mal:{ msg:"A piada pegou mal e te acusaram de não levar o assunto a sério." } },
    ] },

  "dep3_carta_documento": { titulo:"Notificação extrajudicial de {JUGADOR}",
    contexto:"O advogado de {JUGADOR} ({JPOS}, nível {JRATING}) enviou uma notificação extrajudicial cobrando {RECLAMO}.",
    variables:{ RECLAMO:["prêmios atrasados","uma melhora de contrato prometida","o pagamento de direitos de imagem"] },
    opciones:[
      { texto:"Pagar o que ele cobra", sub:"O assunto se encerra, custa dinheiro", msg:"Você pagou e {JUGADOR} retirou a reclamação. O vestiário recebeu bem." },
      { texto:"Negociar um acordo", sub:"Leva tempo e tensão", msg:"Chegaram a um acordo intermediário: ninguém ficou totalmente satisfeito." },
      { texto:"Ir a juízo", sub:"Alto risco", ok:{ msg:"A justiça te deu razão e a diretoria saiu fortalecida." }, mal:{ msg:"Você perdeu a ação: pagou tudo com custas e {JUGADOR} ficou ressentido." } },
    ] },

  "dep3_representante": { titulo:"O empresário de {JUGADOR} joga em duas pontas",
    contexto:"O empresário de {JUGADOR} ({JPOS}) garante que {INTERES} o quer, mas ninguém viu uma proposta por escrito. {NOTA}.",
    variables:{ INTERES:["um grande do exterior","um clube da liga vizinha","um time milionário do Golfo"], NOTA:["Cheira a blefe, mas você não tem certeza","O que ele quer é melhorar o salário","O jogador parece desconfortável"] },
    opciones:[
      { texto:"Aumentar o salário", sub:"Se era blefe, você pagou a mais", msg:"Você aumentou o salário e {JUGADOR} ficou agradecido." },
      { texto:"Pedir uma proposta formal", sub:"Você testa o blefe", ok:{ msg:"Não havia proposta: o empresário ficou sem graça e ninguém te apressou de novo." }, mal:{ msg:"A proposta era real: {JUGADOR} ficou com vontade de sair e o vestiário se ressentiu." } },
      { texto:"Ouvir propostas", sub:"Se for real, entra dinheiro", msg:"Você ouviu propostas e concretizou a venda de {JUGADOR}." },
    ] },

  "hin3_donacion": { titulo:"Um sócio histórico quer fazer uma doação",
    contexto:"{SOCIO}, sócio há mais de quarenta anos, oferece uma doação ao clube com uma condição: {CONDICION}.",
    variables:{ SOCIO:["Don Aníbal","Dona Clara","O velho Ferrari"], CONDICION:["que uma arquibancada leve o seu nome","que o hino seja cantado antes de cada jogo","que o clube nunca venda o estádio"] },
    opciones:[
      { texto:"Aceitar a condição", sub:"Dinheiro e carinho, mas você fica de mãos atadas", msg:"Você aceitou. A doação chegou e o sócio chorou de emoção na assembleia." },
      { texto:"Agradecer sem condições", sub:"Você recebe menos, mas fica livre", msg:"Você agradeceu a gentileza e aceitou uma doação menor, sem condições." },
      { texto:"Negociar outra condição", sub:"Pode dar muito certo", ok:{ msg:"Chegaram a um acordo sobre outra condição: ambos ficaram contentes." }, mal:{ msg:"O sócio se ofendeu e retirou a oferta." } },
    ] },

});
