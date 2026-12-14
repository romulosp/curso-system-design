/* Réplicas de leitura, parte 07. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '07.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q151", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-papel-dos-nos", grupo: "replicas-leitura-copia-op-estado-na-replicacao", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O que uma réplica de leitura mantém para responder a consultas da aplicação?",
      explicacao: "A réplica acompanha os dados mantidos pelo gravador conforme o fluxo de cópia. Assim ela pode executar consultas sobre uma representação do estado publicado.",
      alternativas: ["Um backup desligado e sem restaurar","Uma cópia consultável do estado do banco","Apenas o endereço do gravador","Somente o índice de URLs do portal"],
      porque: ["Um backup precisa ser restaurado para servir consultas.","A cópia reproduz as alterações que aplicou.","Um endereço por si só não responde a consultas.","Esse índice não contém as tabelas replicadas."],
      correta: 1
    },
    {
      id: "replicas-leitura-q152", modulo: "replicas-leitura", tipo: "multipla", secao: "exemplos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-funcao-do-observador", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Que papel recebe sinais de saúde e participa da decisão de promoção sem necessariamente servir a tabela de clientes?",
      explicacao: "Um observador pode participar do plano de controle da promoção. Sua tarefa é avaliar estado e votar conforme a configuração do grupo.",
      alternativas: ["Observador do failover","Réplica exclusiva de relatórios","Cache da estação de trabalho","Aplicador do WAL"],
      porque: ["Esse papel supervisiona qual nó pode escrever.","A réplica serve consultas e não é automaticamente observadora.","A cópia no cliente não administra o cluster.","O aplicador materializa alterações e não decide sozinho a promoção."],
      correta: 0
    },
    {
      id: "replicas-leitura-q153", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-escalar-consultas-de-catalogo", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Quatro máquinas extra mantêm o mesmo catálogo e aceitam somente SELECT. Que tipo de operação elas podem dividir entre si?",
      explicacao: "Cada máquina pode consultar a cópia que já aplicou. Dividir SELECT usa a capacidade das quatro sem alterar a autoridade de escrita.",
      alternativas: ["Gravações concorrentes do catálogo","Eleições simultâneas de quatro líderes","Revogação do endereço da origem","Leituras do catálogo"],
      porque: ["O papel foi definido como leitura.","A divisão de consulta não muda a liderança.","O roteamento de SELECT não depende de revogar endereço de escrita.","As unidades mantêm o mesmo conjunto consultável."],
      correta: 3
    },
    {
      id: "replicas-leitura-q154", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-mistura-leitura-escrita", grupo: "replicas-leitura-achar-relatorio-de-banrisul-sem-reuso", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um órgão sofre com muitas pesquisas com filtros únicos e poucas edições. O resultado de cada filtro raramente é relido. Qual proposta acrescenta capacidade sem depender de reutilização da mesma consulta?",
      explicacao: "Um cache de resultado funciona melhor quando filtros se repetem. Réplicas podem dividir as consultas diferentes, desde que cada uma atenda o limite de atraso.",
      alternativas: ["Transferir todas as gravações ao navegador","Reduzir a conectividade entre os nós","Distribuir leituras entre réplicas aptas","Usar só um cache de resultados como requisito de escala"],
      porque: ["O navegador não é a autoridade de escrita do banco.","Isso atrapalharia manter as cópias atualizadas.","A capacidade extra não requer repetir a chave de busca.","As consultas raramente reaproveitariam a cópia."],
      correta: 2
    },
    {
      id: "replicas-leitura-q155", modulo: "replicas-leitura", tipo: "multipla", secao: "contras",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-medir-pico-de-aplicacao-em-copia-longa", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um lote de atualização começa ao meio-dia. O primário continua rápido, mas a posição aplicada da réplica anda mais devagar que a produção de log. Qual resultado é esperado durante a diferença de taxas?",
      explicacao: "A réplica recebe, mas não materializa mudanças na mesma velocidade do gravador. A fila aumenta enquanto o ritmo de aplicação permanecer abaixo do ritmo de entrada.",
      alternativas: ["O relatório vê todos os commits sem espera","A defasagem tende a crescer","O atraso desaparece imediatamente","O primário muda de papel por si só"],
      porque: ["A cópia ainda pode não ter aplicado os registros recentes.","A origem gera mais trabalho que a cópia conclui.","A diferença de ritmos tem o efeito oposto.","A velocidade de aplicação não decide autoridade automaticamente."],
      correta: 1
    },
    {
      id: "replicas-leitura-q156", modulo: "replicas-leitura", tipo: "multipla", secao: "caso",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-ganho-de-semissincrono-antes-de-confimar", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "O banco só retorna sucesso depois de registrar a mudança numa cópia distante, que ainda pode demorar para aplicar o resultado. Qual prioridade esse modo atende diretamente?",
      explicacao: "O critério de confirmação protege o log contra falhas nas condições definidas. Aplicação visível e melhoria de latência de escrita dependem de outros mecanismos.",
      alternativas: ["Durabilidade da mudança em outro destino","Consulta instantânea em toda cópia","Eliminação de custo de rede no commit","Divisão da escrita entre vários gravadores"],
      porque: ["A confirmação exige uma prova remota do registro.","A regra não pede aplicação em todos os destinos.","A espera remota adiciona trabalho ao caminho.","O gravador continua único."],
      correta: 0
    },
    {
      id: "replicas-leitura-q157", modulo: "replicas-leitura", tipo: "multipla", secao: "trade-off",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-duracao-de-falha-versus-volta-da-tabela", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um serviço voltou a aceitar transações em 20 s, mas recuperou o estado até 12 s antes da queda. Qual resultado deve ser comparado com o objetivo de perda de dados?",
      explicacao: "O ponto de recuperação mede quanto o estado retrocedeu. O intervalo até voltar a aceitar transações é uma métrica diferente, ligada ao tempo de indisponibilidade.",
      alternativas: ["O tempo de retorno de vinte segundos","A soma dos dois intervalos","O tempo de execução da última consulta","A perda dos doze segundos anteriores à queda"],
      porque: ["Esse dado mede duração até voltar.","A soma mistura objetivos distintos.","A consulta não mede o retrocesso do estado.","A janela informa os dados confirmados que podem não ter retornado."],
      correta: 3
    },
    {
      id: "replicas-leitura-q158", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-saturar-nodo-mais-atual-no-pico", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "No pico, uma única réplica permanece dentro do limite de cinco segundos e ela já atingiu a capacidade. A classe pública tolera vinte segundos; a de confirmação exige cinco. Quais opções preservam as duas políticas?",
      explicacao: "A capacidade da única cópia atual deve atender primeiro a classe que necessita dela. O pool mais atrasado pode receber as operações cuja tolerância permite aquele estado.",
      alternativas: ["Limitar pedidos da classe estrita quando seus destinos aptos saturarem","Tratar todas as rotas como se aceitassem trinta segundos","Separar rotas por classe de atraso tolerado","Direcionar tráfego de baixa prioridade a destinos de até vinte segundos"],
      porque: ["A política evita responder com dados inválidos para cumprir volume.","Os dois limites informados seriam violados.","Cada grupo recebe apenas cópias adequadas.","A demanda flexível deixa espaço no destino mais atual."],
      corretas: [0,2,3]
    },
    {
      id: "replicas-leitura-q159", modulo: "replicas-leitura", tipo: "varias", secao: "caso",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-confirmar-pontos-em-multiplas-zonas", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Uma multinacional exige que um desastre em sua zona primária não perca commits confirmados. A réplica de baixa latência no mesmo rack costuma responder primeiro. Quais medidas preservam a meta?",
      explicacao: "A cópia no mesmo rack compartilha o domínio de falha do primário. O contrato exige reconhecimento durável fora desse domínio e escolha de candidata que preserve o log relevante.",
      alternativas: ["Aceitar a primeira resposta mesmo quando vem do mesmo rack","Incluir uma condição de confirmação em outra zona","Comprovar que a escolha na promoção contém o último commit exigido","Testar falha da zona inteira antes de afirmar a garantia"],
      porque: ["Os dois registros podem ser perdidos juntos.","A política mantém dado fora da pane especificada.","A existência de outro nó não basta sem elegibilidade de histórico.","Um teste apenas de processo não cobre o domínio descrito."],
      corretas: [1,2,3]
    },
    {
      id: "replicas-leitura-q160", modulo: "replicas-leitura", tipo: "varias", secao: "erros",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-painel-mostra-lag-igual-zero-sem-trafego", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma réplica deixou de receber novos registros, mas o painel exibe lag zero porque não chegam métricas atualizadas. Quais verificações evitam tratar ausência de sinal como cópia atual?",
      explicacao: "Uma métrica sem atualização não comprova estado recente. Comparar posições e usar sinais de atividade com prazo garante que um consumidor desconectado não fique elegível por engano.",
      alternativas: ["Verificar a idade da última amostra de replay","Comparar a posição recebida da réplica com a posição recente do primário","Excluir o nó conforme a política quando faltarem evidências válidas","Assumir que a última amostra zero vale para sempre"],
      porque: ["Sinal antigo precisa ser considerado desconhecido ou inválido.","A diferença expõe perda do fluxo de cópia.","A rota sensível não aceita frescor desconhecido.","O primário pode continuar produzindo alterações."],
      corretas: [0,1,2]
    },
    {
      id: "replicas-leitura-q161", modulo: "replicas-leitura", tipo: "varias", secao: "contras",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-planejar-cache-caido-e-replica-em-manutencao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "A frota de leitura foi dimensionada presumindo que um cache resolve metade do tráfego. No dia de manutenção de uma réplica, o cache falha. Quais medidas mitigam a combinação sem mascarar atualidade?",
      explicacao: "As duas perdas aumentam demanda residual e reduzem capacidade apta. É preciso administrar ingressos e recuperar componentes sem abrir cópias que não cumprem o contrato de leitura.",
      alternativas: ["Aplicar limites temporários às consultas menos importantes","Reintegrar a réplica só quando o replay e a carga estiverem saudáveis","Mandar todas as consultas para cópias acima do limite","Testar o volume máximo com o cache fora e uma réplica a menos"],
      porque: ["A medida protege as leituras prioritárias e o banco.","A capacidade recuperada precisa atender o contrato.","A idade excessiva viola a meta.","A situação combinada revela a lacuna de capacidade."],
      corretas: [0,1,3]
    },
    {
      id: "replicas-leitura-q162", modulo: "replicas-leitura", tipo: "varias", secao: "trade-off",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-encerrar-pause-replay-durante-exportacao", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um relatório exige uma visão estável enquanto roda por vinte minutos. A mesma réplica atende rotas que só toleram cinco segundos de atraso. Quais mecanismos evitam pausar o replay do pool público inteiro?",
      explicacao: "Uma visão estável de relatório pode ser oferecida por um snapshot apropriado ou por cópia dedicada. Separar a carga impede que atrasos deliberados se propaguem ao serviço interativo.",
      alternativas: ["Conferir que as rotas públicas continuam dentro de cinco segundos","Desabilitar aplicação em todas as cópias até acabar o relatório","Executar a exportação numa cópia dedicada ao objetivo de análise","Usar um snapshot apropriado sem parar todo o replay do pool"],
      porque: ["A verificação protege a meta simultânea.","A pausa quebraria a tolerância de leitura pública.","O consumidor do lote pode ter requisitos separados.","A leitura estável não precisa bloquear a atualização de todas as cópias."],
      corretas: [0,2,3]
    },
    {
      id: "replicas-leitura-q163", modulo: "replicas-leitura", tipo: "vf", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-menor-atraso-de-recepcao-e-maior-replay", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Uma réplica que recebeu todo o log do primário pode ainda estar atrasada para consultas, se o aplicador não completou o replay.",
      explicacao: "A recepção mantém os registros disponíveis no destino. A aplicação é outra etapa e determina a posição dos dados visíveis.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 0,
      porque: ["O cenário distingue as etapas que chegam antes das leituras atuais.","A conexão e a recepção podem estar corretas apesar de fila de replay."]
    },
    {
      id: "replicas-leitura-q164", modulo: "replicas-leitura", tipo: "ordenar", secao: "casos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-simular-em-grupo-sem-escritas-duplas", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma simulação começa com o gravador saudável e depois fecha a comunicação com os observadores. O exercício só se encerra após comprovar que não houve gravações nos dois lados. Ordene as principais observações.",
      explicacao: "A referência inicial mostra a única autoridade antes da falha. A detecção do ramo de escrita durante a partição permite verificar se a promoção preservou exclusividade.",
      itens: ["Registrar a autoridade inicial e a posição antes da partição","Isolar o gravador no exercício e observar a decisão de maioria","Verificar cercamento do antigo e testar uma escrita no sucessor","Conferir os históricos dos dois lados após restaurar a rede"],
      porque: ["O registro estabelece o ponto de comparação.","A condição simulada dispara a lógica de promoção.","O teste comprova que apenas o destino eleito aceita a operação.","A comparação final detecta escritas concorrentes."]
    },
    {
      id: "replicas-leitura-q165", modulo: "replicas-leitura", tipo: "ordenar", secao: "aprofundamento",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-um-usuario-troca-region-guardar-maior-marcador", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma sessão viaja da região Sul para Norte. A primeira leitura viu versão 52 e, depois de outra leitura, já exigirá a nova versão 59. Ordene as etapas para manter leitura monotônica nas viagens seguintes.",
      explicacao: "O marcador da sessão representa o maior ponto que já foi visto. Cada destino precisa satisfazer esse limite antes de fornecer nova leitura, que pode elevar a referência.",
      itens: ["Ler na primeira região e registrar o ponto observado","Comparar o progresso da candidata da segunda região com a versão 52","Obter a leitura com versão 59 em destino que a contém","Elevar o marcador da sessão para 59"],
      porque: ["O marcador inicial impede voltar para uma revisão anterior.","A cópia só é elegível se já tiver alcançado o ponto.","A nova consulta produz um estado posterior à referência.","A próxima troca de região deve considerar o ponto mais alto visto."]
    },
    {
      id: "replicas-leitura-q166", modulo: "replicas-leitura", tipo: "associar", secao: "erros",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-identificar-mito-de-confirmar-antes-da-copia", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Associe cada tipo de confirmação à inferência correta. O sistema tem registros independentes de escrita local, registro remoto e replay.",
      explicacao: "As evidências mostram fases crescentes de disponibilidade. Não se deve confundir registro remoto com resultado já possível de ler.",
      pares: [{"de":"A política local confirmou sem esperar nenhum seguidor","para":"A mudança pode faltar em qualquer candidata recente"},{"de":"Outra zona confirmou persistência do registro","para":"Existe uma prova remota de durabilidade naquela zona"},{"de":"A réplica verificou replay até o LSN da sessão","para":"A cópia pode satisfazer a leitura mínima da sessão"}],
      distratores: ["Toda leitura ganhou latência zero"],
      porque: ["A resposta ocorreu antes de uma prova remota.","A confirmação informa o ponto que pode ser recuperado.","O resultado já incorporou aquele trecho da história."]
    },
    {
      id: "replicas-leitura-q167", modulo: "replicas-leitura", tipo: "associar", secao: "casos",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-escalar-filas-para-manter-sla-de-mapa", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Associe as três operações a destinos que preservam seu contrato. A rede tem primário para transações, pool interativo de baixo atraso e réplica de relatórios.",
      explicacao: "O desenho separa trabalho pesado de operações atuais. Cada destino recebe a classe para a qual foi dimensionado e que sua cópia pode observar.",
      pares: [{"de":"Autorizar a reserva da última vaga","para":"Primário transacional"},{"de":"Listar vagas com tolerância de dois segundos","para":"Pool com atraso aplicado verificado abaixo de dois segundos"},{"de":"Exportar histórico mensal para análise","para":"Réplica dedicada a relatório dentro do corte"}],
      distratores: ["Uma cópia durante o bootstrap inicial"],
      porque: ["O caminho precisa coordenar alteração concorrente.","O destino pode servir leitura dentro do limiar.","A consulta extensa fica fora dos recursos interativos."]
    },
    {
      id: "replicas-leitura-q168", modulo: "replicas-leitura", tipo: "associar", secao: "contras",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-separar-dados-e-tempos-durante-pane", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Associe cada dado observável à medida útil no relatório de falha. O serviço mediu antes e depois da promoção.",
      explicacao: "A mudança de papel deve ser auditada com séries independentes. Assim um bom tempo de retorno não esconde uma janela de dados perdidos.",
      pares: [{"de":"Diferença entre última escrita confirmada e última escrita restaurada","para":"Perda de dados detectada"},{"de":"Tempo entre quiescência e primeira confirmação válida na nova rota","para":"Duração interrompida do atendimento de escrita"},{"de":"Pico de diferença entre posições do primário e da cópia antes da falha","para":"Atraso de replicação pré-incidente"}],
      distratores: ["Quantidade de páginas no manual do cliente"],
      porque: ["A comparação mede o retrocesso de estado.","O intervalo caracteriza o retorno operacional.","O dado antecipa quão desatualizada estava a candidata."]
    },
    {
      id: "replicas-leitura-q169", modulo: "replicas-leitura", tipo: "lacunas", secao: "casos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-atualizar-dns-mais-atuar-no-nodo", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Complete os dois controles quando alguns processos resolveram o novo destino, mas outros ainda chegam ao servidor que perdeu a eleição.",
      explicacao: "A descoberta encaminha sessões futuras ao sucessor. A proteção de dados contra clientes atrasados exige retirar a autorização de escrita do servidor anterior.",
      texto: "O novo gravador entra na {1} de serviços. O nó anterior passa pelo {2} de escrita.",
      respostas: ["descoberta","cercamento"],
      banco: ["descoberta","cercamento","fila de relatórios","aquecimento do cache"],
      porque: ["A descoberta ajuda novas conexões a encontrar a autoridade atual.","O cercamento impede o perdedor de receber mudanças do caminho retido."]
    },
    {
      id: "replicas-leitura-q170", modulo: "replicas-leitura", tipo: "lacunas", secao: "trade-off",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-precisar-ou-esperar-a-idade-da-copia", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Complete o controle de uma clínica que lê inscrições pela réplica. O sistema aceita esperar até 100 ms pela própria inscrição e, se a cópia não alcançar, precisa usar o primário.",
      explicacao: "A espera tem limite e depende de posição, não de sono fixo. Ao esgotar a janela, o caminho alternativo preserva a leitura sem ficar à espera indefinida.",
      texto: "Aguarde até o {1} alcançar o commit. Se a espera exceder a cota, consulte o {2}.",
      respostas: ["replay aplicado","primário"],
      banco: ["replay aplicado","primário","DNS recursivo","cache estático do navegador"],
      porque: ["O replay fornece prova de que o dado entra na consulta.","A autoridade da gravação oferece o caminho alternativo previsto."]
    },
    {
      id: "replicas-leitura-q171", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-desviar-carga-do-primario-na-perda-do-pool", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "A base recebe 18.000 pedidos/s, com 75% de leituras. Um cache remove 40% das leituras. Após manutenção, quatro réplicas de 1.800 leituras/s estão aptas. Quantas leituras/s excedem a capacidade das quatro cópias?",
      explicacao: "A rota de leitura sem cache tem 13.500 pedidos/s, dos quais sobram 8.100. As cópias somam 7.200 de capacidade, deixando novecentos pedidos acima do limite.",
      resposta: 900,
      unidade: "leituras/s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular leituras no tráfego total","operacao":"multiplicacao","operandos":[18000,0.75]},{"rotulo":"Remover acertos do cache","operacao":"multiplicacao","operandos":[{"etapa":1},0.6]},{"rotulo":"Somar capacidade das quatro cópias","operacao":"multiplicacao","operandos":[4,1800]},{"rotulo":"Subtrair a capacidade da demanda residual","operacao":"subtracao","operandos":[{"etapa":2},{"etapa":3}]}]
    },
    {
      id: "replicas-leitura-q172", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-calcular-maximo-de-relatorio-com-fila-viva", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma réplica tem fila de 120 MB. Durante um relatório ela aplica 60 MB/s e entram 85 MB/s novos. O limite da rota corresponde a 320 MB. Quantos segundos o relatório pode continuar antes de atingir o limite?",
      explicacao: "A fila pode aumentar duzentos megabytes antes de chegar ao limiar. Ela cresce 25 MB por segundo no cenário descrito, atingindo o limite em oito segundos.",
      resposta: 8,
      unidade: "s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a margem da fila até o limite","operacao":"subtracao","operandos":[320,120]},{"rotulo":"Determinar o crescimento líquido por segundo","operacao":"subtracao","operandos":[85,60]},{"rotulo":"Dividir margem pelo crescimento","operacao":"divisao","operandos":[{"etapa":1},{"etapa":2}]}]
    },
    {
      id: "replicas-leitura-q173", modulo: "replicas-leitura", tipo: "curta", secao: "caso",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-tempo-transacional-de-ponta-com-espera", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Em uma comparação, a rede remota estabilizou mas a política passou de aguardar log recebido para aguardar log aplicado. Qual métrica captura diretamente o impacto no instante em que a aplicação pode responder ao cliente?",
      explicacao: "O critério adicional prolonga o caminho crítico do commit quando o replay está atrasado. A latência até confirmar representa o que o usuário observa.",
      aceitas: ["latência de commit","tempo de confirmação da escrita","latência de confirmação"]
    },
    {
      id: "replicas-leitura-q174", modulo: "replicas-leitura", tipo: "curta", secao: "aprofundamento",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-nome-fluxo-voltar-para-o-no-anterior", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "O sistema está estável no sucessor. O nó original foi reconstruído a partir desse histórico e vai voltar a ser o gravador em uma troca planejada. Qual termo descreve retornar a operação ao destino original após recuperação?",
      explicacao: "A volta planejada só ocorre após alinhar estado e garantir autoridade única. Esse retorno para o lado recuperado é chamado failback.",
      aceitas: ["failback","retorno ao primário original"]
    },
    {
      id: "replicas-leitura-q175", modulo: "replicas-leitura", tipo: "curta", secao: "erros",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-nome-de-intervalo-entre-chegada-e-efeito", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O fluxo de WAL chega continuamente à cópia e a transferência de rede não acumula registros. Entretanto a edição só aparece no resultado muitos segundos depois. Qual tipo de atraso predomina?",
      explicacao: "Os registros chegaram ao destino e ainda aguardam materialização. O problema está na aplicação do log em vez do transporte.",
      aceitas: ["atraso de aplicação","atraso de replay","apply lag"]
    }
]);
