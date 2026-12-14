/* Banco de filas, parte 04. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("filas", "04.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "filas-q76", modulo: "filas", tipo: "multipla", secao: "o-que-e",
    tema: "filas-durabilidade", grupo: "filas-aceite-do-intermediario", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Uma aplicação recebe do intermediário a confirmação de que uma mensagem foi gravada em disco. O que essa confirmação informa?",
    explicacao: "O intermediário confirmou a persistência da mensagem. A conclusão do trabalho depende de uma execução posterior.",
    alternativas: ["O intermediário persistiu a mensagem","O trabalho já terminou","O usuário abriu a resposta","O arquivo final já existe"],
    correta: 0,
    porque: ["Esse é o alcance declarado da confirmação.","Nenhum consumidor foi observado.","Não é uma confirmação do usuário.","A geração ainda depende do executor."]
  },
  {
    id: "filas-q77", modulo: "filas", tipo: "multipla", secao: "situacao-ideal",
    tema: "filas-assincronia", grupo: "filas-agrupamento-tarefas-lote-urna", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "Um ambiente de simulação precisa registrar um pico de exercícios enviados, e os resultados podem sair no fim da aula. Qual formato de atendimento combina com o prazo?",
    explicacao: "O sistema pode separar o recebimento dos exercícios do cálculo dos resultados. O prazo permite que o cálculo se espalhe pela janela restante da aula.",
    alternativas: ["Recusar todo pedido que chega após o primeiro","Aguardar o fim da aula antes de receber","Receber em fila e processar em segundo plano","Prender o envio até concluir cada exercício"],
    correta: 2,
    porque: ["A recusa descarta trabalho que poderia entrar na fila.","O cálculo perderia a janela disponível.","O aluno não espera a etapa de cálculo para enviar.","O prazo torna desnecessária essa espera."]
  },
  {
    id: "filas-q78", modulo: "filas", tipo: "multipla", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-faturamento-analytics-grupos", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "A equipe de faturamento e a de relatórios leem o mesmo tópico Kafka. Como configurar seus grupos para que as duas recebam todos os eventos?",
    explicacao: "O grupo mantém a posição que vale para seus integrantes. Grupos independentes recebem os eventos separadamente e avançam em ritmos próprios.",
    alternativas: ["Usar o mesmo grupo e o mesmo leitor","Usar a mesma posição persistida fora do tópico","Publicar eventos somente se ambas estiverem conectadas","Usar um grupo distinto para cada equipe"],
    correta: 3,
    porque: ["O trabalho fica compartilhado dentro de um grupo.","A posição compartilhada mistura o progresso dos processos.","O log permite separar publicação e leitura.","Cada grupo registra seu próprio progresso."]
  },
  {
    id: "filas-q79", modulo: "filas", tipo: "multipla", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-limite-provedor-mensagens-classes", dificuldade: "media",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Fila urgente e campanha ganharam workers próprios, mas ambas usam o mesmo provedor, que rejeita acima de 300 envios por segundo. Qual é a proteção que ainda falta?",
    explicacao: "Reservas no consumo local podem isolar capacidade de workers. Um teto conjunto ainda é necessário porque o limite de saída pertence ao provedor compartilhado.",
    alternativas: ["Mais workers urgentes","Teto agregado de envios para as duas filas","Aumentar a retenção da campanha","Teto de 300 por fila"],
    correta: 1,
    porque: ["O novo worker pode aumentar a pressão sobre o mesmo destino.","O total enviado controla o limite da dependência comum.","Isso preserva trabalho, mas não controla a taxa de saída.","As duas juntas ainda poderiam fazer 600 envios por segundo."]
  },
  {
    id: "filas-q80", modulo: "filas", tipo: "multipla", secao: "pros",
    tema: "filas-assincronia", grupo: "filas-rotacao-relatorios-na-manha", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Um serviço de relatórios precisa ser atualizado sem derrubar a API de solicitação. Para pausar só os executores, qual condição precisa valer durante a manutenção?",
    explicacao: "O produtor continua aceitando trabalho se a fila estiver disponível e tiver reserva suficiente. Os consumidores podem voltar depois e processar o backlog.",
    alternativas: ["A fila guarda os novos trabalhos e tem folga para toda a pausa","Cada chamada aguarda um executor ativo","O pedido é guardado apenas na memória do executor","A fila só publica trabalhos quando um worker está pronto"],
    correta: 0,
    porque: ["A API consegue aceitar sem chamar o executor.","A API ficaria bloqueada durante a manutenção.","Nenhum executor fica disponível para receber o dado.","Ela não absorveria solicitações durante a pausa."]
  },
  {
    id: "filas-q81", modulo: "filas", tipo: "multipla", secao: "erros",
    tema: "filas-visibilidade", grupo: "filas-worker-zumbi-lease-expirado", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um worker voltou da suspensão depois de perder a posse da tarefa, que já passou a outro processo. Que regra evita que o worker antigo sobrescreva o resultado novo?",
    explicacao: "A posse de uma tarefa pode ser transferida enquanto um worker está suspenso. O destino pode rejeitar gravações marcadas com uma versão de posse vencida.",
    alternativas: ["Aumentar os limites de memória dos workers","Ordenar escritas pelos relógios locais","Exigir no destino o token monotônico de posse vigente","Aceitar qualquer gravação que tenha a mesma identidade da tarefa"],
    correta: 2,
    porque: ["A capacidade do processo não prova que sua posse continua válida.","Relógios de processos não substituem a autoridade sobre a posse.","Um token antigo é rejeitado mesmo se o processo voltar.","Um worker antigo ainda poderia sobrescrever o resultado."]
  },
  {
    id: "filas-q82", modulo: "filas", tipo: "multipla", secao: "trade-off",
    tema: "filas-ordem", grupo: "filas-dividir-chave-varejo-hotspot", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "A sequência deve ser preservada por pedido, e uma chave única por conta grande sobrecarrega uma partição. Qual nova chave distribui trabalho sem abandonar a exigência?",
    explicacao: "As atualizações do mesmo pedido precisam permanecer juntas. A chave por pedido permite que pedidos diferentes da conta sejam alocados independentemente.",
    alternativas: ["ID fixo da conta","Número aleatório por mensagem","Hora de publicação arredondada","ID do pedido"],
    correta: 3,
    porque: ["Mantém toda a conta concentrada.","Eventos de um pedido podem ir a partições distintas.","Mudanças da mesma entidade podem cruzar vários horários.","Cada pedido preserva sua sequência em uma mesma partição."]
  },
  {
    id: "filas-q83", modulo: "filas", tipo: "varias", secao: "aprofundamento",
    tema: "filas-idempotencia", grupo: "filas-reenvio-etiqueta-efeito-provedor", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um provedor de etiquetas registra a compra, mas pode perder sua resposta. Quais medidas deixam a próxima tentativa segura diante desse resultado ambíguo?",
    explicacao: "A resposta perdida não revela se a cobrança aconteceu. Uma identidade estável e uma consulta ou repetição idempotente ao provedor permitem reconciliar o resultado.",
    alternativas: ["Reutilizar a chave de operação ao repetir","Consultar a conclusão anterior pela chave se disponível","Gerar uma chave por tentativa e somar cobranças","Declarar falha definitiva após qualquer timeout"],
    corretas: [0,1],
    porque: ["O provedor pode reconhecer a compra anterior.","A consulta identifica o resultado que a rede não devolveu.","Isso cria compras distintas no provedor.","A cobrança pode já existir."]
  },
  {
    id: "filas-q84", modulo: "filas", tipo: "varias", secao: "casos",
    tema: "filas-retencao", grupo: "filas-consumidor-teste-replay-isolado", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "O time recriará um indicador a partir do log e precisa evitar mover o progresso do painel em produção. Quais escolhas cumprem os dois requisitos?",
    explicacao: "O grupo separado isola o ponteiro de leitura. A retenção e a escrita em um destino independente tornam o replay verificável antes de promovê-lo.",
    alternativas: ["Confirmar que o período histórico ainda está retido","Gravar o replay em destino separado até validar","Reiniciar o grupo ativo e apagar sua posição","Usar um grupo exclusivo para o replay"],
    corretas: [0,1,3],
    porque: ["Sem os eventos antigos o cálculo não pode reproduzir o histórico.","Isso evita misturar efeitos de produção e teste.","A alteração interfere na produção.","A posição do painel em produção fica intacta."]
  },
  {
    id: "filas-q85", modulo: "filas", tipo: "varias", secao: "situacao-ideal",
    tema: "filas-contratos", grupo: "filas-processamento-assincrono-dossies", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "O órgão poderá aceitar a geração de dossiês sem aguardar o resultado se demonstrar quais condições?",
    explicacao: "O benefício depende tanto do prazo de resposta quanto da capacidade operacional. A interface também precisa informar ao solicitante onde acompanhar a conclusão.",
    alternativas: ["O arquivo final é obrigatório no instante em que se clica","Os executores ficam desativados indefinidamente","A entrega final pode ocorrer depois do aceite","Há identificador que permite consultar o resultado"],
    corretas: [2,3],
    porque: ["Esse requisito impediria devolver apenas aceite.","Sem execução a fila não cumpre o objetivo.","A regra de negócio permite processamento assíncrono.","A conclusão pode ser vinculada ao aceite inicial."]
  },
  {
    id: "filas-q86", modulo: "filas", tipo: "varias", secao: "contras",
    tema: "filas-metricas", grupo: "filas-decompor-latencia-trabalho-distribuido", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção contras"},
    enunciado: "O recibo de uma publicação demora segundos, mas o resultado aparece minutos depois. Quais medidas permitem localizar o atraso sem depender de relógios de cores no painel?",
    explicacao: "A correlação reúne pontos observados no mesmo trabalho. A decomposição entre espera e tempo executado permite localizar a etapa que precisa mudar.",
    alternativas: ["Manter contagens separadas de itens esperando e em execução","Usar um identificador de correlação comum","Medir tempos de entrada, início e conclusão com relógios consistentes","Somar a duração média de requisições sem relacionar tarefas"],
    corretas: [0,1,2],
    porque: ["Os estados ajudam a distinguir acúmulo de espera e concorrência em uso.","Os eventos de diferentes processos podem ser ligados.","Os intervalos separam espera de execução.","As médias não identificam a etapa da tarefa. "]
  },
  {
    id: "filas-q87", modulo: "filas", tipo: "varias", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-isolar-capacidade-apos-campanha", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Uma organização quer manter códigos individuais rápidos e continuar enviando lotes mesmo quando o pico individual dura horas. Quais controles evitam a fome de uma classe e preservam o limite comum?",
    explicacao: "Reservas de consumo impedem que qualquer classe fique indefinidamente sem execução. O teto de saída protege o provedor externo usado por ambas.",
    alternativas: ["Reservar consumo mínimo por classe","Aplicar um limite agregado no provedor","Zerar a capacidade normal sempre que houver um código","Reenfileirar códigos vencidos antes dos ainda úteis"],
    corretas: [0,1],
    porque: ["Garante avanço de urgentes e normais.","A saída das duas classes respeita sua capacidade.","Tráfego contínuo de códigos deixaria o lote parado.","Isso desvia capacidade para itens sem utilidade."]
  },
  {
    id: "filas-q88", modulo: "filas", tipo: "vf", secao: "contras",
    tema: "filas-durabilidade", grupo: "filas-recebido-disco-resposta-usuario", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Uma mensagem que permanece em armazenamento persistente até o reconhecimento do consumidor pode ser recuperada depois de uma queda do trabalhador, desde que a política de retenção ainda se aplique.",
    explicacao: "A confirmação do produtor e a do consumidor pertencem a etapas diferentes. O armazenamento retém o trabalho não reconhecido no intervalo em que a política ainda o protege.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 0,
    porque: ["O trabalho permanece disponível mesmo sem o processo anterior.","A queda não apaga um registro persistido e dentro da retenção."]
  },
  {
    id: "filas-q89", modulo: "filas", tipo: "ordenar", secao: "trade-off",
    tema: "filas-contrapressao", grupo: "filas-reabrir-ingestao-importacao-reprocessada", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Uma fila já está próxima do limite e o consumidor faz manutenção. Ordene a resposta que mantém o backlog abaixo do teto e retoma o envio sem sobrecarga.",
    explicacao: "Primeiro é preciso impedir que o pico sature a capacidade disponível. Reabrir a admissão depois de medir a drenagem reduz o risco de voltar ao limite.",
    itens: ["Reduzir novas admissões enquanto a oferta de consumo está baixa","Restabelecer consumidores e comprovar a vazão líquida","Confirmar espaço livre e idade dentro dos limites","Ampliar admissões em etapas com os mesmos alarmes"],
    porque: ["Contém o crescimento da fila.","Mostra quanto o backlog diminui com a entrada atual.","Estabelece margem operacional.","Permite recuar se a fila voltar a se acumular."]
  },
  {
    id: "filas-q90", modulo: "filas", tipo: "ordenar", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-migracao-analytics-retencao", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Uma equipe pretende adicionar um painel independente ao tópico de auditoria e precisa que ele calcule desde o começo do dia. Ordene a implantação.",
    explicacao: "A disponibilidade do histórico determina de onde a nova leitura pode começar. O grupo separado precisa existir antes de executar a reconstrução no destino novo.",
    itens: ["Verificar se o log ainda contém o começo do dia","Criar a assinatura com posição inicial correspondente","Processar o atraso até alcançar a janela atual","Liberar o painel depois de conferir a atualização"],
    porque: ["Confirma a cobertura do histórico necessário.","Define o ponto de retomada sem mover outro consumidor.","Completa o período necessário ao cálculo.","Evita mostrar indicadores calculados sobre período incompleto."]
  },
  {
    id: "filas-q91", modulo: "filas", tipo: "ordenar", secao: "casos",
    tema: "filas-retry", grupo: "filas-falha-esquema-fila-auditoria", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção casos"},
    enunciado: "O serviço encontrou uma mensagem incompatível que foi isolada. Ordene a correção e a reinserção sem expor o fluxo inteiro ao mesmo defeito.",
    explicacao: "O diagnóstico precisa preceder a correção. Um teste com o mesmo formato verifica a mitigação antes que a mensagem chegue novamente à fila de produção.",
    itens: ["Capturar o motivo da incompatibilidade e a versão da mensagem","Ajustar o consumidor e testar o mesmo formato em ambiente controlado","Reinserir a mensagem preservando sua identidade de negócio","Verificar o resultado e a ausência de novo isolamento"],
    porque: ["Preserva evidências para reproduzir o erro.","Mostra que o caso isolado já é aceito.","Evita tratá-la como evento novo.","Confirma que a correção também funcionou na retomada."]
  },
  {
    id: "filas-q92", modulo: "filas", tipo: "associar", secao: "situacao-ideal",
    tema: "filas-contratos", grupo: "filas-tres-prazos-servico-digital", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Associe cada atividade do serviço digital ao tipo de resposta que atende ao prazo indicado.",
    explicacao: "O tipo de resposta deriva da decisão que o usuário precisa tomar. Resultado imediato, acompanhamento posterior e notificação posterior atendem propósitos distintos.",
    pares: [{"de":"Verificar se há saldo antes de autorizar uma compra presencial","para":"Resposta final síncrona"},{"de":"Solicitar relatório e consultar o andamento pelo protocolo","para":"Aceite assíncrono com consulta de estado"},{"de":"Avisar aos assinantes quando houver mudança de catálogo","para":"Publicação com distribuição independente"}],
    distratores: ["Retry síncrono do cadastro até sucesso"],
    porque: ["O caixa precisa decidir no momento.","A execução pode terminar depois do retorno.","Os assinantes acompanham o evento em seus próprios ritmos."]
  },
  {
    id: "filas-q93", modulo: "filas", tipo: "associar", secao: "trade-off",
    tema: "filas-ordem", grupo: "filas-garantia-ordem-escopo-fechamento", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Associe a restrição de ordenação ao menor escopo que resolve o requisito.",
    explicacao: "Exigir ordem ampla reduz o paralelismo e concentra a carga. A chave ou grupo deve corresponder à fronteira do efeito ordenado.",
    pares: [{"de":"Balanço precisa respeitar ordem por conta","para":"Chave de partição por conta"},{"de":"Miniaturas independentes podem terminar em qualquer ordem","para":"Fila de trabalho com execuções concorrentes"},{"de":"Um protocolo externo exige ordem única para o livro todo","para":"Fluxo único de entrega ordenada"}],
    distratores: ["Replicar o mesmo grupo de assinatura para todos os casos"],
    porque: ["Eventos da mesma conta compartilham uma sequência.","Nenhum trabalho depende do anterior.","A exigência abrange entidades distintas."]
  },
  {
    id: "filas-q94", modulo: "filas", tipo: "associar", secao: "pratique",
    tema: "filas-metricas", grupo: "filas-painel-filtragem-atraso-causas", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Associe cada métrica ao tipo de pergunta operacional que ela responde sob tráfego normal e em recuperação.",
    explicacao: "Contagem, idade e tempo de execução medem aspectos complementares. Olhar apenas a profundidade pode mascarar um item antigo e um percentil de execução não mede fila.",
    pares: [{"de":"Volume pendente no instante","para":"Profundidade da fila"},{"de":"Atraso do trabalho mais antigo que ainda espera","para":"Idade máxima de espera"},{"de":"Tempo usado pelo worker após receber o trabalho","para":"Duração de execução"}],
    distratores: ["Quantidade de partições configuradas"],
    porque: ["Conta os itens que ainda esperam.","Compara o momento atual com o aceite da mensagem.","Mede apenas o período em processamento."]
  },
  {
    id: "filas-q95", modulo: "filas", tipo: "lacunas", secao: "aprofundamento",
    tema: "filas-outbox", grupo: "filas-publicador-offset-e-transacao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Complete o desenho que mantém a reserva e a intenção de publicar no mesmo destino durável.",
    explicacao: "A intenção persistida se mantém apesar de falha no publicador. A publicação precisa ocorrer em processo que observa o registro confirmado.",
    texto: "A API persiste a reserva e a intenção na mesma {1}. O envio ao intermediário ocorre depois, em um {2}.",
    respostas: ["transação local","publicador separado"],
    banco: ["transação local","publicador separado","janela de visibilidade","balanceador de conexões"],
    porque: ["As duas escritas confirmam juntas.","O publicador lê intenções persistidas independentemente da resposta ao usuário."]
  },
  {
    id: "filas-q96", modulo: "filas", tipo: "lacunas", secao: "erros",
    tema: "filas-visibilidade", grupo: "filas-confirmacao-tardia-trabalho-nao-duplicado", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Complete a política para documentos que podem demorar além da janela inicial de posse.",
    explicacao: "Renovar a posse enquanto o executor progride evita reentregas prematuras por expiração. A confirmação segue o efeito durável para evitar concluir um item cujo resultado se perdeu.",
    texto: "Enquanto houver progresso, estenda a {1}. Envie o reconhecimento depois de persistir o {2}.",
    respostas: ["visibilidade da mensagem","efeito do trabalho"],
    banco: ["visibilidade da mensagem","efeito do trabalho","idade no backlog","nome do arquivo"],
    porque: ["A renovação evita liberar o trabalho ainda em execução.","A fila descarta tarefa já concluída."]
  },
  {
    id: "filas-q97", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-vazao", grupo: "filas-reserva-provedor-fluxo-duplo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Um provedor limita a saída a 420 chamadas por minuto. A classe urgente reserva 160 e a normal recebe o restante. Durante 15 minutos o fluxo normal recebe 245 trabalhos por minuto. Quantos trabalhos normais pendentes a capacidade reservada à classe consegue ainda liquidar nesse período?",
    explicacao: "A classe normal pode concluir 260 por minuto. Após consumir os 245 novos por minuto, sobram 15 por minuto para os antigos, ou 225 em 15 minutos.",
    unidade: "trabalhos",
    resposta: 225,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule a capacidade normal","operacao":"subtracao","operandos":[420,160]},{"rotulo":"Retire a chegada normal","operacao":"subtracao","operandos":[{"etapa":1},245]},{"rotulo":"Aplique a janela de drenagem","operacao":"multiplicacao","operandos":[{"etapa":2},15]}]
  },
  {
    id: "filas-q98", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-retencao", grupo: "filas-log-audios-limite-replicacao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Uma captura registra 7 MB por segundo em um log que mantém três cópias. O volume tem 3.780 MB livres e nada expira durante a gravação. Quantos segundos faltam para preencher o espaço?",
    explicacao: "As cópias consomem 21 MB do volume por segundo. Dividindo o espaço disponível por essa taxa, o limite chega em 180 segundos.",
    unidade: "s",
    resposta: 180,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule o consumo por segundo com as três cópias","operacao":"multiplicacao","operandos":[7,3]},{"rotulo":"Divida o espaço pela taxa","operacao":"divisao","operandos":[3780,{"etapa":1}]}]
  },
  {
    id: "filas-q99", modulo: "filas", tipo: "curta", secao: "aprofundamento",
    tema: "filas-visibilidade", grupo: "filas-renovacao-periodica-executor-compactacao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Um executor manda sinais periódicos para renovar a posse de uma mensagem longa. Como se chama esse sinal de vida na operação da fila?",
    explicacao: "A renovação periódica indica ao intermediário que o executor continua ativo. Se os sinais param, o prazo vence e outra instância pode retomar.",
    aceitas: ["heartbeat","sinal de vida","batimento periódico"]
  },
  {
    id: "filas-q100", modulo: "filas", tipo: "curta", secao: "erros",
    tema: "filas-idempotencia", grupo: "filas-entrega-mais-de-uma", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Uma cobrança pode receber duas entregas, mas o consumidor verifica uma chave única e garante que repetir a operação não produz um segundo débito. Qual propriedade descreve o efeito desse consumidor?",
    explicacao: "A decisão de negócio fica ligada à mesma chave nos dois recebimentos. Repetir a operação mantém um único débito registrado.",
    aceitas: ["idempotência","efeito idempotente","processamento idempotente"]
  }
]);
