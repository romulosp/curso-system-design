/* Réplicas de leitura, parte 05. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '05.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q101", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-papel-dos-nos", grupo: "replicas-leitura-fonte-de-alteracao-da-copia", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Em uma replicação de um único gravador, quem produz a sequência de alterações que as cópias seguem?",
      explicacao: "O primário confirma as mudanças autorizadas e expõe o log correspondente. As réplicas usam esse histórico para aproximar seu estado do gravador.",
      alternativas: ["O navegador","O endereço virtual","A própria cópia seguindo partida própria","O primário"],
      porque: ["O cliente faz requisições e não controla o log do banco.","O endereço direciona tráfego para a autoridade.","Uma réplica recebe o histórico em vez de produzir escritas independentes.","A sequência de alterações autorizadas nasce no gravador."],
      correta: 3
    },
    {
      id: "replicas-leitura-q102", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-o-que-cresce-na-leitura", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Qual capacidade cresce diretamente quando réplicas independentes passam a dividir as pesquisas de um catálogo de dados estável?",
      explicacao: "A capacidade conjunta de leitura pode crescer com nós aptos adicionais. As gravações continuam com a autoridade primária do sistema.",
      alternativas: ["Quantidade de gravadores automaticamente eleitos","Duração obrigatória de cada snapshot","Vazão disponível para consultas de leitura","Tamanho de cada linha da tabela"],
      porque: ["A expansão de leitura não multiplica a autoridade de escrita.","O tempo de snapshot não cresce necessariamente com a frota.","A divisão do trabalho soma recursos de consulta.","O esquema dos dados segue igual."],
      correta: 2
    },
    {
      id: "replicas-leitura-q103", modulo: "replicas-leitura", tipo: "multipla", secao: "exemplos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-objetivo-sigla-tempo-de-volta", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Um gerente define que o serviço deve voltar a aceitar mudanças em no máximo 40 segundos após a queda. Que objetivo ele descreve?",
      explicacao: "O RTO mede o tempo aceito para recuperar o atendimento. A quantidade de dados cuja perda se admite é medida por outro objetivo.",
      alternativas: ["LSN","RTO","RPO","TTL"],
      porque: ["A sigla identifica uma posição do log.","O objetivo limita o período de recuperação.","O objetivo trata do ponto de dados que pode ser perdido.","A sigla indica um prazo de validade."],
      correta: 1
    },
    {
      id: "replicas-leitura-q104", modulo: "replicas-leitura", tipo: "multipla", secao: "aprofundamento",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-semissincrono-que-prova", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O primário só confirma depois de receber comprovação de registro durável em pelo menos uma réplica. Que propriedade esse reconhecimento informa diretamente?",
      explicacao: "A resposta informa que uma cópia remota guardou o registro no nível de durabilidade exigido. Ela ainda pode não ter aplicado o efeito nas tabelas.",
      alternativas: ["Persistência remota conforme a configuração","Visibilidade em todas as réplicas","Maioria unânime para promover","Fim da fila de todas as escritas"],
      porque: ["O reconhecimento comprova o destino durável combinado.","A regra espera apenas uma resposta e não exige aplicação.","A confirmação de commit não é uma eleição.","Outros commits podem continuar pendentes em outros nós."],
      correta: 0
    },
    {
      id: "replicas-leitura-q105", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-mistura-leitura-escrita", grupo: "replicas-leitura-escolher-bi-com-tolerancia", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um catálogo exibe uma visão resumida das vendas que tolera quinze segundos. Uma réplica exclusiva está cinco segundos atrás e possui folga. Qual passo desloca trabalho sem mudar a autoridade do banco?",
      explicacao: "A visão resumida pode tolerar o atraso que foi medido. Consultá-la na réplica usa a cópia existente e reserva o primário para as transações.",
      alternativas: ["Mover as novas vendas para a réplica","Desabilitar a replicação da tabela de vendas","Promover primeiro a réplica para aceitar o relatório","Redirecionar essa leitura à réplica com folga"],
      porque: ["Isso altera a topologia de escrita sem que a tarefa peça.","A cópia deixaria de acompanhar a origem.","Réplicas de leitura podem consultar a tabela sem promoção.","A opção atende tanto latência quanto frescor informado."],
      correta: 3
    },
    {
      id: "replicas-leitura-q106", modulo: "replicas-leitura", tipo: "multipla", secao: "contras",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-interpretar-posicao-aplicada-em-erro-de-status", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um painel de saúde só checa se a réplica aceita conexão. Ela está acessível, mas o replay está parado há 14 segundos e a tela admite três. Por que o painel ainda a marca como boa?",
      explicacao: "Ele observa disponibilidade de rede e sessão, mas não atualidade. A réplica precisa de outra verificação para comprovar progresso de aplicação.",
      alternativas: ["O alarmista confunde a duração do navegador","O banco principal deixou de existir necessariamente","A sonda mede conexão e omite atraso aplicado","A tela passou automaticamente a aceitar quatorze segundos"],
      porque: ["A posição parada pertence ao banco.","A saúde da réplica não comprova essa hipótese.","A cópia pode responder com linhas antigas.","Nada mudou no contrato informado."],
      correta: 2
    },
    {
      id: "replicas-leitura-q107", modulo: "replicas-leitura", tipo: "multipla", secao: "caso",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-capacidade-na-reserva-e-consulta-normal", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Cinco réplicas atendem até 1.400 leituras/s cada. Uma precisa ficar de fora para manutenção. A demanda simultânea é 5.100 leituras/s. Qual resultado cabe?",
      explicacao: "Quatro nós ativos sustentam 5.600 leituras/s de acordo com o teto. A demanda deixa quinhentas leituras por segundo de margem.",
      alternativas: ["A margem é de 1.900 leituras/s","A frota restante tem margem de 500 leituras/s","Faltam 500 leituras por segundo","A manutenção reduz demanda para 3.700 leituras/s"],
      porque: ["Esse número incluiria o nó retirado.","A conta soma quatro capacidades e subtrai a demanda.","O limite restante excede a carga prevista.","A retirada do nó muda capacidade e não tráfego oferecido."],
      correta: 1
    },
    {
      id: "replicas-leitura-q108", modulo: "replicas-leitura", tipo: "varias", secao: "pros",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-conferir-escala-de-consultas-aptas", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma equipe adicionou uma cópia e quer medir se a capacidade utilizável cresceu para leitura. Quais verificações dão evidência?",
      explicacao: "A nova cópia precisa aceitar consultas sem ficar desatualizada. Medir vazão sustentada e atraso durante a mesma janela mostra capacidade realmente disponível.",
      alternativas: ["Vazão de leitura dentro do objetivo de latência","Atraso aplicado durante o aumento da carga","Número de e-mails da equipe","Tamanho da imagem do portal"],
      porque: ["O valor não pode contar pedidos que chegaram fora da meta.","A capacidade só conta se a cópia continuar elegível.","A contagem é independente da capacidade do banco.","O tamanho do ativo não descreve as consultas no banco."],
      corretas: [0,1]
    },
    {
      id: "replicas-leitura-q109", modulo: "replicas-leitura", tipo: "varias", secao: "caso",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-diferenciar-relatorio-e-reserva", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"System Design Primer, Donne Martin — failover e replicação"},
      enunciado: "Após uma pane, a réplica promovida aceita novas gravações. Que checagens mostram se a função de leitura separada também ficou disponível no restante do grupo?",
      explicacao: "Restaurar a escrita e manter a capacidade de leitura são resultados diferentes. A equipe deve verificar se há cópias elegíveis e se elas sustentam o volume residual.",
      alternativas: ["Medir a vazão de leitura dos destinos elegíveis","Confirmar apenas a existência do endereço de escrita","Contar tabelas no nó anterior","Verificar quem consegue aplicar o novo histórico de escrita"],
      porque: ["A frota menor precisa sustentar a demanda.","O endereço não prova que o pool de consultas funciona.","A ação não informa saúde da operação após a promoção.","Réplicas ainda ligadas ao líder antigo podem ficar atrasadas."],
      corretas: [0,3]
    },
    {
      id: "replicas-leitura-q110", modulo: "replicas-leitura", tipo: "varias", secao: "contras",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-log-retido-por-dois-consumidores", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Depois de uma carga de gravação, o WAL ocupa perto do limite de disco. Uma réplica urgente está parada e outra cópia atende relatórios. Quais medidas permitem decidir se é seguro reduzir retenção?",
      explicacao: "O consumo precisa ser atribuído aos consumidores que retêm os registros. Reduzir retenção exige verificar se o WAL ainda é recuperável para qualquer cópia necessária.",
      alternativas: ["Preparar recriação caso algum consumidor perca continuidade","Redução imediata sem medir o ponto das réplicas","Identificar o menor ponto ainda requerido pelos consumidores","Verificar se os segmentos ausentes estão disponíveis em arquivo"],
      porque: ["A cópia pode exigir nova base após liberar registros.","A ação pode interromper cópias necessárias sem plano de recuperação.","Esse ponto mantém segmentos antigos ocupando disco.","O arquivo pode permitir recuperar uma réplica sem a retenção local."],
      corretas: [0,2,3]
    },
    {
      id: "replicas-leitura-q111", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-rotas-apos-promocao-segmento-desatualizado", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma promoção recupera tabelas públicas, mas parte da revisão de autorizações ainda não foi confirmada no destino. Relatórios públicos toleram atraso; acesso depende de estado atual. Quais decisões respeitam essa separação?",
      explicacao: "O reconhecimento do novo gravador não implica atualidade de todos os resultados consultados. Operações de acesso precisam confirmar sua posição ou ser bloqueadas até a garantia existir.",
      alternativas: ["Abrir automaticamente todo tipo de leitura após a promoção","Manter as rotas de autorização fechadas até comprovar o estado exigido","Reabrir relatórios apenas quando estiverem dentro do atraso que aceitam","Acompanhar as posições mínimas por rota"],
      porque: ["As classes dependem de posições que podem ainda não estar visíveis.","A segurança da decisão depende de dados atuais.","A classe pode funcionar com a cópia compatível.","A observação separa o contrato de cada comportamento."],
      corretas: [1,2,3]
    },
    {
      id: "replicas-leitura-q112", modulo: "replicas-leitura", tipo: "varias", secao: "erros",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-metas-de-recuperacao-abrir-e-reverter", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Um exercício termina com a primeira transação gravada em 30 s e perda de dez segundos de histórico. A meta exige retorno em 45 s e perda máxima de dois segundos. O que a equipe deve registrar?",
      explicacao: "O cenário cumpre o objetivo de retorno, mas excede a perda tolerada. Um relatório útil preserva ambos os resultados e examina o ponto recuperável da candidata.",
      alternativas: ["O tempo observado ficou dentro do RTO","A perda de dados ultrapassou o RPO","A próxima validação precisa cobrir a disponibilidade da sequência confirmada","O cenário atende integralmente porque os commits voltaram"],
      porque: ["Trinta segundos estão abaixo do limite de quarenta e cinco.","Dez segundos excedem o limite de dois.","O dado permite comparar commit confirmado e ponto restaurável.","A disponibilidade não comprova o limite de perda."],
      corretas: [0,1,2]
    },
    {
      id: "replicas-leitura-q113", modulo: "replicas-leitura", tipo: "vf", secao: "trade-off",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-rede-rapida-nao-garante-aplicacao-remota", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Uma réplica situada na mesma rede de baixa latência necessariamente aplica o log rápido o bastante para toda consulta posterior a um commit confirmado no primário.",
      explicacao: "A latência de rede descreve só o transporte. Fila local, I/O e política de confirmação determinam quando a alteração aparece nas tabelas da réplica.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["A rede rápida não elimina fila, disputa de disco ou política assíncrona.","A aplicação precisa ser verificada separadamente."]
    },
    {
      id: "replicas-leitura-q114", modulo: "replicas-leitura", tipo: "ordenar", secao: "casos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-trocar-autorizacao-depois-da-zona-perdida", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um cluster perde o primário. O serviço só anuncia a nova escrita depois de verificar a autoridade do vencedor e a integridade mínima do log recuperável. Ordene esses passos.",
      explicacao: "A decisão de maioria delimita o candidato autorizado. Conferir o histórico e cercar a autoridade anterior precedem a publicação da rota.",
      itens: ["Obter o mandato de maioria e garantir revogação da escrita anterior","Verificar que a cópia candidata tem o log mínimo exigido","Abrir o sucessor e publicar a rota de escrita","Monitorar os primeiros commits e o progresso das réplicas"],
      porque: ["A autorização precisa permanecer exclusiva.","O ponto recuperável precisa satisfazer a garantia.","A aplicação recebe a nova autoridade após as verificações.","O retorno deve ser comprovado por transações e pelo novo fluxo de cópia."]
    },
    {
      id: "replicas-leitura-q115", modulo: "replicas-leitura", tipo: "ordenar", secao: "caso",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-planejar-batch-apos-retomar-replay", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um relatório de madrugada precisa ser separado do banco de pagamentos. A réplica de relatórios acaba de receber uma carga grande e deve recuperar o atraso antes da consulta. Ordene a execução.",
      explicacao: "A rota isolada protege os pagamentos apenas quando o relatório não volta ao primário. Confirmar replay dentro do limite permite deixar o lote no destino correto.",
      itens: ["Definir o corte de dados e medir a folga na réplica de relatórios","Aguardar a aplicação até a posição necessária","Executar o relatório com uma cota compatível","Medir impacto no replay e no primário após a execução"],
      porque: ["O trabalho precisa caber e enxergar a edição prevista.","A consulta requer que o estado de corte já esteja materializado.","O limite protege o progresso da réplica durante o lote.","O resultado confirma atualidade e isolamento."]
    },
    {
      id: "replicas-leitura-q116", modulo: "replicas-leitura", tipo: "associar", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-identificar-como-volta-a-continuidade", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Associe cada condição de WAL ao caminho que conserva continuidade de uma réplica. O servidor tem acesso ao arquivo e a uma cópia-base recente.",
      explicacao: "Os caminhos diferem conforme a disponibilidade dos segmentos. A recuperação precisa de uma sequência válida de registros partindo do estado base.",
      pares: [{"de":"Lacuna ainda presente no fluxo acessível","para":"Receber e aplicar até alcançar o primário"},{"de":"Lacuna removida da origem, mas íntegra em arquivo","para":"Buscar e aplicar os segmentos arquivados"},{"de":"Lacuna inexistente em origem e arquivo","para":"Recriar a réplica de base válida"}],
      distratores: ["Resetar o relógio do navegador"],
      porque: ["A réplica pode seguir do ponto em que parou.","O arquivo recupera a sequência faltante.","A cópia antiga não tem como preencher o trecho perdido."]
    },
    {
      id: "replicas-leitura-q117", modulo: "replicas-leitura", tipo: "associar", secao: "trade-off",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-relacionar-sincronia-a-dominio-de-falha", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Associe cada compromisso ao requisito necessário. O sistema separa cópias no mesmo servidor, na mesma zona e em outra região.",
      explicacao: "A consequência da confirmação depende de onde o dado sobrevive. Distribuir cópias reduz tipos diferentes de pane comum, sem tornar os compromissos equivalentes.",
      pares: [{"de":"Sobreviver à falha de um processo sem perder o log em disco local","para":"Preservar registro durável no armazenamento que permanece disponível"},{"de":"Sobreviver à perda total de uma zona","para":"Confirmar uma cópia em outra zona que possa assumir"},{"de":"Sobreviver à perda de uma região sem perder commits","para":"Exigir persistência em região distinta antes da confirmação"}],
      distratores: ["Aumentar a quantidade de consultas ao primário"],
      porque: ["A regra trata falha de processo localizada.","As cópias da mesma zona podem falhar juntas.","O destino remoto precisa sobreviver ao domínio perdido."]
    },
    {
      id: "replicas-leitura-q118", modulo: "replicas-leitura", tipo: "associar", secao: "casos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-classificar-lecturas-depois-de-reinicio", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Associe cada fluxo à condição de leitura após reinício das réplicas. Existe um primário operacional e as cópias avançam por velocidades diferentes.",
      explicacao: "O roteamento deve acompanhar as condições de cada fluxo. Informações antigas só podem ser servidas onde o contrato explicitamente admite defasagem.",
      pares: [{"de":"Visão de edição recém-feita, sem espera permitida","para":"Leitura no gravador com a sessão adequada"},{"de":"Listagem pública com tolerância estabelecida","para":"Réplica que passe na medição do limite aplicado"},{"de":"Análise histórica cujo corte já está na cópia de lote","para":"Réplica dedicada à exportação"}],
      distratores: ["Servidor que perdeu o segmento do log"],
      porque: ["O retorno imediato precisa ver o estado confirmado.","A escolha da cópia depende de alcançar a idade aceita.","A leitura extensa pode ficar isolada dos destinos interativos."]
    },
    {
      id: "replicas-leitura-q119", modulo: "replicas-leitura", tipo: "lacunas", secao: "erros",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-trocar-descoberta-sem-assumir-papel", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Complete a proteção quando o novo endereço é anunciado, mas alguns clientes ainda têm conexões abertas com o nó antigo.",
      explicacao: "Publicar o novo destino resolve descoberta de pedidos futuros. Manter autoridade exclusiva também exige bloquear o gravador antigo e reciclar caminhos que ainda o usam.",
      texto: "Aplique {1} no servidor anterior. Depois, verifique a {2} dos clientes para o endpoint já autorizado.",
      respostas: ["cercamento","reconexão"],
      banco: ["cercamento","reconexão","compressão do WAL","preparação do navegador"],
      porque: ["O bloqueio retira poder de escrita do nó anterior.","A mudança de sessão permite usar o endereço vigente."]
    },
    {
      id: "replicas-leitura-q120", modulo: "replicas-leitura", tipo: "lacunas", secao: "caso",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-diferenciar-transporte-rapido-e-io-lento", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Complete o diagnóstico de um consumo que recebe WAL rapidamente, mas leva minutos para produzir linhas consultáveis. A revisão precisa preservar a diferença entre recebimento e replay.",
      explicacao: "A comunicação já acompanha aproximadamente o produtor. O atraso aparece no trabalho de aplicar o que está enfileirado na réplica.",
      texto: "Compare posição recebida com posição {1}. Se a diferença cresce enquanto a transferência está saudável, investigue o {2}.",
      respostas: ["aplicada","processo de replay"],
      banco: ["aplicada","processo de replay","expirada","servidor de DNS"],
      porque: ["A posição aplicada mede linhas já materializadas.","O replay processa o trabalho que chegou pela rede."]
    },
    {
      id: "replicas-leitura-q121", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-somar-cotas-heterogeneas-e-retirar-maior", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Três réplicas atendem 3.200, 2.500 e 2.100 leituras/s. O sistema precisa suportar a perda do nó de maior capacidade. Qual volume deve ficar disponível no pior caso?",
      explicacao: "A perda do maior nó deixa apenas as duas menores capacidades. Somar os limites restantes fornece 4.600 leituras por segundo no pior caso.",
      resposta: 4600,
      unidade: "leituras/s",
      tolerancia: 0,
      passos: [{"rotulo":"Somar a capacidade das duas menores cópias","operacao":"soma","operandos":[2500,2100]}]
    },
    {
      id: "replicas-leitura-q122", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-retorno-inclui-mudanca-de-pool-lento", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "A pane leva 9 s para ser detectada e 6 s para eleição. Aplicar as mudanças restantes custa 14 s e redirecionar os pools custa outros 8 s após a aplicação. Se a meta é 50 s, qual folga resta?",
      explicacao: "Como as etapas são sequenciais, o retorno acontece após 37 segundos. O objetivo de 50 segundos deixa treze de folga.",
      resposta: 13,
      unidade: "s",
      tolerancia: 0,
      passos: [{"rotulo":"Somar detecção e eleição","operacao":"soma","operandos":[9,6]},{"rotulo":"Adicionar o tempo de aplicação","operacao":"soma","operandos":[{"etapa":1},14]},{"rotulo":"Acrescentar o redirecionamento","operacao":"soma","operandos":[{"etapa":2},8]},{"rotulo":"Subtrair a soma da meta","operacao":"subtracao","operandos":[50,{"etapa":3}]}]
    },
    {
      id: "replicas-leitura-q123", modulo: "replicas-leitura", tipo: "curta", secao: "exemplos",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-nome-da-estrategia-para-relatorio-pesado", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O tráfego interativo usa duas réplicas. Uma consulta de auditoria compete por I/O apesar de tolerar atraso maior. Que desenho separa os recursos de leitura da auditoria sem mover o caminho de escrita?",
      explicacao: "Uma cópia dedicada preserva o pool das telas interativas. A consulta de auditoria pode usar sua própria capacidade e limite de atraso.",
      aceitas: ["réplica dedicada a relatórios","réplica dedicada à auditoria","réplica de relatórios"]
    },
    {
      id: "replicas-leitura-q124", modulo: "replicas-leitura", tipo: "curta", secao: "contras",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-lease-com-revogacao-depois-do-tempo", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Um gravador só tem autorização de escrita até um prazo de validade renovável. Se ele perder contato com os responsáveis pela renovação, sua autorização vence e o sucessor só escreve depois. Como se chama esse contrato com prazo?",
      explicacao: "Um lease mantém um direito temporário que precisa ser renovado. A troca deve respeitar expiração e garantir que o sistema de escrita enxerga a revogação.",
      aceitas: ["lease","concessão temporária","arrendamento de liderança"]
    },
    {
      id: "replicas-leitura-q125", modulo: "replicas-leitura", tipo: "curta", secao: "aprofundamento",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-provar-acesso-apos-escrever", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma pessoa altera seu endereço, recebe confirmação e logo consulta o cadastro por uma rota que pode usar outra réplica. Que garantia de sessão exige que o endereço recém-confirmado já apareça?",
      explicacao: "A garantia liga as próprias escritas à leitura posterior da mesma sessão. Ela pode ser aplicada usando o seu marcador no log ou consultando a autoridade adequada.",
      aceitas: ["read-your-writes","ler o que escreveu","leitura das próprias escritas"]
    }
]);
