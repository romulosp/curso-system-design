/* Banco de circuit-breaker, parte 07. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("circuit-breaker", "07.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "circuit-breaker-q151", modulo: "circuit-breaker", tipo: "cenario", secao: "o-que-e",
    tema: "circuit-breaker-orcamento", grupo: "circuit-breaker-proteger-capacidade-original", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Para que serve uma cota exclusiva de tentativas adicionais durante uma pane de serviço?",
    explicacao: "Ela limita o volume criado pelas repetições. Manter uma cota distinta preserva a capacidade para chamadas originais.",
    alternativas: ["Definir o formato do retorno","Mudar automaticamente o IP da origem","Limitar o custo extra de retries","Copiar o banco do parceiro"],
    correta: 2,
    porque: ["Formato não controla volume.","O IP não determina a cota.","A cota limita repetições.","Cópias de dados não administram tentativas."]
  },
  {
    id: "circuit-breaker-q152", modulo: "circuit-breaker", tipo: "cenario", secao: "situacao-ideal",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-esconder-modulo-na-home", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "A página inicial consegue renderizar notícias, mas perdeu a seção opcional de tendências. O produto permite ocultar a seção com aviso. Qual é um fallback aceitável?",
    explicacao: "Notícias continuam sendo entregues sem tendências. O aviso torna a ausência da seção explícita ao usuário.",
    alternativas: ["Mostrar notícias e informar indisponibilidade de tendências","Exibir tendências inventadas como atuais","Manter a página aguardando a API indefinidamente","Desativar também a seção independente de notícias"],
    correta: 0,
    porque: ["A alternativa preserva o componente funcional.","Inventar tendência quebra a confiança.","A espera prejudica a página toda.","Notícias não dependem da rota afetada."]
  },
  {
    id: "circuit-breaker-q153", modulo: "circuit-breaker", tipo: "cenario", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-permissao-vazia-ciclo-no-tempo", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "A espera da abertura terminou, mas a política entra em meio-aberto somente ao receber uma nova solicitação. O que explica a ausência de mudança no painel durante uma noite sem tráfego?",
    explicacao: "O fim da espera torna a transição elegível, mas essa versão não usa tarefa periódica. A primeira chamada posterior observa o novo ciclo.",
    alternativas: ["A política precisa excluir logs ao anoitecer","A recuperação falhou mesmo sem testes","A transição deveria ocorrer antes da espera acabar","Não houve chamada para disparar a avaliação"],
    correta: 3,
    porque: ["A configuração não depende da hora civil.","Ausência de sonda não prova falha.","A espera continua sendo requisito.","Nessa política a avaliação depende de demanda."]
  },
  {
    id: "circuit-breaker-q154", modulo: "circuit-breaker", tipo: "cenario", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-injetar-competicao-local", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "O pipeline de impressão usa fila dedicada, mas ainda consulta a mesma API de credenciais que o atendimento. Qual teste ajuda a descobrir se ainda há um ponto de contenção compartilhado?",
    explicacao: "Isolar filas não protege todos os recursos a jusante. Exercitar o volume de autenticação dos dois caminhos revela se credenciais ainda concentram o risco.",
    alternativas: ["Medir só o uso da fila de impressão sem enviar pedidos","Desligar a impressão e declarar a credencial protegida","Saturar a autenticação da impressão e medir as consultas do atendimento","Testar o tamanho de um PDF nos dois caminhos"],
    correta: 2,
    porque: ["A fila não representa o serviço compartilhado.","O teste remove a carga que poderia competir.","A injeção revela contenção na dependência comum.","Tamanho não mede a API de credenciais."]
  },
  {
    id: "circuit-breaker-q155", modulo: "circuit-breaker", tipo: "cenario", secao: "trade-off",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-avaliar-recuperacao-por-amostra-correta", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Um alarme conta HTTP 503 gerado localmente por circuito aberto junto com respostas 503 do provedor. Qual alteração permite diagnosticar a causa separadamente?",
    explicacao: "As duas recusas se parecem para o cliente, mas têm origens diferentes. Etiquetar o ponto gerador preserva a distinção entre ação da proteção e erro observado a jusante.",
    alternativas: ["Registrar só o número 503","Contar todos como recuperação","Guardar apenas o horário da instalação","Adicionar origem local ou remota a cada resultado"],
    correta: 3,
    porque: ["O código externo agrupa causas.","Recusa não comprova recuperação.","Data da versão não distingue eventos.","A origem identifica onde a resposta nasceu."]
  },
  {
    id: "circuit-breaker-q156", modulo: "circuit-breaker", tipo: "cenario", secao: "contras",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-espera-para-janela-indisponivel", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um provedor indica espera de 10 segundos antes de aceitar novas chamadas. O pedido do usuário vence em três segundos. Qual tratamento respeita os dois limites?",
    explicacao: "Tentar em três segundos viola a indicação do provedor. Esperar dez extrapola o prazo do pedido, logo o caminho síncrono deve encerrar com resultado adequado.",
    alternativas: ["Encerrar o fluxo síncrono sem repetir","Repetir imediatamente antes de expirar","Esperar dez segundos mantendo o usuário em espera","Ignorar o prazo e aumentar o limite do cliente"],
    correta: 0,
    porque: ["Os limites impedem uma tentativa nova útil.","O provedor ainda está em espera.","O pedido venceria durante a espera.","O limite faz parte do contrato."]
  },
  {
    id: "circuit-breaker-q157", modulo: "circuit-breaker", tipo: "cenario", secao: "casos",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-failover-sem-tempo-de-conexao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um painel tem 700 ms para responder. Primeiro provedor consumiu 430 ms. O alternativo demora pelo menos 200 ms para conectar, e o painel precisa de 100 ms para montar a resposta depois. Qual decisão respeita o prazo mesmo com resultado remoto imediato após conexão?",
    explicacao: "Sobram 270 ms, dos quais 100 precisam ficar para montagem. O mínimo de 200 para conexão ultrapassa os 170 disponíveis para a chamada.",
    alternativas: ["Abrir o segundo provedor e cortar a montagem","Usar saída local prevista imediatamente","Reservar 200 ms ao alternativo e responder após prazo","Recomeçar a contagem de 700 ms"],
    correta: 1,
    porque: ["A montagem ainda é requisito.","A saída local preserva a janela remanescente.","A operação perderia o prazo.","O saldo não reinicia após falha."]
  },
  {
    id: "circuit-breaker-q158", modulo: "circuit-breaker", tipo: "varias", secao: "pros",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-correlacionar-falha-e-circuito", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Quais dados permitem descobrir se abrir o circuito reduziu a chegada de trabalho ao provedor e melhorou o tempo gasto no chamador?",
    explicacao: "O volume de chamadas efetivamente enviadas mede pressão remota. A duração no chamador mostra se a recusa local encurtou o caminho.",
    alternativas: ["Taxa de envios remotos","Quantidade de comentários no código","Tempo observado pelo chamador","Área do corpo HTML"],
    corretas: [0,2],
    porque: ["A taxa mede trabalho enviado.","Comentários não refletem execução.","O tempo inclui a decisão local.","Área do HTML não mede a proteção."]
  },
  {
    id: "circuit-breaker-q159", modulo: "circuit-breaker", tipo: "varias", secao: "casos",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-guardar-chave-por-janela-de-retry", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um processo pode repetir débitos durante 24 horas, mas a chave de idempotência expira em seis horas. Quais mudanças evitam efeitos duplicados sem exigir retry cego depois da expiração?",
    explicacao: "Depois da expiração, o recebedor já pode tratar a chave como nova. Alinhar as janelas ou reconciliar o estado antes de agir fecha o intervalo inseguro.",
    alternativas: ["Estender a retenção para cobrir toda a janela de repetição","Encerrar retries antes de perder a chave","Alterar a chave a cada timeout","Consultar o estado persistido antes de agir fora da janela","Marcar toda tentativa final como débito confirmado"],
    corretas: [0,1,3],
    porque: ["A retenção preserva a identificação.","O limite impede atuar sem deduplicação.","A troca elimina a relação entre tentativas.","A conciliação resolve se houve efeito.","Confirmar sem resultado é inconsistente."]
  },
  {
    id: "circuit-breaker-q160", modulo: "circuit-breaker", tipo: "varias", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-volume-min-sondas-de-tipo-distinto", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Um circuito atende leitura e escrita por rotas próprias, mas o plano de recuperação usa apenas consulta inócua. Quais mudanças dão evidência sobre a escrita comprometida sem gerar carga irrestrita?",
    explicacao: "A evidência precisa representar a operação que falhou. Uma sonda controlada de escrita e uma admissão limitada testam capacidade sem abrir todo o tráfego.",
    alternativas: ["Considerar o HTTP da leitura prova de escrita","Usar operação de escrita de teste isolada e reversível quando permitido","Desativar o limite de concorrência para todos os clientes","Fixar teto para as sondas de escrita"],
    corretas: [1,3],
    porque: ["Leitura e escrita podem usar recursos diferentes.","O ensaio passa pelo caminho relevante.","Remover o limite pode repetir a falha.","O teto controla impacto do ensaio."]
  },
  {
    id: "circuit-breaker-q161", modulo: "circuit-breaker", tipo: "varias", secao: "contras",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-segregar-cancelamento-e-limite-de-vazao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um serviço baixa pequenos relatórios em lote enquanto usuários abrem telas interativas. Quais políticas evitam que cancelamentos tardios e tarefas de lote ocupem a capacidade de telas?",
    explicacao: "O trabalho cancelado precisa sair da fila e do processamento quando possível. Vagas reservadas separam a demanda de lote da capacidade interativa.",
    alternativas: ["Remover pendências expiradas antes de executá-las","Ignorar cancelamento até baixar todos os relatórios","Usar fila ilimitada para todos os trabalhos","Reservar vagas para telas separadas das vagas de lote"],
    corretas: [0,3],
    porque: ["A expiração evita iniciar trabalho inútil.","Concluir tudo mantém pressão indevida.","Fila sem limite mantém interferência.","A reserva protege a classe interativa."]
  },
  {
    id: "circuit-breaker-q162", modulo: "circuit-breaker", tipo: "vf", secao: "o-que-e",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-sonda-nao-um-release-amplo", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Uma sonda positiva obriga todo circuito a fechar independentemente do número de sucessos definido na política.",
    explicacao: "O fechamento depende do critério configurado. Uma sonda bem-sucedida pode representar somente parte dele.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 1,
    porque: ["Não existe regra universal de uma sonda.","O circuito deve respeitar seu próprio critério."]
  },
  {
    id: "circuit-breaker-q163", modulo: "circuit-breaker", tipo: "ordenar", secao: "caso",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-reentrega-parcial-minimos-registros", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um arquivo tem linhas que devem ser gravadas apenas uma vez. A resposta da escrita pode se perder e a próxima linha deve esperar a confirmação. Ordene o fluxo de registro e avanço.",
    explicacao: "A chave durável identifica cada linha em novas tentativas. Gravar a confirmação antes do cursor evita pular um efeito ainda incerto.",
    itens: ["Guardar a chave da linha","Enviar a operação com essa chave","Verificar e persistir o resultado pelo mesmo identificador","Confirmar o avanço para a linha seguinte"],
    porque: ["A identidade forma a base de reconciliação.","A repetição poderá reaproveitar a chave.","O estado confirmado sobrevive a nova interrupção.","O avanço só ocorre após a prova."]
  },
  {
    id: "circuit-breaker-q164", modulo: "circuit-breaker", tipo: "ordenar", secao: "erros",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-fluxo-fila-com-deadline-expirado", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma fila aceita itens que expiram em horários diferentes. A infraestrutura só concede um trabalhador depois de verificar o prazo. Ordene a avaliação de um item em espera que se tornou elegível para inspeção.",
    explicacao: "O tempo restante decide se há trabalho útil a fazer. Solicitar o trabalhador só para itens válidos preserva a capacidade do pool.",
    itens: ["Ler o prazo gravado no item","Comparar o prazo com o relógio atual","Descartar se venceu ou solicitar vaga se ainda é válido","Propagar o saldo ao destino somente se a execução começar"],
    porque: ["O item carrega seu limite.","O relógio mostra validade atual.","A admissão respeita o resultado.","O destino recebe o orçamento atualizado."]
  },
  {
    id: "circuit-breaker-q165", modulo: "circuit-breaker", tipo: "associar", secao: "aprofundamento",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-selecionar-circuito-por-escopo", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Associe cada problema de amostragem à correção mais diretamente ligada à sua causa em um circuito com tráfego misto.",
    explicacao: "Ruído, amostra enviesada e envelhecimento de dados pedem controles distintos. A calibração melhora quando cada mudança atende ao problema observado.",
    pares: [{"de":"Duas falhas isoladas disparam a proteção","para":"Exigir volume mínimo"},{"de":"Uma operação ruidosa domina as demais","para":"Separar circuito e métricas por operação"},{"de":"A pane de ontem ainda influencia hoje","para":"Usar janela de observações recentes"}],
    distratores: ["Aumentar a seção de anexos"],
    porque: ["O volume reduz conclusões por amostra pequena.","A separação impede domínio cruzado.","A janela exclui passado fora do recorte."]
  },
  {
    id: "circuit-breaker-q166", modulo: "circuit-breaker", tipo: "associar", secao: "exemplos",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-eventos-e-identificadores", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Associe os registros às perguntas que podem responder numa auditoria de uma pane. Nenhuma métrica é tratada como prova do que ela não observa diretamente.",
    explicacao: "Sinais de estado, duração e identidade complementam a contagem de HTTP. Cada um explica um aspecto diferente da operação.",
    pares: [{"de":"Eventos de transição","para":"Por quanto tempo ficou aberto"},{"de":"ID lógico junto dos IDs de tentativa","para":"Quantas operações físicas saíram por pedido"},{"de":"Idade do snapshot servido","para":"Quão antigo estava o resultado degradado"}],
    distratores: ["Quantas versões do Java existem no mercado"],
    porque: ["Abertura e fechamento delimitam o intervalo.","As tentativas podem ser agrupadas pelo pedido.","A idade descreve o estado do dado alternativo."]
  },
  {
    id: "circuit-breaker-q167", modulo: "circuit-breaker", tipo: "associar", secao: "casos",
    tema: "circuit-breaker-timeout", grupo: "circuit-breaker-regras-por-tipo-de-espera", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Associe cada período ao controle que interrompe aquele tipo de espera. O cliente usa um limite separado para cada fase e um prazo global.",
    explicacao: "Nenhum temporizador parcial substitui o limite ponta a ponta. Cada etapa também pode ter teto próprio para detectar travamentos específicos.",
    pares: [{"de":"Espera para obter trabalhador","para":"Timeout de fila"},{"de":"Espera pela sessão com o servidor","para":"Timeout de conexão"},{"de":"Espera entre pedaços da resposta","para":"Timeout de inatividade de leitura"}],
    distratores: ["Prazo de retenção no banco"],
    porque: ["O item ainda não usa trabalhador.","A sessão ainda não foi estabelecida.","A falta de progresso ocorre durante leitura."]
  },
  {
    id: "circuit-breaker-q168", modulo: "circuit-breaker", tipo: "lacunas", secao: "trade-off",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-manter-contexto-da-resposta", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Preencha o contrato de um serviço que usa conteúdo antigo e não pode dar a entender que a origem respondeu em tempo real.",
    explicacao: "A marcação separa a resposta normal da resposta substituta. Informar a idade ajuda o usuário a decidir se aceita aquele dado.",
    texto: "Rotule a resposta como {1} e exponha a {2} da informação servida.",
    respostas: ["degradada","idade"],
    banco: ["degradada","idade","transação confirmada","quantidade de réplicas"],
    porque: ["O rótulo esclarece o caminho escolhido.","A idade identifica o frescor."]
  },
  {
    id: "circuit-breaker-q169", modulo: "circuit-breaker", tipo: "lacunas", secao: "contras",
    tema: "circuit-breaker-backoff", grupo: "circuit-breaker-dobrar-e-limitar-estrategia", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Preencha uma política de espera que quer crescer nos primeiros retries e evitar um atraso sem limite depois de várias falhas.",
    explicacao: "O crescimento reduz a frequência de novos envios. Um limite superior preserva a possibilidade de agir dentro do prazo restante.",
    texto: "Combine {1} nos primeiros intervalos com {2} para a espera máxima.",
    respostas: ["crescimento exponencial","um teto explícito"],
    banco: ["crescimento exponencial","um teto explícito","ocupação de disco","uma conexão permanente"],
    porque: ["O aumento progressivo desacelera as repetições.","O teto limita o tamanho do intervalo."]
  },
  {
    id: "circuit-breaker-q170", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-amplificacao", grupo: "circuit-breaker-recusar-em-aberto-com-amostras", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Entram 400 pedidos distintos enquanto um circuito está aberto por uma janela. Apenas uma fase de sondagem, já contabilizada nesses 400 pedidos, encaminha 8 chamadas. Outras 30 são tratadas localmente por regra anterior ao circuito. Quantos pedidos foram recusados pelo circuito?",
    explicacao: "Apenas oito chegam à dependência, e outros trinta são atendidos antes da decisão. Restam 362 pedidos a contabilizar como recusas pelo circuito.",
    resposta: 362,
    unidade: "pedidos",
    tolerancia: 0,
    passos: [{"rotulo":"Remover atendimentos anteriores","operacao":"subtracao","operandos":[400,30]},{"rotulo":"Subtrair sondas encaminhadas","operacao":"subtracao","operandos":[{"etapa":1},8]}]
  },
  {
    id: "circuit-breaker-q171", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-etapas-sequenciais-com-rede", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um serviço tem prazo de 920 ms. Obter vaga leva 110 ms e a finalização exige 170 ms. Uma primeira chamada usa 270 ms e uma segunda depende da primeira. Qual timeout máximo pode ser concedido à segunda sem violar o prazo?",
    explicacao: "Fila, primeira rede e finalização consomem 550 ms. A segunda consulta recebe os 370 ms restantes.",
    resposta: 370,
    unidade: "ms",
    tolerancia: 0,
    passos: [{"rotulo":"Somar fila e primeira chamada","operacao":"soma","operandos":[110,270]},{"rotulo":"Somar a reserva final","operacao":"soma","operandos":[{"etapa":1},170]},{"rotulo":"Calcular saldo do prazo","operacao":"subtracao","operandos":[920,{"etapa":2}]}]
  },
  {
    id: "circuit-breaker-q172", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-orcamento", grupo: "circuit-breaker-percentual-livre-por-ponto-de-entrada", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma API recebe 5.000 pedidos originais e permite 7% deles em repetições. Após uma correção, opera com 125 repetições na janela. Que porcentagem da cota de retries ficou livre, arredondada ao inteiro mais próximo?",
    explicacao: "A janela comporta 350 chamadas extras e usou 125. A proporção livre é 225 sobre 350, arredondada para 64% conforme a regra solicitada de inteiro mais próximo.",
    resposta: 64,
    unidade: "%",
    tolerancia: 0,
    passos: [{"rotulo":"Calcular cota","operacao":"multiplicacao","operandos":[5000,0.07]},{"rotulo":"Calcular saldo","operacao":"subtracao","operandos":[{"etapa":1},125]},{"rotulo":"Obter proporção","operacao":"divisao","operandos":[{"etapa":2},{"etapa":1}]},{"rotulo":"Converter em percentual","operacao":"multiplicacao","operandos":[{"etapa":3},100]},{"rotulo":"Arredondar ao inteiro mais próximo","operacao":"arredondar","operandos":[{"etapa":4}]}]
  },
  {
    id: "circuit-breaker-q173", modulo: "circuit-breaker", tipo: "curta", secao: "aprofundamento",
    tema: "circuit-breaker-backoff", grupo: "circuit-breaker-nome-da-pratica-espera-aleatoria", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um cliente aumenta o tempo entre tentativas e sorteia cada espera dentro do intervalo calculado. Como se chama a combinação dessa política de espaçamento crescente com dispersão aleatória?",
    explicacao: "O crescimento espaça as tentativas quando as falhas persistem. O sorteio desloca clientes que, de outro modo, repetiriam juntos.",
    aceitas: ["backoff com jitter","recuo com jitter"]
  },
  {
    id: "circuit-breaker-q174", modulo: "circuit-breaker", tipo: "curta", secao: "trade-off",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-degradar-uma-funcao-manter-outras", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um produto continua aceitando consultas essenciais e retira recomendações personalizadas enquanto recupera seu provedor. Como se chama operar deliberadamente com um subconjunto de funções úteis durante o incidente?",
    explicacao: "O cliente mantém a operação central com experiência reduzida. O projeto delimita antecipadamente as partes que podem ser removidas nesse modo.",
    aceitas: ["degradação graciosa","graceful degradation","degradação controlada"]
  },
  {
    id: "circuit-breaker-q175", modulo: "circuit-breaker", tipo: "curta", secao: "contras",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-janela-incluir-quantidade-e-recencia", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Qual mecanismo retém resultados de um intervalo móvel à medida que resultados antigos deixam de representar a saúde corrente do destino?",
    explicacao: "A medida mantém apenas o recorte vigente do histórico. A remoção de observações antigas permite que a taxa reflita a condição atual.",
    aceitas: ["janela deslizante","sliding window","janela móvel"]
  }
]);
