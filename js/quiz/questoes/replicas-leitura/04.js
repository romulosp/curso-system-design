/* Réplicas de leitura, parte 04. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '04.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q76", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-papel-dos-nos", grupo: "replicas-leitura-replica-responde-select", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma cópia foi aberta para consultas, mas o papel de escrita continua no primário. Qual operação a cópia atende diretamente?",
      explicacao: "Uma réplica configurada para leitura recebe consultas que não alteram as tabelas. A alteração dos dados continua sendo reproduzida a partir do primário.",
      alternativas: ["Consultar as linhas por SELECT","Editar uma linha com UPDATE","Inserir uma compra com INSERT","Remover uma linha com DELETE"],
      porque: ["A operação apenas lê dados.","O comando modifica dados.","A inserção altera a tabela.","A remoção é uma operação de escrita."],
      correta: 0
    },
    {
      id: "replicas-leitura-q77", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-relatorio-na-mesma-base-de-leitura", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma empresa copia o banco para separar o processamento de relatórios. Qual recurso da réplica pode absorver a leitura pesada que antes passava no primário?",
      explicacao: "A consulta passa a ser executada em outro servidor. CPU e disco da réplica podem atender o relatório usando sua cópia dos dados.",
      alternativas: ["CPU do navegador apagado","Canal de notificação do usuário","Espaço livre da página web","CPU e I/O da réplica"],
      porque: ["O resultado ainda é produzido pelo banco.","O canal não executa SQL.","A página não armazena a operação do banco.","Os recursos trabalham onde a consulta é executada."],
      correta: 3
    },
    {
      id: "replicas-leitura-q78", modulo: "replicas-leitura", tipo: "multipla", secao: "exemplos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-promocao-na-troca-do-nodo", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Um serviço sofreu falha no gravador e autorizou uma réplica a receber as novas transações. Qual nome geral descreve a troca de atendimento depois de falha?",
      explicacao: "Failover transfere o atendimento para um componente de contingência. A autorização do sucessor organiza a continuidade do serviço diante da falha.",
      alternativas: ["Cache hit","Exportação em lote","Failover","Compactação de log"],
      porque: ["O acerto descreve o uso de uma cópia de cache.","A exportação materializa um conjunto de resultados.","A ação transfere o papel para o sucessor.","A compactação reorganiza armazenamento."],
      correta: 2
    },
    {
      id: "replicas-leitura-q79", modulo: "replicas-leitura", tipo: "multipla", secao: "contras",
      tema: "replicas-leitura-replicacao-assincrona", grupo: "replicas-leitura-definir-defasagem-da-copia", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Uma cópia só aplica cinco segundos depois as mudanças produzidas hoje pelo primário. Qual indicador descreve essa diferença?",
      explicacao: "O atraso mede a distância entre o progresso do primário e o da cópia. O indicador permite decidir se a cópia ainda cabe na política de consulta.",
      alternativas: ["Taxa de acerto da CDN","Atraso de replicação","Taxa de compressão","Duração de uma sessão web"],
      porque: ["A CDN pertence à distribuição de conteúdo.","A defasagem ocorre no caminho de cópia.","A taxa mede redução de tamanho.","A sessão não define posição do log."],
      correta: 1
    },
    {
      id: "replicas-leitura-q80", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-mistura-leitura-escrita", grupo: "replicas-leitura-remover-carga-dos-enderecos-publicos", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um catálogo tem itens públicos que mudam uma vez ao dia e alta leitura. A seção de compra precisa confirmar preço atual. Qual classe é candidata mais direta para o pool de cópias?",
      explicacao: "O acesso público tem muita releitura e aceita um pequeno atraso entre publicações. A confirmação de compra requer outra política, por usar um valor transacional.",
      alternativas: ["Consulta de catálogo público","Confirmação do preço na compra","Gravação do preço novo","Carga de pagamentos pendentes"],
      porque: ["A classe tem maior volume e tolerância de atualização.","A decisão exige estado atual.","A operação é de escrita.","O enunciado não diz que pagamentos toleram atraso."],
      correta: 0
    },
    {
      id: "replicas-leitura-q81", modulo: "replicas-leitura", tipo: "multipla", secao: "caso",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-limite-de-tres-rotas-e-copia-escolhida", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "As réplicas Alfa, Beta e Gama aplicaram as mudanças até 1 s, 6 s e 18 s atrás. A rota de consulta admite 4 s e o gravador deve ficar reservado. Qual destino permanece apto?",
      explicacao: "A rota deve filtrar por atraso aplicado, não pela quantidade de cópias. Apenas Alfa está dentro da janela de quatro segundos.",
      alternativas: ["Alfa e Beta","Somente Gama","Todas as réplicas","Somente Alfa"],
      porque: ["Beta excede o limite informado.","Gama é a mais atrasada.","A política de frescor não é satisfeita pelas três.","Um segundo cabe no limite da rota."],
      correta: 3
    },
    {
      id: "replicas-leitura-q82", modulo: "replicas-leitura", tipo: "multipla", secao: "trade-off",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-confirmar-ou-manter-prazo-quando-perde-copia", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Um banco exige resposta de uma cópia remota para confirmar uma escrita. A rede dessa cópia caiu e não há substituto elegível. Qual efeito a regra pode ter até o restabelecimento?",
      explicacao: "A condição remota faz parte do critério de confirmação. Se ela estiver indisponível e não houver degradação autorizada, o commit pode esperar ou falhar pelo limite.",
      alternativas: ["Promover automaticamente cada nó restante","Aumentar diretamente a taxa de leitura da réplica caída","Atrasar ou impedir confirmações até cumprir a regra","Confirmar com a mesma garantia e sem esperar"],
      porque: ["A troca de configuração não autoriza múltiplos escritores.","O nó está fora de comunicação.","A cópia remota compõe a garantia declarada.","A condição exigida não foi satisfeita."],
      correta: 2
    },
    {
      id: "replicas-leitura-q83", modulo: "replicas-leitura", tipo: "varias", secao: "pros",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-verificar-limite-e-carga-no-lote", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma biblioteca transfere sua exportação pesada para uma réplica. Quais medidas ajudam a provar que o trabalho novo cabe na cópia sem degradar a edição pública?",
      explicacao: "A exportação compete com o aplicador da réplica e não deve ocultar atraso. Comparar carga e posição aplicada mostra se a consulta cabe na máquina escolhida.",
      alternativas: ["Nome do arquivo exportado","I/O e CPU durante a exportação","Atraso aplicado durante a exportação","Resolução dos monitores da equipe"],
      porque: ["O nome não determina a disputa por recursos.","A leitura extensa pode pressionar ambos.","A métrica revela se o replay ficou para trás.","A resolução não mede capacidade de banco."],
      corretas: [1,2]
    },
    {
      id: "replicas-leitura-q84", modulo: "replicas-leitura", tipo: "varias", secao: "exemplos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-consulta-conferir-dois-destinos", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um portal envia pesquisas anônimas ao pool de cópias. Que regras ajudam a escolher entre duas réplicas que já cumprem a meta de atraso?",
      explicacao: "A capacidade efetiva deve orientar o destino entre as cópias aptas. Verificar saúde e pressão no momento da decisão evita sobrecarregar o nó que já está ocupado.",
      alternativas: ["Preferir destinos que passam pelas sondas exigidas","Considerar carga ou conexões atuais no balanceamento","Preferir a que tem o nome mais curto","Escolher sempre a que tem mais dados antigos"],
      porque: ["Um destino inacessível não consegue atender.","A comparação distribui trabalho dentro da capacidade.","O nome não mede ocupação.","As duas já cumprem a meta e mais atraso não é benefício."],
      corretas: [0,1]
    },
    {
      id: "replicas-leitura-q85", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-reconciliar-os-registros-de-lote-confirmados", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Após promover uma réplica, um conjunto de pedidos confirmados pelo antigo primário não aparece. A equipe tem IDs estáveis e um registro independente do que o cliente recebeu. Quais medidas reduzem perda e efeitos duplicados na reconciliação?",
      explicacao: "Identidade de pedido permite comparar confirmações e estado recuperado. Reaplicar apenas operações autorizadas de forma idempotente evita duplicar pedidos já presentes.",
      alternativas: ["Reconstruir efeitos faltantes por uma trilha autorizada","Reaplicar com controle idempotente por pedido","Reenviar todos os pedidos como se nunca tivessem sido aceitos","Comparar os IDs confirmados ao conjunto recuperado"],
      porque: ["A ação não deve inventar confirmações ausentes.","Operações já existentes não produzem um efeito adicional.","Parte deles já pode estar no banco novo.","A comparação identifica a lacuna real."],
      corretas: [0,1,3]
    },
    {
      id: "replicas-leitura-q86", modulo: "replicas-leitura", tipo: "varias", secao: "erros",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-conexao-longa-segue-gravador-antigo", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Depois do failover, a descoberta aponta para o novo primário, mas clientes com conexões persistentes continuam tentando gravar no anterior. Quais verificações e mudanças tratam os dois caminhos?",
      explicacao: "Controle de descoberta alcança conexões futuras, enquanto conexões existentes precisam ser invalidadas ou redirecionadas. O cercamento preserva exclusividade em ambos os caminhos.",
      alternativas: ["Testar novas conexões com a rota anunciada","Alterar apenas o texto da página de status","Confirmar bloqueio de escrita no antigo primário","Forçar reconexão dos pools que mantêm sessão antiga"],
      porque: ["A verificação acompanha o caminho de descoberta atualizado.","A página não fecha as conexões persistentes.","Clientes atrasados não conseguem criar um histórico paralelo.","Uma nova sessão pode resolver o endereço vigente."],
      corretas: [0,2,3]
    },
    {
      id: "replicas-leitura-q87", modulo: "replicas-leitura", tipo: "vf", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-retencao-observa-atraso-e-lote", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma réplica parada pode obrigar a origem a guardar mais WAL se a configuração mantiver os registros para ela, mesmo quando o volume de gravação por segundo permanece constante.",
      explicacao: "Uma retenção vinculada ao ponto da réplica mantém segmentos que ainda podem ser solicitados. Se o consumidor fica parado, o espaço reservado pode crescer enquanto o primário continua emitindo log.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 0,
      porque: ["O volume acumulado depende tanto do avanço do produtor quanto do progresso da cópia.","Com a retenção configurada, uma réplica parada pode impedir a reciclagem de partes do WAL."]
    },
    {
      id: "replicas-leitura-q88", modulo: "replicas-leitura", tipo: "ordenar", secao: "casos",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-prevenir-saturacao-de-disco-por-log-retido", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Um consumidor inativo fez crescer a retenção do WAL. A operação deve preservar a capacidade de escrita e reconstruir a cópia se for necessário liberar os logs. Ordene a resposta.",
      explicacao: "O risco de disco exige medir e confirmar qual consumidor está retendo o log. Liberar a retenção pode obrigar a reconstruir a cópia antes de reabilitar leituras.",
      itens: ["Medir ocupação de disco e a posição do consumidor retido","Decidir e autorizar o caminho de recuperação da cópia","Ajustar a retenção conforme o caminho escolhido","Recriar ou recuperar a cópia e validar replay antes de usá-la"],
      porque: ["A evidência localiza o risco e a origem da retenção.","A decisão precisa considerar se serão mantidos os registros necessários.","A mudança só deve ocorrer depois de aceitar suas consequências.","A elegibilidade volta após teste da história aplicada."]
    },
    {
      id: "replicas-leitura-q89", modulo: "replicas-leitura", tipo: "ordenar", secao: "caso",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-restabelecer-garantia-de-usuario-apos-migrar", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma sessão muda de região e seu identificador de posição acompanha o pedido. A nova região tem cópias em pontos diferentes. Ordene o atendimento que preserva tudo que a sessão já viu.",
      explicacao: "A posição mínima precisa fazer parte da decisão de rota. Confirmar a aplicação antes da leitura oferece uma visão que não regride em relação à sessão.",
      itens: ["Obter o marcador de versão trazido pela sessão","Verificar posição e histórico das cópias candidatas","Escolher um destino que já tenha aplicado o marcador","Executar a leitura e atualizar o marcador observado"],
      porque: ["A nova região conhece o ponto mínimo a observar.","A comparação precisa usar posições que correspondem à mesma história.","A seleção ignora cópias antigas para aquela sessão.","Após a leitura, a próxima região pode preservar também essa versão."]
    },
    {
      id: "replicas-leitura-q90", modulo: "replicas-leitura", tipo: "ordenar", secao: "exemplos",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-preparar-replica-de-relatorio-com-dados-corretos", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "O financeiro abre uma réplica exclusiva para o fechamento. Antes de rodar o relatório, precisa confirmar que todos os movimentos até o horário de corte foram aplicados. Ordene as etapas.",
      explicacao: "O ponto de corte precisa corresponder a uma posição verificável. A cópia só serve o fechamento quando já reproduziu os registros até aquela posição.",
      itens: ["Registrar o ponto do fechamento no primário","Acompanhar o replay da réplica dedicada","Confirmar aplicação do ponto de corte na cópia","Executar o relatório na réplica apta"],
      porque: ["A marca representa os movimentos que devem entrar na leitura.","A posição mostra o avanço até a marca.","A verificação prova que o banco pode produzir a visão esperada.","A consulta usa a cópia atualizada para o fechamento."]
    },
    {
      id: "replicas-leitura-q91", modulo: "replicas-leitura", tipo: "associar", secao: "casos",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-descrever-durabilidade-e-leitura-no-fluxo", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Associe a mensagem sobre uma escrita à conclusão que realmente sustenta. Considere uma réplica que recebe, persiste e aplica em etapas separadas.",
      explicacao: "As garantias aumentam à medida que o dado atravessa cada etapa. Só depois de aplicar a mudança a réplica consegue mostrá-la a uma nova consulta.",
      pares: [{"de":"Aplicação indica número de commit do primário","para":"A alteração foi confirmada na política do gravador"},{"de":"A réplica informa gravação durável do registro","para":"O log pode ser recuperado naquela réplica após pane compatível"},{"de":"A réplica informa replay até o registro da alteração","para":"A mudança deve estar disponível em uma nova leitura compatível"}],
      distratores: ["A imagem de capa foi atualizada"],
      porque: ["A mensagem não detalha o estado de nenhuma cópia.","Esse é um compromisso de persistência, ainda separado de leitura.","O replay tornou o efeito consultável."]
    },
    {
      id: "replicas-leitura-q92", modulo: "replicas-leitura", tipo: "associar", secao: "contras",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-tipos-de-saturacao-no-relatorio", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Associe cada sinal à investigação pertinente. O objetivo é selecionar uma ação por sintoma sem assumir que o volume total revela a causa.",
      explicacao: "As métricas do banco distinguem fila de I/O, execução e distribuição de pedidos. A análise local reduz o risco de ampliar instâncias onde não há gargalo.",
      pares: [{"de":"Somente uma réplica recebe a maior parte das consultas","para":"Verificar distribuição de conexões no pool"},{"de":"Todos os nós têm I/O alto ao mesmo tempo","para":"Analisar a concorrência e as varreduras do relatório"},{"de":"Replay fica lento apesar de poucas consultas","para":"Examinar taxa do log e capacidade do aplicador"}],
      distratores: ["Verificar a cor dos gráficos"],
      porque: ["A desigualdade pode explicar saturação localizada.","O padrão comum sugere carga de discos durante o mesmo trabalho.","O custo de aplicar mudanças existe mesmo sem leitura intensa."]
    },
    {
      id: "replicas-leitura-q93", modulo: "replicas-leitura", tipo: "associar", secao: "erros",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-conjuntos-de-objetivos-distintos", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Associe cada exigência ao objetivo que a equipe precisa testar. A pane simulada tem detecção, eleição e retorno de escrita separados.",
      explicacao: "As medidas produzem intervalos diferentes. A perda de confirmações e o retorno do serviço não podem ser representados por um único número de segundos.",
      pares: [{"de":"Nunca retroceder mais de cinco segundos de dados confirmados","para":"RPO"},{"de":"Reabrir commits em no máximo dois minutos","para":"RTO"},{"de":"Servir o painel apenas até quatro segundos atrás","para":"Limite de atraso aplicado para leitura"}],
      distratores: ["Taxa de acertos do cache de imagens"],
      porque: ["O limite é de perda de histórico.","O limite é de indisponibilidade.","A tolerância recai sobre atualidade da cópia em operação normal."]
    },
    {
      id: "replicas-leitura-q94", modulo: "replicas-leitura", tipo: "lacunas", secao: "trade-off",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-reduzir-falha-com-copias-em-dominios", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Complete o projeto de um sistema que precisa sobreviver à queda de uma zona sem perder commits. Cada confirmação exige uma prova durável de outra zona.",
      explicacao: "A confirmação remota precisa vir de um destino que sobreviva à pane definida. Também é necessário escolher uma candidata que tenha os commits que o serviço prometeu preservar.",
      texto: "Distribua as cópias em {1}. Na promoção, valide a {2} antes de abrir a escrita.",
      respostas: ["domínios de falha distintos","posição recuperável"],
      banco: ["domínios de falha distintos","posição recuperável","nomes de projeto idênticos","idade do certificado cliente"],
      porque: ["A separação evita que a mesma queda alcance todas as provas de commit.","A posição verifica se o candidato preserva o estado confirmado."]
    },
    {
      id: "replicas-leitura-q95", modulo: "replicas-leitura", tipo: "lacunas", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-faltou-log-sem-arquivo-continuidade", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Complete a recuperação de uma réplica que perdeu segmentos que já não existem no primário nem em arquivo. Sem a sequência faltante, ela não pode continuar do ponto local.",
      explicacao: "O replay depende da continuidade de seu histórico. Para retomar quando existe uma lacuna irrecuperável, use uma cópia-base válida e comece a aplicar o log de novo a partir dela.",
      texto: "Quando não há como obter o {1}, recrie a réplica a partir de uma {2} compatível.",
      respostas: ["intervalo de WAL ausente","cópia-base"],
      banco: ["intervalo de WAL ausente","cópia-base","certificado do navegador","captura de tela"],
      porque: ["A falta de segmentos impede aplicar a história completa.","A cópia-base reestabelece uma imagem consistente conhecida."]
    },
    {
      id: "replicas-leitura-q96", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-estimar-demanda-depois-de-cache-e-desvio", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um banco recebe 10.500 consultas/s, das quais 80% são leitura. O cache responde 40% dessas leituras. Cada réplica admite 1.600 leituras/s e uma deve ficar reservada. Quantas instalar?",
      explicacao: "As leituras totais somam 8.400 e as residuais são 5.040 por segundo. Quatro unidades em serviço mais uma de reserva atendem a regra.",
      resposta: 5,
      unidade: "réplicas",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular leituras totais","operacao":"multiplicacao","operandos":[10500,0.8]},{"rotulo":"Calcular leituras que escaparam do cache","operacao":"multiplicacao","operandos":[{"etapa":1},0.6]},{"rotulo":"Dividir pela capacidade individual","operacao":"divisao","operandos":[{"etapa":2},1600]},{"rotulo":"Arredondar frota ativa para cima","operacao":"arredondar-cima","operandos":[{"etapa":3}]},{"rotulo":"Somar unidade de reserva","operacao":"soma","operandos":[{"etapa":4},1]}]
    },
    {
      id: "replicas-leitura-q97", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-verificar-prazo-de-catch-up-com-duas-fases", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma réplica tem 900 MB em fila. Nos primeiros seis segundos aplica 110 MB/s e entram 40 MB/s. Depois aplica 100 MB/s com a mesma entrada. Qual atraso em MB permanece após mais cinco segundos?",
      explicacao: "Na primeira fase a fila cai 420 MB. Na segunda cai outros 300 MB, restando 180 MB por aplicar.",
      resposta: 180,
      unidade: "MB",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a redução líquida inicial","operacao":"subtracao","operandos":[110,40]},{"rotulo":"Aplicar a redução por seis segundos","operacao":"multiplicacao","operandos":[{"etapa":1},6]},{"rotulo":"Calcular a redução líquida final","operacao":"subtracao","operandos":[100,40]},{"rotulo":"Aplicar a redução por cinco segundos","operacao":"multiplicacao","operandos":[{"etapa":3},5]},{"rotulo":"Somar as reduções","operacao":"soma","operandos":[{"etapa":2},{"etapa":4}]},{"rotulo":"Subtrair ambas da fila inicial","operacao":"subtracao","operandos":[900,{"etapa":5}]}]
    },
    {
      id: "replicas-leitura-q98", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-calcular-janela-de-commit-confirmado-perdido", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "No incidente, o primário confirmou até a posição 2.440. Uma candidata recupera até 2.416, e o log arquivado fornece os próximos nove commits contíguos. Se a promoção não recuperar outros registros, quantos commits confirmados ficam ausentes?",
      explicacao: "A aplicação do arquivo leva o ponto recuperável até 2.425. O primário havia confirmado até 2.440, deixando quinze commits fora do banco promovido.",
      resposta: 15,
      unidade: "commits",
      tolerancia: 0,
      passos: [{"rotulo":"Adicionar os registros contíguos à posição recuperada","operacao":"soma","operandos":[2416,9]},{"rotulo":"Subtrair o novo ponto da posição confirmada","operacao":"subtracao","operandos":[2440,{"etapa":1}]}]
    },
    {
      id: "replicas-leitura-q99", modulo: "replicas-leitura", tipo: "curta", secao: "caso",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-nome-do-roteamento-por-marcador", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O cliente leva consigo a posição de uma gravação e só é atendido por cópia que já a aplicou. Que técnica compara diretamente a versão exigida com o estado da candidata, em vez de usar apenas um atraso médio?",
      explicacao: "A posição da sessão dá uma condição verificável por consulta. O roteamento por posição torna a escolha dependente da progressão concreta da cópia.",
      aceitas: ["roteamento por posição do log","roteamento por posição","roteamento por LSN"]
    },
    {
      id: "replicas-leitura-q100", modulo: "replicas-leitura", tipo: "curta", secao: "contras",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-nome-do-acumulo-na-frente-do-aplicador", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "A réplica recebe todos os registros do primário rapidamente, mas ainda tem centenas de megabytes no trabalho a aplicar. Como se chama o acúmulo de registros recebidos que ainda esperam replay?",
      explicacao: "A rede já entregou os registros. A fila de aplicação reúne o trabalho que chegou ao nó e continua pendente de materialização.",
      aceitas: ["fila de aplicação","backlog de replay","fila de replay"]
    }
]);
