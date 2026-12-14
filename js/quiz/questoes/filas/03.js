/* Banco de filas, parte 03. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("filas", "03.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "filas-q51", modulo: "filas", tipo: "multipla", secao: "o-que-e",
    tema: "filas-durabilidade", grupo: "filas-registro-indisponibilidade-etiquetas", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "O serviço de etiquetas ficará fora por dez minutos. Que componente guarda os pedidos já aceitos até a retomada?",
    explicacao: "Uma fila persistente mantém as solicitações gravadas enquanto os executores estão indisponíveis. O consumidor busca esses trabalhos depois da recuperação.",
    alternativas: ["Fila persistente de trabalhos","Contador de estados","Balanceador de tráfego","Cache local do executor"],
    correta: 0,
    porque: ["A persistência conserva as solicitações pendentes.","O contador não contém os pedidos.","O balanceador distribui chamadas sem reter trabalhos.","A memória do executor fica indisponível com ele."]
  },
  {
    id: "filas-q52", modulo: "filas", tipo: "multipla", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-assinantes-catalogo-evento", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Estoque e busca precisam receber toda alteração do catálogo. Qual modelo entrega uma cópia a cada um?",
    explicacao: "Cada assinante mantém seu próprio progresso no barramento. Se os dois disputam a mesma fila, apenas um recebe cada trabalho em condições normais.",
    alternativas: ["Fila de trabalho compartilhada","Bloqueio global","Publicação com assinaturas independentes","Balanceamento TCP"],
    correta: 2,
    porque: ["As instâncias competem por itens.","O bloqueio limita concorrência, mas não tem fan-out.","Cada assinante recebe sua cópia.","A conexão vai para um destino por vez."]
  },
  {
    id: "filas-q53", modulo: "filas", tipo: "multipla", secao: "erros",
    tema: "filas-contratos", grupo: "filas-sucesso-apos-aceite", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "O painel mostra cobrança confirmada assim que o pedido entra na fila. Qual estado deve aparecer até o pagamento completar?",
    explicacao: "O aceite confirma que o pedido entrou no fluxo. O resultado da cobrança só existe depois que o consumidor termina.",
    alternativas: ["Pedido inexistente","Cobrança estornada","Pagamento confirmado","Pagamento pendente"],
    correta: 3,
    porque: ["A interface distingue os dois pontos do ciclo.","O resultado ainda não existe.","O aceite já registrou o pedido.","Não ocorreu cobrança a estornar."]
  },
  {
    id: "filas-q54", modulo: "filas", tipo: "multipla", secao: "contras",
    tema: "filas-visibilidade", grupo: "filas-prazo-exportacao-unica", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um exportador leva nove minutos e a posse da mensagem vale cinco. Qual ajuste impede reentregas provocadas exclusivamente por esse prazo curto?",
    explicacao: "O prazo de visibilidade começa no recebimento. Se ele expira com o trabalho em curso, outro consumidor pode pegar a mesma mensagem.",
    alternativas: ["Encurtar a retenção após publicar","Estender a visibilidade enquanto o trabalho progride","Acrescentar outro produtor","Subir o limite de erros permanentes"],
    correta: 1,
    porque: ["A retenção muda por quanto tempo o item existe.","A renovação mantém a posse até a conclusão.","Novas publicações não renovam a posse.","O limite não muda o instante da primeira reentrega."]
  },
  {
    id: "filas-q55", modulo: "filas", tipo: "multipla", secao: "pros",
    tema: "filas-assincronia", grupo: "filas-fatura-email-independente", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "O portal só precisa mostrar que recebeu uma solicitação de segunda via, e a geração do PDF demora oito segundos. Qual limite de responsabilidade reduz a demora do aceite?",
    explicacao: "A API pode aceitar a solicitação com segurança depois de enfileirar o trabalho. Um executor gera o PDF fora do ciclo da requisição.",
    alternativas: ["A API registra a tarefa e o executor gera o PDF","O navegador consulta o executor até gerar o arquivo","O executor só lê tarefas depois de gerar o arquivo","O produtor espera o download pelo usuário"],
    correta: 0,
    porque: ["A geração sai do tempo de resposta da API.","A geração permanece no caminho síncrono do aceite.","A geração depende dos dados da tarefa.","A espera fica ainda mais longa."]
  },
  {
    id: "filas-q56", modulo: "filas", tipo: "multipla", secao: "trade-off",
    tema: "filas-prioridade", grupo: "filas-relatorios-minimo-garantido", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Uma fila urgente recebe tráfego continuamente. A rotina normal precisa avançar mesmo durante esse período. Qual escalonamento respeita o requisito?",
    explicacao: "Prioridade estrita pode deixar a classe normal sem progresso em períodos longos. Uma reserva mínima garante serviço a ela enquanto o restante atende urgências.",
    alternativas: ["Servir a fila normal apenas após esvaziar a urgente","Aumentar a retenção da fila normal","Reservar uma parcela de consumo para a fila normal","Aumentar o prazo dos itens urgentes"],
    correta: 2,
    porque: ["Tráfego urgente contínuo pode bloquear a classe normal.","Isso conserva os itens por mais tempo sem fazê-los avançar.","O lote mantém capacidade mesmo sob carga urgente.","O escalonador continua priorizando a fila urgente."]
  },
  {
    id: "filas-q57", modulo: "filas", tipo: "multipla", secao: "casos",
    tema: "filas-ordem", grupo: "filas-atualizacao-fora-de-ordem-placar", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um placar recebeu a versão 18 de uma partida e depois uma reentrega da versão 17. Qual regra evita que o painel volte ao placar antigo?",
    explicacao: "Cada versão identifica a atualização mais recente da mesma partida. Uma escrita condicional permite aceitar a versão nova e ignorar a mais antiga.",
    alternativas: ["Salvar ambas no mesmo campo sem comparar","Apagar a versão 18 e solicitar a 17 novamente","Ordenar por instante de chegada","Aplicar apenas versões maiores que a já persistida"],
    correta: 3,
    porque: ["A gravação posterior pode sobrescrever 18.","Isso reinstala a atualização antiga.","A versão 17 foi a última a chegar.","O placar só pode avançar."]
  },
  {
    id: "filas-q58", modulo: "filas", tipo: "varias", secao: "situacao-ideal",
    tema: "filas-contratos", grupo: "filas-inscricao-congresso-aceite", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Um congresso aceita inscrições em lote e confirma a vaga depois. Que dois elementos tornam o contrato assíncrono inteligível para o participante?",
    explicacao: "O identificador permite voltar ao registro da mesma solicitação. Estados distintos comunicam recebimento sem prometer uma vaga ainda não atribuída.",
    alternativas: ["Contagem interna de threads na resposta","Identificador consultável da inscrição","Estado de vaga confirmada no aceite","Estado pendente antes da confirmação"],
    corretas: [1,3],
    porque: ["A contagem não informa o resultado da inscrição.","O participante encontra a mesma solicitação.","A ocupação ainda será validada.","A resposta só afirma o que a API já sabe."]
  },
  {
    id: "filas-q59", modulo: "filas", tipo: "varias", secao: "aprofundamento",
    tema: "filas-idempotencia", grupo: "filas-repasse-concorrente-reentrega", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Dois consumidores receberam o mesmo repasse porque a primeira tentativa perdeu a posse. Quais duas medidas preservam um único movimento contábil?",
    explicacao: "Um identificador estável reúne as reentregas do mesmo repasse. Uma restrição de unicidade aplicada à operação contábil evita que dois consumidores concluam o mesmo movimento.",
    alternativas: ["Gerar novo identificador em cada tentativa","Usar o identificador original do repasse como chave","Criar a restrição no registro transacional do movimento","Consultar a chave antes e gravar sem condição"],
    corretas: [1,2],
    porque: ["Isso faz a operação repetida parecer nova.","As tentativas mantêm a mesma identidade.","A base arbitra a disputa entre consumidores.","Duas consultas simultâneas podem concluir que a chave não existe."]
  },
  {
    id: "filas-q60", modulo: "filas", tipo: "varias", secao: "pros",
    tema: "filas-durabilidade", grupo: "filas-copia-minima-cobranca-aceite", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "O produto exige recuperar todas as cobranças aceitas após a queda de um worker. Quais garantias são necessárias no fluxo de aceite e conclusão?",
    explicacao: "O aceite deve corresponder a uma solicitação durável. Reconhecer a mensagem depois de persistir o efeito evita que a fila descarte um trabalho que ainda não terminou.",
    alternativas: ["Reconhecer a mensagem após persistir o efeito","Responder antes da persistência","Aceitar o trabalho mesmo quando a fila rejeita a escrita","Registrar a solicitação de forma persistente antes do aceite"],
    corretas: [0,3],
    porque: ["A fila pode reentregar o que ainda não foi concluído.","Uma queda nessa janela perde o pedido aceito.","Não há registro equivalente nessa condição.","O pedido sobrevive à queda do processo."]
  },
  {
    id: "filas-q61", modulo: "filas", tipo: "varias", secao: "trade-off",
    tema: "filas-retry", grupo: "filas-janela-recuperacao-fonte-dados", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "O destino concede um intervalo mínimo de 30 segundos antes de nova chamada e os resultados perdem valor em quatro minutos. Que políticas juntam resiliência e respeito a prazo?",
    explicacao: "O intervalo do destino protege sua recuperação. O prazo do trabalho limita o número e a duração das retentativas úteis.",
    alternativas: ["Tentar de novo assim que chegar um erro","Continuar tentando depois de quatro minutos","Aguardar pelo menos 30 segundos antes de reenviar","Encerrar tentativas que já não caibam no prazo"],
    corretas: [2,3],
    porque: ["A chamada quebra o intervalo mínimo.","A resposta já perdeu valor.","A retentativa fica dentro do contrato do destino.","Evita consumir capacidade por uma resposta vencida."]
  },
  {
    id: "filas-q62", modulo: "filas", tipo: "varias", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-publicacao-sensores-paineis", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Três painéis abordam o mesmo conjunto de leituras. Um demora 15 minutos enquanto os outros têm atraso inferior a um minuto. Quais decisões mantêm progresso independente e permitem ao lento recuperar os dados?",
    explicacao: "O atraso de um assinante deve afetar apenas seu próprio progresso. A retenção precisa cobrir o intervalo em que seu processamento fica atrás do produtor.",
    alternativas: ["Apagar a leitura quando o primeiro painel confirma","Usar uma posição de leitura separada para cada painel","Manter leituras por tempo superior ao atraso tolerado","Compartilhar uma posição entre os painéis"],
    corretas: [1,2],
    porque: ["Os outros painéis podem deixar de ver o evento.","O painel lento mantém seu próprio ponto de retomada.","O painel ainda encontra as leituras pendentes.","O progresso de um pode pular trabalho do outro."]
  },
  {
    id: "filas-q63", modulo: "filas", tipo: "vf", secao: "erros",
    tema: "filas-durabilidade", grupo: "filas-fila-duravel-efeito-unico", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Se a fila persiste as solicitações, um consumidor que cai depois de gravar o efeito e antes de confirmar pode receber de novo o mesmo trabalho.",
    explicacao: "O efeito pode ter sido gravado sem que seu resultado chegasse à fila. O intermediário recupera a entrega pendente sem inferir o estado do banco do consumidor.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 0,
    porque: ["A falta de confirmação permite reentregar o item persistido.","A persistência conserva o item, mas não registra o efeito no destino."]
  },
  {
    id: "filas-q64", modulo: "filas", tipo: "ordenar", secao: "casos",
    tema: "filas-contrapressao", grupo: "filas-retomar-carga-reserva-provedor", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Um provedor de mapas reduziu seu limite. Ordene as mudanças para retomar consultas sem ultrapassar a nova capacidade.",
    explicacao: "O limite precisa ser conhecido antes de configurar os executores. Reabrir entrada aos poucos permite checar o comportamento do backlog antes do fluxo inteiro.",
    itens: ["Confirmar a nova capacidade de consultas com o provedor","Aplicar o teto compartilhado aos executores","Liberar uma fração do backlog e observar erros e vazão","Aumentar a liberação dentro do teto confirmado"],
    porque: ["Define o teto de chamadas em que o serviço é sustentável.","A regra passa a cobrir todas as instâncias.","Valida a capacidade em operação.","Retoma o fluxo com evidência de estabilidade."]
  },
  {
    id: "filas-q65", modulo: "filas", tipo: "ordenar", secao: "casos",
    tema: "filas-retencao", grupo: "filas-reprocessar-catalogo-com-progresso-separado", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "Uma busca precisa recalcular seu índice sem mudar a posição de leitura da instância que atende usuários. Ordene uma recuperação isolada.",
    explicacao: "Um grupo separado mantém sua posição sem interferir com a produção. A comparação antes da troca evita promover um índice que ainda está atrasado.",
    itens: ["Definir o intervalo de eventos que ainda precisa estar retido","Criar um grupo independente no início do intervalo","Processar os eventos em um índice temporário","Comparar o índice novo com a referência antes da troca"],
    porque: ["Delimita o histórico necessário.","Mantém o progresso separado do consumidor ativo.","Reconstrói o estado sem afetar atendimento.","Expõe atrasos e inconsistências."]
  },
  {
    id: "filas-q66", modulo: "filas", tipo: "ordenar", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-dividir-fila-consumidores-limitados", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Campanhas ocupam todos os executores e as notificações individuais estão atrasadas. Ordene a migração sem encaminhar notificações para um destino sem capacidade.",
    explicacao: "Os novos consumidores devem estar prontos antes do redirecionamento. Itens antigos já aceitos continuam existindo até sua eventual migração ou conclusão.",
    itens: ["Criar a fila e testar sua capacidade reservada","Direcionar os novos itens individuais para a fila reservada","Tratar as mensagens individuais já existentes na fila anterior","Medir a espera por classe durante um novo lote"],
    porque: ["Garante destino útil para mensagens novas.","A partir desse ponto eles deixam de disputar o lote antigo.","Evita abandonar trabalho aceito antes da troca.","Avalia se o isolamento eliminou o problema."]
  },
  {
    id: "filas-q67", modulo: "filas", tipo: "associar", secao: "pros",
    tema: "filas-distribuicao", grupo: "filas-topologia-lotes-laudos-avisos", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Associe cada requisito do sistema de laudos ao mecanismo que preserva sua forma de distribuição.",
    explicacao: "Trabalho particionado entre executores difere de cópias destinadas a serviços distintos. Um log retido também permite leitura posterior por uma posição conhecida.",
    pares: [{"de":"Uma entre várias instâncias gera o PDF","para":"Fila de trabalho com consumidores concorrentes"},{"de":"O mesmo laudo precisa chegar a auditoria e ao painel","para":"Assinaturas independentes de publicação"},{"de":"O painel precisa refazer seis horas de resultados","para":"Log com retenção e posicionamento"}],
    distratores: ["Ordenação global de chamadas HTTP"],
    porque: ["A instância disponível pega um item.","Cada serviço tem uma entrega própria.","A leitura volta a um ponto que ainda existe."]
  },
  {
    id: "filas-q68", modulo: "filas", tipo: "associar", secao: "contras",
    tema: "filas-metricas", grupo: "filas-sintomas-visa-reentregas-pendencias", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção contras"},
    enunciado: "Relacione cada evidência de operação à hipótese que ela permite investigar primeiro.",
    explicacao: "A idade, a repetição de identidade e a saturação descrevem sintomas distintos. Cruzá-los evita atribuir ao produtor toda anomalia do fluxo.",
    pares: [{"de":"Mesma identidade reaparece quando uma execução ultrapassa o prazo de posse","para":"Visibilidade inferior à duração"},{"de":"Idade sobe com chegada estável e queda no número de workers","para":"Perda de capacidade de consumo"},{"de":"Reentregas disparam junto com o tempo de resposta do provedor","para":"Retentativas amplificam lentidão externa"}],
    distratores: ["Retenção alongada de mensagens concluídas"],
    porque: ["O outro executor pode receber a mensagem vencida.","A entrada se manteve e caiu a capacidade.","A espera prolongada aciona novas tentativas."]
  },
  {
    id: "filas-q69", modulo: "filas", tipo: "lacunas", secao: "contras",
    tema: "filas-contratos", grupo: "filas-aceite-importacao-estado-terminal", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Complete um contrato que permite aceitar um arquivo sem declarar seu conteúdo já importado.",
    explicacao: "O identificador conecta a resposta inicial ao registro de acompanhamento. A conclusão é um estado posterior que depende da importação.",
    texto: "Devolva um {1} no aceite e exponha o {2} somente quando o executor terminar.",
    respostas: ["identificador da tarefa","resultado final"],
    banco: ["identificador da tarefa","resultado final","tempo máximo do navegador","nome do produtor"],
    porque: ["Permite consultar o mesmo pedido.","Depende da execução completa."]
  },
  {
    id: "filas-q70", modulo: "filas", tipo: "lacunas", secao: "aprofundamento",
    tema: "filas-visibilidade", grupo: "filas-limite-posse-e-duplicata", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Complete a política para compactações cujo tempo de execução varia e pode exceder a posse inicial.",
    explicacao: "Renovar a posse evita reentrega prematura causada pelo relógio. Um efeito idempotente cobre falhas de comunicação e reentregas que ainda ocorram.",
    texto: "Enquanto o worker progride, renove a {1}. Para lidar com duplicatas remanescentes, mantenha um {2}.",
    respostas: ["janela de visibilidade","efeito idempotente"],
    banco: ["janela de visibilidade","efeito idempotente","retenção dos relatórios","identificador aleatório por tentativa"],
    porque: ["Evita liberar o trabalho antes da conclusão esperada.","Repetir o trabalho não duplica seu resultado."]
  },
  {
    id: "filas-q71", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-vazao", grupo: "filas-reconciliacao-capacidade-faltas", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Uma fila tem 14 mil reconciliações pendentes. Seis trabalhadores concluem 12 por segundo cada, mas dois serão desligados. Durante a redução chegam 28 por segundo. Quantos segundos o estoque leva para zerar?",
    explicacao: "A equipe restante conclui 48 por segundo, e 28 novas reconciliações por segundo entram. A reserva líquida de 20 por segundo drena 14.000 em 700 segundos.",
    unidade: "s",
    resposta: 700,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule o número de trabalhadores ativos","operacao":"subtracao","operandos":[6,2]},{"rotulo":"Encontre a vazão total de conclusão","operacao":"multiplicacao","operandos":[{"etapa":1},12]},{"rotulo":"Desconte a entrada durante a drenagem","operacao":"subtracao","operandos":[{"etapa":2},28]},{"rotulo":"Divida a fila inicial pela vazão líquida","operacao":"divisao","operandos":[14000,{"etapa":3}]}]
  },
  {
    id: "filas-q72", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-retry", grupo: "filas-orcamento-tempo-com-retentativas", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Uma tarefa admite quatro tentativas. Cada chamada usa o limite de 1,5 s e as esperas entre chamadas são 1 s, 3 s e 9 s. O SLA de 25 s é contado desde o aceite. Quantos segundos podem ser consumidos em fila para que a quarta tentativa ainda termine dentro do SLA?",
    explicacao: "As quatro chamadas ocupam 6 segundos, e as três esperas somam 13 segundos. Sobram 6 segundos dos 25 segundos totais.",
    unidade: "s",
    resposta: 6,
    tolerancia: 0,
    passos: [{"rotulo":"Some as duas primeiras esperas","operacao":"soma","operandos":[1,3]},{"rotulo":"Some a última espera","operacao":"soma","operandos":[{"etapa":1},9]},{"rotulo":"Calcule o tempo de chamada","operacao":"multiplicacao","operandos":[4,1.5]},{"rotulo":"Some chamadas e esperas","operacao":"soma","operandos":[{"etapa":2},{"etapa":3}]},{"rotulo":"Subtraia o gasto do SLA","operacao":"subtracao","operandos":[25,{"etapa":4}]}]
  },
  {
    id: "filas-q73", modulo: "filas", tipo: "curta", secao: "exemplos",
    tema: "filas-retencao", grupo: "filas-retornar-posicao-analise-telemetria", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "Uma análise de telemetria deve começar de novo a partir de uma posição antiga sem reenviar nada pelos produtores. Qual nome se dá à releitura dos registros persistidos para reconstruir o resultado?",
    explicacao: "O log ainda retém os dados do intervalo e permite voltar a uma posição antiga. O consumidor pode reaplicar os registros e reconstruir seu estado sem nova emissão.",
    aceitas: ["replay","reprocessamento de eventos","releitura de eventos"]
  },
  {
    id: "filas-q74", modulo: "filas", tipo: "curta", secao: "caso",
    tema: "filas-retry", grupo: "filas-espalhar-retentativas-notificacoes", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Vários executores falharam juntos e voltariam a enviar no mesmo segundo. Como se chama a variação aleatória adicionada à espera para reduzir essa sincronização?",
    explicacao: "Uma parcela aleatória distribui tentativas que nasceram do mesmo incidente. Ela complementa o atraso base e diminui a chance de rajadas sincronizadas.",
    aceitas: ["jitter","variação aleatória do atraso","atraso aleatório"]
  },
  {
    id: "filas-q75", modulo: "filas", tipo: "curta", secao: "aprofundamento",
    tema: "filas-outbox", grupo: "filas-publicador-observa-log-do-banco", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, aprofundamento sobre outbox e Debezium, Outbox Event Router"},
    enunciado: "Para encaminhar eventos da outbox, um publicador observa inclusões confirmadas no log de alterações do banco. Como se chama a técnica que extrai essas alterações do log?",
    explicacao: "A captura de mudanças acompanha o log em busca de alterações confirmadas. Assim o publicador recebe as novas intenções com base nas mudanças registradas pela base.",
    aceitas: ["captura de mudanças de dados","change data capture","captura de alterações","cdc"]
  }
]);
