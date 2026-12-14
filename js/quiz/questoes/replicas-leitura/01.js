/* Réplicas de leitura, parte 01. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '01.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q1", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-papel-dos-nos", grupo: "replicas-leitura-escala-de-leitura", dificuldade: "facil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "O que as réplicas de leitura multiplicam?",
      explicacao: "Todas as escritas vão para um banco só, o principal, que copia as mudanças para as réplicas. As leituras podem ser divididas entre elas: com 1 nó que faz 5.000 leituras por segundo, 4 réplicas fazem cerca de 4 × 5.000 = 20.000. A escrita não aumenta.",
      alternativas: ["A capacidade de escrita","A capacidade de leitura","O número de tabelas","A segurança dos dados"],
      correta: 1, animacao: "quiz/replicas-leitura-q1",
      porque: ["Toda escrita continua indo ao principal.","Certo: cada réplica soma capacidade de leitura.","As réplicas copiam as mesmas tabelas.","Réplica não é controle de segurança."]
    },
    {
      id: "replicas-leitura-q2", modulo: "replicas-leitura", tipo: "vf", secao: "contras",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-escrita-em-no-unico", dificuldade: "facil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "Réplicas de leitura ajudam a aumentar a capacidade de escrita do banco.",
      explicacao: "Falso. Cada réplica precisa reaplicar as escritas do principal para conservar uma cópia dos dados. Adicionar réplicas de leitura não divide a escrita. Uma fila pode suavizar rajadas, e o particionamento pode repartir trabalho se a carga se puder dividir por chave.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1, animacao: "quiz/replicas-leitura-q2",
      porque: ["A escrita vai ao principal e é repetida em cada réplica; nada é dividido.","Certo: réplica só soma leitura."]
    },
    {
      id: "replicas-leitura-q3", modulo: "replicas-leitura", tipo: "cenario", secao: "aprofundamento",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-leitura-imediata-apos-gravar", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "O usuário salva o perfil, a página recarrega e ainda mostra o dado antigo. Qual é a causa e uma solução?",
      explicacao: "O principal confirmou a mudança antes de a réplica aplicá-la. Ler temporariamente no principal pode preservar a experiência da sessão. Quando for necessária garantia independente do tempo estimado, espere confirmação da posição aplicada pela réplica.",
      alternativas: ["Falha do cache; apagar o cache","Atraso de replicação; ler do principal por alguns segundos após a escrita (read-your-writes)","Bug no navegador; trocar de navegador","Falta de réplicas; criar mais 10"],
      correta: 1, animacao: "replicas-leitura/alg-0",
      porque: ["O dado antigo veio de uma réplica atrasada, não do cache.","Certo: a réplica está atrasada; ler do principal logo após escrever mostra o novo.","O navegador só mostra o que o servidor respondeu.","Mais réplicas não eliminam o atraso."]
    },
    {
      id: "replicas-leitura-q4", modulo: "replicas-leitura", tipo: "multipla", secao: "aprofundamento",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-quorum-evita-promocoes-concorrentes", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "Por que o failover usa quórum?",
      explicacao: "Se a rede falhar, um observador isolado pode promover uma réplica enquanto o principal permanece ativo. Uma maioria evita decisões concorrentes de promoção. O cercamento do gravador antigo complementa o quórum para impedir que ele continue escrevendo.",
      alternativas: ["Para ficar mais rápido","Para evitar dois principais ao mesmo tempo (split brain)","Para reduzir custo","Para duplicar as leituras"],
      correta: 1, animacao: "replicas-leitura/alg-2",
      porque: ["Esperar acordo não deixa nada mais rápido.","Certo: só com maioria se promove uma réplica.","Precisa de mais observadores, o que não reduz custo.","Não tem relação com leituras."]
    },
    {
      id: "replicas-leitura-q5", modulo: "replicas-leitura", tipo: "cenario", secao: "situacao-ideal",
      tema: "replicas-leitura-mistura-leitura-escrita", grupo: "replicas-leitura-noticias-com-poucas-publicacoes", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "Um portal de notícias tem milhares de leitores e poucas publicações, e o banco satura nas leituras. Qual padrão se encaixa?",
      explicacao: "Um portal tem muitíssimas leituras e poucas publicações. Como as réplicas multiplicam justamente a leitura e a escrita é pequena, o padrão encaixa. O atraso de alguns segundos para uma notícia aparecer costuma ser aceitável.",
      alternativas: ["Sharding por usuário","Réplicas de leitura","Event sourcing","Arquitetura celular"],
      correta: 1, animacao: "quiz/replicas-leitura-q5",
      porque: ["Sharding ajuda escrita e volume; aqui o problema é leitura.","Certo: muita leitura e pouca escrita.","Event sourcing muda como se guardam os fatos; não resolve sozinho.","Células servem para isolar falhas em grande escala."]
    },
    {
      id: "replicas-leitura-q6", modulo: "replicas-leitura", tipo: "multipla", secao: "aprofundamento",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-custo-de-esperar-copia", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "Qual o custo da replicação síncrona?",
      explicacao: "Na política síncrona, a confirmação depende de uma resposta da réplica conforme o modo configurado. A comunicação, a gravação remota e, conforme o modo, a aplicação do log aumentam o tempo do commit.",
      alternativas: ["Perde dados na queda","Cada escrita espera a réplica e fica mais lenta","Não permite leituras","Dobra a capacidade de escrita"],
      correta: 1, animacao: "replicas-leitura/alg-3",
      porque: ["É o contrário: ela evita a perda.","Certo: cada escrita espera a réplica.","As réplicas continuam atendendo leituras.","A capacidade de escrita não aumenta."]
    },
    {
      id: "replicas-leitura-q7", modulo: "replicas-leitura", tipo: "cenario", secao: "aprofundamento",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-excluir-replica-atrasada", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "Uma réplica está 8 segundos atrasada. O que fazer com as leituras?",
      explicacao: "Uma réplica 8 segundos atrasada mostra um mundo de 8 segundos atrás. O sistema a retira do rodízio de leitura até ela alcançar o principal; as outras réplicas (ou o principal) atendem enquanto isso. O limite aceitável depende da tela.",
      alternativas: ["Mandar todas para ela","Tirá-la das leituras até alcançar","Apagar o banco","Parar as escritas"],
      correta: 1, animacao: "replicas-leitura/alg-4",
      porque: ["Espalharia dado velho.","Certo: protege o usuário até ela alcançar.","Apagar o banco não resolve.","Parar escritas prejudica o serviço sem necessidade."]
    },
    {
      id: "replicas-leitura-q8", modulo: "replicas-leitura", tipo: "vf", secao: "aprofundamento",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-perda-de-commit-na-promocao", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "Com replicação assíncrona, uma escrita confirmada pode se perder se o líder cair logo depois.",
      explicacao: "Verdadeiro. No modo assíncrono, o primário pode confirmar uma alteração antes de qualquer candidata receber o log. Se ele falhar nessa janela, uma réplica promovida sem a alteração não poderá apresentá-la.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 0, animacao: "replicas-leitura/alg-3",
      porque: ["Certo: existe uma janela entre confirmar e copiar.","Só a replicação síncrona fecha essa janela."]
    },
    {
      id: "replicas-leitura-q9", modulo: "replicas-leitura", tipo: "multipla", secao: "aprofundamento",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-dimensionar-replicas-pelo-volume-de-leitura", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "6.000 leituras por segundo e cada réplica aguenta 2.500. Quantas réplicas, no mínimo?",
      explicacao: "Divida o que precisa pelo que cada réplica faz: 6.000 ÷ 2.500 = 2,4. Não existe 0,4 réplica, e 2 réplicas fariam só 5.000; então são 3. Em produção se somaria mais uma de reserva.",
      alternativas: ["2","3","6","1"],
      correta: 1, animacao: "replicas-leitura/met-4",
      porque: ["2 réplicas fazem 5.000, faltam 1.000.","Certo: 2,4 arredondado para cima.","6 é mais que o dobro do necessário.","1 faz só 2.500."]
    },
    {
      id: "replicas-leitura-q10", modulo: "replicas-leitura", tipo: "cenario", secao: "aprofundamento",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-reduzir-tempo-de-promocao", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — questão legada"},
      enunciado: "A promoção manual da réplica leva 5 minutos e a meta é voltar em 1. O que muda?",
      explicacao: "Automatizar detecção, autorização e promoção reduz a espera pela intervenção manual. A decisão por quórum e o cercamento do gravador antigo preservam exclusividade. O tempo de retorno ainda precisa ser medido incluindo o redirecionamento dos clientes.",
      alternativas: ["Mais réplicas de leitura","Failover automático com quórum","Cache maior","Backup diário"],
      correta: 1, animacao: "replicas-leitura/met-5",
      porque: ["Mais réplicas não aceleram a promoção.","Certo: encurta a volta sem criar dois líderes.","Cache não recebe escritas.","Restaurar backup é ainda mais lento."]
    },
    {
      id: "replicas-leitura-q11", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-papel-dos-nos", grupo: "replicas-leitura-identificar-quem-grava", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Uma tabela aceita apenas um gravador e tem três réplicas para consulta. Como se chama o nó que recebe as alterações da aplicação?",
      explicacao: "O primário é a referência que confirma as escritas desse desenho. As réplicas recebem as alterações e podem responder a leituras conforme seu estado de aplicação.",
      alternativas: ["Balanceador","Primário","Observador","Réplica de leitura"],
      porque: ["O balanceador encaminha o tráfego para os destinos.","Esse nó recebe as escritas autorizadas.","O observador pode participar da detecção de falha.","A réplica atende consultas e segue o gravador."],
      correta: 1
    },
    {
      id: "replicas-leitura-q12", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-consulta-na-replica", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Qual mudança transfere uma consulta de relatório para outro servidor sem tornar aquele servidor gravador das vendas?",
      explicacao: "O relatório pode ler de uma réplica quando o atraso é aceitável. As alterações de vendas permanecem com o primário e são copiadas depois.",
      alternativas: ["Ler o relatório na réplica","Gravar novas vendas no relatório","Trocar a fila de e-mail","Adicionar um índice à página HTML"],
      porque: ["O trabalho de consulta pode ser transferido para outro nó.","Uma operação de consulta não assume o papel de gravador.","O e-mail não participa da leitura do banco.","O índice de interface não muda o destino da consulta."],
      correta: 0
    },
    {
      id: "replicas-leitura-q13", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-mistura-leitura-escrita", grupo: "replicas-leitura-escolher-carga-de-relatorio-tolerante", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma livraria precisa aliviar o banco. A busca permite dois segundos de atraso, mas confirmar a última unidade exige estado atual. Qual operação mover primeiro para uma réplica com atraso abaixo de dois segundos?",
      explicacao: "A busca pode usar a cópia dentro do limite aceito. Confirmar estoque ainda precisa do caminho que garante o valor transacional atual.",
      alternativas: ["A reserva da última unidade","A confirmação de pagamento","A gravação de notas fiscais","A busca de livros"],
      porque: ["A reserva muda o estado e exige coordenação com o primário.","A confirmação não foi descrita como leitura tolerante.","A escrita pertence ao caminho primário.","A tolerância informada aceita a cópia monitorada."],
      correta: 3
    },
    {
      id: "replicas-leitura-q14", modulo: "replicas-leitura", tipo: "varias", secao: "caso",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-aplicacao-versus-recebimento-no-mesmo-no", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O relatório passa a mostrar dados antigos após uma carga de escrita. A réplica recebeu o log recente, mas aplicou só parte dele. Quais verificações separam a saturação de aplicação de um gargalo de transporte?",
      explicacao: "A posição recebida revela avanço do transporte até a réplica. A posição aplicada e o uso local de recursos mostram se o atraso se acumulou depois da recepção.",
      alternativas: ["Correlacionar a fila local com os períodos de consultas pesadas","Medir apenas a latência do navegador","Comparar as posições recebida e aplicada","Verificar I/O e CPU usados pelo aplicador"],
      porque: ["Esse recorte ajuda a detectar disputa por recursos.","A métrica não identifica o estágio da replicação.","A diferença entre as duas localiza a fila local.","A pressão local pode explicar a aplicação lenta."],
      corretas: [0,2,3]
    },
    {
      id: "replicas-leitura-q15", modulo: "replicas-leitura", tipo: "varias", secao: "trade-off",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-avaliar-candidato-por-dados-e-tempo", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Uma falha deixa duas candidatas à promoção. Uma tem o log mais recente, mas precisa de tempo para aplicá-lo. A outra está pronta, com atraso maior. O serviço tem limites de perda e retorno. Que dados sustentam a escolha?",
      explicacao: "A posição recuperável limita o quanto de dados pode ser perdido. O tempo até retomar os pedidos inclui aplicar log, tornar o gravador único e validar o caminho.",
      alternativas: ["Somente a capacidade nominal de leitura antes da falha","Última posição confirmada que cada candidata consegue recuperar","Tempo previsto para aplicar log, promover e redirecionar","Estado de cercamento do gravador anterior"],
      porque: ["O volume de leitura não decide perda ou tempo de promoção.","A diferença mostra a distância entre o que foi confirmado e o que voltará.","Os passos compõem a janela de retorno.","A promoção precisa conservar a exclusividade do papel."],
      corretas: [1,2,3]
    },
    {
      id: "replicas-leitura-q16", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-esperar-aplicacao-lista-de-presenca", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Uma lista de presença confirma o commit ao receber prova de gravação durável em uma réplica. A tela precisa mostrar a inscrição imediatamente depois, mesmo quando a réplica recebeu, mas ainda não aplicou. Quais ajustes atendem?",
      explicacao: "A confirmação durável protege o log conforme a política, mas não torna a linha visível automaticamente. A nova leitura pode usar o primário ou esperar uma prova de aplicação na réplica.",
      alternativas: ["Encaminhar a leitura imediata ao primário transacional","Escolher réplica só após verificar a posição aplicada da inscrição","Confiar em qualquer rota com base na posição recebida","Esperar apenas pela confirmação do navegador"],
      porque: ["Esse caminho pode ver a própria escrita confirmada.","A posição garante que o efeito já é consultável.","Receber o registro não comprova sua aplicação.","A confirmação do cliente não muda a posição do banco."],
      corretas: [0,1]
    },
    {
      id: "replicas-leitura-q17", modulo: "replicas-leitura", tipo: "ordenar", secao: "casos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-sessao-com-token-do-cadastro", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um cadastro retorna a posição do commit, usada para ler em réplicas somente quando a sessão pode ver sua gravação. Ordene o caminho de leitura bem-sucedido na réplica.",
      explicacao: "A posição da gravação precisa ser capturada antes da escolha. A réplica é elegível depois que comprova ter aplicado essa posição.",
      itens: ["Confirmar a gravação no primário e capturar sua posição","Associar a posição à sessão do usuário","Verificar que uma réplica aplicou pelo menos aquela posição","Executar a consulta nessa réplica elegível"],
      porque: ["O commit fornece a referência que a sessão precisa observar.","Leituras seguintes passam a carregar a exigência da sessão.","A verificação mostra que a cópia incorpora a gravação.","A leitura usa uma cópia que já alcançou a referência."]
    },
    {
      id: "replicas-leitura-q18", modulo: "replicas-leitura", tipo: "ordenar", secao: "caso",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-isolamento-antes-de-promover", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Uma equipe vai promover uma cópia após confirmar falha. A automação só aceita autoridade de maioria e precisa impedir escrita no nó anterior antes de abrir o sucessor. Ordene a parte crítica do fluxo.",
      explicacao: "A autorização de maioria torna a decisão única. Cercar o nó antigo antes de admitir escritas no novo evita dois históricos concorrentes.",
      itens: ["Obter a decisão de maioria para a promoção","Bloquear escrita do gravador anterior","Promover a cópia e redirecionar o caminho de escrita","Verificar uma curta transação de escrita na rota nova"],
      porque: ["O candidato recebe autorização do conjunto responsável.","O cercamento impede que o antigo papel continue aceitando alterações.","O sucessor recebe tráfego depois de garantir exclusividade.","A verificação confirma que o serviço retomou pelo caminho pretendido."]
    },
    {
      id: "replicas-leitura-q19", modulo: "replicas-leitura", tipo: "associar", secao: "aprofundamento",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-separar-os-tres-relogios-de-replicacao", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Associe cada posição de log à pergunta operacional que ela responde. A leitura só pode ver uma alteração quando a réplica já executou a aplicação correspondente.",
      explicacao: "Gravar, receber e aplicar são eventos diferentes. Comparar suas posições localiza se o atraso ocorreu antes ou depois de chegar à réplica.",
      pares: [{"de":"Posição do primário","para":"Que alterações o gravador já produziu"},{"de":"Posição recebida pela réplica","para":"Até que ponto o transporte entregou o log"},{"de":"Posição aplicada pela réplica","para":"Até qual alteração a consulta pode enxergar"}],
      distratores: ["Número de conexões de navegador"],
      porque: ["O ponto de origem representa trabalho a seguir.","O recebimento descreve chegada dos registros.","A aplicação materializa alterações para leitura."]
    },
    {
      id: "replicas-leitura-q20", modulo: "replicas-leitura", tipo: "associar", secao: "erros",
      tema: "replicas-leitura-diagnostico", grupo: "replicas-leitura-tratar-causa-e-falha-na-replica", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Associe cada anomalia ao próximo teste útil. A equipe precisa distinguir risco de dois primários, atraso aplicado e saturação de escrita.",
      explicacao: "Ações diferentes tratam causa e risco em cada caso. A observação direcionada reduz a chance de promover ou ampliar a frota antes de localizar o problema.",
      pares: [{"de":"Dois endpoints aceitam gravações após partição","para":"Verificar cercamento e mandato do gravador"},{"de":"Réplica atende relatórios, mas seu último replay parou","para":"Verificar erros e fila do aplicador"},{"de":"Primário segue saturado em commits, mesmo após mover leituras","para":"Medir o limite do caminho de escrita"}],
      distratores: ["Aumentar prazo do cache do navegador"],
      porque: ["Dois caminhos de escrita exigem recuperar autoridade única.","A posição parada revela problema depois do recebimento.","Réplicas de leitura não repartem automaticamente o trabalho de commit."]
    },
    {
      id: "replicas-leitura-q21", modulo: "replicas-leitura", tipo: "lacunas", secao: "trade-off",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-compromisso-asincrono-e-receber-na-replica", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Um portal confirma alterações antes de a réplica recebê-las. Complete a relação entre a política atual e a possibilidade de perder confirmações após a falha do gravador.",
      explicacao: "O primário não espera a cópia na modalidade assíncrona. O conjunto de alterações ainda ausentes numa candidata forma uma janela de perda possível ao promovê-la.",
      texto: "O comportamento é de replicação {1}. A interrupção antes de copiar mudanças deixa uma {2} na promoção.",
      respostas: ["assíncrona","janela de perda de dados"],
      banco: ["assíncrona","janela de perda de dados","síncrona","redução do modelo lógico"],
      porque: ["A confirmação ocorre sem aguardar prova da cópia.","O novo nó pode não ter parte dos commits confirmados."]
    },
    {
      id: "replicas-leitura-q22", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-dimensionar-relatorios-com-cache-e-reserva", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Há 14.400 leituras/s e 35% passam pelo cache sem consultar o banco. Cada réplica atende 2.300 leituras/s dentro da meta. Quantas réplicas instalar se deve continuar atendendo com uma fora de serviço?",
      explicacao: "A origem de leitura recebe 9.360 pedidos por segundo. Cinco réplicas sustentam a demanda dentro da meta e uma unidade adicional fornece a reserva.",
      resposta: 6,
      unidade: "réplicas",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular leituras residuais","operacao":"multiplicacao","operandos":[14400,0.65]},{"rotulo":"Dividir pela capacidade de uma réplica","operacao":"divisao","operandos":[{"etapa":1},2300]},{"rotulo":"Arredondar a frota operacional para cima","operacao":"arredondar-cima","operandos":[{"etapa":2}]},{"rotulo":"Somar a reserva","operacao":"soma","operandos":[{"etapa":3},1]}]
    },
    {
      id: "replicas-leitura-q23", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-drenar-log-e-continuar-gerando", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma réplica tem 720 MB de log por aplicar. O aplicador consegue 96 MB/s, mas o primário ainda gera 24 MB/s transferidos sem atraso. Quantos segundos até eliminar a fila se essas taxas permanecerem constantes?",
      explicacao: "A fila diminui pela diferença entre aplicação e chegada. A redução líquida de 72 MB/s elimina 720 MB em dez segundos.",
      resposta: 10,
      unidade: "s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a redução líquida do atraso","operacao":"subtracao","operandos":[96,24]},{"rotulo":"Dividir o atraso pela capacidade líquida","operacao":"divisao","operandos":[720,{"etapa":1}]}]
    },
    {
      id: "replicas-leitura-q24", modulo: "replicas-leitura", tipo: "curta", secao: "aprofundamento",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-segundo-primario-impedir-escrita", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "O quorum apontou o novo gravador, mas o nó antigo ainda aceita conexões de clientes que retiveram seu endereço. Qual mecanismo precisa bloquear as gravações no nó antigo independentemente dos clientes?",
      explicacao: "Atualizar apenas endereço e descoberta depende de cada cliente observar a mudança. O cercamento retira do nó anterior a capacidade efetiva de escrever.",
      aceitas: ["cercamento","fencing"]
    },
    {
      id: "replicas-leitura-q25", modulo: "replicas-leitura", tipo: "curta", secao: "caso",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-medir-perda-aceitavel-sem-cliente", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "A restauração de um serviço deixa dados válidos até 15 segundos antes da interrupção. O plano mede separadamente perda de dados e tempo de retorno. Como se chama a meta à qual esses 15 segundos devem ser comparados?",
      explicacao: "O ponto de recuperação define o máximo retrocesso tolerado nos dados. A duração para retomar atendimento é outra meta e mede o tempo de indisponibilidade.",
      aceitas: ["RPO","objetivo de ponto de recuperação","Recovery Point Objective"]
    }
]);
