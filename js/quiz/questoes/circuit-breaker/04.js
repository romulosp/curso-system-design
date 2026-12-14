/* Banco de circuit-breaker, parte 04. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("circuit-breaker", "04.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "circuit-breaker-q76", modulo: "circuit-breaker", tipo: "cenario", secao: "situacao-ideal",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-resposta-local-latencia", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Durante a abertura do circuito, o portal devolve indisponibilidade antes de conectar ao parceiro. Onde a recusa foi produzida?",
    explicacao: "A decisão ocorreu no lado que faria a chamada. A ausência do acesso remoto preservou as conexões do parceiro.",
    alternativas: ["Na aplicação do parceiro","No circuito do chamador","Na fila interna do parceiro","No armazenamento de destino"],
    correta: 1,
    porque: ["O trabalho remoto não começou.","O chamador interrompeu o envio.","O pedido não foi enfileirado lá.","O armazenamento não foi consultado."]
  },
  {
    id: "circuit-breaker-q77", modulo: "circuit-breaker", tipo: "cenario", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-compartimento-de-upload", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Qual desenho impede que uploads ocupem todas as vagas de execução dedicadas a consultas simples?",
    explicacao: "Vagas separadas impõem um limite por classe de uso. A ocupação de uploads deixa livres as vagas reservadas às consultas.",
    alternativas: ["Uma fila sem limite por chegada","Um grupo de trabalho único","Um timeout idêntico para todos","Pools separados por tipo de operação"],
    correta: 3,
    porque: ["Uma fila só não reserva vagas.","O grupo permanece compartilhado.","Prazo igual não isola classes.","Os pools dividem a capacidade."]
  },
  {
    id: "circuit-breaker-q78", modulo: "circuit-breaker", tipo: "cenario", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-interromper-antes-da-origem", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Qual é a finalidade do circuit breaker ao detectar uma dependência persistentemente indisponível?",
    explicacao: "Recusar chamadas temporariamente libera o caminho chamador. A dependência recebe menos trabalho quando precisa se recuperar.",
    alternativas: ["Interromper temporariamente novas chamadas","Replicar as tabelas da dependência","Aumentar o número de conexões","Guardar a resposta do usuário para sempre"],
    correta: 0,
    porque: ["A interrupção poupa os dois serviços.","Replicação trata cópias de dados.","Mais conexões podem piorar a pressão.","A proteção não define persistência."]
  },
  {
    id: "circuit-breaker-q79", modulo: "circuit-breaker", tipo: "cenario", secao: "caso",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-contato-impressao-pdf", dificuldade: "media",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "O atendimento não consegue gerar o PDF da última fatura. O sistema ainda consulta os totais e pode informar outro canal de impressão. Qual saída preserva melhor as funções disponíveis?",
    explicacao: "Os totais são um dado disponível e os detalhes podem ser sinalizados como pendentes. Isso mantém parte da experiência sem prometer um arquivo inexistente.",
    alternativas: ["Avisar que toda a conta está indisponível","Exibir PDF vazio como aprovado","Mostrar os totais e informar o canal alternativo","Repetir sem teto até gerar o PDF"],
    correta: 2,
    porque: ["As funções saudáveis ainda são úteis.","Arquivo vazio não satisfaz o contrato.","A resposta mantém o que é verificável.","Repetir sem teto agrava a pane."]
  },
  {
    id: "circuit-breaker-q80", modulo: "circuit-breaker", tipo: "cenario", secao: "pros",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-limite-independente-de-frontend", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "O prazo do navegador termina antes do tempo máximo definido para uma busca externa. Qual ajuste evita manter a busca trabalhando após o limite do usuário, desde que o parceiro coopere?",
    explicacao: "O prazo propagado informa a data limite que todos os saltos podem respeitar. O tratamento de cancelamento no parceiro encerra a busca quando o tempo acaba.",
    alternativas: ["Propagar o prazo e cancelar ao esgotar o saldo","Aumentar o timeout da busca","Esconder o cronômetro na interface","Reconfigurar somente quantas falhas abrem o circuito"],
    correta: 0,
    porque: ["O destino recebe o limite observável.","A busca pode ficar ainda mais longa.","A interface não altera execução remota.","O limiar cuida de novas admissões."]
  },
  {
    id: "circuit-breaker-q81", modulo: "circuit-breaker", tipo: "cenario", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-permissoes-sonda-em-voo", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Há duas permissões de sonda e ambas estão ocupadas. Um terceiro pedido chega antes de qualquer resultado. O que faz a política que não enfileira sondas?",
    explicacao: "O teto é de simultaneidade, inclusive pedidos sem resposta. Um novo pedido deve ser recusado enquanto as duas vagas estiverem ocupadas.",
    alternativas: ["Retorna o circuito inteiro ao fechado","Cria a terceira vaga sem registrar o pedido","Transforma os dois primeiros testes em falha","Recusa o pedido adicional enquanto as vagas estão ocupadas"],
    correta: 3,
    porque: ["Nenhum resultado autorizou fechar.","Criar outra vaga contradiz o teto.","Chegada adicional não muda resultados.","A recusa respeita a política."]
  },
  {
    id: "circuit-breaker-q82", modulo: "circuit-breaker", tipo: "cenario", secao: "casos",
    tema: "circuit-breaker-saturacao", grupo: "circuit-breaker-ocupacao-com-respostas-parciais", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um endpoint de relatório envia um cabeçalho rapidamente, mas mantém a resposta por minutos. O disjuntor mede apenas tempo até cabeçalho e o pool se esgota. Qual medida trata simultaneamente sinal e ocupação?",
    explicacao: "O primeiro byte rápido não prova que o recurso foi liberado. Uma métrica até o encerramento e uma cota por fluxo expõem e limitam a ocupação de longa duração.",
    alternativas: ["Contabilizar apenas HTTP 200","Medir a duração até o encerramento e limitar streams concorrentes","Usar o mesmo cronômetro e dobrar o tamanho da fila","Acortar o TTL de DNS para fechar relatórios mais cedo"],
    correta: 1,
    porque: ["Código não mede retenção de recurso.","A medida distingue começo e consumo do stream.","A fila preserva o ponto cego.","DNS não finaliza o stream."]
  },
  {
    id: "circuit-breaker-q83", modulo: "circuit-breaker", tipo: "varias", secao: "o-que-e",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-eventos-externo-interno", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Quais dois sinais representam diretamente a atuação do disjuntor e podem mudar mesmo que a taxa pública de sucesso permaneça estável?",
    explicacao: "Fallback pode manter sucesso na interface durante uma pane remota. O evento de mudança e as recusas contabilizam a proteção independentemente do HTTP público.",
    alternativas: ["Quantidade de imagens estáticas","Contagem de transições de estado","Contagem de pedidos rejeitados pelo circuito","Tamanho do arquivo de configuração"],
    corretas: [1,2],
    porque: ["Imagens não medem proteção.","A transição registra o estado.","A recusa registra a admissão barrada.","O tamanho não registra execução."]
  },
  {
    id: "circuit-breaker-q84", modulo: "circuit-breaker", tipo: "varias", secao: "trade-off",
    tema: "circuit-breaker-orcamento", grupo: "circuit-breaker-fila-saudavel-e-retry-competidor", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um serviço reserva 90% da admissão para originais. Durante uma pane do parceiro, retry enfileirado começa a consumir o espaço antes da classificação. Quais mudanças fazem a reserva operar na prática?",
    explicacao: "A classificação precisa ocorrer no ponto de admissão. Separar limites antes de ocupar a fila protege o espaço reservado para tráfego inicial.",
    alternativas: ["Identificar retry antes de admitir o pedido na fila","Classificar só depois de iniciar a chamada externa","Fixar uma cota para a fila de retries","Somar recusas de negócio à cota de originais"],
    corretas: [0,2],
    porque: ["O classificador separa o fluxo cedo.","A vaga local já estaria consumida.","A cota limita pressão dos extras.","O resultado de negócio não identifica retry."]
  },
  {
    id: "circuit-breaker-q85", modulo: "circuit-breaker", tipo: "varias", secao: "casos",
    tema: "circuit-breaker-timeout", grupo: "circuit-breaker-etapas-dns-tls-resposta", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "O timeout de uma biblioteca envolve apenas a leitura HTTP. Algumas rotas ficam aguardando DNS ou TLS por minutos. Quais medidas corrigem a proteção observada?",
    explicacao: "As etapas de estabelecimento também consomem o prazo. Usar deadline total e cronômetros de fase separa erro de conexão de lentidão de resposta.",
    alternativas: ["Aplicar deadline ponta a ponta","Medir tempo de resolução e de handshake","Remover a proteção de leitura HTTP","Cancelar se a conexão não terminar no saldo restante","Somar segundos de desconexão ao TTL do cache"],
    corretas: [0,1,3],
    porque: ["O limite abrange fases anteriores à leitura.","Medições localizam a etapa presa.","Remover o limite deixa a leitura desprotegida.","Cancelar libera a vaga quando o prazo expira.","TTL de cache não controla conexão."]
  },
  {
    id: "circuit-breaker-q86", modulo: "circuit-breaker", tipo: "varias", secao: "erros",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-cancelar-agenda-de-retry", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma fila de retries agenda uma execução para depois do limite da operação. Quais controles permitem evitar o trabalho depois da janela mesmo se o relógio atrasar o despachante?",
    explicacao: "O agendador pode rejeitar uma data já inviável. Uma verificação ao despachar também cobre alterações da fila e atrasos de execução.",
    alternativas: ["Manter a tentativa porque já está na fila","Comparar a data agendada com o deadline na admissão","Alterar a chave de negócio ao despachar","Reavaliar o prazo imediatamente antes de enviar"],
    corretas: [1,3],
    porque: ["O agendamento não estende o prazo.","A comparação barra agendas inviáveis.","A chave controla identidade.","A nova avaliação detecta tentativa vencida."]
  },
  {
    id: "circuit-breaker-q87", modulo: "circuit-breaker", tipo: "varias", secao: "caso",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-recuperacao-apos-mudanca-de-versao", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Uma frota de estoque acabou de implantar uma regra de arredondamento. O circuito ficou aberto por falhas da versão anterior. Quais resultados qualificam uma sonda de reabertura útil para o caminho que falhava?",
    explicacao: "A sonda precisa percorrer a operação comprometida. Validar versão e propriedade funcional evita fechar com um falso positivo de infraestrutura.",
    alternativas: ["Confirmar que a chamada atingiu a versão nova","Contar um ping ao balanceador como ajuste de estoque","Verificar resultado válido para um estoque de teste controlado","Marcar sucesso pelo tamanho da imagem do serviço"],
    corretas: [0,2],
    porque: ["A versão correta deve ser exercitada.","Ping não executa a operação.","O resultado funcional comprova a sutileza.","O tamanho não comprova comportamento."]
  },
  {
    id: "circuit-breaker-q88", modulo: "circuit-breaker", tipo: "vf", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-uma-sonda-permitida", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Uma política de meio-aberto pode permitir uma sonda sem admitir todos os pedidos normais ao mesmo tempo.",
    explicacao: "A sonda fornece uma primeira medida de recuperação. O limite de permissões evita devolver toda a carga de uma vez.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 0,
    porque: ["A política pode liberar progresso parcial.","Limitar o conjunto de teste é próprio desse estado."]
  },
  {
    id: "circuit-breaker-q89", modulo: "circuit-breaker", tipo: "ordenar", secao: "casos",
    tema: "circuit-breaker-orcamento", grupo: "circuit-breaker-ordem-suspensao-com-previsao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um serviço quer suspender repetições antes de queimar a capacidade reservada a originais. As cotas são atualizadas pelo consumo da janela. Ordene a decisão em cada intervalo.",
    explicacao: "Medir a demanda original estabelece quanto proteger. O volume adicional só entra depois que se conhece o saldo disponível.",
    itens: ["Contar o trabalho inicial da janela","Calcular a capacidade que sobra após a reserva","Admitir extras até o saldo disponível","Rejeitar extras que o excedam"],
    porque: ["O volume inicial define a base.","O saldo representa recursos remanescentes.","A cota controla novos retries.","O excedente não deve atingir a dependência."]
  },
  {
    id: "circuit-breaker-q90", modulo: "circuit-breaker", tipo: "ordenar", secao: "caso",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-editar-regra-sem-reabrir-as-cegas", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Uma equipe ajusta o critério de sonda; o circuito está aberto e só pode voltar ao tráfego após o resultado funcional. Ordene uma verificação com configuração nova.",
    explicacao: "A configuração precisa estar efetiva antes do teste. A admissão ordinária só volta depois de o novo critério ter sido avaliado.",
    itens: ["Publicar a regra de sonda","Confirmar qual versão está ativa","Executar as sondas permitidas após a espera","Retomar tráfego ordinário somente se o critério passar"],
    porque: ["A regra introduz a mudança.","A leitura evita testar regra antiga.","O resultado alimenta a decisão.","A retomada depende do resultado funcional."]
  },
  {
    id: "circuit-breaker-q91", modulo: "circuit-breaker", tipo: "ordenar", secao: "exemplos",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-testar-protecao-por-trace", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um teste de integração deve provar que a recusa aberta deixa rastro local e nenhum rastro RPC no provedor. Ordene o teste com a instrumentação já disponível.",
    explicacao: "A coleta precisa estar habilitada antes das chamadas. A comparação dos rastros conecta a resposta local à ausência de envio.",
    itens: ["Ativar captura para o identificador de teste","Induzir e confirmar a abertura","Enviar uma chamada normal identificada","Consultar rastros locais e remotos dessa chamada"],
    porque: ["A captura precede o evento.","O estado cria a precondição.","A chamada exercita a recusa.","Os rastros comprovam o caminho percorrido."]
  },
  {
    id: "circuit-breaker-q92", modulo: "circuit-breaker", tipo: "associar", secao: "trade-off",
    tema: "circuit-breaker-timeout", grupo: "circuit-breaker-limites-por-objetivo", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Associe cada contrato do pipeline ao tipo de limite adequado. Um mesmo pedido pode carregar todos os três.",
    explicacao: "Cada limite incide sobre uma etapa diferente. O deadline total continua valendo mesmo se nenhuma etapa individual exceder seu próprio limite.",
    pares: [{"de":"Responder ao usuário em até 500 ms","para":"Prazo global da operação"},{"de":"Abandonar conexão não estabelecida rapidamente","para":"Timeout de conexão"},{"de":"Parar leitura após falta de bytes","para":"Timeout de inatividade de leitura"}],
    distratores: ["Validade do cache de fotos"],
    porque: ["O limite global cobre o ciclo completo.","A conexão tem fase própria.","A inatividade mede ausência de progresso."]
  },
  {
    id: "circuit-breaker-q93", modulo: "circuit-breaker", tipo: "associar", secao: "casos",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-contratos-por-indicio-de-confirmacao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Associe cada operação a uma saída aceitável durante indisponibilidade do provedor. O contrato proíbe declarar sucesso em alterações não confirmadas.",
    explicacao: "A degradação precisa preservar o fato operacional. Conteúdo dispensável pode ser substituído, enquanto mutações incertas exigem indicação explícita.",
    pares: [{"de":"Previsão tolera versão anterior com idade","para":"Exibir cópia com horário"},{"de":"Compra enviada sem confirmação","para":"Mostrar estado pendente e reconciliar"},{"de":"Pesquisa de ajuda aceita lista genérica","para":"Servir conteúdos populares pré-calculados"}],
    distratores: ["Confirmar compra com snapshot"],
    porque: ["A hora permite avaliar frescor.","Pendência comunica incerteza.","O material genérico cumpre o contrato de ajuda."]
  },
  {
    id: "circuit-breaker-q94", modulo: "circuit-breaker", tipo: "lacunas", secao: "aprofundamento",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-amostra-e-ruido-alternado", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Complete a configuração para avaliar uma taxa de erro somente depois de colher amostras suficientes, usando apenas resultados recentes.",
    explicacao: "A janela define quais eventos entram na avaliação. O mínimo de observações protege a decisão contra um punhado de resultados.",
    texto: "Use uma {1} para recortar observações recentes e um {2} antes de comparar a taxa.",
    respostas: ["janela deslizante","volume mínimo"],
    banco: ["janela deslizante","volume mínimo","cache compartilhado","limite de armazenamento"],
    porque: ["O recorte remove eventos antigos.","O volume mínimo reduz decisão prematura."]
  },
  {
    id: "circuit-breaker-q95", modulo: "circuit-breaker", tipo: "lacunas", secao: "contras",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-proporcao-e-numerador", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Preencha as quantidades para estimar a parcela das respostas públicas que usaram um caminho substituto. Respostas substitutas também contam como respostas entregues.",
    explicacao: "O numerador mede quantas respostas seguiram o caminho degradado. O denominador representa todo o universo público considerado.",
    texto: "Divida {1} por {2} no mesmo intervalo.",
    respostas: ["respostas por fallback","todas as respostas públicas"],
    banco: ["respostas por fallback","todas as respostas públicas","pedidos negados por DNS","tamanho da janela em segundos"],
    porque: ["O numerador conta a degradação.","O denominador dá a população comparável."]
  },
  {
    id: "circuit-breaker-q96", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-backoff", grupo: "circuit-breaker-saldo-com-teto-e-despacho", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um cliente usa esperas de 100, 200 e 400 ms, mas a política aplica teto de 250 ms por espera. Cada uma das três repetições consome ainda 40 ms de rede. Qual duração total reserva esse ciclo, excluindo a tentativa original?",
    explicacao: "A terceira espera fica em 250 ms pelo teto. As três esperas e os três acessos somam 670 ms.",
    resposta: 670,
    unidade: "ms",
    tolerancia: 0,
    passos: [{"rotulo":"Somar primeiras esperas","operacao":"soma","operandos":[100,200]},{"rotulo":"Adicionar terceira limitada","operacao":"soma","operandos":[{"etapa":1},250]},{"rotulo":"Somar tempo de rede","operacao":"multiplicacao","operandos":[3,40]},{"rotulo":"Obter duração total","operacao":"soma","operandos":[{"etapa":2},{"etapa":3}]}]
  },
  {
    id: "circuit-breaker-q97", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-taxa-queda-com-fallback-excluido", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um painel mostra 960 respostas, 180 por fallback e 24 com erro explícito. Seja sucesso completo somente uma resposta sem fallback e sem erro, com esses conjuntos disjuntos. Qual o percentual de respostas completas?",
    explicacao: "Subtraindo degradações e erros, restam 756 respostas completas. Dividir esse total pela população de 960 produz 78,75%.",
    resposta: 78.75,
    unidade: "%",
    tolerancia: 0,
    passos: [{"rotulo":"Retirar fallbacks","operacao":"subtracao","operandos":[960,180]},{"rotulo":"Retirar erros","operacao":"subtracao","operandos":[{"etapa":1},24]},{"rotulo":"Obter fração","operacao":"divisao","operandos":[{"etapa":2},960]},{"rotulo":"Converter para percentual","operacao":"multiplicacao","operandos":[{"etapa":3},100]}]
  },
  {
    id: "circuit-breaker-q98", modulo: "circuit-breaker", tipo: "curta", secao: "trade-off",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-limite-repassado-pelos-saltos", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma cadeia de chamadas copia o mesmo instante limite do pedido. Cada salto calcula quanto resta em vez de começar sua própria contagem completa. Que mecanismo é esse?",
    explicacao: "O instante limite mantém os saltos vinculados ao mesmo orçamento. Repassar apenas a espera local permitiria que a cadeia ultrapassasse o contrato público.",
    aceitas: ["propagação de deadline","propagação do prazo","prazo propagado"]
  },
  {
    id: "circuit-breaker-q99", modulo: "circuit-breaker", tipo: "curta", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-admissao-sobrecarga-descartar", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um serviço saudável começa a rejeitar de forma explícita uma classe dispensável antes da fila, para preservar recursos durante um pico, sem usar o estado da dependência. Qual técnica descreve essa rejeição intencional de trabalho?",
    explicacao: "A política reduz a carga admitida quando a capacidade é escassa. A rejeição é motivada pela capacidade do serviço que recebe o pedido.",
    aceitas: ["load shedding","descarte de carga","rejeição controlada de carga"]
  },
  {
    id: "circuit-breaker-q100", modulo: "circuit-breaker", tipo: "curta", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-operacao-configuracao-aberta", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Qual estado descreve um circuito que bloqueia a admissão normal e ainda aguarda o fim de um intervalo antes de tentar sondar?",
    explicacao: "A espera de recuperação faz parte do período de bloqueio. Enquanto o período não termina, o circuito permanece aberto.",
    aceitas: ["aberto","circuito aberto"]
  }
]);
