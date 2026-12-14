/* Banco de filas, parte 08. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("filas", "08.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "filas-q176", modulo: "filas", tipo: "multipla", secao: "aprofundamento",
    tema: "filas-visibilidade", grupo: "filas-remover-mensagem-apos-resultado", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Quando um consumidor informa ao intermediário que concluiu um trabalho com sucesso, como se chama essa confirmação?",
    explicacao: "O reconhecimento informa que aquela entrega já cumpriu sua obrigação. No fluxo descrito, o intermediário pode encerrar a entrega depois de receber essa confirmação.",
    alternativas: ["ACK","Checksum","Backlog","Jitter"],
    correta: 0,
    porque: ["Representa o reconhecimento de sucesso.","Confere a integridade de dados.","Representa o volume ainda pendente.","Representa variação de tempo entre tentativas."]
  },
  {
    id: "filas-q177", modulo: "filas", tipo: "multipla", secao: "pratique",
    tema: "filas-metricas", grupo: "filas-entradas-superam-processadas-acumulo", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Em um minuto, a fila recebeu 120 tarefas e concluiu 80. Nenhuma outra tarefa saiu da fila. Quanto cresceu o total de trabalho pendente?",
    explicacao: "A entrada acrescentou 120 tarefas e a conclusão retirou 80. A diferença entre esses movimentos é 40.",
    alternativas: ["120 tarefas","200 tarefas","40 tarefas","80 tarefas"],
    correta: 2,
    porque: ["É apenas o volume recebido.","Somar entradas e conclusões ignora que elas atuam em sentidos opostos.","É o saldo entre entradas e saídas.","É apenas o volume concluído."]
  },
  {
    id: "filas-q178", modulo: "filas", tipo: "multipla", secao: "trade-off",
    tema: "filas-assincronia", grupo: "filas-confirmar-agendamento-entrega-lenta", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Uma clínica registra um pedido de laudo agora e poderá disponibilizá-lo no fim do dia. Que resposta inicial combina com a fila usada no cenário?",
    explicacao: "O aceite reconhece que existe solicitação registrada. A criação do laudo depende da execução posterior.",
    alternativas: ["Laudo concluído e disponível","Pedido cancelado pelo worker","Falha definitiva no laudo","Solicitação recebida com protocolo"],
    correta: 3,
    porque: ["A execução ainda não terminou.","Não há cancelamento registrado.","O resultado da execução ainda não é conhecido.","Indica corretamente o estado inicial."]
  },
  {
    id: "filas-q179", modulo: "filas", tipo: "multipla", secao: "erros",
    tema: "filas-durabilidade", grupo: "filas-reentrega-nao-sobrevive-falta-disco", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Um sistema promete retomar tarefas depois de reiniciar o intermediário, mas armazena as tarefas pendentes apenas em memória. O que falta para cumprir a promessa?",
    explicacao: "As mensagens precisam sobreviver à perda da memória do processo. Um registro persistente oferece fonte de recuperação após reinício.",
    alternativas: ["Mais conexões HTTP ao painel","Persistência do trabalho pendente","Confirmação ao produtor antes de salvar","Mais produtores simultâneos"],
    correta: 1,
    porque: ["Permite mais observação sem restaurar tarefas.","O registro continua disponível depois da reinicialização.","Aumenta a janela de perda.","Aumenta o número de entradas sem preservar o estado."]
  },
  {
    id: "filas-q180", modulo: "filas", tipo: "multipla", secao: "situacao-ideal",
    tema: "filas-contratos", grupo: "filas-orcamento-imediato-validacao-externa", dificuldade: "media",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção situacao-ideal"},
    enunciado: "Um comprador só pode concluir a compra se souber na hora que o estoque está reservado. Qual parte precisa de um resultado síncrono para liberar o botão de pagar?",
    explicacao: "A regra exige uma decisão de estoque antes de prosseguir. Notificação e relatórios podem continuar em fluxos assíncronos sem mudar essa autorização.",
    alternativas: ["Validação e reserva do estoque exigido","Envio do recibo por e-mail","Geração do relatório diário","Reindexação de produtos na busca"],
    correta: 0,
    porque: ["O botão depende de saber se a reserva ocorreu.","Pode ocorrer depois da compra.","O relatório não libera o pedido individual.","A busca não é a confirmação de reserva."]
  },
  {
    id: "filas-q181", modulo: "filas", tipo: "multipla", secao: "exemplos",
    tema: "filas-particionamento", grupo: "filas-limite-workers-maior-que-particoes", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Um grupo Kafka tem cinco partições e oito instâncias de consumo. No modelo em que uma partição usa no máximo uma instância do grupo simultaneamente, qual limite vale para instâncias ativas?",
    explicacao: "Cada partição precisa ser atribuída a um único consumidor do grupo por vez. Com cinco partições, no máximo cinco instâncias podem ter atribuições ao mesmo tempo.",
    alternativas: ["Treze instâncias podem ter atribuições","Apenas uma instância pode processar todo o tópico","Cinco instâncias podem ter partição atribuída","Oito instâncias sempre ficam ativas"],
    correta: 2,
    porque: ["A soma de consumidores e partições não define o limite.","Partições distintas podem ser trabalhadas separadamente.","Há apenas cinco unidades independentes de atribuição.","Três instâncias podem ficar sem partição."]
  },
  {
    id: "filas-q182", modulo: "filas", tipo: "multipla", secao: "casos",
    tema: "filas-idempotencia", grupo: "filas-deduplicar-timeout-identificador-negocio", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Dois lotes diferentes podem conter a mesma prestação a cobrar. A identidade do lote muda ao reenviar e o sistema só pode cobrar uma vez por prestação. Que chave resolve essa exigência?",
    explicacao: "A deduplicação deve usar a identidade do efeito de negócio. O identificador do lote agrupa o transporte e pode variar sem que a obrigação tenha mudado.",
    alternativas: ["Nome do arquivo de transporte","Horário de chegada do lote","Identificador aleatório do worker","Chave estável da prestação devida"],
    correta: 3,
    porque: ["O nome pode mudar entre retentativas.","O mesmo pagamento pode chegar em horários diferentes.","Mudar de worker mudaria a identidade da suposta cobrança.","Reconhece a mesma obrigação em diferentes lotes."]
  },
  {
    id: "filas-q183", modulo: "filas", tipo: "varias", secao: "aprofundamento",
    tema: "filas-outbox", grupo: "filas-outbox-antes-e-depois-despacho", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um publicador precisa recuperar pedidos gravados durante uma interrupção do broker sem afirmar que todos vão ter um único envio. Quais garantias devem aparecer no desenho?",
    explicacao: "A transação guarda a intenção antes de devolver o aceite. Se a falha ocorrer entre envio e atualização do marcador, a publicação pode se repetir, então o efeito deve ser idempotente.",
    alternativas: ["Intenção durável registrada junto do pedido","Tratamento idempotente no consumidor","Novo identificador do pedido para cada tentativa","Marcar publicado antes de contactar o broker"],
    corretas: [0,1],
    porque: ["A intenção continua disponível após a falha.","A reentrega não duplica o efeito final.","Cria identidades diferentes para a mesma obrigação.","Uma queda pode deixar uma confirmação falsa."]
  },
  {
    id: "filas-q184", modulo: "filas", tipo: "varias", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-preventiva-provedor-prioridade-classe", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Uma clínica tem notificações críticas e boletins. A capacidade do provedor oscila e o boletim não pode usar a reserva necessária às críticas. Quais limites atendem ao desenho?",
    explicacao: "A cota de saída precisa acompanhar a capacidade compartilhada. A reserva para o tráfego crítico garante que boletins não ocupem toda a margem nos períodos de oscilação.",
    alternativas: ["Ajustar teto da saída total à capacidade observada","Usar a capacidade crítica para demandar boletins mesmo com críticos pendentes","Usar apenas a média diária de envios para controlar rajadas","Separar capacidade reservada para notificações críticas"],
    corretas: [0,3],
    porque: ["Mantém o total de tentativas dentro do limite externo.","Quebra a reserva que o requisito exige.","A média não controla sobrecarga no minuto.","O lote não consome a parcela necessária ao fluxo crítico."]
  },
  {
    id: "filas-q185", modulo: "filas", tipo: "varias", secao: "contras",
    tema: "filas-retry", grupo: "filas-falha-destino-refazer-recibo-local", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Um provedor retorna erro permanente para um formato e erro temporário para sobrecarga. Quais regras reduzem perda de evidência e desperdício de capacidade?",
    explicacao: "Separar tipos de falha mantém retentativas úteis para situações que podem mudar. Erros permanentes vão para análise após tratamento previsto, sem bloquear o processamento principal.",
    alternativas: ["Repetir sem limite os casos com formato inválido","Isolar erros permanentes para inspeção","Registrar motivo e versão de mensagens incompatíveis","Tentar erros temporários com espera e limite"],
    corretas: [1,2,3],
    porque: ["O formato não será corrigido pela repetição.","Os casos incompatíveis não monopolizam o fluxo.","Preserva evidência para corrigir o erro. ","O destino tem tempo de recuperar sem receber rajada contínua."]
  },
  {
    id: "filas-q186", modulo: "filas", tipo: "varias", secao: "trade-off",
    tema: "filas-contrapressao", grupo: "filas-sinal-duplo-fila-pequena-atraso-alto", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção trade-off"},
    enunciado: "A profundidade de uma fila está estável, mas alguns itens antigos quase expiram porque trabalhos novos ganham preferência. Quais controles diagnosticam e tratam o risco?",
    explicacao: "A profundidade estável não prova que todos os itens avançam. A idade por classe e uma garantia mínima de progresso permitem encontrar e corrigir o acúmulo seletivo.",
    alternativas: ["Investigar se trabalhos recentes furam a ordem da classe antiga","Medir a idade do item mais antigo por classe","Reservar oportunidades mínimas para classes esquecidas","Concluir que todo item está bem porque o volume total está estável"],
    corretas: [0,1,2],
    porque: ["Identifica a decisão de escalonamento que pode causar fome.","Detecta a espera dos itens que não avançam.","Reduz espera causada por prioridade estrita.","O total oculta a distribuição do atraso."]
  },
  {
    id: "filas-q187", modulo: "filas", tipo: "vf", secao: "erros",
    tema: "filas-idempotencia", grupo: "filas-mesma-identidade-entrega-efeito", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Uma notificação processada com chave idempotente ainda pode ser entregue duas vezes pelo intermediário sem produzir duas alterações no registro de negócio.",
    explicacao: "A idempotência protege o efeito de uma operação repetida. Ela não exige que o intermediário elimine todas as reentregas.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 0,
    porque: ["O mesmo efeito pode ser reconhecido pela chave de negócio.","A repetição de transporte e a repetição do efeito são fenômenos diferentes."]
  },
  {
    id: "filas-q188", modulo: "filas", tipo: "vf", secao: "pros",
    tema: "filas-durabilidade", grupo: "filas-atraso-retencao-descarte-inevitavel", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "A persistência em disco garante que um consumidor possa recuperar uma mensagem mesmo depois de ela expirar e ser removida pela política de retenção.",
    explicacao: "Persistir protege contra perda de memória enquanto a mensagem está retida. Uma mensagem removida após expiração só voltará a existir se houver outra fonte preservada.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 1,
    porque: ["A política pode apagar o dado persistido.","Após remoção não há registro para ler na fila descrita."]
  },
  {
    id: "filas-q189", modulo: "filas", tipo: "ordenar", secao: "aprofundamento",
    tema: "filas-retry", grupo: "filas-repetir-transitorio-segundo-prazo", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Ordene a decisão do worker ao receber erro temporário em notificação que tem prazo final. A política usa retentativa limitada.",
    explicacao: "Classificar a falha define se uma nova tentativa é útil. O próximo horário precisa caber no prazo antes de se gastar nova capacidade.",
    itens: ["Classificar a falha e preservar sua identidade","Calcular a próxima espera conforme a política","Comparar o horário e o tempo previsto com o prazo final","Repetir apenas se a janela e o orçamento permitirem"],
    porque: ["Define se o caso pode mudar de resultado.","Obtém o horário mínimo para repetir.","Impede iniciar tentativa que já não tenha utilidade.","Respeita os limites do contrato."]
  },
  {
    id: "filas-q190", modulo: "filas", tipo: "ordenar", secao: "erros",
    tema: "filas-contrapressao", grupo: "filas-interromper-entrada-sem-perder-aceites", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção erros"},
    enunciado: "Uma fila dominada por novos pedidos alcança o limiar de segurança. Ordene a contenção de forma que pedidos já aceitos continuem recuperáveis.",
    explicacao: "Controlar o ingresso protege o backlog no qual já existe compromisso. O fluxo pode crescer novamente quando as medições demonstram margem sustentável.",
    itens: ["Ativar controle de entrada sem apagar o backlog","Manter o consumo dentro da capacidade a jusante","Medir espaço livre e idade dos itens ao longo da drenagem","Reabrir gradualmente após recuperar margem"],
    porque: ["Evita ampliar a pressão e preserva os trabalhos já aceitos.","Drena a fila sem derrubar a dependência.","Determina se a recuperação é estável.","Evita voltar de imediato à saturação."]
  },
  {
    id: "filas-q191", modulo: "filas", tipo: "associar", secao: "casos",
    tema: "filas-contratos", grupo: "filas-aceite-estados-processamento-resultado", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção casos"},
    enunciado: "Associe cada estado de uma importação de cadastro à resposta correta para o solicitante. O efeito só pode ser mostrado depois de persistido.",
    explicacao: "A interface acompanha marcos observáveis do fluxo assíncrono. Diferenciar admissão de execução e de conclusão permite renderizar um estado fiel ao que ocorreu.",
    pares: [{"de":"Arquivo e tarefa já gravados, sem execução","para":"Solicitação recebida, aguarde processamento"},{"de":"Worker começou e valida os registros","para":"Validação em andamento"},{"de":"Dados aplicados e resultado gravado","para":"Importação concluída com resultado consultável"}],
    distratores: ["Importação concluída antes de gravar o arquivo"],
    porque: ["O pedido entrou no fluxo.","O sistema ainda não conhece o resultado final.","O estado final tem comprovação persistida."]
  },
  {
    id: "filas-q192", modulo: "filas", tipo: "associar", secao: "exemplos",
    tema: "filas-particionamento", grupo: "filas-separar-lag-replay-quota-particao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Associe cada falha observada em um tópico particionado ao ajuste que investiga seu escopo.",
    explicacao: "A distribuição precisa distinguir gargalo por partição, falta de dados históricos e problemas no fluxo inteiro. Tratar todos os sintomas como falta de consumidores pode mascarar a causa real.",
    pares: [{"de":"Uma partição concentra quase toda a entrada de um único cliente","para":"Verificar concentração pela chave de partição"},{"de":"O replay quer começar antes do registro mais antigo","para":"Verificar política de retenção e arquivo histórico"},{"de":"Todas as partições têm atraso quando o destino fica lento","para":"Verificar a capacidade compartilhada do destino"}],
    distratores: ["Trocar a senha do painel de observação"],
    porque: ["Uma chave quente leva muitos eventos à mesma unidade.","A leitura só encontra dados ainda existentes ou arquivados.","O gargalo comum afeta vários fluxos ao mesmo tempo."]
  },
  {
    id: "filas-q193", modulo: "filas", tipo: "associar", secao: "aprofundamento",
    tema: "filas-idempotencia", grupo: "filas-tipos-de-chave-pedido-campo", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Associe cada objetivo de uma cadeia de processamento de pedidos ao identificador que controla essa fronteira.",
    explicacao: "A identidade de negócio, a chave de partição e a posição de leitura cobrem problemas distintos. Usar a chave errada pode manter a ordenação e ainda duplicar a cobrança, ou vice-versa.",
    pares: [{"de":"Não cobrar duas vezes pelo mesmo pedido confirmado","para":"Chave de idempotência de cobrança"},{"de":"Manter um fluxo ordenado por cliente","para":"Chave de partição por cliente"},{"de":"Retomar a leitura de um log após reinício","para":"Offset confirmado pelo consumidor"}],
    distratores: ["Tamanho do payload em bytes"],
    porque: ["Repetições representam o mesmo efeito de negócio.","Eventos do mesmo cliente são roteados juntos.","Aponta para o progresso de leitura."]
  },
  {
    id: "filas-q194", modulo: "filas", tipo: "lacunas", secao: "pros",
    tema: "filas-particionamento", grupo: "filas-ordem-paralela-conta-venda", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Complete o desenho que conserva a ordem de um pedido e permite processar outros pedidos em paralelo.",
    explicacao: "Pedidos distintos podem usar partições diferentes. A constância da chave garante que alterações do mesmo pedido passem pela mesma sequência.",
    texto: "Defina uma {1} baseada no pedido e preserve a sequência dentro de cada {2}.",
    respostas: ["chave de partição","partição"],
    banco: ["chave de partição","partição","mensagem venenosa","janela de expansão"],
    porque: ["Associa eventos relacionados à mesma unidade.","Define a fronteira da ordem garantida."]
  },
  {
    id: "filas-q195", modulo: "filas", tipo: "lacunas", secao: "aprofundamento",
    tema: "filas-outbox", grupo: "filas-consumidor-duplicacao-publicacao-intencao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Complete a arquitetura que tenta publicar novamente quando o marcador está pendente, mas evita cobrar em dobro no destino.",
    explicacao: "O envio pode repetir se a primeira confirmação se perder. O consumidor aplica um efeito seguro se as tentativas repetidas carregam uma identidade estável.",
    texto: "O despachante repete a publicação com o mesmo {1}; o consumidor usa {2} para preservar uma única cobrança.",
    respostas: ["identificador de evento","idempotência"],
    banco: ["identificador de evento","idempotência","relógio do sistema","recepção antecipada"],
    porque: ["Permite reconhecer entregas relacionadas.","Mantém o efeito de negócio em uma cobrança."]
  },
  {
    id: "filas-q196", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-espera", grupo: "filas-prazo-dependencia-retentativas-acumulo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "O prazo de entrega de um comprovante é de 180 segundos após o aceite. A execução ocupa 30 segundos, o provedor pode exigir esperas de 15 e 25 segundos e uma nova execução ocupa mais 35 segundos. Qual o máximo de segundos em espera inicial para cumprir o prazo com toda essa sequência?",
    explicacao: "As execuções somam 65 segundos e as esperas do provedor somam 40. O total operacional de 105 segundos deixa 75 para a espera inicial.",
    unidade: "s",
    resposta: 75,
    tolerancia: 0,
    passos: [{"rotulo":"Some as durações de execução","operacao":"soma","operandos":[30,35]},{"rotulo":"Some as esperas externas","operacao":"soma","operandos":[15,25]},{"rotulo":"Calcule o gasto operacional","operacao":"soma","operandos":[{"etapa":1},{"etapa":2}]},{"rotulo":"Subtraia o gasto do prazo","operacao":"subtracao","operandos":[180,{"etapa":3}]}]
  },
  {
    id: "filas-q197", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-durabilidade", grupo: "filas-espaco-dois-fluxos-pauda-gravacao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Uma manutenção dura cinco minutos. O fluxo A grava 30 MB por minuto e exige três cópias. O fluxo B grava 50 MB por minuto e exige duas cópias. Sem expiração durante a pausa, quantos MB decimais serão acrescentados no total?",
    explicacao: "O fluxo A usa 90 MB por minuto com as cópias, e B usa 100 MB por minuto. Juntos ocupam 190 MB por minuto, ou 950 MB em cinco minutos.",
    unidade: "MB",
    resposta: 950,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule o consumo do fluxo A","operacao":"multiplicacao","operandos":[30,3]},{"rotulo":"Calcule o consumo do fluxo B","operacao":"multiplicacao","operandos":[50,2]},{"rotulo":"Some as gravações por minuto","operacao":"soma","operandos":[{"etapa":1},{"etapa":2}]},{"rotulo":"Aplique o tempo de manutenção","operacao":"multiplicacao","operandos":[{"etapa":3},5]}]
  },
  {
    id: "filas-q198", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-prioridade", grupo: "filas-falta-classe-apos-reducao-provedor", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Um provedor limita o total a 900 notificações por minuto e o produto reserva 20% para críticas. As críticas chegam a 240 por minuto e podem usar também toda capacidade que sobrar após 690 notificações normais. Quantas críticas ficam pendentes após seis minutos com essa carga, partindo de fila vazia?",
    explicacao: "A reserva crítica é 180 por minuto e o restante admite 720 normais, das quais só chegam 690. Com 210 críticas concluídas por minuto, sobram 30 por minuto, totalizando 180 em seis minutos.",
    unidade: "notificações",
    resposta: 180,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule a reserva crítica","operacao":"multiplicacao","operandos":[900,0.2]},{"rotulo":"Calcule o limite normal sem empréstimo","operacao":"subtracao","operandos":[900,{"etapa":1}]},{"rotulo":"Desconte a chegada normal para encontrar a folga","operacao":"subtracao","operandos":[{"etapa":2},690]},{"rotulo":"Some reserva e folga","operacao":"soma","operandos":[{"etapa":1},{"etapa":3}]},{"rotulo":"Calcule as críticas acumuladas por minuto","operacao":"subtracao","operandos":[240,{"etapa":4}]},{"rotulo":"Aplique a duração do pico","operacao":"multiplicacao","operandos":[{"etapa":5},6]}]
  },
  {
    id: "filas-q199", modulo: "filas", tipo: "curta", secao: "aprofundamento",
    tema: "filas-retry", grupo: "filas-limite-de-repeticao-trabalho-rejeitado", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "A política de uma fila tenta um trabalho, permite no máximo mais três execuções e depois o separa para análise. Como se chama o teto que limita a repetição do trabalho?",
    explicacao: "O teto impede que uma única tarefa gere execução indefinida. Depois de esgotar as tentativas, o encaminhamento para análise deixa os outros trabalhos progredirem.",
    aceitas: ["limite de tentativas","limite de retentativas","limite de retries","orçamento de tentativas"]
  },
  {
    id: "filas-q200", modulo: "filas", tipo: "curta", secao: "casos",
    tema: "filas-retencao", grupo: "filas-posicao-de-reinicio-ultima-etapa", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção casos"},
    enunciado: "Um executor registra periodicamente seu progresso durante uma importação grande e consegue reiniciar depois do último trecho confirmado. Qual nome se dá a esse ponto durável de progresso?",
    explicacao: "O registro durável reduz a quantidade de trabalho que precisa ser repetida após falha. Ele indica até qual trecho a importação foi concluída com segurança.",
    aceitas: ["checkpoint","ponto de controle","marco de progresso"]
  }
]);
