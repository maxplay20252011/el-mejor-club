/* Eventos (eventos2.js e acréscimos) — português do Brasil, parte 4: as plantillas restantes */
EVENTOS_I18N.pt = Object.assign(EVENTOS_I18N.pt || {}, {

'dep_arbitraje_polemico': { titulo:'Uma arbitragem que queima',
  contexto:'Depois de {FALLO}, o técnico pede que o clube apresente uma reclamação formal. {REACCION}.',
  variables:{ FALLO:['um pênalti que não existiu','um gol anulado sem explicação','uma expulsão duvidosa'],
              REACCION:['O vestiário está indignado','A imprensa repete o lance sem parar','A torcida já começou a zoação'] },
  opciones:[
    { texto:'Apresentar a reclamação', sub:'Raiva institucional', msg:'A reclamação saiu em todos os veículos. Não muda o resultado, mas o grupo se sentiu respaldado.' },
    { texto:'Baixar o tom', sub:'Você cuida da relação com a liga', msg:'Você escolheu a cautela. O elenco achou que você não o defendeu.' },
    { texto:'Pedir uma reunião com a comissão de arbitragem', sub:'Pode melhorar ou piorar', ok:{ msg:'A reunião funcionou: o jogo seguinte teve uma arbitragem equilibrada.' }, mal:{ msg:'Entenderam como pressão indevida e o clima com os árbitros piorou.' } },
  ] },

'dep_juvenil_debut': { titulo:'Estreia de um jovem',
  contexto:'O técnico quer dar uma chance a {JUGADOR}, {JPOS} de {JEDAD} anos, {CONTEXTO_D}. O garoto está ansioso.',
  variables:{ CONTEXTO_D:['num jogo decisivo','contra um rival direto','como titular na copa'] },
  opciones:[
    { texto:'Que estreie', sub:'Você aposta nas categorias de base', msg:'{JUGADOR} estreou e respondeu com personalidade. A arquibancada o adotou na hora.' },
    { texto:'Esperar um momento melhor', sub:'Sem riscos', msg:'Você o guardou para outra ocasião. O jovem sentiu como uma porta fechada.' },
    { texto:'Deixá-lo no banco, à disposição', sub:'Meio-termo', ok:{ msg:'Entrou nos minutos finais e mudou o jogo.' }, mal:{ msg:'Não jogou e o técnico ficou um pouco chateado.' } },
  ] },

'dep_lesion_figura': { titulo:'A estrela chega no limite',
  contexto:'{JUGADOR} ({JPOS}, nível {JRATING}) se lesionou {GRAVEDAD}. O departamento médico diz que ele pode jogar no domingo, mas com risco.',
  variables:{ GRAVEDAD:['durante a semana','no último treino','sem que ninguém percebesse'] },
  opciones:[
    { texto:'Escalá-lo mesmo assim', sub:'Tudo ou nada', ok:{ msg:'{JUGADOR} jogou infiltrado e ganhou a partida sozinho.' }, mal:{ msg:'{JUGADOR} se lesionou pior: perdeu o jogo e várias rodadas.' } },
    { texto:'Poupá-lo', sub:'Perde o jogo, ganha a temporada', msg:'{JUGADOR} descansou. Perderam-se pontos, mas ele volta inteiro.' },
    { texto:'Trazer um substituto às pressas', sub:'Custa dinheiro, aparece uma alternativa', msg:'Você resolveu com uma contratação de emergência que cumpriu.' },
  ] },

'dep_tecnico_ultimatum': { titulo:'O técnico dá um ultimato',
  contexto:'O técnico ameaça ir embora se não conseguir {PEDIDO_T}. Ele tem o apoio do vestiário e das arquibancadas.',
  variables:{ PEDIDO_T:['dois reforços antes do fim do mês','mais poder de decisão','que um dirigente seja afastado do vestiário'] },
  opciones:[
    { texto:'Ceder ao que ele pede', sub:'Você o mantém, custa caro', msg:'Você fez a vontade dele. O técnico ficou e o elenco respirou.' },
    { texto:'Negociar um meio-termo', sub:'Algo para cada lado', msg:'Chegaram a um acordo pela metade. Ninguém ficou totalmente satisfeito.' },
    { texto:'Aceitar que ele saia', sub:'Você impõe autoridade', msg:'Você deixou o técnico ir. A diretoria aplaudiu, o vestiário não.' },
  ] },

'dep_amistoso': { titulo:'Proposta de amistoso internacional',
  contexto:'Um clube de {PAIS_A} se oferece para jogar um amistoso em {CLUB}: {OFERTA_A}.',
  variables:{ PAIS_A:['Europa','Brasil','Ásia','México'],
              OFERTA_A:['pagam bem, mas atrapalha a pré-temporada','é uma honra, mas não pagam nada','é uma grande vitrine para os jovens'] },
  opciones:[
    { texto:'Aceitar', sub:'Dinheiro e visibilidade', msg:'O amistoso teve boa presença de público. O elenco ficou cansado.' },
    { texto:'Recusar', sub:'Foco na liga', msg:'Você recusou a proposta. O técnico agradeceu o descanso.' },
    { texto:'Negociar data e formato', sub:'Uma opção intermediária', msg:'Ajustaram data e condições: ficou bom para todos.' },
  ] },

'eco_sede_alquiler': { titulo:'Alugar a sede para eventos',
  contexto:'Uma empresa quer alugar {ESPACIO} de {CLUB} para {EVENTO_E}. É dinheiro novo, mas há vizinhos e sócios com opinião.',
  variables:{ ESPACIO:['o salão principal','os campos auxiliares','o estacionamento'],
              EVENTO_E:['uma feira de tecnologia','um casamento enorme','um encontro corporativo'] },
  opciones:[
    { texto:'Aceitar o aluguel', sub:'Receita extra, um pouco de barulho', msg:'O aluguel foi um sucesso comercial, com algumas queixas leves.' },
    { texto:'Recusar', sub:'A sede é do clube', msg:'Você protegeu a identidade do clube. O caixa percebeu.' },
    { texto:'Aceitar com condições', sub:'Você pede uma parte da renda', ok:{ msg:'Você fechou um bom acordo com porcentagem da renda.' }, mal:{ msg:'A empresa desistiu e você ficou sem o evento e sem a receita.' } },
  ] },

'eco_sueldos_atrasados': { titulo:'Salários atrasados',
  contexto:'O clube deve {ATRASO} aos funcionários. O sindicato ameaça com {MEDIDA}.',
  variables:{ ATRASO:['dois meses de salário','os prêmios do último trimestre','os encargos sociais'],
              MEDIDA:['uma greve','uma denúncia pública','uma assembleia em frente à sede'] },
  opciones:[
    { texto:'Pagar imediatamente', sub:'O conflito se desarma', msg:'Você pagou tudo e o sindicato encerrou o conflito.' },
    { texto:'Plano de pagamento', sub:'Alívio hoje, compromisso amanhã', msg:'Combinaram um plano de pagamento com juros.' },
    { texto:'Aguentar o conflito', sub:'Você protege o caixa', msg:'Você aguentou. A greve afetou a imagem do clube e o elenco.' },
  ] },

'eco_clausula_rescision': { titulo:'Cláusula de rescisão',
  contexto:'Um clube de {DESTINO_C} ativa a cláusula de {JUGADOR}, {JPOS} de {JEDAD} anos, por um valor que {MONTO_C}.',
  variables:{ DESTINO_C:['México','Europa','Oriente Médio','Brasil'],
              MONTO_C:['é razoável','é muito bom para o caixa','é baixo para o nível dele'] },
  opciones:[
    { texto:'Deixá-lo ir', sub:'O caixa respira', msg:'{JUGADOR} foi embora. Entrou uma fortuna, mas você perdeu a sua estrela.' },
    { texto:'Renegociar o contrato', sub:'Você paga para retê-lo', msg:'Você melhorou o contrato de {JUGADOR} e ele ficou.' },
    { texto:'Pedir mais dinheiro ao comprador', sub:'Ambicioso', ok:{ msg:'O comprador aceitou pagar mais. Foi uma grande operação.' }, mal:{ msg:'A negociação caiu e {JUGADOR} ficou ressentido com a gestão.' } },
  ] },

'eco_inundacion': { titulo:'Danos no estádio',
  contexto:'Uma tempestade provocou {DANO}. Os reparos são urgentes antes do próximo jogo em casa.',
  variables:{ DANO:['infiltrações no vestiário','a queda de parte da arquibancada coberta','um alagamento no gramado'] },
  opciones:[
    { texto:'Reparar já', sub:'Caro, mas imediato', msg:'Consertaram tudo a tempo. O clube ficou em dia.' },
    { texto:'Reparo parcial', sub:'O mínimo para jogar', msg:'Fez-se o mínimo. Ficam detalhes pendentes.' },
    { texto:'Chamar os sócios para ajudar', sub:'Gesto comunitário', msg:'Os sócios se juntaram como voluntários e saíram fortalecidos.' },
  ] },

'eco_tienda_online': { titulo:'Lançar a loja online do clube',
  contexto:'Uma empresa propõe montar a loja online de {CLUB}: {PROPUESTA_T}.',
  variables:{ PROPUESTA_T:['com entregas em todo o país','com camisas personalizadas','com uma coleção retrô'] },
  opciones:[
    { texto:'Fazer com a empresa', sub:'Investimento menor, receita nova', msg:'A loja online começou bem e trouxe receita.' },
    { texto:'Fazer com equipe própria', sub:'Mais controle, mais custo', msg:'Montaram a loja com equipe própria. Leva mais tempo, mas fica em casa.' },
    { texto:'Adiar o projeto', sub:'Não é o momento', msg:'Você adiou a loja. Outros clubes já fizeram isso.' },
  ] },

'ins_denuncia_anonima': { titulo:'Denúncia anônima',
  contexto:'Chegou uma denúncia anônima sobre {TEMA_D}. Ninguém sabe se é verdadeira, mas circula entre os sócios.',
  variables:{ TEMA_D:['irregularidades em um contrato','gastos injustificados','favoritismo com um fornecedor'] },
  opciones:[
    { texto:'Investigar a fundo', sub:'Transparência, mesmo que doa', msg:'A investigação dissipou dúvidas e mostrou seriedade.' },
    { texto:'Desmentir publicamente', sub:'Você defende a gestão', msg:'Você desmentiu tudo. Alguns sócios continuam com dúvida.' },
    { texto:'Ignorar', sub:'Que se apague sozinha', msg:'Você ignorou a denúncia e ela cresceu como bola de neve.' },
  ] },

'ins_reforma_estatuto': { titulo:'Reforma do estatuto',
  contexto:'Um grupo de sócios propõe reformar o estatuto para {REFORMA}. A oposição resiste com dureza.',
  variables:{ REFORMA:['limitar as reeleições','permitir o voto digital','criar um comitê de ética'] },
  opciones:[
    { texto:'Apoiar a reforma', sub:'Você moderniza o clube', msg:'A reforma passou e o clube ganhou legitimidade.' },
    { texto:'Bloqueá-la', sub:'Você preserva o status quo', msg:'Você a bloqueou e a oposição se radicalizou.' },
    { texto:'Propor uma versão moderada', sub:'Caminho do meio', ok:{ msg:'A versão moderada alcançou consenso.' }, mal:{ msg:'A proposta não convenceu ninguém.' } },
  ] },

'ins_viaje_dirigentes': { titulo:'Viagem de dirigentes',
  contexto:'Vazou que um grupo de dirigentes viajou a {DESTINO_V} com dinheiro do clube. Os sócios exigem explicações.',
  variables:{ DESTINO_V:['Europa','Estados Unidos','Catar'] },
  opciones:[
    { texto:'Devolver o dinheiro e pedir desculpas', sub:'Gesto forte', msg:'Você devolveu o dinheiro. O gesto acalmou os ânimos.' },
    { texto:'Justificar a viagem', sub:'Era para buscar patrocinadores', msg:'A justificativa não convenceu, mas ninguém aprofundou.' },
    { texto:'Apontar para a oposição', sub:'Contra-ataque', msg:'Você acusou a oposição de armar o escândalo. O racha se aprofundou.' },
  ] },

'ins_sede_inauguracion': { titulo:'Inauguração de uma obra',
  contexto:'{OBRA_I} ficou pronta e o prefeito quer cortar a fita. {OBSERVACION}.',
  variables:{ OBRA_I:['A nova lanchonete','Uma arquibancada reformada','A academia das categorias de base'],
              OBSERVACION:['A obra saiu mais cara do que o previsto','Há vizinhos que não ficaram contentes','A oposição diz que foi inaugurada pela metade'] },
  opciones:[
    { texto:'Fazer um grande evento', sub:'Visibilidade', msg:'O evento foi um sucesso de mídia.' },
    { texto:'Inaugurar sem cerimônia', sub:'Austero', msg:'Você inaugurou em silêncio. A sobriedade foi notada.' },
    { texto:'Convidar os sócios veteranos', sub:'Reconhecimento', msg:'Os sócios veteranos cortaram a fita. Houve lágrimas.' },
  ] },

'ins_tribunal_disciplina': { titulo:'Convocação ao tribunal disciplinar',
  contexto:'{JUGADOR} foi convocado por {INFRACCION}. O tribunal pode aplicar uma punição pesada.',
  variables:{ INFRACCION:['uma agressão verbal ao árbitro','uma declaração polêmica','um gesto obsceno para a torcida rival'] },
  opciones:[
    { texto:'Defendê-lo com advogados', sub:'Custa, mas você o protege', msg:'Conseguiram reduzir a punição. {JUGADOR} se sentiu respaldado.' },
    { texto:'Deixá-lo sozinho', sub:'Punição completa', msg:'A punição veio completa. O elenco tomou nota.' },
    { texto:'Multá-lo internamente', sub:'Autoridade do clube', msg:'Você aplicou uma multa interna. Isso organizou o grupo.' },
  ] },

'med_entrevista_exclusiva': { titulo:'Entrevista exclusiva',
  contexto:'{MEDIO} oferece uma entrevista exclusiva de {DURACION}. É a sua chance de contar a sua versão.',
  variables:{ MEDIO:['O canal esportivo mais visto','Um programa de rádio histórico','Um portal muito lido'],
              DURACION:['meia hora','uma hora ao vivo','uma matéria longa'] },
  opciones:[
    { texto:'Aceitar', sub:'Exposição total', msg:'Você foi claro e firme. A entrevista teve repercussão positiva.' },
    { texto:'Aceitar e ser frontal', sub:'Você pode brilhar ou afundar', ok:{ msg:'Você foi frontal e convincente. Ficou como a melhor entrevista do ano.' }, mal:{ msg:'Escaparam declarações que viralizaram.' } },
    { texto:'Recusar', sub:'Você cuida do timing', msg:'Você recusou a entrevista. O veículo recebeu com frieza.' },
  ] },

'med_filtracion': { titulo:'Vazou uma conversa interna',
  contexto:'Vazou uma conversa de dirigentes em que se fala sobre {FILTRACION}. As redes pegam fogo.',
  variables:{ FILTRACION:['o técnico e a sua continuidade','uma possível contratação','o orçamento da temporada'] },
  opciones:[
    { texto:'Pedir desculpas', sub:'Humildade', msg:'Você pediu desculpas. O assunto esfriou rápido.' },
    { texto:'Investigar quem vazou', sub:'Mão dura', msg:'Você abriu uma investigação. A imprensa viu uma caça às bruxas.' },
    { texto:'Minimizar o assunto', sub:'Era uma conversa privada', msg:'Você minimizou. A mídia seguiu no tema por dias.' },
  ] },

'med_premio_dirigente': { titulo:'Prêmio de melhor clube do ano',
  contexto:'{ORGANIZADOR} quer premiar {CLUB} como {CATEGORIA}. É preciso ir à cerimônia.',
  variables:{ ORGANIZADOR:['Uma revista esportiva','Um canal de TV a cabo','Uma federação de jornalistas'],
              CATEGORIA:['o clube mais inovador','a melhor gestão','a revelação do ano'] },
  opciones:[
    { texto:'Ir com o elenco', sub:'Brilhar junto com os jogadores', msg:'A cerimônia foi uma festa. O clube levou o prêmio.' },
    { texto:'Ir sozinho', sub:'Mais sóbrio', msg:'Você foi receber sozinho.' },
    { texto:'Não ir', sub:'Foco no esportivo', msg:'Você não foi. Alguém interpretou como soberba.' },
  ] },

'med_documental_club': { titulo:'Documentário sobre o clube',
  contexto:'Uma plataforma quer filmar um documentário sobre {CLUB}: {CONDICION_D}.',
  variables:{ CONDICION_D:['querem acesso total ao vestiário','pedem para entrevistar os dirigentes','querem acompanhar os jovens o ano todo'] },
  opciones:[
    { texto:'Dar acesso total', sub:'Risco e prêmio', msg:'O documentário foi um sucesso, embora tenha mostrado intimidades.' },
    { texto:'Acesso limitado', sub:'Cuidado', msg:'Você deixou filmar o que quis. Ficou correto.' },
    { texto:'Recusar', sub:'Privacidade em primeiro lugar', msg:'Você protegeu a intimidade do elenco.' },
  ] },

'med_polemica_redes_jugador': { titulo:'Polêmica nas redes',
  contexto:'{JUGADOR} publicou {POSTEO} e virou um escândalo.',
  variables:{ POSTEO:['um story às 3 da manhã','um comentário sobre a diretoria','uma foto numa festa'] },
  opciones:[
    { texto:'Puni-lo', sub:'Você impõe autoridade', msg:'Você puniu {JUGADOR}. O grupo se organizou.' },
    { texto:'Conversar em particular', sub:'Discrição', msg:'Você conversou em particular. O assunto esfriou.' },
    { texto:'Defendê-lo em público', sub:'Apoio total', msg:'Você o defendeu. O vestiário agradeceu, a imprensa não.' },
  ] },

'hin_caravana': { titulo:'Caravana ao aeroporto',
  contexto:'A torcida organiza {EVENTO_H} e pede que os jogadores participem.',
  variables:{ EVENTO_H:['uma caravana de despedida','um bandeiraço antes do clássico','uma serenata na porta do clube'] },
  opciones:[
    { texto:'Que os jogadores participem', sub:'Proximidade', msg:'O elenco saiu para cumprimentar. A arquibancada ficou emocionada.' },
    { texto:'Enviar uma mensagem de agradecimento', sub:'Distância prudente', msg:'Você mandou uma mensagem. Foi bem recebida.' },
    { texto:'Ignorar', sub:'Foco no trabalho', msg:'Você não apareceu. Alguns levaram a mal.' },
  ] },

'hin_peña_ayuda': { titulo:'Uma torcida organizada pede ajuda',
  contexto:'A torcida de {BARRIO} pede ajuda ao clube para {AYUDA}. É um bairro com muita paixão.',
  variables:{ BARRIO:['a zona sul','uma cidade do interior','o bairro da fábrica'],
              AYUDA:['reformar a sede','viajar para um jogo','montar uma cozinha comunitária'] },
  opciones:[
    { texto:'Ajudá-los', sub:'Gesto solidário', msg:'A torcida recebeu a ajuda com enorme gratidão.' },
    { texto:'Uma ajuda simbólica', sub:'Melhor que nada', msg:'Você deu uma ajuda simbólica.' },
    { texto:'Dizer que não há orçamento', sub:'Austeridade', msg:'Você disse que não. Eles se mostraram resignados.' },
  ] },

'hin_clasico': { titulo:'Semana de clássico',
  contexto:'O clássico está chegando. {SITUACION_C}. A cidade inteira fala do jogo.',
  variables:{ SITUACION_C:['A tensão é máxima','A torcida pede um jogo de tudo ou nada','O rival chega melhor'] },
  opciones:[
    { texto:'Motivar o elenco', sub:'Falar da camisa', msg:'O discurso acendeu o elenco.' },
    { texto:'Provocar o rival na imprensa', sub:'Paixão ou risco', ok:{ msg:'Suas declarações acenderam o clássico. O time respondeu.' }, mal:{ msg:'Suas declarações esquentaram o rival e o jogo saiu mal.' } },
    { texto:'Baixar a tensão', sub:'Prudência', msg:'Você pediu calma. O clássico foi equilibrado.' },
  ] },

'hin_asamblea_hinchas': { titulo:'Os torcedores pedem uma reunião',
  contexto:'Um grupo de torcedores reivindica {RECLAMO_H}. Se você não os receber, ameaçam fazer um protesto.',
  variables:{ RECLAMO_H:['ingressos melhores para o torcedor visitante','maior presença de sócios nas decisões','que mais jogos sejam disputados no estádio próprio'] },
  opciones:[
    { texto:'Recebê-los', sub:'Diálogo aberto', msg:'A reunião foi construtiva. O protesto foi cancelado.' },
    { texto:'Mandar um delegado', sub:'Pouca presença', msg:'Você mandou um delegado. Ficaram com gosto de pouco.' },
    { texto:'Ignorar a reivindicação', sub:'Você cuida da autoridade', msg:'Você não os recebeu. O protesto foi barulhento.' },
  ] },

'hin_homenaje_idolo': { titulo:'Morre um histórico do clube',
  contexto:'Confirmou-se a morte de {JUGADOR}, ex-{JPOS} do clube que deixou marca na torcida. Os sócios pedem uma homenagem.',
  opciones:[
    { texto:'Homenagem no estádio', sub:'Minuto de silêncio e bandeiras', msg:'A homenagem foi emocionante e uniu a cidade inteira.' },
    { texto:'Uma mensagem institucional', sub:'Simples e sentida', msg:'Foi publicada uma mensagem institucional.' },
    { texto:'Deixar que os sócios façam', sub:'Sem protagonismo', msg:'Os sócios organizaram algo próprio. Alguns esperavam mais do clube.' },
  ] },

'cad_promesa_arco': { titulo:'Você promete um reforço ao técnico',
  contexto:'O técnico pede {PEDIDO_R} e quer uma palavra: vai ter reforço ou não?',
  variables:{ PEDIDO_R:['um atacante para o returno','um zagueiro experiente','um meio-campista criativo'] },
  opciones:[
    { texto:'Prometer', sub:'Palavra empenhada', msg:'Você deu a sua palavra ao técnico. Agora é preciso cumprir.' },
    { texto:'Não prometer nada', sub:'Você cuida do caixa', msg:'Você não prometeu nada. O técnico se resignou, sem entusiasmo.' },
    { texto:'Dizer que vai avaliar', sub:'Evasiva diplomática', msg:'Você o deixou com um "vamos ver".' },
  ] },

'cad_promesa_cobra': { titulo:'O técnico lembra a promessa',
  contexto:'{MOMENTO_P}, o técnico te para no corredor: "Você me disse que ia ter reforço".',
  variables:{ MOMENTO_P:['Depois de uma derrota','Antes de um jogo decisivo','No meio de uma coletiva'] },
  opciones:[
    { texto:'Cumprir e contratar', sub:'Você paga o que prometeu', msg:'Você cumpriu a palavra. O elenco valorizou muito.' },
    { texto:'Pedir paciência', sub:'De novo', msg:'Você pediu mais tempo. O técnico parou de acreditar em você.' },
    { texto:'Reconhecer que não dá', sub:'Franqueza', msg:'Você admitiu que não há dinheiro. Sua palavra perdeu força, mas a honestidade foi valorizada.' },
  ] },

'cad_obra_promesa': { titulo:'Você promete uma obra aos sócios',
  contexto:'Em plena assembleia, alguém pede {OBRA_P}. O salão espera a sua resposta.',
  variables:{ OBRA_P:['iluminar o campo de treino','reformar os vestiários','construir uma piscina'] },
  opciones:[
    { texto:'Comprometer-se publicamente', sub:'Aplausos hoje, dívida amanhã', msg:'O salão aplaudiu de pé. Ficou registrado na ata.' },
    { texto:'Dizer que está sendo estudado', sub:'Prudência', msg:'Você disse que está sendo estudado. Ninguém saiu contente.' },
    { texto:'Negar, com números', sub:'Realismo', msg:'Você mostrou as contas. Não houve aplausos, mas houve respeito.' },
  ] },

'cad_obra_cobra': { titulo:'Chegou a hora da obra',
  contexto:'Os sócios perguntam sobre {OBRA_Q}. Há um orçamento {COSTO_O}.',
  variables:{ OBRA_Q:['a obra que você prometeu','o compromisso da ata','a promessa da assembleia'],
              COSTO_O:['muito mais caro do que o pensado','exatamente o estimado','menor do que o esperado'] },
  opciones:[
    { texto:'Fazê-la completa', sub:'Você cumpre', msg:'A obra foi inaugurada. Você cumpriu a sua palavra.' },
    { texto:'Fazê-la por etapas', sub:'Pela metade', msg:'Fez-se a primeira etapa. A segunda fica em suspenso.' },
    { texto:'Adiá-la de novo', sub:'Você perde credibilidade', msg:'Você a adiou. Os sócios começaram a falar de "promessas vazias".' },
  ] },

'cad_tv_negociacion': { titulo:'Você negocia um acordo de televisão',
  contexto:'Um canal oferece {OFERTA_TV} pelos direitos de {CLUB}. Há cláusulas que nem você entende direito.',
  variables:{ OFERTA_TV:['um contrato de três anos','uma exclusividade regional','um pacote com jogos à la carte'] },
  opciones:[
    { texto:'Assinar o acordo', sub:'Receita garantida, letra miúda', msg:'Você assinou o acordo. O dinheiro entrou logo.' },
    { texto:'Negociar melhor', sub:'Mais lento', msg:'Você negociou alguns pontos e fechou algo melhor.' },
    { texto:'Recusá-lo', sub:'Independência', msg:'Você recusou o acordo. Outros clubes o aceitaram.' },
  ] },

'cad_tv_letra_chica': { titulo:'A letra miúda do canal',
  contexto:'O canal invoca {CLAUSULA_TV}: exige mudanças de horário e {EXIGENCIA}.',
  variables:{ CLAUSULA_TV:['uma cláusula de exclusividade','o item 14 do contrato','a letra miúda do anexo'],
              EXIGENCIA:['coletivas obrigatórias','jogos em horários incômodos','menções a patrocinadores'] },
  opciones:[
    { texto:'Aceitar as mudanças', sub:'Você cumpre o contrato', msg:'Você aceitou as condições. O elenco sofreu com os horários.' },
    { texto:'Renegociar com advogados', sub:'Custa, mas você defende o clube', msg:'Os advogados conseguiram uma saída razoável.' },
    { texto:'Bater o pé', sub:'Pode dar certo ou errado', ok:{ msg:'O canal cedeu. Você ficou como um negociador duro.' }, mal:{ msg:'O canal processou você e você pagou uma multa.' } },
  ] },

'cad_denuncia_abierta': { titulo:'Você abre uma investigação interna',
  contexto:'Depois de rumores sobre {ASUNTO_I}, um grupo de sócios pede uma investigação.',
  variables:{ ASUNTO_I:['as compras da sede','as diárias da comissão','os contratos da loja'] },
  opciones:[
    { texto:'Abrir a investigação', sub:'Transparência', msg:'A investigação foi aberta. A sede ficou em suspense.' },
    { texto:'Pedir uma auditoria externa', sub:'Mais sério, mais caro', msg:'Você contratou auditores externos. A imprensa valorizou.' },
    { texto:'Encerrar o assunto', sub:'Você evita o escândalo', msg:'Você encerrou o assunto. Os rumores continuam.' },
  ] },

'cad_denuncia_resultado': { titulo:'Resultados da investigação',
  contexto:'A investigação conclui: {HALLAZGO}. É preciso decidir o que fazer.',
  variables:{ HALLAZGO:['houve irregularidades menores','não houve nada grave','foram detectados erros administrativos'] },
  opciones:[
    { texto:'Publicar o relatório completo', sub:'Transparência total', msg:'Você publicou tudo. A honestidade fortaleceu a sua imagem.' },
    { texto:'Um resumo executivo', sub:'Prudência', msg:'Você publicou um resumo. Houve críticas, mas acalmou.' },
    { texto:'Guardar numa gaveta', sub:'Risco de vazamento', msg:'Você guardou o relatório. Alguém o vazou.' },
  ] },

'cad_peña_ayuda': { titulo:'Você promete estar com os torcedores',
  contexto:'Uma torcida tradicional te convida para {EVENTO_PE} e espera que você vá.',
  variables:{ EVENTO_PE:['o aniversário dela','um jantar solidário','um bandeiraço no bairro'] },
  opciones:[
    { texto:'Confirmar presença', sub:'Compromisso', msg:'Você confirmou. A torcida ficou animada.' },
    { texto:'Mandar um representante', sub:'Distância', msg:'Você mandou um representante.' },
    { texto:'Declinar com respeito', sub:'Agenda cheia', msg:'Você declinou. Entenderam, mas sem muita graça.' },
  ] },

'cad_peña_cobra': { titulo:'A torcida está te esperando',
  contexto:'É o dia do evento e {SITUACION_PE}. A torcida está pronta, com bandeiras e tudo.',
  variables:{ SITUACION_PE:['você tem uma reunião que não pode mudar','o técnico precisa de você no clube','sobraram compromissos de última hora'] },
  opciones:[
    { texto:'Ir mesmo assim', sub:'Você cumpre a palavra', msg:'Você foi. A torcida vai lembrar para sempre.' },
    { texto:'Ir por um tempo', sub:'Meio-termo', msg:'Você foi por um tempo e cumprimentou todo mundo.' },
    { texto:'Faltar', sub:'Prioridades', msg:'Você faltou. Pareceu uma traição.' },
  ] },

'm_dep_pretemp_viaje': { titulo:'Viagem de pré-temporada',
  contexto:'O técnico propõe {DEST_P} para a pré-temporada. {COSTO_P}.',
  variables:{ DEST_P:['uma excursão pelo interior','um acampamento na montanha','uma viagem ao exterior'],
              COSTO_P:['Sai caro, mas une o grupo','O orçamento não dá para muito','Os jogadores já estão animados'] },
  opciones:[
    { texto:'Aprovar a viagem', sub:'Investimento no grupo', msg:'A viagem organizou o grupo e melhorou a preparação.' },
    { texto:'Fazer em casa', sub:'Mais barato, menos entusiasmo', msg:'A pré-temporada foi no clube. Cumpriu, sem brilho.' },
    { texto:'Reduzir pela metade', sub:'Equilíbrio', msg:'Fizeram uma versão curta do plano.' },
  ] },

'm_dep_nutricion': { titulo:'Equipe de nutrição e saúde',
  contexto:'O departamento médico pede {RECURSO} para cuidar do rendimento e reduzir as lesões.',
  variables:{ RECURSO:['um nutricionista em tempo integral','equipamentos de recuperação','um psicólogo esportivo'] },
  opciones:[
    { texto:'Contratar', sub:'Cuidado com o elenco', msg:'O investimento apareceu no rendimento.' },
    { texto:'Pedir um orçamento menor', sub:'Melhor que nada', msg:'Você fechou uma versão reduzida.' },
    { texto:'Adiar', sub:'Economia hoje', msg:'Você adiou. O departamento médico lembrou disso a cada lesão.' },
  ] },

'm_dep_recambio': { titulo:'Proposta por um jovem',
  contexto:'Um clube maior oferece {OFERTA_J} por {JUGADOR}, {JPOS} de {JEDAD} anos. O técnico conta com ele.',
  variables:{ OFERTA_J:['uma quantia modesta agora','uma porcentagem da venda futura','um empréstimo com opção de compra'] },
  opciones:[
    { texto:'Vendê-lo', sub:'Dinheiro e menos risco', msg:'{JUGADOR} foi embora. Entrou dinheiro, mas o técnico perdeu uma peça.' },
    { texto:'Mantê-lo', sub:'Você aposta no futuro', msg:'Você recusou a proposta. {JUGADOR} ficou motivado.' },
    { texto:'Pedir mais', sub:'Pode subir ou cair', ok:{ msg:'Aceitaram pagar mais. Grande negócio.' }, mal:{ msg:'A negociação caiu e ficou um clima ruim.' } },
  ] },

'm_eco_seguro': { titulo:'Renovar os seguros do clube',
  contexto:'A seguradora propõe {POLIZA}. É um gasto fixo, mas evita sustos maiores.',
  variables:{ POLIZA:['uma apólice completa','uma apólice só para o estádio','uma apólice para os jogadores'] },
  opciones:[
    { texto:'Contratar a completa', sub:'Você cobre tudo', msg:'Você ficou coberto contra imprevistos.' },
    { texto:'A mínima', sub:'Você cobre o básico', msg:'Você contratou a apólice básica.' },
    { texto:'Não contratar', sub:'Você confia na sorte', msg:'Você não contratou seguro. Agora é rezar.' },
  ] },

'm_eco_comedor': { titulo:'O refeitório do clube',
  contexto:'O refeitório do clube {PROBLEMA_C}. Os funcionários exigem uma solução.',
  variables:{ PROBLEMA_C:['está dando prejuízo','fechou por uma inspeção','precisa de uma reforma urgente'] },
  opciones:[
    { texto:'Investir na reforma', sub:'Caro, necessário', msg:'Você reformou o refeitório. Os sócios o usam mais.' },
    { texto:'Terceirizar', sub:'Economia e menos controle', msg:'Você o terceirizou. Saiu mais barato.' },
    { texto:'Fechá-lo', sub:'Você simplifica', msg:'Você fechou o refeitório. Alguns sócios lamentaram.' },
  ] },

'm_eco_derechos_imagen': { titulo:'Direitos de imagem',
  contexto:'{JUGADOR} pede para renegociar os direitos de imagem: quer {PORCENTAJE}.',
  variables:{ PORCENTAJE:['30 por cento a mais','um terço do que a camisa dele gera','uma cláusula de valorização'] },
  opciones:[
    { texto:'Aceitar', sub:'Contente, caro', msg:'{JUGADOR} assinou satisfeito.' },
    { texto:'Contraproposta', sub:'Negociação dura', msg:'Fecharam num ponto intermediário.' },
    { texto:'Recusar', sub:'Mão firme', msg:'{JUGADOR} saiu chateado.' },
  ] },

'm_ins_voluntarios': { titulo:'Os voluntários do clube',
  contexto:'Um grupo de voluntários pede {PEDIDO_V}. Sem eles, muitas atividades não se sustentam.',
  variables:{ PEDIDO_V:['um reconhecimento oficial','um espaço próprio na sede','que sejam capacitados'] },
  opciones:[
    { texto:'Conceder', sub:'Você valoriza o trabalho deles', msg:'Os voluntários se sentiram valorizados.' },
    { texto:'Um jantar de agradecimento', sub:'Gesto simples', msg:'Você fez um jantar de agradecimento.' },
    { texto:'Não responder', sub:'Sem recursos', msg:'Ninguém respondeu. Alguns foram embora.' },
  ] },

'm_ins_colegio': { titulo:'Convênio com uma escola',
  contexto:'Uma escola propõe {CONVENIO}. É uma boa ação social e uma vitrine para as categorias de base.',
  variables:{ CONVENIO:['um convênio para treinar seus alunos','visitas guiadas ao estádio','bolsas esportivas'] },
  opciones:[
    { texto:'Assinar', sub:'Impacto social', msg:'O convênio foi assinado. A comunidade valorizou.' },
    { texto:'Um piloto', sub:'Você testa primeiro', msg:'Fizeram um projeto-piloto.' },
    { texto:'Declinar', sub:'Sem capacidade', msg:'Você declinou. A escola procurou outro clube.' },
  ] },

'm_ins_mujeres': { titulo:'O futebol feminino pede apoio',
  contexto:'O time feminino de {CLUB} pede {APOYO_F}. Vem crescendo em todas as frentes.',
  variables:{ APOYO_F:['mais horários de campo','uma comissão técnica completa','ajuda de custo para viajar'] },
  opciones:[
    { texto:'Dar todo o apoio', sub:'Investimento no futuro', msg:'O time feminino respondeu com resultados e público.' },
    { texto:'Um apoio parcial', sub:'Melhor que nada', msg:'Você deu parte do que pediam.' },
    { texto:'Adiar o pedido', sub:'Sem recursos', msg:'Você adiou. A reação pública foi forte.' },
  ] },

'm_med_podcast': { titulo:'Podcast do clube',
  contexto:'Uma produtora se oferece para fazer {PODCAST} sobre {CLUB}, com acesso aos dirigentes incluído.',
  variables:{ PODCAST:['um podcast semanal','uma série histórica em áudio','um ciclo de entrevistas'] },
  opciones:[
    { texto:'Aceitar', sub:'Mais presença', msg:'O podcast trouxe audiência e simpatia.' },
    { texto:'Impor condições', sub:'Com controle editorial', msg:'Você impôs condições e acertou-se um formato.' },
    { texto:'Recusar', sub:'Você protege a intimidade', msg:'Você recusou. Perdeu-se uma vitrine.' },
  ] },

'm_med_rival': { titulo:'Declarações do presidente rival',
  contexto:'O presidente de outro clube disse que {DECLARACION}. A imprensa espera a sua resposta.',
  variables:{ DECLARACION:['o seu clube é uma empresa mal administrada','o time dele está muito acima','você vai cair de divisão'] },
  opciones:[
    { texto:'Responder com firmeza', sub:'Defender o clube', msg:'Sua resposta foi contundente e muito compartilhada.' },
    { texto:'Ignorar', sub:'Melhor não discutir', msg:'Você não respondeu. O rival se sentiu vencedor.' },
    { texto:'Contra-atacar com ironia', sub:'Você brilha ou falha', ok:{ msg:'Sua ironia foi o assunto da semana.' }, mal:{ msg:'A ironia saiu mal e foi um vexame.' } },
  ] },

'm_med_fotografia': { titulo:'Foto oficial do elenco',
  contexto:'Aproxima-se a foto oficial e há {PROBLEMA_F}. O fotógrafo não pode remarcar.',
  variables:{ PROBLEMA_F:['um jogador lesionado que quer aparecer','um conflito pelo lugar na foto','o novo uniforme que ainda não chegou'] },
  opciones:[
    { texto:'Fazer a foto mesmo assim', sub:'Você cumpre a data', msg:'A foto foi feita apesar do problema.' },
    { texto:'Remarcar', sub:'Mais custo', msg:'Você remarcou. Saiu melhor.' },
    { texto:'Cancelar a sessão', sub:'Sem foto', msg:'Você cancelou. A imprensa ficou sem imagem.' },
  ] },

'm_hin_entradas': { titulo:'Ingressos esgotados',
  contexto:'Para {PARTIDO_E} os ingressos esgotaram em minutos e há {PROBLEMA_E}.',
  variables:{ PARTIDO_E:['o próximo clássico','o jogo da copa','a despedida de um ídolo'],
              PROBLEMA_E:['cambismo a preços altíssimos','queixas de sócios sem ingresso','filas gigantescas'] },
  opciones:[
    { texto:'Abrir um setor extra', sub:'Mais gente, mais risco', msg:'Abriu-se mais espaço. A festa foi completa.' },
    { texto:'Controlar o cambismo', sub:'Ordem e transparência', msg:'Você controlou o cambismo e acalmou os sócios.' },
    { texto:'Deixar tudo como está', sub:'Sem mudanças', msg:'Você não fez nada. Houve confusão nos portões.' },
  ] },

'm_hin_ninos': { titulo:'Entrada grátis para crianças',
  contexto:'Um grupo de torcedores propõe {PROPUESTA_N} para encher o estádio de crianças e famílias.',
  variables:{ PROPUESTA_N:['ingressos grátis para menores','um setor familiar','um dia de escolinhas no estádio'] },
  opciones:[
    { texto:'Fazer', sub:'Investimento no futuro', msg:'O estádio se encheu de famílias. Nasce uma geração de torcedores.' },
    { texto:'Só um jogo de teste', sub:'Prudência', msg:'Fizeram um teste e deu certo.' },
    { texto:'Descartar', sub:'Sem recursos', msg:'Você descartou. Ficou em nada.' },
  ] },

'm_hin_cantico': { titulo:'Um canto polêmico',
  contexto:'A arquibancada entoou {CANTICO} durante o jogo. A liga ameaça punir o clube.',
  variables:{ CANTICO:['um canto discriminatório','xingamentos ao árbitro','um canto contra a diretoria'] },
  opciones:[
    { texto:'Condenar publicamente', sub:'Postura clara', msg:'Você condenou o canto. Alguns torcedores se incomodaram, a liga valorizou.' },
    { texto:'Conversar com os líderes da organizada', sub:'Diálogo', msg:'Você conversou com a organizada. Prometeram se controlar.' },
    { texto:'Minimizar', sub:'Era paixão', msg:'Você minimizou. A liga puniu o clube.' },
  ] },

});
