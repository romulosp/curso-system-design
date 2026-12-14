/* Banco de filas, parte 05. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("filas", "05.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "filas-q101", modulo: "filas", tipo: "multipla", secao: "o-que-e",
    tema: "filas-contratos", grupo: "filas-evento-informa-fato-concluido", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "O item EstoqueInventariado é publicado depois de atualizar a contagem física. Qual significado o nome comunica ao consumidor?",
    explicacao: "O nome no passado expressa um fato já ocorrido no produtor. A mensagem pode ser lida por outros serviços sem exigir que refaçam o inventário.",
    alternativas: ["A contagem já terminou","O consumidor perdeu seu posicionamento","O catálogo será apagado","A contagem ainda precisa começar"],
    correta: 0,
    porque: ["O evento anuncia o resultado de um processo.","O nome não informa estado de leitura.","Esse efeito não está no contrato.","Isso descreveria um comando diferente."]
  },
  {
    id: "filas-q102", modulo: "filas", tipo: "multipla", secao: "pros",
    tema: "filas-durabilidade", grupo: "filas-falha-worker-item-ainda-executavel", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "O worker que recebeu um laudo parou antes de confirmar e o laudo está na fila persistente. Em uma política de pelo menos uma entrega, o que pode acontecer?",
    explicacao: "A mensagem não confirmada permanece sob controle do intermediário. Finda a posse, outro trabalhador pode tentar processá-la.",
    alternativas: ["A fila reconhece sucesso automaticamente","Qualquer worker recomeça todo o tópico desde o início","O trabalho pode ser entregue novamente","O produtor precisa reenviar todos os laudos"],
    correta: 2,
    porque: ["A falha do worker não demonstra sucesso.","É possível recuperar apenas a entrega pendente.","A confirmação de conclusão não foi registrada.","O intermediário preserva o trabalho já recebido."]
  },
  {
    id: "filas-q103", modulo: "filas", tipo: "multipla", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-nome-fila-uso-preferencial", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Operadores querem ver qual fluxo recebe preferência explícita quando o pool escolhe o próximo trabalho. Que propriedade do item indica essa preferência?",
    explicacao: "A prioridade expressa a classe de atendimento. O escalonador usa essa classificação para decidir qual classe recebe a próxima vaga.",
    alternativas: ["Identidade da partição","Checksum","Idade de retenção","Prioridade"],
    correta: 3,
    porque: ["Identifica a posição do trabalho na distribuição.","Detecta modificação no conteúdo.","Descreve a permanência do dado.","Identifica a classe que orienta o atendimento."]
  },
  {
    id: "filas-q104", modulo: "filas", tipo: "multipla", secao: "situacao-ideal",
    tema: "filas-retencao", grupo: "filas-armazenamento-reprocessamento-auditoria", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um consumidor de auditoria poderá desligar por oito horas. Os produtores continuam gerando eventos e o consumidor precisa recuperar o período completo. Qual requisito o desenho precisa prover?",
    explicacao: "O intervalo entre última leitura e retomada pode alcançar oito horas. Os eventos precisam permanecer recuperáveis durante toda essa janela e até serem lidos.",
    alternativas: ["Timeout de conexão menor que oito horas","Retenção que cubra a pausa e a recuperação","Exclusão do item assim que qualquer consumidor ler","Deletar todos os offsets a cada parada"],
    correta: 1,
    porque: ["Não altera a permanência dos dados.","O consumidor consegue localizar os eventos acumulados.","A auditoria poderia perder eventos consumidos por outro grupo.","A recuperação perderia referência de progresso."]
  },
  {
    id: "filas-q105", modulo: "filas", tipo: "multipla", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-fila-trabalho-transcodificacao-web", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Servidores idênticos transcodificam vídeos. Cada vídeo precisa de um único executor de cada vez. Qual arquitetura evita gastar processamento em várias cópias simultâneas?",
    explicacao: "Uma fila de trabalho entre executores concorrentes distribui unidades pendentes. Assinaturas próprias enviariam cada item a todos os assinantes.",
    alternativas: ["Consumidores concorrentes em uma fila de trabalho","Publicar todos os itens uma vez por instância","Executar todos os vídeos em cada worker","Uma assinatura por worker com os mesmos eventos"],
    correta: 0,
    porque: ["Um worker pega o item para executar naquela tentativa.","Cria trabalhos duplicados.","Replica o custo de processamento.","Cada assinatura receberia uma cópia."]
  },
  {
    id: "filas-q106", modulo: "filas", tipo: "multipla", secao: "casos",
    tema: "filas-ordem", grupo: "filas-mudanca-entidade-versao-esperada", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Em um catálogo, duas alterações chegam com as versões 101 e 102. O consumidor recebe primeiro 102 e não pode aplicar uma atualização sem antes ver a anterior. Qual ação mantém o contrato?",
    explicacao: "Se o consumidor aplicar apenas a versão que chegou por último, a lacuna pode causar um estado incompleto. Reter 102 até preencher 101 mantém a ordem exigida pelo contrato.",
    alternativas: ["Aplicar 102 e remover qualquer versão anterior","Ordenar por horário do worker","Aguardar ou recuperar 101 antes de aplicar 102","Randomizar a chave para diluir o atraso"],
    correta: 2,
    porque: ["Nesse domínio a versão anterior contém efeito obrigatório.","O relógio do consumidor não define a ordem dos eventos.","A mudança posterior só é aplicada quando a precedente está disponível.","Isso separa alterações relacionadas sem recuperar a lacuna."]
  },
  {
    id: "filas-q107", modulo: "filas", tipo: "multipla", secao: "contras",
    tema: "filas-durabilidade", grupo: "filas-escrita-db-publicacao-confirmada", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "A aplicação confirmou a persistência do pedido, mas perdeu a conexão antes de publicar o evento. Ela tem uma tabela outbox escrita na mesma transação. Qual estado mostra que ainda há algo a fazer?",
    explicacao: "O pedido e a intenção de publicação existem juntos na base. Uma linha ainda pendente na outbox permite ao publicador repetir o envio.",
    alternativas: ["Pedido publicado na cache web","Aplicação já respondeu ao usuário","Ausência de pedido no banco","Evento correspondente ainda pendente na outbox"],
    correta: 3,
    porque: ["A cache não documenta entrega ao intermediário.","A resposta não confirma a entrega do evento.","O pedido foi confirmado na transação.","A intenção foi gravada, mas falta concluir a publicação."]
  },
  {
    id: "filas-q108", modulo: "filas", tipo: "varias", secao: "pratique",
    tema: "filas-contrapressao", grupo: "filas-pico-integracao-arquivos-reserva", dificuldade: "media",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Um órgão aceita arquivos mais depressa do que pode validá-los por 90 segundos. Quais medidas mantêm o sistema dentro do espaço disponível durante o pico?",
    explicacao: "O limite de entrada evita que o armazenamento seja superado. A reserva de espaço e o acompanhamento da taxa de crescimento mostram se o pico cabe na margem planejada.",
    alternativas: ["Aplicar controle de admissão antes de exceder o espaço","Desativar todo reconhecimento sem mudar a chegada","Proteger uma reserva de espaço para mensagens já aceitas","Medir a diferença entre entrada e conclusão"],
    corretas: [0,2,3],
    porque: ["Evita aceitar trabalho além do que cabe.","Pode aumentar a repetição de mensagens.","Evita que outros fluxos consumam toda a margem.","A diferença determina o crescimento da fila."]
  },
  {
    id: "filas-q109", modulo: "filas", tipo: "varias", secao: "trade-off",
    tema: "filas-retry", grupo: "filas-evitar-tempestade-provedor-falhando", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "O destino começou a responder lentamente, e o aumento de retentativas derrubou sua capacidade. Quais mudanças reduzem o realimentamento da falha?",
    explicacao: "Limites de tentativas e esperas associadas ao erro reduzem carga adicional. Uma cota global cobre o volume combinado de consumidores que individualmente parecem lentos.",
    alternativas: ["Duplicar o limite de tentativas em todos os workers","Aumentar paralelismo sem limitar o provedor","Usar orçamento global de retentativas","Adicionar espera crescente com variação aleatória"],
    corretas: [2,3],
    porque: ["Aumenta a pressão no período delicado.","Pode elevar a concorrência sobre o destino degradado.","Limita a carga extra total. ","Espalha as chamadas após o incidente."]
  },
  {
    id: "filas-q110", modulo: "filas", tipo: "varias", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-auditoria-independente-do-faturamento", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "A auditoria precisa continuar recebendo registros mesmo enquanto o faturamento migra sua implementação. Quais características do barramento preservam esse isolamento?",
    explicacao: "O produtor publica um evento com contrato estável, sem depender da versão implantada por um assinante. A auditoria deve manter sua própria posição de leitura.",
    alternativas: ["Pausar o barramento quando uma assinatura está indisponível","Grupo de auditoria com progresso independente","Compatibilidade do evento durante a migração","Confirmar os eventos da auditoria quando faturamento concluir"],
    corretas: [1,2],
    porque: ["O produtor deixaria de entregar aos outros leitores.","A migração de outro leitor não move a posição de auditoria.","A auditoria continua interpretando o contrato publicado.","Isso atrela o progresso dos serviços."]
  },
  {
    id: "filas-q111", modulo: "filas", tipo: "varias", secao: "aprofundamento",
    tema: "filas-outbox", grupo: "filas-publicador-duplicado-falha-estado", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "O publicador da outbox enviou o evento, mas caiu antes de registrar o sucesso local. Quais decisões mantêm o fluxo consistente com essa falha?",
    explicacao: "O marcador local não confirma que a primeira publicação falhou. Repetir com o mesmo identificador e tornar o consumo idempotente evita perder a intenção sem duplicar o efeito.",
    alternativas: ["Repetir quando o estado ainda está pendente","Manter o mesmo identificador do evento","Proteger o efeito no consumidor contra repetição","Gerar outra identidade porque a primeira tentativa é invisível"],
    corretas: [0,1,2],
    porque: ["A intenção não fica esquecida após a falha.","As tentativas podem ser relacionadas.","Uma eventual reentrega não duplica o resultado.","A mensagem pode já ter sido entregue."]
  },
  {
    id: "filas-q112", modulo: "filas", tipo: "varias", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-alerta-classe-janela-versus-depth", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "O setor de avisos quer detectar notificações individuais quase vencidas mesmo com campanhas que naturalmente mantêm grande backlog. Quais sinais medem o problema diretamente?",
    explicacao: "A idade por classe evita misturar prazos diferentes. A proporção entregue antes do vencimento mostra se o usuário ainda recebe uma mensagem útil.",
    alternativas: ["Percentual da classe individual entregue antes do vencimento","Soma de todos os itens pendentes sem separar as classes","Tamanho médio do payload da campanha","Idade de ponta a ponta por classe de notificação"],
    corretas: [0,3],
    porque: ["Mede o objetivo operacional do código.","O lote natural pode dominar o número.","Não informa quando a mensagem individual ficou disponível.","Mostra quanto demora a classe com prazo curto."]
  },
  {
    id: "filas-q113", modulo: "filas", tipo: "vf", secao: "erros",
    tema: "filas-ordem", grupo: "filas-ordenacao-global-por-grupos-independentes", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "Um log com quatro partições e chave por cliente garante que os eventos de clientes diferentes tenham uma ordem global para todos os consumidores.",
    explicacao: "A chave preserva a ordem da partição que recebe os eventos de cada cliente. Partições independentes não fornecem uma sequência geral das leituras.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 1,
    porque: ["A garantia de ordem não atravessa partições independentes.","Chaves distintas podem cair em partições diferentes."]
  },
  {
    id: "filas-q114", modulo: "filas", tipo: "ordenar", secao: "casos",
    tema: "filas-contratos", grupo: "filas-expirar-antigas-versoes-arquivo", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Uma importação antiga não pode mais sobrescrever a revisão atual do documento. Ordene as verificações do worker que recebe um trabalho de revisão com atraso.",
    explicacao: "A comparação precisa ocorrer sobre a revisão atual do registro. Uma escrita condicionada a essa revisão evita que as premissas deixem de valer entre a comparação e a atualização.",
    itens: ["Identificar o documento e a revisão da mensagem","Comparar a revisão pedida com a revisão atual","Gravar apenas sob condição de que a versão válida permaneça atual","Registrar o resultado e confirmar o consumo"],
    porque: ["Permite consultar a versão do mesmo registro.","Define se aquela importação ainda é aplicável.","Evita sobrescrever uma revisão nova concorrente.","O evento termina com efeito aplicado ou explicitamente superado."]
  },
  {
    id: "filas-q115", modulo: "filas", tipo: "ordenar", secao: "pros",
    tema: "filas-vazao", grupo: "filas-trabalhadores-quarentena-volta-vazao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pros"},
    enunciado: "Vinte workers de extração foram substituídos por novos. Ordene a volta da capacidade normal preservando o teto do serviço de arquivos.",
    explicacao: "A liberação deve partir de processos comprovadamente saudáveis. A capacidade aumenta em etapas porque o provedor é uma dependência comum que pode saturar.",
    itens: ["Testar instâncias novas com uma amostra isolada","Fixar a cota máxima de saída para a dependência","Adicionar os workers em etapas observando retorno e erros","Confirmar vazão de drenagem e idade dentro do alvo"],
    porque: ["Confere o contrato antes de elevar vazão.","Impõe o teto compartilhado durante a retomada.","Permite recuar se a dependência degradar.","Mostra que o motivo da ampliação foi resolvido."]
  },
  {
    id: "filas-q116", modulo: "filas", tipo: "ordenar", secao: "erros",
    tema: "filas-retencao", grupo: "filas-monitor-atraso-limite-retencao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "A equipe identifica que um consumidor lento está perto da janela de retenção e precisa preservar o período pendente. Ordene a resposta antes de alterar o ponteiro.",
    explicacao: "Comparar checkpoint e retenção indica quais dados ainda existem. Copiar o intervalo e testar leitura antes de mexer no checkpoint evita uma perda causada pela intervenção.",
    itens: ["Identificar o checkpoint e o primeiro registro ainda retido","Preservar os eventos pendentes em uma cópia de recuperação","Testar o replay de uma amostra da cópia","Reposicionar o consumidor conforme o plano validado"],
    porque: ["Delimita a parte do histórico disponível.","Protege o intervalo enquanto a retenção continua correndo.","Verifica se a recuperação usa dados interpretáveis.","A alteração ocorre depois de garantir recuperação."]
  },
  {
    id: "filas-q117", modulo: "filas", tipo: "associar", secao: "contras",
    tema: "filas-durabilidade", grupo: "filas-estados-protocolo-confirma-mensagem", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Associe cada instante ao que já pode ser afirmado sobre o pedido naquele ponto. Considere que o reconhecimento ao intermediário ocorre só após persistir o resultado.",
    explicacao: "O fluxo tem marcos distintos entre aceitação e término. Registrar os marcos na ordem certa permite explicar as falhas sem confundir presença da mensagem com resultado de negócio.",
    pares: [{"de":"O intermediário confirmou gravação ao produtor","para":"Pedido disponível no fluxo"},{"de":"O worker persistiu o resultado no destino","para":"Efeito concluído no destino"},{"de":"O intermediário confirmou remoção após ACK","para":"Entrega encerrada para a fila"}],
    distratores: ["Resposta final antes de iniciar a execução"],
    porque: ["O efeito final ainda pode estar pendente.","Uma queda ainda pode causar reentrega da mensagem.","A mensagem foi reconhecida depois do efeito."]
  },
  {
    id: "filas-q118", modulo: "filas", tipo: "associar", secao: "pratique",
    tema: "filas-metricas", grupo: "filas-contar-meta-prazo-vencimento-telemetria", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Associe cada observação aos dados mínimos necessários para medi-la por classe.",
    explicacao: "As medidas precisam de fatos diferentes. Unificar o identificador da tarefa ajuda a combinar marcações de agentes distintos.",
    pares: [{"de":"Tempo de ponta a ponta","para":"Instantes de aceite e conclusão do mesmo trabalho"},{"de":"Tempo em espera","para":"Instantes de aceite e primeiro início de processamento"},{"de":"Taxa final de falha","para":"Quantidade encerrada com erro e quantidade total encerrada"}],
    distratores: ["Espaço em disco declarado pelo produtor"],
    porque: ["A diferença abrange toda a duração percebida.","A diferença captura apenas a fila inicial.","O quociente usa apenas casos com desfecho observado."]
  },
  {
    id: "filas-q119", modulo: "filas", tipo: "lacunas", secao: "situacao-ideal",
    tema: "filas-retencao", grupo: "filas-contrato-pausa-e-leitura-tardia", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Complete o desenho que deixa um consumidor operar em horário diferente sem perder eventos já publicados.",
    explicacao: "A assinatura memoriza por onde a leitura deve continuar. O armazenamento precisa manter os registros posteriores à posição até que sejam lidos.",
    texto: "Preserve a {1} de leitura do consumidor e configure a {2} para cobrir o maior atraso esperado.",
    respostas: ["posição","retenção"],
    banco: ["posição","retenção","capacidade gráfica","origem HTTP"],
    porque: ["Permite retomar de onde parou.","Mantém o histórico durante a pausa."]
  },
  {
    id: "filas-q120", modulo: "filas", tipo: "lacunas", secao: "o-que-e",
    tema: "filas-assincronia", grupo: "filas-desacoplamento-intermediario-produtor-consumidor", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Preencha os papéis de um serviço que aceita fotos e de outro que as redimensiona horas depois.",
    explicacao: "O componente que grava a intenção é quem produz o trabalho. A etapa separada retira a tarefa da fila quando tiver capacidade para executá-la.",
    texto: "O serviço que recebe o upload é o {1} do trabalho. O serviço de redimensionamento atua como {2}.",
    respostas: ["produtor","consumidor"],
    banco: ["produtor","consumidor","banco relacional","conta de usuário"],
    porque: ["Publica a solicitação a processar.","Retira e executa a solicitação."]
  },
  {
    id: "filas-q121", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-vazao", grupo: "filas-transicao-correcao-novos-executores", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Uma fila inicia com 12.000 trabalhos antigos. Nos quatro minutos seguintes, a frota termina 700 por minuto e recebe 400 por minuto. Depois da ampliação, termina 1.000 por minuto com a mesma entrada. Quantos minutos, após a ampliação, completam a drenagem?",
    explicacao: "Nos primeiros quatro minutos, o estoque cai 1.200 e fica em 10.800. A capacidade líquida de 600 por minuto liquida o restante em 18 minutos.",
    unidade: "min",
    resposta: 18,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule a capacidade líquida inicial","operacao":"subtracao","operandos":[700,400]},{"rotulo":"Calcule o que saiu do estoque na fase inicial","operacao":"multiplicacao","operandos":[{"etapa":1},4]},{"rotulo":"Desconte a drenagem inicial","operacao":"subtracao","operandos":[12000,{"etapa":2}]},{"rotulo":"Encontre a capacidade líquida após a ampliação","operacao":"subtracao","operandos":[1000,400]},{"rotulo":"Divida o backlog pela nova capacidade líquida","operacao":"divisao","operandos":[{"etapa":3},{"etapa":4}]}]
  },
  {
    id: "filas-q122", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-retencao", grupo: "filas-agenda-cota-de-label-replay", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Durante uma manutenção entram 450 tarefas por minuto por oito minutos. Cada payload ocupa 24 kB e cada cópia tem 8 kB de metadados. São mantidas duas cópias. Quantos kB decimais são necessários sem contar compressão?",
    explicacao: "A manutenção acumula 3.600 tarefas. Cada tarefa usa 32 kB por cópia e 64 kB no total, portanto são necessários 230.400 kB.",
    unidade: "kB",
    resposta: 230400,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule quantas tarefas se acumulam","operacao":"multiplicacao","operandos":[450,8]},{"rotulo":"Some os bytes de conteúdo e metadados por cópia","operacao":"soma","operandos":[24,8]},{"rotulo":"Multiplique pelo número de cópias","operacao":"multiplicacao","operandos":[{"etapa":2},2]},{"rotulo":"Calcule o armazenamento total","operacao":"multiplicacao","operandos":[{"etapa":1},{"etapa":3}]}]
  },
  {
    id: "filas-q123", modulo: "filas", tipo: "curta", secao: "casos",
    tema: "filas-ordem", grupo: "filas-identificar-lacuna-revisao-acervo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção casos"},
    enunciado: "Uma revisão de acervo com número 89 chega quando a última revisão aplicada foi 87. Qual verificação permite identificar a falta da atualização 88 antes de aceitar 89?",
    explicacao: "A revisão guardada define a próxima posição esperada. Comparar a posição recebida com a esperada identifica uma lacuna na sequência.",
    aceitas: ["verificação de sequência","comparação de versões","verificação da próxima versão"]
  },
  {
    id: "filas-q124", modulo: "filas", tipo: "curta", secao: "aprofundamento",
    tema: "filas-distribuicao", grupo: "filas-copia-evento-cada-destino", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Um evento é publicado uma vez e a plataforma distribui cópias para auditoria, busca e relatório, cada um com progresso próprio. Como se chama esse padrão de distribuição para assinantes?",
    explicacao: "Cada recebedor tem uma obrigação diferente sobre o mesmo evento. A publicação com assinaturas evita que apenas um deles execute o trabalho.",
    aceitas: ["publicação e assinatura","publish subscribe","pub sub","pubsub"]
  },
  {
    id: "filas-q125", modulo: "filas", tipo: "curta", secao: "aprofundamento",
    tema: "filas-particionamento", grupo: "filas-numero-progresso-log-particao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Um grupo salva a posição numérica a partir da qual continuará uma partição Kafka depois de reiniciar. Como o Kafka chama essa posição?",
    explicacao: "O número indica uma posição no log ordenado daquela partição. Salvá-lo preserva um ponto para recuperar o progresso depois de falhas.",
    aceitas: ["offset","offset de consumo","offset da partição"]
  }
]);
