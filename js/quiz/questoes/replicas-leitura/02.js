/* Réplicas de leitura, parte 02. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '02.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q26", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-papel-dos-nos", grupo: "replicas-leitura-copias-de-uma-tabela-unica", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Que nome recebe um servidor que segue o log do gravador e atende consultas sobre a mesma tabela?",
      explicacao: "Uma réplica de leitura mantém uma cópia operacional do banco. A aplicação pode consultá-la sem torná-la responsável por alterar os dados.",
      alternativas: ["Resolvedor DNS","Launcher do aplicativo","Réplica de leitura","Partição de dados"],
      porque: ["A resolução retorna endereços de rede.","O launcher inicia o cliente e não replica o banco.","A função descrita combina cópia e consulta.","A partição divide conjuntos de dados em vez de copiar a mesma tabela."],
      correta: 2
    },
    {
      id: "replicas-leitura-q27", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-nome-do-log-pg", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Como o PostgreSQL chama o log sequencial empregado na recuperação e propagação física das mudanças?",
      explicacao: "WAL é o registro de escrita antecipada do PostgreSQL. Uma cópia física que segue o WAL pode refazer mudanças a partir do ponto que já contém.",
      alternativas: ["PoP","WAL","ETag","TTL"],
      porque: ["O termo indica um ponto de presença de rede.","O nome identifica o log de escrita antecipada.","Esse campo HTTP identifica uma representação.","O prazo de validade governa uso de dados temporários."],
      correta: 1
    },
    {
      id: "replicas-leitura-q28", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-dividir-consultas-pesadas", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "A área de auditoria quer calcular relatórios com dados de alguns minutos atrás. Qual destino reduz o trabalho de leitura no gravador?",
      explicacao: "Uma réplica dedicada pode executar o relatório separadamente. Como a auditoria aceita pequena defasagem, o atraso medido pode caber no contrato.",
      alternativas: ["Uma réplica dedicada a relatórios","O próprio primário sem reconfigurar","O resolvedor de nomes","O balanceador sem destinos de leitura"],
      porque: ["A consulta pesada pode sair do gravador.","O trabalho permanece no gravador.","O resolvedor não calcula relatórios.","O balanceador sozinho não executa o SQL."],
      correta: 0
    },
    {
      id: "replicas-leitura-q29", modulo: "replicas-leitura", tipo: "multipla", secao: "aprofundamento",
      tema: "replicas-leitura-replicacao-assincrona", grupo: "replicas-leitura-assync-espera-copia-ou-confirma", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Qual modelo confirma a escrita sem esperar a recepção do log por uma réplica?",
      explicacao: "No modelo assíncrono, as etapas da réplica avançam depois da confirmação do primário. Isso deixa uma janela em que o log confirmado ainda pode estar em trânsito.",
      alternativas: ["Replicação síncrona com aplicação remota","Eleição por maioria","Particionamento por faixa","Replicação assíncrona"],
      porque: ["A confirmação requer o nível remoto escolhido.","A eleição escolhe autoridade e não determina esse modo.","A divisão lógica não define o momento de confirmação.","A confirmação não aguarda a cópia."],
      correta: 3
    },
    {
      id: "replicas-leitura-q30", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-mistura-leitura-escrita", grupo: "replicas-leitura-lote-de-persistencia-continuada", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Em um serviço de telemetria, noventa por cento das operações são gravações. O primário já satura confirmando o log. Qual efeito esperar de duas réplicas de leitura?",
      explicacao: "A nova frota pode retirar consultas do caminho primário. Ela não divide a gravação original que domina a saturação, porque as réplicas reaplicam essas mudanças.",
      alternativas: ["Fim de todo atraso de logs","Melhoria garantida de três vezes no commit","Algum alívio na leitura, com a escrita ainda concentrada","Divisão automática das escritas entre três nós"],
      porque: ["A taxa de gravação permanece e as cópias podem atrasar.","O primário continua confirmando os commits.","O gargalo principal requer outro tratamento.","As três cópias seguem a mesma origem de alteração."],
      correta: 2
    },
    {
      id: "replicas-leitura-q31", modulo: "replicas-leitura", tipo: "multipla", secao: "contras",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-calcular-demanda-com-replica-fora", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um painel recebe 7.200 leituras/s. Três réplicas entram no balanceamento e cada uma admite 2.500 leituras/s. Uma perde conectividade. Qual conclusão segue para as duas restantes?",
      explicacao: "As duas réplicas juntas admitem 5.000 leituras por segundo. Mesmo com balanceamento uniforme, faltam 2.200 de capacidade para sustentar toda a demanda.",
      alternativas: ["A demanda passa a ser 5.000 automaticamente","Sobram menos de 7.200 leituras/s, portanto falta capacidade","O teto permanece 7.500 leituras/s","O teto passa a 10.000 leituras/s"],
      porque: ["O número de usuários não muda com a conectividade do nó.","Somar dois limites individuais dá 5.000.","Um dos três nós não pode atender.","Cada nó continua com o mesmo limite individual."],
      correta: 1
    },
    {
      id: "replicas-leitura-q32", modulo: "replicas-leitura", tipo: "multipla", secao: "exemplos",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-saldo-apos-gravacao", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma pessoa renova um empréstimo e a central precisa mostrar a data atual imediatamente. A réplica está atrás da posição da renovação. Qual caminho deve atender agora?",
      explicacao: "A réplica ainda não aplicou essa alteração. A leitura imediata pode consultar o primário, que confirmou a renovação.",
      alternativas: ["Leitura no primário da renovação","Leitura na cópia atrasada conforme o rodízio","Leitura no cache sem testar versão","Consulta no observador de maioria"],
      porque: ["Ele inclui a alteração confirmada.","O resultado pode trazer a data antiga.","A cópia do cache também pode ser antiga.","O observador não serve a tabela de empréstimos."],
      correta: 0
    },
    {
      id: "replicas-leitura-q33", modulo: "replicas-leitura", tipo: "varias", secao: "pros",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-conferir-isolamento-de-sql", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Um relatório causava pico de CPU no gravador. A equipe moveu a consulta para outra instância. Quais medidas conferem se gravações de vendas ficaram protegidas?",
      explicacao: "A redução de carga no primário mostra que a consulta foi retirada do caminho crítico. A latência de commit verifica se a mudança gerou benefício para as vendas.",
      alternativas: ["Percentis do tempo de commit das vendas","Visualizações da página de ajuda","Total de arquivos de JavaScript no navegador","CPU e I/O do primário no horário do relatório"],
      porque: ["A métrica acompanha o impacto no trabalho crítico.","Essa página não informa carga de SQL.","A quantidade de arquivos não especifica efeito no banco.","Esses recursos eram disputados pela consulta."],
      corretas: [0,3]
    },
    {
      id: "replicas-leitura-q34", modulo: "replicas-leitura", tipo: "varias", secao: "caso",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-regras-de-pool-em-um-tribunal", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma aplicação de consultas processuais tolera dez segundos de atraso, mas bloqueia nós com falha de sonda. Que verificações formam o filtro de destino da consulta?",
      explicacao: "A elegibilidade depende de disponibilidade e frescor. Uma réplica acessível com aplicação atrasada continua fora do limite aprovado.",
      alternativas: ["Nome comercial da máquina","Cor da interface de suporte","Sonda ativa de disponibilidade da réplica","Medição recente de atraso aplicado"],
      porque: ["O nome não mostra disponibilidade nem atraso.","A aparência do cliente é independente do estado do banco.","A regra evita enviar pedido a um destino inoperante.","O usuário pode receber apenas cópias dentro de dez segundos."],
      corretas: [2,3]
    },
    {
      id: "replicas-leitura-q35", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-criterio-de-candidata-com-durabilidade", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Uma política semissíncrona confirma após a recepção durável em uma cópia, sem garantir aplicação. Após a falha da origem, quais condições evitam escolher uma candidata que não preserve os commits necessários?",
      explicacao: "A candidata precisa possuir os registros cuja perda seria proibida. Ela pode ter de aplicar a fila antes de readmitir consultas que exigem a versão recente.",
      alternativas: ["Escolher apenas a menor latência de rede","Verificar quais posições foram confirmadas e estão acessíveis na candidata","Aguardar aplicação até a posição mínima antes de abrir leituras rígidas","Excluir candidatas que não conseguem recuperar a posição requerida"],
      porque: ["Proximidade não garante que a cópia recebeu os commits.","A verificação relaciona o commit à cópia recuperável.","Um log recebido ainda pode não estar materializado.","A eleição deve conservar o compromisso de durabilidade."],
      corretas: [1,2,3]
    },
    {
      id: "replicas-leitura-q36", modulo: "replicas-leitura", tipo: "varias", secao: "contras",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-impedir-atraso-de-analitica-atingir-publico", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma réplica divide leituras rápidas do público e um relatório que leva minutos. A aplicação do log concorre por disco e a frota restante não consegue absorver os dois tipos de carga. Quais mudanças preservam a leitura pública dentro do limite de atraso?",
      explicacao: "Separar recursos protege o aplicador da concorrência do relatório pesado. Controlar a admissão e monitorar atraso aplicado mantém uma regra observável de frescor.",
      alternativas: ["Reservar uma réplica ou orçamento separado para a análise","Limitar a admissão de consultas de relatório durante crescimento de lag","Retirar do pool público réplicas que excedem seu limite","Aumentar o atraso aceito sem mudar o contrato do público"],
      porque: ["A consulta pesada deixa de concorrer com o mesmo conjunto de recursos.","A proteção libera recursos para a aplicação do log.","A rota não deve usar cópia fora do compromisso.","O ajuste esconderia a violação em vez de corrigi-la."],
      corretas: [0,1,2]
    },
    {
      id: "replicas-leitura-q37", modulo: "replicas-leitura", tipo: "varias", secao: "erros",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-revisar-protecao-de-candidata-diversa", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma configuração ativa um grupo de failover para um conjunto de tabelas correlacionadas. Após uma pane, parte do grupo reaparece em endpoint antigo. Quais evidências acalmam o risco de duas autoridades e de conjuntos incoerentes?",
      explicacao: "Uma decisão segura precisa manter uma única origem de escrita e o conjunto de dados compatível. A verificação observa o papel do nó anterior e a integridade do novo grupo.",
      alternativas: ["Confirmação de que os dados relacionados foram comutados juntos","Verificação do roteamento de aplicações após o anúncio","Receber um e-mail informando que a promoção começou","Prova de que o endpoint antigo não aceita escrita"],
      porque: ["O teste reduz risco de ler uma parte nova e outra antiga.","Clientes ainda conectados podem manter o caminho antigo.","O aviso não comprova estado final.","A proteção impede divergência depois da transferência."],
      corretas: [0,1,3]
    },
    {
      id: "replicas-leitura-q38", modulo: "replicas-leitura", tipo: "vf", secao: "aprofundamento",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-quorum-nao-tempo-de-replay", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma eleição com maioria confirma que toda réplica do cluster já aplicou a última alteração usada pelo líder anterior.",
      explicacao: "A maioria organiza a decisão sobre o papel de liderança. A posição aplicada de cada cópia precisa ser medida separadamente para decidir sua elegibilidade de leitura.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["A votação não equivale a confirmação de aplicação em todos os nós.","Sem verificar o replay de cada réplica, o roteiro pode aceitar uma cópia atrasada."]
    },
    {
      id: "replicas-leitura-q39", modulo: "replicas-leitura", tipo: "ordenar", secao: "caso",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-retirar-replica-ausente-sem-saturar", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "A equipe vai fazer manutenção em uma réplica que atende a busca. A política exige medir a capacidade residual, retirar o nó das novas consultas e aguardar conexões em andamento. Ordene a troca.",
      explicacao: "A manutenção não pode começar até haver margem e concluir a drenagem. Tirar o nó das novas escolhas permite esvaziar conexões antes de desligá-lo.",
      itens: ["Verificar a capacidade das réplicas restantes","Retirar o nó do balanceamento de novas consultas","Aguardar a drenagem das consultas em andamento","Desligar o nó para a manutenção"],
      porque: ["A retirada só pode ocorrer com margem para a carga deslocada.","As conexões remanescentes deixam de crescer.","O trabalho em curso termina sem receber novos pedidos.","O desligamento ocorre após a preparação e a drenagem."]
    },
    {
      id: "replicas-leitura-q40", modulo: "replicas-leitura", tipo: "ordenar", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-sequencia-de-falha-no-replay", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma réplica deixa de aplicar log e ultrapassa o limite. O configurador só a reabilita após resolver a causa e observar replay sustentado. Ordene a recuperação.",
      explicacao: "Isolar a cópia protege os leitores enquanto a causa é investigada. Recolocar antes de validar o progresso expõe o público a resultados antigos.",
      itens: ["Remover a réplica do pool com exigência de atualidade","Identificar e corrigir a interrupção na aplicação do log","Verificar repetidamente a posição aplicada dentro do limiar","Habilitar de novo as leituras elegíveis"],
      porque: ["O roteador para de enviar novas leituras sensíveis.","A réplica precisa voltar a processar mudanças.","A medição mostra recuperação sustentada.","O retorno depende do teste concluído."]
    },
    {
      id: "replicas-leitura-q41", modulo: "replicas-leitura", tipo: "ordenar", secao: "exemplos",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-planejar-relatorio-com-limite-de-custo", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O portal escolar vai transferir o relatório mensal para uma réplica. Precisa definir frescor aceitável antes do teste e só migrar toda a agenda depois de comparar as duas execuções. Ordene as ações.",
      explicacao: "O contrato define quando uma cópia pode servir o relatório. A comparação confirma ao mesmo tempo a idade do resultado e o alívio no primário.",
      itens: ["Especificar a tolerância de atraso do relatório","Executar uma cópia do relatório em réplica sob tráfego representativo","Comparar idade do resultado e pressão no gravador","Encaminhar a agenda regular para a réplica elegível"],
      porque: ["Esse valor será usado na avaliação.","O teste local mostra resultado e custo da nova rota.","As duas métricas sustentam a migração.","A transferência ocorre após validar o contrato."]
    },
    {
      id: "replicas-leitura-q42", modulo: "replicas-leitura", tipo: "associar", secao: "erros",
      tema: "replicas-leitura-diagnostico", grupo: "replicas-leitura-localizar-conexao-aplicacao-e-retorno", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Associe as diferenças observadas à etapa que deve ser investigada. A equipe quer separar transporte, aplicação e conexão do consumidor.",
      explicacao: "As três tarefas passam por trilhas diferentes. Associar posições e sintomas localiza o trecho que impede a consulta atual.",
      pares: [{"de":"WAL primário avança, mas a posição recebida parou","para":"Canal de transporte do log"},{"de":"Posição recebida cresce e a aplicada fica estacionada","para":"Aplicador da réplica"},{"de":"Posições estão próximas e o cliente não abre conexão","para":"Caminho de conexão do cliente até o nó"}],
      distratores: ["Quantidade de linhas no HTML"],
      porque: ["O dado deixou de aparecer na entrada da réplica.","Os registros chegaram e não foram materializados.","O atraso de cópia não explica a impossibilidade de conexão."]
    },
    {
      id: "replicas-leitura-q43", modulo: "replicas-leitura", tipo: "associar", secao: "trade-off",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-distinguir-3-planos-de-recuperacao", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Associe cada necessidade de recuperação ao mecanismo que atua diretamente sobre ela. Os dados confirmados precisam permanecer disponíveis conforme a configuração descrita.",
      explicacao: "Planejamento de retorno, persistência de cópias e controle de liderança tratam riscos diferentes. Uma intervenção isolada não atende as três metas automaticamente.",
      pares: [{"de":"Manter uma cópia durável de commits críticos antes de responder","para":"Esperar a condição remota configurada no commit"},{"de":"Voltar a aceitar escrita em menos tempo","para":"Automatizar e testar a sequência de promoção"},{"de":"Impedir o líder anterior de escrever após perder o mandato","para":"Executar cercamento efetivo"}],
      distratores: ["Adicionar novos campos ao relatório"],
      porque: ["A confirmação passa a depender da durabilidade remota.","Os passos da recuperação consomem a janela de retorno.","A remoção da autoridade preserva o gravador único."]
    },
    {
      id: "replicas-leitura-q44", modulo: "replicas-leitura", tipo: "associar", secao: "casos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-encaixar-leituras-de-tres-classes", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Associe cada rota à política de leitura pertinente. A aplicação tem uma réplica atrasada em quinze segundos, outra em dois e o gravador atual disponível.",
      explicacao: "Classificar por garantia permite mover a carga sem mascarar a idade dos dados. Consistência imediata exige destino que tenha a posição requerida.",
      pares: [{"de":"Confirmação de reserva recém-gravada que não admite atraso","para":"Primário transacional"},{"de":"Painel com limite de cinco segundos","para":"A réplica que está dois segundos atrás"},{"de":"Exportação tolerante com vinte segundos e máquina própria","para":"A réplica de quinze segundos dedicada ao lote"}],
      distratores: ["O nó que ainda está instalando sua primeira cópia"],
      porque: ["A escrita acabou de ser confirmada no gravador.","A única réplica elegível cabe no limiar informado.","A folga de negócio permite preservar o pool interativo."]
    },
    {
      id: "replicas-leitura-q45", modulo: "replicas-leitura", tipo: "lacunas", secao: "caso",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-preservar-sessao-apos-registro", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Complete a leitura após uma gravação de telefone. A sessão segue por muitos serviços, e a integridade exige que o resultado não regrida a uma edição anterior.",
      explicacao: "A posição de commit transportada na sessão registra a dependência. O roteador precisa conferir a posição aplicada da réplica antes de encaminhar.",
      texto: "A sessão transporta a {1} da alteração. A réplica só responde depois de comprovar a {2} naquele ponto.",
      respostas: ["posição confirmada","aplicação do log"],
      banco: ["posição confirmada","aplicação do log","latência HTTP","criação de uma conexão"],
      porque: ["A posição estabelece a versão mínima que a leitura deve observar.","O efeito só fica visível na cópia ao aplicar o registro."]
    },
    {
      id: "replicas-leitura-q46", modulo: "replicas-leitura", tipo: "lacunas", secao: "contras",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-semissincrono-sem-replay-para-consulta", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Complete a análise quando a escrita espera apenas que um destino registre o log duravelmente. A aplicação ainda está 8 segundos atrás.",
      explicacao: "A confirmação de durabilidade e a aplicação são eventos distintos. Uma consulta ligada à escrita precisa de prova adicional de que o registro chegou ao estado visível.",
      texto: "A confirmação remota comprova {1}, mas ainda não comprova a {2} exigida para ler naquela réplica.",
      respostas: ["recepção durável","visibilidade do dado"],
      banco: ["recepção durável","visibilidade do dado","controle por DNS","remoção da origem"],
      porque: ["O log existe na cópia, conforme a política informada.","A linha não fica visível antes de aplicar o registro."]
    },
    {
      id: "replicas-leitura-q47", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-calcular-frota-apos-perder-dois-nos", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma rede de hospitais precisa 8.700 leituras/s e preserva folga admitindo no máximo 1.600 por réplica. Qual frota deve provisionar para continuar dentro do objetivo com duas réplicas indisponíveis?",
      explicacao: "Seis unidades ativas sustentam a demanda dentro da cota. Duas adicionais preservam a capacidade durante a perda planejada.",
      resposta: 8,
      unidade: "réplicas",
      tolerancia: 0,
      passos: [{"rotulo":"Dividir demanda pelo limite individual","operacao":"divisao","operandos":[8700,1600]},{"rotulo":"Arredondar a frota ativa para cima","operacao":"arredondar-cima","operandos":[{"etapa":1}]},{"rotulo":"Somar as duas reservas","operacao":"soma","operandos":[{"etapa":2},2]}]
    },
    {
      id: "replicas-leitura-q48", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-somar-etapas-com-overlap-recovery", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Após uma falha, a detecção leva 7 s e a eleição, 5 s. Depois, a aplicação do log leva 11 s enquanto o redirecionamento preparatório dura apenas 6 s em paralelo. Por fim, a validação leva 3 s. Qual é o tempo até retorno?",
      explicacao: "A detecção e a eleição se somam antes dos passos paralelos. Entre aplicação e preparação, a aplicação de onze segundos domina o caminho, que termina com três segundos de validação.",
      resposta: 26,
      unidade: "s",
      tolerancia: 0,
      passos: [{"rotulo":"Somar a sequência de detecção e eleição","operacao":"soma","operandos":[7,5]},{"rotulo":"Acrescentar a etapa paralela mais longa","operacao":"soma","operandos":[{"etapa":1},11]},{"rotulo":"Somar a validação final","operacao":"soma","operandos":[{"etapa":2},3]}]
    },
    {
      id: "replicas-leitura-q49", modulo: "replicas-leitura", tipo: "curta", secao: "aprofundamento",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-nome-do-limite-ate-voltar-a-gravar", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "O gravador perde conectividade e a aplicação demora 42 segundos para voltar a aceitar alterações válidas. A equipe quer comparar esse tempo ao objetivo de volta do serviço. Qual sigla nomeia a meta?",
      explicacao: "O intervalo observado mede duração da interrupção. O objetivo de tempo de recuperação especifica o máximo admitido para restaurar a operação.",
      aceitas: ["RTO","objetivo de tempo de recuperação","Recovery Time Objective"]
    },
    {
      id: "replicas-leitura-q50", modulo: "replicas-leitura", tipo: "curta", secao: "casos",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-nao-regredir-com-troca-de-replica", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um leitor consulta a revisão 16 em uma réplica e, por rodízio, a consulta seguinte recebe a revisão 14 em outra. Não houve nova gravação do leitor. Qual garantia de sessão evita essa regressão?",
      explicacao: "A primeira consulta estabelece uma versão já observada. Leituras monotônicas impedem que a sessão retorne a uma edição anterior à que já visualizou.",
      aceitas: ["leituras monotônicas","leitura monotônica","monotonic reads"]
    }
]);
