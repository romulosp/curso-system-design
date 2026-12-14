/* Réplicas de leitura, parte 03. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '03.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q51", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-definir-replay-de-mudancas", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Como é chamada a etapa que transforma registros já recebidos do WAL em mudanças consultáveis na réplica?",
      explicacao: "Aplicar o log materializa as alterações que chegaram do primário. A simples recepção do arquivo não torna as linhas visíveis às consultas.",
      alternativas: ["Compressão da consulta","Replay do log","Busca DNS","Cercamento"],
      porque: ["A compactação não muda a visibilidade da tabela.","O replay aplica os registros preservados.","A busca de endereço antecede a conexão.","Esse mecanismo revoga a permissão de escrever."],
      correta: 1
    },
    {
      id: "replicas-leitura-q52", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-papel-de-candidata-disponivel", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"System Design Primer, Donne Martin — failover e replicação"},
      enunciado: "Quando o primário fica indisponível, que papel uma réplica autorizada pode assumir para restaurar o atendimento de gravações?",
      explicacao: "Uma cópia apropriada pode ser promovida para gravador. Essa transição precisa obedecer às regras do grupo responsável pelo failover.",
      alternativas: ["Primário após promoção","Observador sem tabela","Backup offline sem iniciar serviço","Resolvedor de nomes"],
      porque: ["A promoção concede o papel de escrita escolhido.","Um observador não aplica operações do banco da aplicação.","Um arquivo parado não atende a transações.","O DNS não executa commits."],
      correta: 0
    },
    {
      id: "replicas-leitura-q53", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-confirmar-no-modo-sincrono", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "O que distingue a confirmação de escrita que exige uma resposta de uma réplica do modo puramente assíncrono?",
      explicacao: "A política síncrona inclui resposta remota no caminho de confirmação. O modo assíncrono deixa o primário confirmar sem esperar essa resposta.",
      alternativas: ["A réplica assume todas as escritas permanentemente","O log deixa de ser usado","A rede passa a descartar consultas","O commit espera a condição remota configurada"],
      porque: ["A modalidade de cópia não muda sozinha os papéis.","O controle da confirmação pode depender do mesmo log.","O mecanismo define duração e durabilidade, não descarte de consultas.","O resultado depende da cópia selecionada."],
      correta: 3
    },
    {
      id: "replicas-leitura-q54", modulo: "replicas-leitura", tipo: "multipla", secao: "exemplos",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-painel-historico-e-vendas", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um painel de vendas lê o histórico diário de uma réplica exclusiva. Que carga ele deixa de executar diretamente no gravador?",
      explicacao: "O relatório pode rodar na cópia porque as linhas históricas estão ali. O primário mantém o caminho destinado às transações de venda.",
      alternativas: ["A cópia do log","A eleição de líder","As consultas do painel histórico","Os commits de venda"],
      porque: ["O primário continua participando da replicação.","Papel do gravador não muda devido à consulta.","A réplica as executa em hardware separado.","O desenho ainda envia alterações ao primário."],
      correta: 2
    },
    {
      id: "replicas-leitura-q55", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-atencao-ao-pedidos-e-indicadores", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma intranet exibe indicadores da hora anterior e permite retardo de um minuto. A réplica está dez segundos atrás. Qual caminho preserva capacidade de escrita no primário sem romper o contrato?",
      explicacao: "A réplica está bem dentro da tolerância do produto. Consultar seus dados permite gastar recursos dessa cópia enquanto o primário continua recebendo escritas.",
      alternativas: ["Desabilitar a replicação da tabela de indicadores","Usar a réplica monitorada","Mover a escrita de toda a intranet para essa cópia","Enviar a consulta ao nó que ainda não recuperou o banco"],
      porque: ["A cópia deixaria de acompanhar os dados.","O atraso medido está abaixo da idade aceitável.","A cópia não precisa se tornar gravadora.","A réplica ainda indisponível não pode atender."],
      correta: 1
    },
    {
      id: "replicas-leitura-q56", modulo: "replicas-leitura", tipo: "multipla", secao: "contras",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-retirar-no-com-aplicacao-parada", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O primário registra commits normalmente. Uma réplica responde a SELECT, porém não avança o replay há 25 segundos. A rota pública aceita cinco segundos. Qual ação imediata faz sentido?",
      explicacao: "Responder a uma consulta demonstra disponibilidade de sessão, mas não comprova frescor. A rota precisa retirar a cópia até que a posição aplicada volte ao limite.",
      alternativas: ["Remover a réplica apenas do pool de leituras sensíveis","Continuar roteamento uniforme porque o SELECT funcionou","Promover a réplica atrasada sem revisar o estado","Pedir ao navegador recarregar até acertar"],
      porque: ["A aplicação preserva a garantia para essa classe de tráfego.","A leitura pode entregar estado antigo demais.","A decisão não corrige o replay e pode perder confirmações.","A garantia deve ser fornecida pelo roteamento."],
      correta: 0
    },
    {
      id: "replicas-leitura-q57", modulo: "replicas-leitura", tipo: "multipla", secao: "trade-off",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-replicacao-local-contra-evento-regional", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma escrita crítica espera uma segunda cópia dentro da mesma região. A meta é sofrer perda de uma região sem perder commits. Qual lacuna precisa ser tratada?",
      explicacao: "Confirmação em outro nó protege contra certas panes locais. A meta regional exige uma cópia confirmada fora do mesmo domínio de falha.",
      alternativas: ["Adicionar uma terceira cópia no mesmo rack basta","Sempre reduzir a latência de commit a zero","Mover só relatórios para fora da região atende à meta","A posição confirmada precisa estar recuperável em outra região"],
      porque: ["A pane especificada abrange o rack e o restante da região.","A meta de durabilidade trata do local da cópia, não de tempo zero.","Relatórios não provam que as escritas ficaram recuperáveis.","Uma falha comum pode atingir todos os nós locais."],
      correta: 3
    },
    {
      id: "replicas-leitura-q58", modulo: "replicas-leitura", tipo: "varias", secao: "pros",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-validar-alivio-do-primario-na-consulta", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um sistema desloca consultas de catálogo para réplicas. Quais dados comprovam o resultado no banco primário ao comparar duas janelas de volume parecido?",
      explicacao: "É preciso observar as operações que deixaram de rodar e a qualidade do caminho que continuou. A redução de leituras no primário e um commit não degradado sustentam o efeito.",
      alternativas: ["Quantidade de equipes com acesso ao painel","Tamanho do código do cliente","Consultas de catálogo por segundo no primário","Uso de recursos e percentis de commit no primário"],
      porque: ["Esse número não mede o processamento do banco.","O tamanho do código não indica onde a consulta rodou.","A métrica mostra quanto trabalho saiu desse destino.","O comportamento crítico revela se o alívio se materializou."],
      corretas: [2,3]
    },
    {
      id: "replicas-leitura-q59", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-substituir-replica-sem-perder-dados", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "A equipe substitui uma réplica antiga por uma nova. Quais condições precisam acontecer antes de enviar leituras exigentes para a nova máquina?",
      explicacao: "A nova máquina deve alcançar o ponto de aplicação necessário. Também precisa estar apta a receber a carga, independentemente de a instância ter iniciado.",
      alternativas: ["Excluir o primário da rede","Replay medido dentro do contrato de atraso","Teste de disponibilidade e capacidade para a rota","Instalação concluída como único critério"],
      porque: ["A introdução de uma réplica não transfere a autoridade de escrita.","A posição aplicada revela atualidade.","Uma cópia atual pode ainda estar sem conexão ou saturada.","Terminar instalação não prova aplicação ou desempenho."],
      corretas: [1,2]
    },
    {
      id: "replicas-leitura-q60", modulo: "replicas-leitura", tipo: "varias", secao: "erros",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-rotas-removidas-mas-erros-mais-altos", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Após retirar duas réplicas atrasadas, a taxa de dados velhos cai e o p99 explode. A carga foi redistribuída para o conjunto restante. Quais movimentos tratam simultaneamente as duas metas?",
      explicacao: "Excluir destinos inadequados protege o frescor, mas pode diminuir a capacidade disponível. Controlar excesso de carga e incorporar apenas réplicas aptas preserva ambos os objetivos.",
      alternativas: ["Medir a saturação das réplicas que continuam elegíveis","Limitar tráfego de baixa prioridade enquanto o grupo recupera","Repor réplicas somente após confirmar atualidade e capacidade","Devolver imediatamente os nós atrasados ao pool sensível"],
      porque: ["O p99 pode ter subido porque o conjunto restante ficou cheio.","O controle impede que filas indefinidas atinjam todo usuário.","A reposição precisa manter as duas metas.","As leituras antigas voltariam a violar o contrato."],
      corretas: [0,1,2]
    },
    {
      id: "replicas-leitura-q61", modulo: "replicas-leitura", tipo: "varias", secao: "caso",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-retornar-primario-com-estado-incompativel", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Após recuperar a rede, o gravador anterior reaparece com um histórico diferente daquele usado pelo novo. Quais ações devem anteceder a volta do nó anterior como réplica?",
      explicacao: "Um nó com histórico divergente pode carregar alterações que o grupo não reconhece. Preservar a evidência e realinhar a cópia evita voltar a servir estado de outro ramo.",
      alternativas: ["Registrar a divergência para reconciliação autorizada","Reintegrar apenas depois de alinhar a cópia à história vigente e testar o replay","Ligar o nó diretamente ao pool com base em uptime","Impedir escrita pelo nó anterior"],
      porque: ["A diferença pode conter confirmações perdidas e precisa de tratamento explícito.","A elegibilidade depende de seguir o ramo correto.","Tempo de atividade não demonstra compatibilidade.","A autoridade permanece com o gravador vigente."],
      corretas: [0,1,3]
    },
    {
      id: "replicas-leitura-q62", modulo: "replicas-leitura", tipo: "varias", secao: "trade-off",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-alvo-de-aplicacao-remota-afeta-latencia", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma API usa confirmação durável numa réplica, e o modo atual permite responder antes do replay. A direção quer exigir aplicação remota em uma cópia transoceânica para leitura local imediata. O que analisar antes da mudança?",
      explicacao: "A nova regra aumenta o trabalho e a espera no caminho do commit. A configuração também precisa tornar explícito qual cópia oferece a garantia e o comportamento quando ela falha.",
      alternativas: ["Roteamento que envia a leitura à cópia que confirmou aplicação","Somente utilização média de disco do navegador","Latência de rede e tempo de replay no caminho remoto","Política quando a réplica exigida estiver indisponível"],
      porque: ["Só a réplica que cumpriu a condição tem aquela garantia imediata.","A métrica não informa tempo ou garantia do banco.","Ambos entram no custo da condição mais forte.","A escolha pode bloquear o commit ou degradar a garantia conforme o desenho."],
      corretas: [0,2,3]
    },
    {
      id: "replicas-leitura-q63", modulo: "replicas-leitura", tipo: "vf", secao: "casos",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-posicao-replay-em-ramo-errado", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma posição numérica aparente igual em dois servidores após failover garante, por si só, que ambos estão no mesmo histórico de alterações.",
      explicacao: "Posição só é comparável dentro de um histórico compatível. Após divergência, também é necessário verificar a identidade ou linha temporal do log.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["A posição isolada não comprova a origem do histórico.","Números semelhantes podem pertencer a ramos diferentes."]
    },
    {
      id: "replicas-leitura-q64", modulo: "replicas-leitura", tipo: "ordenar", secao: "casos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-aguardar-leitura-sensivel-em-copia", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma rota exige ler uma transação recém-gravada e não quer pressionar o primário. O cliente tolera uma espera curta. Organize o caminho quando uma réplica alcança o ponto exigido dentro desse prazo.",
      explicacao: "A posição confirmada deve acompanhar a leitura. Esperar na réplica só funciona se a escolha validar aplicação e respeitar o limite de latência.",
      itens: ["Capturar a posição produzida pelo commit","Consultar o estado de aplicação de uma candidata","Aguardar em prazo limitado até a candidata aplicar a posição","Executar a leitura na candidata que cumpriu o limite"],
      porque: ["O marcador registra a versão mínima.","A réplica precisa cobrir aquele marcador.","A espera dá chance ao replay sem bloquear indefinidamente.","A seleção final garante visibilidade no ponto requerido."]
    },
    {
      id: "replicas-leitura-q65", modulo: "replicas-leitura", tipo: "ordenar", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-recuperar-arquivo-de-log-em-ordem", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma cópia ficou sem streaming, mas o arquivo de logs contém todo o intervalo perdido. A equipe reabre leituras só depois de aplicar o intervalo e confirmar a posição. Ordene o caminho.",
      explicacao: "A recuperação reconstitui o histórico contínuo a partir do último ponto aplicado. A leitura retorna ao pool quando a cópia já alcançou a marca exigida.",
      itens: ["Determinar a última posição aplicada e o intervalo ausente","Recuperar os registros que cobrem a lacuna","Aplicar os registros na ordem do histórico","Verificar a posição atual e reabrir as leituras cabíveis"],
      porque: ["A informação indica de onde retomar.","O arquivo permite obter os eventos faltantes.","O replay materializa as mudanças na sequência válida.","A operação só termina após observar o limite cumprido."]
    },
    {
      id: "replicas-leitura-q66", modulo: "replicas-leitura", tipo: "associar", secao: "caso",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-distribuir-consulta-por-sla-do-orgao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Associe cada demanda ao destino com capacidade compatível. O acervo aceita cinco minutos de atraso e a alteração de credencial precisa de estado atual.",
      explicacao: "O conjunto de réplicas deve ser separado conforme o frescor exigido e o custo das operações. O primário pode ficar reservado para decisões transacionais.",
      pares: [{"de":"Verificação da alteração de credencial recém-gravada","para":"Primário transacional"},{"de":"Consulta a um acervo que tolera cinco minutos","para":"Réplica de serviço dentro do limiar"},{"de":"Exportação completa de auditoria com I/O intenso","para":"Réplica dedicada ao lote dentro de seu contrato"}],
      distratores: ["Nó sem replay iniciado"],
      porque: ["A alteração acabou de ser confirmada na autoridade de escrita.","A defasagem admitida permite distribuir essa leitura.","O trabalho pode ficar isolado das consultas rápidas."]
    },
    {
      id: "replicas-leitura-q67", modulo: "replicas-leitura", tipo: "associar", secao: "erros",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-mensurar-tres-janelas-de-pane", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Associe cada pergunta da retrospectiva à diferença que deve ser medida. A equipe dispõe de marcas de tempo de falha, novo atendimento e último dado recuperado.",
      explicacao: "Perda de dados e interrupção têm referências distintas. O atraso antes da pane é uma observação de replicação, útil para interpretar os dois objetivos sem confundi-los.",
      pares: [{"de":"Quanto de histórico confirmado ficou ausente","para":"Distância entre último commit confirmado e último commit recuperado"},{"de":"Quanto tempo a aplicação não aceitou escritas","para":"Diferença entre a interrupção e a retomada válida"},{"de":"Quanto atrás a réplica estava antes de falhar","para":"Diferença entre posição do primário e posição aplicada"}],
      distratores: ["Tempo de carregamento da página de status"],
      porque: ["O recuo mede perda de estado.","A janela representa indisponibilidade de escrita.","O valor caracteriza defasagem da cópia."]
    },
    {
      id: "replicas-leitura-q68", modulo: "replicas-leitura", tipo: "lacunas", secao: "contras",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-separar-reserva-e-inadimplencia", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Complete a decisão de frota para um banco com oito réplicas instaladas, porém duas excluídas por atraso. A meta de consultas considera apenas destinos disponíveis e atuais.",
      explicacao: "Contar todas as réplicas instaladas pode superestimar a disponibilidade de leitura. A conta deve refletir quantas ainda podem atender dentro do limite de negócio.",
      texto: "Calcule com a capacidade das réplicas {1}. Desenhe a reserva para manter o atendimento durante a {2} de uma unidade adicional.",
      respostas: ["elegíveis","indisponibilidade"],
      banco: ["elegíveis","indisponibilidade","em implantação","alteração de nome do banco"],
      porque: ["Aquelas fora do limiar não devem entrar na soma de atendimento.","A reserva precisa cobrir a remoção prevista no plano."]
    },
    {
      id: "replicas-leitura-q69", modulo: "replicas-leitura", tipo: "lacunas", secao: "trade-off",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-compare-dados-em-ramo-e-acesso", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Complete a verificação de um candidato a failover. Dois nós têm números de posição parecidos, mas a eleição precisa recuperar a gravação confirmada na linha correta.",
      explicacao: "A posição numérica é significativa apenas no histórico esperado. Depois de validar essa identidade, verifica-se se a transação realmente está na parte recuperável da cópia.",
      texto: "Confirme primeiro a {1} do log. Em seguida compare a {2} com o último commit que precisa sobreviver.",
      respostas: ["linha temporal","posição recuperável"],
      banco: ["linha temporal","posição recuperável","idade do navegador","capacidade de CPU"],
      porque: ["O histórico distingue posições que vieram de ramos distintos.","A posição compara o que a cópia pode restaurar ao compromisso de dados."]
    },
    {
      id: "replicas-leitura-q70", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-prever-efeito-da-cota-em-duas-regioes", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "A região A tem quatro réplicas de 1.700 leituras/s e precisa reservar uma para falha. A previsão é de 6.300 leituras/s. Quantas leituras/s devem ser desviadas para outra região elegível para respeitar a reserva?",
      explicacao: "Três unidades operacionais dão capacidade de 5.100 leituras por segundo. O excedente de 1.200 requer destino fora do conjunto reservado.",
      resposta: 1200,
      unidade: "leituras/s",
      tolerancia: 0,
      passos: [{"rotulo":"Descontar a réplica de reserva","operacao":"subtracao","operandos":[4,1]},{"rotulo":"Calcular a vazão ativa","operacao":"multiplicacao","operandos":[{"etapa":1},1700]},{"rotulo":"Subtrair a capacidade do tráfego previsto","operacao":"subtracao","operandos":[6300,{"etapa":2}]}]
    },
    {
      id: "replicas-leitura-q71", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-calcular-aplicacao-por-taxa-de-replay", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Uma réplica tem 1.080 MB de WAL acumulado. Ela aplica 150 MB/s, enquanto chegam 60 MB/s novos. Mantidas as taxas, em quantos segundos desaparece a fila de WAL?",
      explicacao: "O atraso decresce pela diferença entre aplicação e chegada. A folga de 90 MB/s elimina os 1.080 MB em doze segundos.",
      resposta: 12,
      unidade: "s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular aplicação excedente","operacao":"subtracao","operandos":[150,60]},{"rotulo":"Dividir o atraso pelo excedente","operacao":"divisao","operandos":[1080,{"etapa":1}]}]
    },
    {
      id: "replicas-leitura-q72", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-compor-tempos-de-commit-remoto", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Um primário usa 3 ms de processamento e 4 ms para tornar o log local durável. Depois inicia confirmação remota que leva 26 ms. Não há sobreposição. Quanto tempo até responder ao cliente?",
      explicacao: "A regra do enunciado é sequencial. Somar o processamento, a gravação local e a etapa remota dá trinta e três milissegundos.",
      resposta: 33,
      unidade: "ms",
      tolerancia: 0,
      passos: [{"rotulo":"Somar processamento e persistência local","operacao":"soma","operandos":[3,4]},{"rotulo":"Acrescentar a confirmação remota","operacao":"soma","operandos":[{"etapa":1},26]}]
    },
    {
      id: "replicas-leitura-q73", modulo: "replicas-leitura", tipo: "curta", secao: "casos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-nome-da-falha-de-dois-gravadores", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Uma partição deixa dois bancos convencidos de que são o primário. Eles aceitam alterações disjuntas e nenhum dos lados pode rejeitar o outro. Como se chama essa condição que produz dois históricos de escrita?",
      explicacao: "O sistema perdeu a exclusividade de liderança. As alterações dos dois lados podem divergir e exigir reconciliação após restabelecer autoridade única.",
      aceitas: ["split brain","duplo primário","dois primários"]
    },
    {
      id: "replicas-leitura-q74", modulo: "replicas-leitura", tipo: "curta", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-posicao-pg-para-marcador-de-copia", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Uma sessão precisa registrar a posição de uma alteração no WAL do PostgreSQL. O roteador vai comparar esse marcador à posição aplicada por uma réplica. Qual nome ou sigla designa a posição no log?",
      explicacao: "O PostgreSQL usa números de sequência do log para endereçar posições no WAL. Compará-los no mesmo histórico permite verificar se a réplica já reproduziu um ponto.",
      aceitas: ["LSN","Log Sequence Number","número de sequência do log"]
    },
    {
      id: "replicas-leitura-q75", modulo: "replicas-leitura", tipo: "curta", secao: "caso",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-limitar-carga-na-fonte-antes-de-puxar", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um relatório que aceita atraso faz leitura extensa. Depois de ir para uma réplica, não deve causar rajadas quando todas as cópias de relatório estão ocupadas. Qual mecanismo limita quantos relatórios em paralelo podem entrar no pool?",
      explicacao: "O controle de concorrência restringe o trabalho simultâneo. Isso protege o disco da réplica e impede que as consultas bloqueiem o aplicador indefinidamente em uma fila crescente.",
      aceitas: ["limite de concorrência","controle de concorrência","controle de admissão"]
    }
]);
