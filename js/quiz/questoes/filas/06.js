/* Banco de filas, parte 06. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("filas", "06.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "filas-q126", modulo: "filas", tipo: "multipla", secao: "aprofundamento",
    tema: "filas-retencao", grupo: "filas-prazo-armazenamento-mensagens-novas", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "A fila mantém eventos por 72 horas desde a publicação. Qual parâmetro controla por quanto tempo os eventos permanecem no armazenamento?",
    explicacao: "A retenção determina o tempo durante o qual a mensagem fica disponível. Após a expiração, aquele evento pode deixar de estar acessível.",
    alternativas: ["Retenção","Número de assinantes","Vazão de entrada","Prioridade"],
    correta: 0,
    porque: ["Define a janela de permanência no armazenamento.","Conta os recebedores cadastrados.","Mede admissões por unidade de tempo.","Controla preferência de atendimento."]
  },
  {
    id: "filas-q127", modulo: "filas", tipo: "multipla", secao: "aprofundamento",
    tema: "filas-visibilidade", grupo: "filas-segundo-worker-tempo-posse", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um worker adquiriu uma mensagem e ela aparece como invisível no painel. Quem tem permissão para processá-la enquanto a posse vale?",
    explicacao: "A janela de posse reserva o item para a tentativa atual no modelo descrito. Em operação normal, os outros workers aguardam uma eventual expiração ou liberação.",
    alternativas: ["Todo worker do mesmo grupo","A primeira instância do painel","O worker que obteve a posse","Qualquer produtor do tópico"],
    correta: 2,
    porque: ["A posse limita a elegibilidade do item.","O painel apenas observa o estado.","Ele tem a entrega vigente.","Produzir não adquire a entrega."]
  },
  {
    id: "filas-q128", modulo: "filas", tipo: "multipla", secao: "pros",
    tema: "filas-distribuicao", grupo: "filas-dividir-trabalho-independente", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Há várias tarefas pendentes de gerar relatórios idênticos em formato, cada qual com dados distintos. Qual arranjo usa os workers livres sem exigir que todos gerem cada relatório?",
    explicacao: "Uma fila de trabalho entrega tarefas independentes aos executores que estiverem livres. Ela aproveita paralelismo sem duplicar cada execução por desenho.",
    alternativas: ["Uma cópia de todas as tarefas para cada worker","Um worker só recebe ao fim do dia","Um fluxo síncrono entre todos os workers","Consumidores concorrentes no mesmo grupo de trabalho"],
    correta: 3,
    porque: ["O trabalho seria repetido muitas vezes.","Os demais ficariam ociosos.","O encadeamento cria dependências desnecessárias.","A tarefa fica disponível para um executor apto por tentativa."]
  },
  {
    id: "filas-q129", modulo: "filas", tipo: "multipla", secao: "contras",
    tema: "filas-contratos", grupo: "filas-somente-efeito-terminal-consulta", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Uma revisão de dados foi aceita e está aguardando uma tarefa noturna. O painel indica importação concluída com base apenas no ACK do intermediário ao produtor. Qual condição deve controlar o indicador?",
    explicacao: "O ACK mede a admissão da mensagem e não o êxito da importação. O indicador final deve usar um estado concluído gravado pelo processamento.",
    alternativas: ["Atividade de qualquer worker","Conclusão persistida da importação","Existência de um objeto bruto no armazenamento","ACK de publicação"],
    correta: 1,
    porque: ["Mostra capacidade, mas não o resultado desta revisão.","Confirma o resultado da etapa que modifica os dados.","O objeto ainda pode estar pendente de tratamento.","Estabelece apenas que a mensagem entrou no fluxo."]
  },
  {
    id: "filas-q130", modulo: "filas", tipo: "multipla", secao: "exemplos",
    tema: "filas-particionamento", grupo: "filas-cliente-topicos-log-por-produto", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "É necessário acompanhar a evolução do estoque de cada produto em ordem. Atualizações referentes a produtos diferentes podem ser lidas em paralelo. Qual repartição atende?",
    explicacao: "Um mesmo produto deve manter a mesma chave para preservar a ordem dentro da partição. Vários produtos podem seguir para partições diferentes.",
    alternativas: ["Particionar por produto","Particionar por tentativa","Usar uma chave global para todas as mensagens","Particionar por minuto de chegada"],
    correta: 0,
    porque: ["Agrupa a sequência relevante sem impor uma fila única.","Reentregas e eventos podem misturar as sequências.","Força uma fila de ordenação maior que a exigida.","O mesmo produto atravessa janelas distintas."]
  },
  {
    id: "filas-q131", modulo: "filas", tipo: "multipla", secao: "casos",
    tema: "filas-visibilidade", grupo: "filas-prazo-determinar-registros-duplicados", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "O p95 de uma conversão passou de 20 s para 35 s e a visibilidade ainda dura 25 s. A fila registrou repetição de identidades, sem subida de tráfego. Qual hipótese explica a correlação?",
    explicacao: "Parte das tentativas agora ultrapassa a posse inicial. Mensagens voltam ao conjunto elegível e podem iniciar uma nova execução antes de a antiga terminar.",
    alternativas: ["O grupo deixou de usar retenção","O painel passou a medir tamanho em kB","Expiração de posse em tarefas ainda ativas","Produtores publicaram mais trabalhos exclusivos"],
    correta: 2,
    porque: ["A retenção não determina a duração do processamento.","Uma mudança de unidade não cria reentrega real.","A duração de execução passou acima da janela em parte dos casos.","O tráfego não subiu e as identidades repetiram."]
  },
  {
    id: "filas-q132", modulo: "filas", tipo: "multipla", secao: "trade-off",
    tema: "filas-vazao", grupo: "filas-provedor-teto-consumo-ampliacao-inutil", dificuldade: "media",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção trade-off"},
    enunciado: "Uma fila de miniaturas cresce após ampliar a entrada. O provedor externo já sustenta seu limite e os workers passam tempo bloqueados aguardando resposta. Que ação contém a pressão no curto prazo?",
    explicacao: "Acrescentar workers continua limitado pela mesma dependência. Controlar a admissão compatibiliza a chegada com a vazão que o destino suporta.",
    alternativas: ["Dobrar workers sem alterar a dependência","Retirar a retenção da fila","Aumentar a frequência dos pedidos dos clientes","Limitar admissões em ritmo compatível com a saída real"],
    correta: 3,
    porque: ["Pode aumentar concorrência sem elevar conclusões.","Descartaria trabalho pendente sem corrigir a taxa de saída.","A chegada passa a exceder ainda mais as conclusões.","O estoque deixa de crescer indefinidamente se as taxas se equilibram."]
  },
  {
    id: "filas-q133", modulo: "filas", tipo: "varias", secao: "exemplos",
    tema: "filas-retencao", grupo: "filas-fim-janela-analise-eventos", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "Um novo leitor deve gerar uma auditoria do mês passado sem repetir todos os eventos nos outros serviços. Quais opções permitem a operação?",
    explicacao: "A auditoria necessita dos registros históricos e de uma posição independente para processá-los. Reenviar tudo ao tópico ativo mudaria o fluxo de todos os assinantes.",
    alternativas: ["Compartilhar posição com a produção","Exigir nova publicação pelos produtores para todos","Manter ou recuperar os registros do intervalo necessário","Criar leitor independente com posição própria"],
    corretas: [2,3],
    porque: ["A auditoria interferiria no progresso atual.","Os serviços ativos receberiam eventos antigos que não pediram.","Fornece as entradas para reconstruir a auditoria.","Evita mover outros consumidores."]
  },
  {
    id: "filas-q134", modulo: "filas", tipo: "varias", secao: "pros",
    tema: "filas-durabilidade", grupo: "filas-faltou-worker-noite-pipeline", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Durante quatro horas, nenhum worker estará ativo, mas o aceite deve permanecer disponível. Quais pontos precisam ser verificados antes da manutenção?",
    explicacao: "A fila precisa conseguir preservar as solicitações de todo o período. O limite de espaço e a retenção são requisitos independentes, pois o dado pode ser descartado pela idade mesmo se ainda houver disco.",
    alternativas: ["Confirmação antecipada de todas as tarefas recebidas","Espaço suficiente para o volume estimado do período","Retenção longa o bastante para a pausa e a drenagem","Capacidade para drenar após a retomada"],
    corretas: [1,2,3],
    porque: ["Confirmar antes do efeito permite descartá-las.","Protege o aceite contra saturação.","Os itens não expiram antes de serem processados.","O atraso não continua aumentando depois da janela."]
  },
  {
    id: "filas-q135", modulo: "filas", tipo: "varias", secao: "aprofundamento",
    tema: "filas-outbox", grupo: "filas-cancelamento-atomicidade-emitido", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um cancelamento deve chegar à logística apenas quando a venda foi realmente cancelada. A publicação pode ficar indisponível durante a transação. Quais ações respeitam a condição e preservam o envio posterior?",
    explicacao: "A transação local torna inseparáveis o estado cancelado e a intenção de publicar. Um despachante separado retoma eventos que ficaram pendentes quando o intermediário volta.",
    alternativas: ["Registrar cancelamento e intenção de envio na mesma transação","Publicar antes de atualizar a venda","Deixar um publicador retomar intenções pendentes","Guardar o evento apenas na memória da API"],
    corretas: [0,2],
    porque: ["A intenção só existe para um cancelamento confirmado.","Uma falha na atualização deixaria evento divergente.","Permite entregar após indisponibilidade.","A memória se perde se o processo cair."]
  },
  {
    id: "filas-q136", modulo: "filas", tipo: "varias", secao: "trade-off",
    tema: "filas-ordem", grupo: "filas-reaplicar-ordem-por-identidade", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Uma atualização cadastral que reexecuta efeitos a partir de um log precisa impedir tanto a duplicação quanto a sobrescrita por uma revisão antiga. Quais regras cobrem os dois casos?",
    explicacao: "A deduplicação identifica entregas da mesma operação, mas uma revisão velha pode ser uma operação diferente. A condição por versão impede que operações distintas revertam um estado vigente.",
    alternativas: ["Aplicar apenas versões compatíveis com o estado atual","Usar uma chave nova em cada reentrega","Guardar apenas a hora de chegada","Registrar a identidade da operação aplicada"],
    corretas: [0,3],
    porque: ["Garante que operações antigas não revertam a versão.","Esconde duplicatas em vez de reconhecê-las.","Uma versão antiga pode chegar depois da versão nova.","Detecta a repetição daquele efeito."]
  },
  {
    id: "filas-q137", modulo: "filas", tipo: "varias", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-expirar-codigo-apos-conversao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Um código vence às 14h01, e um provedor tem tentativa pendente que leva até 14h02. Quais controles protegem os usuários e a fila de campanhas?",
    explicacao: "O prazo deve acompanhar a mensagem durante a execução e as retentativas. A expiração do código libera recursos para outros trabalhos, enquanto a separação de classes protege a capacidade do fluxo útil.",
    alternativas: ["Repetir o código até sucesso mesmo depois da expiração","Registrar vencimentos por classe","Verificar validade antes de admitir novas tentativas","Reservar capacidade para códigos ainda válidos"],
    corretas: [1,2,3],
    porque: ["O resultado não será utilizável.","Mostra quando o prazo do usuário deixou de ser cumprido.","O sistema evita iniciar trabalho que já venceu.","Mantém atendimento da classe com prazo curto."]
  },
  {
    id: "filas-q138", modulo: "filas", tipo: "vf", secao: "trade-off",
    tema: "filas-assincronia", grupo: "filas-pico-resultado-recebimento-distinto", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Ao transferir a emissão de relatórios para uma fila, é possível reduzir o tempo de aceite e aumentar ao mesmo tempo o tempo até o relatório aparecer.",
    explicacao: "O aceite responde assim que o trabalho está registrado. O relatório final ainda depende de espera e execução, que aumentam durante uma rajada.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 0,
    porque: ["Aceite e resultado medem marcos distintos.","Um aceite rápido não elimina a espera na fila."]
  },
  {
    id: "filas-q139", modulo: "filas", tipo: "ordenar", secao: "pros",
    tema: "filas-retencao", grupo: "filas-testar-recuperacao-contabilidade", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Ordene um exercício de recuperação para provar que trabalhos aceitos ficam disponíveis durante a troca de workers.",
    explicacao: "Marcadores antes da falha permitem saber o que foi aceito no teste. Verificar o efeito e a confirmação depois da retomada conecta cada item à execução.",
    itens: ["Registrar uma lista de trabalhos de teste aceitos","Parar os workers antes de concluir toda a lista","Subir novos workers mantendo a fila persistente","Conferir efeitos concluídos com os identificadores originais"],
    porque: ["Define quais IDs devem reaparecer.","Cria trabalho pendente sem simular perda de registro.","Permite a retomada a partir da mesma fonte.","Demonstra recuperação dos itens aceitos."]
  },
  {
    id: "filas-q140", modulo: "filas", tipo: "ordenar", secao: "erros",
    tema: "filas-idempotencia", grupo: "filas-intermediario-timeout-aceite-protocolo", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "O produtor perdeu a resposta ao publicar. O broker aceita identidade de publicação. Ordene a reação que mantém a mesma intenção sem inventar uma operação nova.",
    explicacao: "A incerteza é se a primeira publicação foi gravada. Reutilizar a identidade preserva o vínculo entre a primeira tentativa e a retomada.",
    itens: ["Ler do registro local a identidade da intenção original","Consultar ou reenviar usando aquela identidade conforme o contrato do broker","Registrar localmente o sucesso quando o intermediário o confirmar"],
    porque: ["Garante que a tentativa corresponde à mesma operação.","Evita transformar a retomada em nova intenção independente.","Fecha a pendência com fundamento observável."]
  },
  {
    id: "filas-q141", modulo: "filas", tipo: "ordenar", secao: "situacao-ideal",
    tema: "filas-assincronia", grupo: "filas-agendar-dossie-por-link-consulta", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Ordene a jornada de um solicitante que envia um dossiê para processamento fora da requisição e poderá consultar o andamento.",
    explicacao: "Um protocolo precisa indicar o trabalho que foi aceito. O resultado passa a ficar disponível para consulta depois da execução.",
    itens: ["Persistir o pedido e atribuir um protocolo","Responder com protocolo e estado em processamento","Executar em segundo plano e persistir o resultado","Mostrar o resultado ao consultar o mesmo protocolo"],
    porque: ["O trabalho entra no fluxo com uma identidade.","O solicitante recebe um meio de acompanhamento.","O desfecho deixa de ser desconhecido.","A consulta usa a identidade atribuída no aceite."]
  },
  {
    id: "filas-q142", modulo: "filas", tipo: "associar", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-inscricao-assinaturas-niveis-efeito", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Associe o comportamento pretendido ao ajuste de assinatura que o torna possível.",
    explicacao: "Há necessidades distintas de distribuição e recuperação. A inscrição correta depende de quantos serviços devem executar cada evento e de quais devem manter progresso próprio.",
    pares: [{"de":"Monitoramento e faturamento tratam cada confirmação","para":"Um grupo para cada serviço"},{"de":"Instâncias idênticas dividem o faturamento","para":"Várias instâncias no mesmo grupo"},{"de":"Uma auditoria nova precisa de histórico retido","para":"Grupo próprio posicionado no início do período"}],
    distratores: ["Grupo global com uma posição gravada por todos os serviços"],
    porque: ["Os serviços recebem entregas independentes do mesmo evento.","Cada instância compartilha o trabalho pendente do grupo.","O trabalho histórico é lido fora do fluxo existente."]
  },
  {
    id: "filas-q143", modulo: "filas", tipo: "associar", secao: "pratique",
    tema: "filas-metricas", grupo: "filas-perfil-incidente-conversoes-tipos", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Durante uma conversão de vídeo, relacione as evidências à hipótese que pode explicar cada sinal, assumindo que a medição está correta.",
    explicacao: "A chegada, a duração de execução e as falhas terminais apontam para frentes diferentes. O quadro precisa separar fila acumulada, processamento lento e rejeição permanente.",
    pares: [{"de":"Chegada dobra e a conclusão por worker permanece igual","para":"Maior demanda de entrada"},{"de":"Os próprios transcodes passam de dois para seis minutos","para":"Execução individual degradada"},{"de":"Os arquivos de um único formato sempre acabam na DLQ","para":"Incompatibilidade do formato com o consumidor"}],
    distratores: ["Diminuição do prazo de retenção dos arquivos concluídos"],
    porque: ["O produtor passou a criar trabalho com mais frequência.","O tempo de processamento aumentou.","A falha persistente acompanha um tipo específico."]
  },
  {
    id: "filas-q144", modulo: "filas", tipo: "lacunas", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-medir-lacuna-provedor-codigo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Complete o painel de códigos de acesso para detectar demora até o usuário e pressão sobre a capacidade do provedor.",
    explicacao: "O atraso relevante inclui todas as etapas entre o aceite e a entrega. A taxa agregada ajuda a detectar proximidade da capacidade do recurso compartilhado.",
    texto: "Acompanhe o {1} por classe e compare a {2} com o limite acordado do provedor.",
    respostas: ["tempo de ponta a ponta","taxa agregada de envio"],
    banco: ["tempo de ponta a ponta","taxa agregada de envio","tamanho médio do log","quantidade de campos JSON"],
    porque: ["Captura a demora que afeta o usuário.","Inclui os fluxos que competem pela mesma capacidade."]
  },
  {
    id: "filas-q145", modulo: "filas", tipo: "lacunas", secao: "aprofundamento",
    tema: "filas-idempotencia", grupo: "filas-chave-transacional-repeticao-reembolso", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Complete a proteção de um reembolso que pode voltar após o worker perder o reconhecimento.",
    explicacao: "A chave precisa identificar o reembolso, mesmo quando a entrega é repetida. A escrita do registro e do efeito em uma transação elimina a janela entre os dois efeitos.",
    texto: "Reutilize a {1} em todas as tentativas e grave o efeito junto com a marca de processamento em uma {2}.",
    respostas: ["chave de idempotência","transação"],
    banco: ["chave de idempotência","transação","assinatura independente","janela de retenção"],
    porque: ["Reúne entregas que representam o mesmo reembolso.","Mantém efeito e marca de processamento consistentes."]
  },
  {
    id: "filas-q146", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-vazao", grupo: "filas-terminar-lote-com-paradas-agendadas", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Um laboratório precisa processar 910 tarefas em 20 minutos. Um worker conclui quatro tarefas a cada 20 segundos e ficará indisponível durante cinco minutos desse intervalo. Quantos workers iguais são necessários?",
    explicacao: "Cada worker tem 900 segundos ativos, ou 45 intervalos de 20 segundos. São 180 tarefas por worker, e 910 tarefas exigem seis quando arredondamos para cima.",
    unidade: "workers",
    resposta: 6,
    tolerancia: 0,
    passos: [{"rotulo":"Desconte os minutos de indisponibilidade","operacao":"subtracao","operandos":[20,5]},{"rotulo":"Converta os minutos disponíveis em segundos","operacao":"multiplicacao","operandos":[{"etapa":1},60]},{"rotulo":"Calcule a quantidade de intervalos","operacao":"divisao","operandos":[{"etapa":2},20]},{"rotulo":"Calcule tarefas concluídas por worker","operacao":"multiplicacao","operandos":[{"etapa":3},4]},{"rotulo":"Divida o volume por essa capacidade","operacao":"divisao","operandos":[910,{"etapa":4}]},{"rotulo":"Arredonde a quantidade de workers para cima","operacao":"arredondar-cima","operandos":[{"etapa":5}]}]
  },
  {
    id: "filas-q147", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-metricas", grupo: "filas-taxa-duplicatas-aceites-analise", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Uma janela registrou 2.500 entregas. O consumidor descartou 145 repetições e os outros itens eram únicos. Qual percentual das entregas corresponde às repetições detectadas?",
    explicacao: "A taxa usa entregas observadas no denominador, inclusive as repetidas. Dividir 145 por 2.500 e multiplicar por 100 produz 5,8%.",
    unidade: "%",
    resposta: 5.8,
    tolerancia: 0,
    passos: [{"rotulo":"Divida as repetições pelo número de entregas","operacao":"divisao","operandos":[145,2500]},{"rotulo":"Converta a fração em percentual","operacao":"multiplicacao","operandos":[{"etapa":1},100]}]
  },
  {
    id: "filas-q148", modulo: "filas", tipo: "curta", secao: "exemplos",
    tema: "filas-contratos", grupo: "filas-espera-programada-antes-da-entrega", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, controle dos prazos, com Amazon SQS Developer Guide, Delay queues and message timers"},
    enunciado: "Uma mensagem é persistida às 10h, mas nenhum trabalhador deve poder recebê-la antes das 10h15 porque o resultado precisa de um prazo de revisão. Como se chama essa forma de entrega programada?",
    explicacao: "A mensagem permanece armazenada desde o aceite e só se torna elegível no horário programado. O atraso controla o início da entrega, enquanto a retenção controla por quanto tempo o registro permanece disponível.",
    aceitas: ["entrega adiada","entrega com atraso","entrega programada","delayed delivery"]
  },
  {
    id: "filas-q149", modulo: "filas", tipo: "curta", secao: "casos",
    tema: "filas-contrapressao", grupo: "filas-orcamento-de-aceites-durante-pico", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Um serviço verifica se há espaço seguro antes de aceitar cada novo trabalho e devolve uma rejeição temporária ao atingir sua cota. Qual é o nome dessa decisão no ponto de entrada?",
    explicacao: "O serviço decide quais pedidos podem entrar sem violar a capacidade já comprometida. A resposta temporária informa que o cliente pode tentar outra vez quando houver margem.",
    aceitas: ["controle de admissão","controle de entrada","admission control"]
  },
  {
    id: "filas-q150", modulo: "filas", tipo: "curta", secao: "aprofundamento",
    tema: "filas-metricas", grupo: "filas-logs-identidade-entre-produtor-worker", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Um traço liga as linhas da API, do intermediário e do worker que pertencem ao mesmo pedido, mesmo quando os três sistemas escolhem seus próprios IDs internos. Como se chama o campo compartilhado que os vincula?",
    explicacao: "O identificador transita com o trabalho por fronteiras de serviço. Ele permite reconstruir os eventos do pedido sem depender dos IDs locais.",
    aceitas: ["identificador de correlação","id de correlação","correlation id"]
  }
]);
