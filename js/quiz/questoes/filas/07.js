/* Banco de filas, parte 07. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("filas", "07.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "filas-q151", modulo: "filas", tipo: "multipla", secao: "o-que-e",
    tema: "filas-espera", grupo: "filas-profundidade-fotografia-instante", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção o-que-e"},
    enunciado: "O painel acusa profundidade 8.200 na fila de imagens neste instante. Que informação esse número expressa?",
    explicacao: "A profundidade mede quantos itens estão pendentes naquele momento. Ela não informa sozinha qual item é o mais antigo.",
    alternativas: ["Quantidade de itens pendentes","Tamanho em bytes de cada imagem","Número de vezes que um item foi tentado","Segundos de atraso do item mais velho"],
    correta: 0,
    porque: ["A contagem descreve o estoque atual.","O número não representa bytes.","As tentativas são outra dimensão da medição.","A idade precisa de uma marca temporal."]
  },
  {
    id: "filas-q152", modulo: "filas", tipo: "multipla", secao: "aprofundamento",
    tema: "filas-retry", grupo: "filas-isolar-trabalho-falha-definitiva", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Um trabalho excedeu o limite de tentativas e precisa sair da fila principal sem ser apagado. Qual destino serve para análise desse item?",
    explicacao: "A fila de mensagens mortas separa itens que falharam definitivamente. O restante do fluxo continua e o item retido pode ser investigado.",
    alternativas: ["Fila de urgência","Cache de respostas bem-sucedidas","Fila de mensagens mortas","Índice de relatórios concluídos"],
    correta: 2,
    porque: ["Mudaria prioridade e manteria a repetição ativa.","O item não produziu uma saída válida.","Isola o item sem apagar seu conteúdo.","O trabalho fracassado não é conclusão bem-sucedida."]
  },
  {
    id: "filas-q153", modulo: "filas", tipo: "multipla", secao: "o-que-e",
    tema: "filas-ordem", grupo: "filas-sequencia-itens-mesma-particao", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Qual unidade de um tópico Kafka fornece uma sequência ordenada para suas próprias mensagens?",
    explicacao: "O log da partição atribui posições em ordem dentro daquela unidade. Partições distintas têm sequências próprias.",
    alternativas: ["Timeout do pedido","Assinatura de observabilidade","Consumidor de outro grupo","Partição"],
    correta: 3,
    porque: ["O prazo não organiza os registros.","A observação não estabelece ordem de armazenamento.","O grupo mantém progresso, mas não define a unidade ordenada do log.","Ela possui um único log ordenado para seus registros."]
  },
  {
    id: "filas-q154", modulo: "filas", tipo: "multipla", secao: "contras",
    tema: "filas-contratos", grupo: "filas-perda-upload-antes-confirmacao", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Um registro foi enviado a uma fila persistente, mas o produtor perdeu a resposta e não sabe se a gravação foi aceita. Qual propriedade ajuda a repetir sem tratar a intenção como nova?",
    explicacao: "O resultado do primeiro envio é ambíguo. A repetição com a mesma chave permite reconhecer as tentativas que pertencem à mesma operação.",
    alternativas: ["Identidade aleatória por conexão","Identidade estável por intenção de publicação","Agendamento do trabalho para amanhã","Aumentar a quantidade de workers"],
    correta: 1,
    porque: ["A repetição passa a ter identidade diferente.","A tentativa posterior mantém relação com o envio original.","A dúvida sobre a gravação anterior permanece.","O número de consumidores não esclarece o aceite do produtor."]
  },
  {
    id: "filas-q155", modulo: "filas", tipo: "multipla", secao: "pros",
    tema: "filas-assincronia", grupo: "filas-pausa-em-um-servico-nao-bloqueia-fonte", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2021 · Sefaz-CE, Tecnologia da Informação, item 121"},
    enunciado: "Um serviço consulta arquivos e outro gera uma trilha de auditoria. A trilha pode atrasar, mas não pode impedir a consulta. Qual decisão separa esses dois tempos de resposta?",
    explicacao: "A consulta só precisa persistir a intenção de auditoria no seu caminho imediato. A escrita materializada da trilha pode prosseguir com um serviço capaz de recuperar registros pendentes.",
    alternativas: ["Entregar o evento por um canal persistente processado depois","Esperar a implantação da auditoria para publicar o evento","Suprimir a auditoria quando houver consultas","Chamar a auditoria antes de devolver toda consulta"],
    correta: 0,
    porque: ["A indisponibilidade do auditor deixa trabalho pendente sem bloquear a consulta.","Uma pausa no destino bloquearia o produtor.","O requisito de manter a trilha deixaria de ser atendido.","A demora do auditor entra no tempo de consulta."]
  },
  {
    id: "filas-q156", modulo: "filas", tipo: "multipla", secao: "erros",
    tema: "filas-retry", grupo: "filas-atraso-servico-por-ddl-schema", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Uma tarefa para registrar endereço sempre falha porque o código postal usa um esquema desconhecido. A fila permite distinguir falha temporária de permanente. Qual política mantém a vazão e conserva o caso?",
    explicacao: "Uma nova tentativa imediata não corrige um contrato incompatível. Isolar o caso conserva a mensagem para correção sem manter o worker em um ciclo inútil.",
    alternativas: ["Continuar em espera exponencial para sempre","Aumentar a concorrência para o mesmo caso","Tratar como erro permanente e enviar à fila de análise","Reconhecer como sucesso sem registrar a falha"],
    correta: 2,
    porque: ["O esquema não será corrigido apenas pela passagem do tempo.","Mais instâncias encontrarão a mesma incompatibilidade.","O caso fica disponível sem bloquear o fluxo principal.","O trabalho ficaria ausente e sem evidência."]
  },
  {
    id: "filas-q157", modulo: "filas", tipo: "multipla", secao: "trade-off",
    tema: "filas-prioridade", grupo: "filas-capacidade-urgente-independente", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Um worker executa boletins por até 40 minutos sem poder interrompê-los. Um alerta tem prazo de um minuto mesmo quando todos os boletins disponíveis já começaram. Que medida reduz a espera provocada pelos boletins em andamento?",
    explicacao: "Uma prioridade no momento da escolha só ajuda quando um executor já está livre. Um grupo de executores reservado para alertas impede que boletins em curso ocupem toda a capacidade de resposta urgente.",
    alternativas: ["Reservar executores para alertas em uma fila própria","Marcar alertas como prioritários no mesmo conjunto sem interromper boletins","Aumentar a retenção de boletins e manter o mesmo pool","Dar ao cliente mais tempo para aguardar um boletim"],
    correta: 0,
    porque: ["Os alertas ficam elegíveis para recursos que os boletins não ocupam.","Os executores ocupados precisam terminar antes de escolher outro item.","A retenção não libera executores ocupados.","O prazo relevante é o prazo do alerta."]
  },
  {
    id: "filas-q158", modulo: "filas", tipo: "varias", secao: "casos",
    tema: "filas-ordem", grupo: "filas-encaixar-dois-sistemas-eventos-fatura", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Eventos de uma fatura são distribuídos com ordenação por partição. Ainda é possível o processamento concorrente terminar fora de ordem quando o worker abre tarefas paralelas. Quais medidas mantêm a sequência dos efeitos por fatura?",
    explicacao: "A chave comum garante sequência de leitura para a fatura. Para preservar também a conclusão, o consumidor precisa controlar a concorrência no escopo da fatura.",
    alternativas: ["Use uma chave aleatória para cada atualização","Roteie todos os eventos da mesma fatura pela mesma chave","Execute efeitos da mesma fatura sequencialmente ou confirme por versão","Abra toda atualização da fatura sem verificar dependências"],
    corretas: [1,2],
    porque: ["Eventos da fatura podem cair em partições distintas.","A partição mantém sequência na leitura.","Evita a conclusão fora de ordem.","A ordem de término pode diferir da ordem de leitura."]
  },
  {
    id: "filas-q159", modulo: "filas", tipo: "varias", secao: "exemplos",
    tema: "filas-distribuicao", grupo: "filas-multipla-fila-processador-inventario", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "O fato PedidoSeparado precisa iniciar a cobrança uma vez e atualizar busca e auditoria independentemente. Quais configurações estruturam a distribuição?",
    explicacao: "Serviços distintos precisam cada um encontrar o evento. Réplicas idênticas do serviço de cobrança devem dividir trabalho e proteger o efeito contra reentregas.",
    alternativas: ["Uma assinatura própria para busca e outra para auditoria","Workers de cobrança no mesmo grupo de trabalho","Consumidor de cobrança idempotente","Busca, auditoria e cobrança no mesmo grupo"],
    corretas: [0,1,2],
    porque: ["Preserva cópias e progresso independentes.","Evita distribuir uma cópia lógica para cada réplica de cobrança.","Uma reentrega não gera uma segunda cobrança.","Esses efeitos competiriam pela mesma entrega."]
  },
  {
    id: "filas-q160", modulo: "filas", tipo: "varias", secao: "aprofundamento",
    tema: "filas-retencao", grupo: "filas-janela-replay-mudar-retencao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "A equipe precisa executar um replay de 48 horas, mas o log tem retenção de 24 horas. Quais providências devem ocorrer antes de anunciar que o período está coberto?",
    explicacao: "Estender retenção não recria registros vencidos. A equipe precisa verificar se existe uma fonte histórica e validar a cobertura de todo o intervalo que promete reconstruir.",
    alternativas: ["Recuperar o trecho ausente de um arquivo durável se existir","Alterar a retenção e presumir que os registros apagados voltam","Testar continuidade entre arquivo e log antes do replay","Inspecionar a primeira posição ainda disponível no log"],
    corretas: [0,2,3],
    porque: ["Um arquivo histórico pode completar a cobertura.","A regra nova não restaura o passado.","Evita lacunas e efeitos repetidos na transição.","Delimita o trecho que está retido."]
  },
  {
    id: "filas-q161", modulo: "filas", tipo: "varias", secao: "caso",
    tema: "filas-prioridade", grupo: "filas-atrasos-estado-vencimento-codigo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção caso"},
    enunciado: "Códigos ainda válidos e vencidos ocupam a mesma fila urgente. Quais decisões melhoram a eficácia sem usar capacidade para códigos que já não podem autenticar?",
    explicacao: "O vencimento precisa acompanhar a tarefa e ser testado antes da tentativa. Métricas por estado permitem distinguir falha de entrega e prazo já expirado.",
    alternativas: ["Reusar código expirado ao receber atraso do provedor","Contabilizar expiração separadamente de erro de transporte","Transportar o prazo de validade junto com a tarefa","Evitar novas tentativas de códigos vencidos"],
    corretas: [1,2,3],
    porque: ["Quebra a validade acordada.","Indica o motivo pelo qual o código não serviu.","Permite avaliar o prazo no consumidor.","Poupa capacidade para mensagens úteis."]
  },
  {
    id: "filas-q162", modulo: "filas", tipo: "varias", secao: "contras",
    tema: "filas-idempotencia", grupo: "filas-efetuar-escrita-depois-de-ack-recusa", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Um consumidor executa em paralelo e o intermediário pode reentregar a mesma chave. Quais componentes evitam perder itens e duplicar o efeito quando dois workers concorrem?",
    explicacao: "O reconhecimento deve vir depois de um resultado gravado com segurança. Nesse resultado, a restrição atômica por chave decide qual tentativa pode produzir o efeito.",
    alternativas: ["Verificar e gravar em duas operações sem exclusão","Reconhecer depois de gravar o efeito ou comprovar efeito anterior","Usar atualização atômica protegida pela identidade de negócio","Confirmar antes de pedir acesso ao destino"],
    corretas: [1,2],
    porque: ["Os dois consumidores podem passar na checagem antes da gravação.","A tarefa só é removida quando sua obrigação foi cumprida.","A base impede que duas tentativas apliquem o mesmo efeito.","Uma queda após confirmar perde o item."]
  },
  {
    id: "filas-q163", modulo: "filas", tipo: "vf", secao: "erros",
    tema: "filas-vazao", grupo: "filas-workers-que-nao-superam-fornecedor", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção erros"},
    enunciado: "Com o provedor de cobrança já no limite de saída e sem mudar esse limite, aumentar apenas a quantidade de workers garante maior vazão de cobranças concluídas.",
    explicacao: "Uma dependência no limite continua restringindo as conclusões. Mais workers podem apenas elevar o número de chamados simultâneos ou rejeitados.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 1,
    porque: ["A capacidade do provedor não muda com o total de workers.","O gargalo externo precisa de controle ou expansão próprios."]
  },
  {
    id: "filas-q164", modulo: "filas", tipo: "ordenar", secao: "aprofundamento",
    tema: "filas-durabilidade", grupo: "filas-teste-dois-pontos-confirmacao-outbox", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Ordene um ensaio que verifica se um evento continua publicável quando a API cai após o commit da operação.",
    explicacao: "O teste precisa observar o commit antes da falha para distinguir recuperação de perda anterior à gravação. A publicação posterior confirma que o registro durável sustentou a retomada.",
    itens: ["Commitar dado de negócio e intenção de publicar","Interromper a API antes de enviar ao intermediário","Reiniciar o publicador e ler a intenção pendente","Conferir o evento entregue com a mesma identidade"],
    porque: ["Cria o estado durável que deverá sobreviver.","Reproduz a janela que precisa ser suportada.","Retoma o envio a partir do registro preservado.","Valida continuidade sem alterar a intenção original."]
  },
  {
    id: "filas-q165", modulo: "filas", tipo: "ordenar", secao: "situacao-ideal",
    tema: "filas-contratos", grupo: "filas-encerrar-consulta-sistema-impressao", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 60"},
    enunciado: "Ordene o ciclo de uma impressão cujo usuário pode acompanhar pelo protocolo e receber o comprovante só após o processamento.",
    explicacao: "O cidadão precisa de um protocolo para consultar a tarefa aceita. O comprovante depois depende de um resultado persistido pelo executor.",
    itens: ["Registrar a solicitação em um fluxo durável","Expor o protocolo e o estado pendente ao solicitante","Executar a impressão e registrar seu resultado","Disponibilizar o comprovante pelo mesmo protocolo"],
    porque: ["A tarefa fica disponível fora do processo da API.","A situação inicial fica consultável.","Cria o estado que valida a conclusão.","Mantém a associação com a solicitação original."]
  },
  {
    id: "filas-q166", modulo: "filas", tipo: "associar", secao: "casos",
    tema: "filas-visibilidade", grupo: "filas-sinais-comparar-prazo-posse-e-execucao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Associe cada comportamento de posse à conduta que reduz perda ou duplicação no trabalho.",
    explicacao: "O desenho precisa tratar término, renovação e expiração como estados diferentes. Esperar o mesmo comportamento dos três pode tanto perder trabalho como criar duplicatas.",
    pares: [{"de":"O resultado já foi persistido","para":"Reconhecer a mensagem de acordo com a tentativa vigente"},{"de":"O worker continua ativo e deve exceder a janela inicial","para":"Renovar a visibilidade de acordo com o progresso"},{"de":"O worker anterior parou e sua janela terminou","para":"Permitir nova tentativa com a mesma identidade"}],
    distratores: ["Descartar a mensagem ao iniciar uma tentativa"],
    porque: ["O item pode sair do fluxo porque o efeito existe.","A janela acompanha a execução válida.","A recuperação pode continuar sem produzir efeito duplicado."]
  },
  {
    id: "filas-q167", modulo: "filas", tipo: "associar", secao: "pros",
    tema: "filas-durabilidade", grupo: "filas-propriedade-falha-entre-etapas", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 62"},
    enunciado: "Associe a falha que se quer tolerar à propriedade mais diretamente necessária no desenho.",
    explicacao: "Falhas de worker, falhas de rede e escrita local seguida de publicação expõem janelas distintas. A durabilidade em um componente só cobre a parte que ele confirmou.",
    pares: [{"de":"Worker cai antes de confirmar o processamento","para":"Reentrega da mensagem ainda persistida"},{"de":"Resposta de publicação se perde sem informar o resultado","para":"Identidade estável da publicação"},{"de":"API cai após gravar pedido e antes de publicar","para":"Intenção local durável na mesma transação"}],
    distratores: ["Compressão obrigatória dos metadados"],
    porque: ["A conclusão não ficou registrada no intermediário.","Permite reconhecer e reconciliar retentativas.","Um despachante posterior pode encontrar o evento."]
  },
  {
    id: "filas-q168", modulo: "filas", tipo: "associar", secao: "trade-off",
    tema: "filas-particionamento", grupo: "filas-equilibrio-ordem-entidades-cotacao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Associe o requisito de uma corretora simulada à sua consequência de projeto.",
    explicacao: "Chaves definem o alcance da ordenação e o quanto o trabalho pode ser espalhado. Uma única chave para todo o tráfego impõe uma fronteira mais ampla que a ordem por carteira.",
    pares: [{"de":"Preservar sequência apenas por carteira","para":"Chave com identificador da carteira"},{"de":"Concentrar todas as entidades em uma só sequência","para":"Conta de paralelismo limitada por uma partição"},{"de":"Distribuir tarefas unitárias sem dependência de estado","para":"Chaves uniformes que usam as partições disponíveis"}],
    distratores: ["Confirmar trabalhos antes de executar"],
    porque: ["Movimentos relacionados compartilham partição.","Maior número de workers não divide a ordem global.","Itens independentes não exigem um agrupamento natural."]
  },
  {
    id: "filas-q169", modulo: "filas", tipo: "lacunas", secao: "trade-off",
    tema: "filas-retry", grupo: "filas-separar-jitter-retentativa-posse", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"InterviewSam, Message queues & async processing"},
    enunciado: "Complete a estratégia para que vários workers que falham juntos não retomem no mesmo instante.",
    explicacao: "O intervalo crescente reduz tráfego contra a dependência durante a falha. A parcela aleatória evita que várias tentativas sigam exatamente o mesmo relógio.",
    texto: "Aumente o atraso com {1} e acrescente {2} para espalhar as próximas tentativas.",
    respostas: ["backoff","jitter"],
    banco: ["backoff","jitter","retensão","quantidade de assinantes"],
    porque: ["Define uma espera maior com o avanço das falhas.","Espalha as retentativas em instantes distintos."]
  },
  {
    id: "filas-q170", modulo: "filas", tipo: "lacunas", secao: "exemplos",
    tema: "filas-retencao", grupo: "filas-combinar-registro-posicao-leitura-auditoria", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview, Message Queues in System Design Interviews, Hello Interview"},
    enunciado: "Complete a ação para retomar uma auditoria a partir do último evento confirmado sem obrigar produtores a publicar de novo.",
    explicacao: "Uma posição indica de onde retomar a leitura. Ela só é útil se o log ainda preservar os eventos que precisam ser relidos.",
    texto: "Use o último {1} válido e confirme que os eventos seguintes ainda estão na janela de {2}.",
    respostas: ["offset","retenção"],
    banco: ["offset","retenção","código de erro","capacidade de saída"],
    porque: ["Representa a posição de leitura conhecida.","Mantém o trecho seguinte disponível."]
  },
  {
    id: "filas-q171", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-visibilidade", grupo: "filas-prazo-sobra-renovacoes-exportacao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Um exportador começa com 90 segundos de posse. A cada renovação acrescenta 75 segundos ao vencimento atual. A execução dura 310 segundos. Quantas renovações, no mínimo, são necessárias para que a posse cubra a duração total?",
    explicacao: "A janela inicial cobre 90 dos 310 segundos e deixa 220 descobertos. Dividir 220 por 75 exige arredondar para cima para obter três renovações.",
    unidade: "renovações",
    resposta: 3,
    tolerancia: 0,
    passos: [{"rotulo":"Retire o período já coberto","operacao":"subtracao","operandos":[310,90]},{"rotulo":"Divida o restante pela contribuição de uma renovação","operacao":"divisao","operandos":[{"etapa":1},75]},{"rotulo":"Arredonde a quantidade para cima","operacao":"arredondar-cima","operandos":[{"etapa":2}]}]
  },
  {
    id: "filas-q172", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-particionamento", grupo: "filas-particao-lider-vazao-e-reserva", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Quatro partições recebem 80 mensagens por segundo cada. Três têm capacidade de 100 por segundo e uma só pode consumir 65 por segundo. Sem mover eventos entre partições, quantas mensagens se acumulam na partição lenta em dois minutos?",
    explicacao: "A partição lenta recebe 15 itens por segundo a mais do que consegue concluir. Durante 120 segundos, a diferença gera 1.800 pendências que a capacidade de outras partições não absorve.",
    unidade: "mensagens",
    resposta: 1800,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule o crescimento da partição lenta","operacao":"subtracao","operandos":[80,65]},{"rotulo":"Converta dois minutos para segundos","operacao":"multiplicacao","operandos":[2,60]},{"rotulo":"Processe a diferença pela janela de tempo","operacao":"multiplicacao","operandos":[{"etapa":1},{"etapa":2}]}]
  },
  {
    id: "filas-q173", modulo: "filas", tipo: "numerica", secao: "pratique",
    tema: "filas-vazao", grupo: "filas-proporcao-capacidade-ampliar-custo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Curso de System Design · Filas, seção pratique"},
    enunciado: "Uma plataforma quer drenar 9 mil pendências em 15 minutos sem adiar as 300 novas tarefas que chegam por minuto. Cada worker adicional conclui 75 por minuto e a frota atual conclui 600 por minuto. Quantos workers novos são necessários?",
    explicacao: "Para drenar o estoque são necessárias 600 conclusões extras por minuto além da entrada. A meta total vira 900, que supera a frota atual em 300 por minuto e exige quatro workers adicionais.",
    unidade: "workers",
    resposta: 4,
    tolerancia: 0,
    passos: [{"rotulo":"Calcule a vazão de drenagem desejada","operacao":"divisao","operandos":[9000,15]},{"rotulo":"Some a chegada das novas tarefas","operacao":"soma","operandos":[{"etapa":1},300]},{"rotulo":"Retire a capacidade já instalada","operacao":"subtracao","operandos":[{"etapa":2},600]},{"rotulo":"Divida a lacuna pela vazão de um worker","operacao":"divisao","operandos":[{"etapa":3},75]}]
  },
  {
    id: "filas-q174", modulo: "filas", tipo: "curta", secao: "aprofundamento",
    tema: "filas-distribuicao", grupo: "filas-termo-copias-multiplas-assinantes", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe 2025 · Banrisul, Tecnologia da Informação, questão 61"},
    enunciado: "Um serviço recebe um evento de estoque e o distribui em cópias para cinco filas distintas de assinantes. Qual termo da arquitetura descreve essa multiplicação em várias saídas?",
    explicacao: "O evento original alimenta mais de um fluxo. A distribuição por cópias permite que cada destino processe independentemente.",
    aceitas: ["fan-out","distribuição em leque","disseminação em leque"]
  },
  {
    id: "filas-q175", modulo: "filas", tipo: "curta", secao: "contras",
    tema: "filas-prioridade", grupo: "filas-nome-bloqueio-cabeca-item-longo", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design Interview Handbook, capítulo Message Queues & Asynchronous Processing"},
    enunciado: "Uma fila serial precisa concluir uma exportação demorada antes de liberar cinco tarefas curtas atrás dela. Qual é o nome do fenômeno em que o primeiro item atrasa os demais?",
    explicacao: "A limitação surge do vínculo entre o progresso do primeiro item e a liberação dos seguintes. Separar classes ou chaves independentes pode evitar que um trabalho longo segure os curtos.",
    aceitas: ["bloqueio na cabeça da fila","head of line blocking","bloqueio de cabeça de fila"]
  }
]);
