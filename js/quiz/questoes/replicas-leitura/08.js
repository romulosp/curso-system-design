/* Réplicas de leitura, parte 08. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '08.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q176", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-separar-pedidos-em-dois-destinos", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Qual componente escolhe uma réplica apta para um pedido de leitura quando há várias cópias disponíveis?",
      explicacao: "O roteador ou balanceador seleciona o destino dentre os nós elegíveis. A escolha pode usar saúde, carga atual e restrições de atraso.",
      alternativas: ["Roteador de leituras","Cópia-base de um backup","Arquivo de log histórico","Console que gera a senha do usuário"],
      porque: ["O componente escolhe o servidor que vai consultar os dados.","A cópia-base inicializa outro nó.","O arquivo registra operações já produzidas.","Gerar senha não decide o destino de SQL."],
      correta: 0
    },
    {
      id: "replicas-leitura-q177", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-distribuir-paineis-do-cliente", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um catálogo permite pôr os SELECTs de busca em servidores separados do gravador. Qual benefício vem diretamente dessa separação?",
      explicacao: "Parte do trabalho de consulta deixa de competir no mesmo servidor com as escritas. As réplicas fornecem recursos adicionais para ler o catálogo.",
      alternativas: ["Alterar a validade do certificado TLS","Eliminar o atraso da cópia","Aumentar a quantidade de escritas aceitas em cada seguidor","Reduzir concorrência entre busca e escrita no primário"],
      porque: ["A separação não altera os certificados.","Reutilizar a réplica depende de observar o atraso.","Os seguidores continuam sendo leitores.","A busca sai dos recursos do gravador."],
      correta: 3
    },
    {
      id: "replicas-leitura-q178", modulo: "replicas-leitura", tipo: "multipla", secao: "exemplos",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-saber-se-gravou-antes-de-chegar-em-outro", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Qual configuração permite que o primário responda sucesso enquanto a alteração ainda está a caminho das suas réplicas?",
      explicacao: "No modelo assíncrono, o primário não precisa da resposta remota para fechar o commit. A cópia pode receber ou aplicar depois desse ponto.",
      alternativas: ["Cercamento com revogação de mandato","Eleição automática de observadores","Replicação assíncrona","Replicação síncrona com confirmação de replay"],
      porque: ["O cercamento muda quem pode escrever.","Observadores não definem essa condição por si só.","O retorno não espera o progresso remoto.","O retorno espera a aplicação se esse modo for exigido."],
      correta: 2
    },
    {
      id: "replicas-leitura-q179", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-distinguir-mais-leituras-de-mais-regioes", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma rede social precisa ampliar consultas a perfis cujo atraso aceito é de três segundos. Uma nova réplica regional está seis segundos atrás. O que precisa ocorrer para ela somar à capacidade considerada?",
      explicacao: "Capacidade de uma cópia só conta se ela puder aceitar tráfego dentro do contrato. A réplica precisa acompanhar o histórico a ponto de ficar dentro do limiar de três segundos.",
      alternativas: ["Aumentar a frequência de escrita no primário","Reduzir o atraso aplicado para o limite antes de admitir tráfego","Incluir o nó imediatamente por estar mais perto","Mudar seu nome na descoberta"],
      porque: ["Isso pode até ampliar a carga a aplicar.","Uma cópia lenta não pode compor a capacidade elegível.","Distância menor não resolve atualidade.","O nome não modifica o replay."],
      correta: 1
    },
    {
      id: "replicas-leitura-q180", modulo: "replicas-leitura", tipo: "multipla", secao: "contras",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-lag-em-cascata-com-consumidor-abaixo", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma réplica regional recebe WAL de outra réplica que já está nove segundos atrás do primário. O consumidor regional não pode servir uma rota com limite de três segundos. Qual é o problema imediato?",
      explicacao: "O atraso a montante limita o progresso a jusante mesmo quando o enlace local está livre. A rota exige frescor que a cascata inteira não pode comprovar nesse momento.",
      alternativas: ["A fonte intermediária já excede o limite de frescor","O monitor ignora que o navegador tem cache","O consumidor necessariamente mudou de linha temporal","Aumentar conexões do cliente resolve a falta de WAL"],
      porque: ["O seguidor não pode aplicar log que a montante ainda não tem.","A restrição veio da posição do log.","A defasagem por si só não prova divergência.","Sessões adicionais não produzem os registros ausentes."],
      correta: 0
    },
    {
      id: "replicas-leitura-q181", modulo: "replicas-leitura", tipo: "multipla", secao: "caso",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-diferenciar-meta-pronta-de-estado-toleravel", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma troca automática completa em 18 s, dentro da meta de 30. A cópia perde oito segundos de dados confirmados e o limite de perda é cinco. Qual conclusão procede?",
      explicacao: "O tempo de retorno satisfaz a meta operacional. A disponibilidade não corrige a perda: o recuo do estado ainda viola a meta de recuperação de dados.",
      alternativas: ["Cumpriu ambos porque voltou em menos de 30 s","Falhou ambos porque a escrita parou","Cumpriu apenas a meta de perda","Cumpriu RTO e excedeu RPO"],
      porque: ["A perda de oito excede o limite de cinco.","A pausa durou menos do que a meta admite.","A evidência indica precisamente o oposto.","Os valores precisam ser comparados aos dois limites independentes."],
      correta: 3
    },
    {
      id: "replicas-leitura-q182", modulo: "replicas-leitura", tipo: "multipla", secao: "trade-off",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-pode-ler-tela-depois-do-ponto-de-corte", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma planilha de compras foi fechada no commit 800. Uma réplica aplicada até 797 está ociosa e outra, aplicada até 804, tem uma vaga. Qual deve servir o relatório agora para incluir o fechamento?",
      explicacao: "O conjunto precisa ter aplicado pelo menos a revisão do fechamento. O segundo destino cumpre essa condição e possui capacidade de executar a consulta.",
      alternativas: ["Qualquer nó com o mesmo nome de banco","O nó que recebeu o maior volume de cache","A réplica que aplicou até 804","A réplica que aplicou 797 por estar mais ociosa"],
      porque: ["O nome não informa o progresso de aplicação.","O cache não define quais commits do banco estão visíveis.","A posição está além do fechamento exigido.","O nó mais disponível não contém o ponto de corte."],
      correta: 2
    },
    {
      id: "replicas-leitura-q183", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-escolher-primario-com-fallback-limite", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "O último primário confirma uma alteração de endereço. Nenhuma réplica apta tem o LSN aplicado dentro do prazo da tela, e o gravador tem pouca folga. Quais regras ajudam a manter a garantia sem saturá-lo?",
      explicacao: "Usar o gravador é uma saída para leituras que exigem o estado recém-confirmado. Controlar quantas operações usam esse caminho e manter demais classes no pool protege a folga limitada.",
      alternativas: ["Encaminhar a consulta pós-escrita a uma cópia arbitrária","Reservar a leitura no gravador às sessões que precisam da versão recém-gravada","Limitar o fallback quando o gravador estiver no teto","Continuar enviando consultas tolerantes a réplicas elegíveis"],
      porque: ["A sessão pode retroceder para o endereço antigo.","A autoridade atende o caminho que não admite atraso.","O limite evita transferir toda a saturação para a escrita.","O pool continua útil para as classes que aceita."],
      corretas: [1,2,3]
    },
    {
      id: "replicas-leitura-q184", modulo: "replicas-leitura", tipo: "varias", secao: "contras",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-segurar-wal-em-cascata-antes-de-usar-primario", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Uma réplica em cascata foi desconectada. A intermediária retém seu WAL e está sem espaço, e a origem não pode receber todo o tráfego de leitura. Quais ações reduzem o risco durante a recuperação?",
      explicacao: "A retenção pode afetar o nó que fornece a cópia, enquanto redirecionar todo o público pode atingir o gravador. A recuperação precisa preservar espaço, continuidade e limites de carga.",
      alternativas: ["Medir os registros retidos e a margem de disco na intermediária","Definir se o consumidor pode recuperar de arquivo ou precisa de nova base","Limitar e priorizar desvio de leitura para o gravador","Apagar os arquivos retidos antes de verificar se são a única cópia do intervalo"],
      porque: ["O diagnóstico mostra a urgência real no caminho de entrega do WAL.","A decisão informa o impacto de liberar retenção.","A proteção evita saturar o caminho de escrita.","A réplica pode perder continuidade sem opção de retomada."],
      corretas: [0,1,2]
    },
    {
      id: "replicas-leitura-q185", modulo: "replicas-leitura", tipo: "varias", secao: "erros",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-promocao-apenas-no-nodo-menos-ocupado", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"System Design Primer, Donne Martin — failover e replicação"},
      enunciado: "A automação escolhe o nó com menor CPU para promoção. Durante a pane, ele não contém os commits críticos e o gravador antigo continua acessível para alguns clientes. Quais critérios faltam?",
      explicacao: "Capacidade é apenas um critério depois da elegibilidade do histórico e da autoridade exclusiva. Verificar as duas condições protege contra perda de dados e gravações concorrentes.",
      alternativas: ["Exigir autorização de maioria para assunção do papel","Cercar a escrita anterior antes de liberar a nova","Comparar somente a CPU dos destinos após escolher","Confirmar a posição recuperável da candidata"],
      porque: ["A decisão não pode depender só de carga local.","Conexões antigas não podem criar um segundo histórico.","O indicador não substitui histórico nem autoridade.","Ela precisa incluir o ponto que o serviço prometeu proteger."],
      corretas: [0,1,3]
    },
    {
      id: "replicas-leitura-q186", modulo: "replicas-leitura", tipo: "varias", secao: "caso",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-migrar-confirma-copia-longe-e-janelas", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um serviço pode perder a zona do primário e precisa preservar as alterações críticas. O novo modo espera um seguidor remoto; o restante das alterações pode continuar eventual. Que medidas reduzem o impacto sem esconder a mudança de garantia?",
      explicacao: "Aplicar a condição mais forte só onde ela é exigida limita custo de rede. Separar classes de confirmação e testar falhas verifica que ambas obedecem ao contrato esperado.",
      alternativas: ["Validar se a cópia que assume contém commits críticos após a perda da zona","Prometer a mesma durabilidade para a classe eventual sem confirmação remota","Classificar as transações conforme a necessidade de durabilidade remota","Medir p95 de commit de cada classe antes de ampliar a adoção"],
      porque: ["O teste verifica a garantia no domínio de falha real.","Essa classe não comprova proteção igual.","A política forte fica no caminho dos dados críticos.","A alteração remota pode elevar a latência da classe que espera."],
      corretas: [0,2,3]
    },
    {
      id: "replicas-leitura-q187", modulo: "replicas-leitura", tipo: "vf", secao: "aprofundamento",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-observadores-nao-fazem-backup-automaticamente", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"System Design Primer, Donne Martin — failover e replicação"},
      enunciado: "Instalar três observadores de maioria sem adicionar uma cópia de dados recuperável garante que uma réplica promovida terá todos os commits confirmados.",
      explicacao: "Observadores sustentam decisões de autoridade e não substituem o registro das escritas. A promoção precisa além disso comprovar posição recuperável segundo o objetivo de dados.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["A maioria pode escolher um nó sem a parte final do log se não houver outro critério.","Redundância de decisão e presença do histórico são requisitos distintos."]
    },
    {
      id: "replicas-leitura-q188", modulo: "replicas-leitura", tipo: "ordenar", secao: "casos",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-ensaio-com-gravacao-sentinela-e-sessoes-ativas", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Em um ensaio, o time quer medir o tempo entre a falha da escrita e o primeiro commit válido, além de checar a perda de duas transações de referência. Ordene a coleta dos eventos.",
      explicacao: "As escritas de referência precisam ser registradas antes da pane. Após o retorno, é necessário verificar tanto o primeiro sucesso como o conteúdo restaurado.",
      itens: ["Registrar as transações confirmadas e suas posições","Injetar a falha e marcar o início de indisponibilidade","Confirmar um commit pelo caminho normal após a promoção","Buscar os marcadores anteriores no estado restaurado"],
      porque: ["Os marcadores permitem verificar o estado que o serviço prometeu preservar.","O registro inicia o relógio do exercício.","A primeira escrita válida encerra o intervalo mensurado.","A consulta indica se houve perda além do retorno da capacidade."]
    },
    {
      id: "replicas-leitura-q189", modulo: "replicas-leitura", tipo: "ordenar", secao: "caso",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-carregar-relatorio-depois-da-recuperacao-da-copia", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma réplica ficou lenta depois que consultas analíticas tomaram seu disco. O roteiro exige pausar o lote, provar redução da fila e só então reabrir consultas. Ordene a intervenção.",
      explicacao: "Reduzir concorrência pode dar recursos ao replay. Observar a fila e o atraso junto com a capacidade dá condições para reintroduzir carga sem repetir o problema.",
      itens: ["Limitar o lote que disputa recursos com o aplicador","Verificar que a aplicação supera as entradas de log","Confirmar que a cópia alcançou o limite de atraso da rota","Readmitir de forma gradual a carga analítica e acompanhar o replay"],
      porque: ["A contenção imediata libera a capacidade disputada.","A fila precisa passar a diminuir.","A recuperação deve satisfazer o compromisso de leitura.","O teste verifica estabilidade após devolver a carga."]
    },
    {
      id: "replicas-leitura-q190", modulo: "replicas-leitura", tipo: "ordenar", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-reintegrar-por-base-e-validar-a-linha", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Uma cópia precisa ser reconstruída porque sua história divergiu após uma pane de rede. O cluster só aceitará o nó se ele acompanhar a linha atual e estiver dentro do limite de atraso. Ordene a recuperação.",
      explicacao: "Recriar a cópia a partir de estado legítimo restabelece o histórico correto. Acompanhar a aplicação e verificar elegibilidade evita enviar consultas antes de completar a recomposição.",
      itens: ["Obter uma cópia-base da autoridade vigente","Iniciar recebimento e replay do log correspondente","Validar a identidade do histórico e a posição aplicada","Reintegrar o nó ao pool que admite sua defasagem"],
      porque: ["A base precisa refletir a linha correta.","As mudanças após a base aproximam o estado da autoridade.","A cópia precisa seguir o ramo atual e alcançar a meta.","A consulta só pode voltar após as verificações."]
    },
    {
      id: "replicas-leitura-q191", modulo: "replicas-leitura", tipo: "associar", secao: "contras",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-medir-custos-tres-pontos-da-replicacao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Associe cada aumento de custo à medição que melhor o isola. Há um primário, dois consumidores próximos e uma réplica distante.",
      explicacao: "A rede, a persistência e as consultas consomem recursos distintos. Medir a fase certa ajuda a decidir se mudar topologia, modo de confirmação ou destino de leitura.",
      pares: [{"de":"Guardar log por mais tempo na origem","para":"Volume de WAL retido e idade do menor consumidor"},{"de":"Enviar registros à região remota","para":"Volume transferido e latência da conexão de replicação"},{"de":"Rodar análise longa na cópia","para":"I/O, CPU e replay da réplica durante a consulta"}],
      distratores: ["Volume de arquivos na CDN"],
      porque: ["O indicador localiza a pressão de disco ligada a retenção.","A medição informa o custo e o atraso no enlace distante.","A observação mostra efeito local da leitura sobre a aplicação."]
    },
    {
      id: "replicas-leitura-q192", modulo: "replicas-leitura", tipo: "associar", secao: "erros",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-diferenciar-sessao-magnetica-e-consulta-de-outro", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Associe cada necessidade de consistência à proteção suficiente no cenário. A política dá às cópias a opção de esperar um marcador específico.",
      explicacao: "A aplicação precisa explicitar qual relação espera entre leituras e alterações. Comparar as posições certas permite oferecer garantias de sessão sem exigir que todas as rotas usem a mesma fonte.",
      pares: [{"de":"Ver a própria alteração recém-confirmada","para":"Read-your-writes por marcador do commit"},{"de":"Não voltar a uma revisão que já foi observada","para":"Leitura monotônica pela maior versão já vista"},{"de":"Permitir alguns segundos de atraso independente do usuário","para":"Filtro por atraso aplicado máximo"}],
      distratores: ["Aumentar a resolução da imagem do banco"],
      porque: ["O marcador exige incluir aquela escrita na leitura.","A condição mantém a sessão em uma história que não regride.","A rota tolerante aceita cópias dentro do contrato temporal."]
    },
    {
      id: "replicas-leitura-q193", modulo: "replicas-leitura", tipo: "lacunas", secao: "casos",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-preservar-cota-na-perda-de-nodo", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Complete a previsão quando uma réplica de baixa latência for retirada para manutenção. A classe estrita não aceita cópias fora de seu limite de replay.",
      explicacao: "A análise de manutenção deve usar apenas quem segue apto após a retirada. A reserva tem de cobrir a demanda da classe sem precisar usar destinos fora do contrato.",
      texto: "Planeje com a {1} dos destinos restantes. Compare o pico previsto à {2} disponível para a classe estrita.",
      respostas: ["capacidade elegível","reserva operacional"],
      banco: ["capacidade elegível","reserva operacional","idade da interface","parte de tráfego fora da rota"],
      porque: ["A soma inclui apenas quem pode cumprir a política.","A reserva permite manter o pico durante a manutenção."]
    },
    {
      id: "replicas-leitura-q194", modulo: "replicas-leitura", tipo: "lacunas", secao: "trade-off",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-reconciliar-pedidos-apos-ponto-incompleto", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Complete a reconciliação após uma promoção que possivelmente perdeu commits. A equipe preservou a lista de pedidos confirmados e precisa evitar reaplicar quem já existe.",
      explicacao: "O identificador da operação liga a confirmação do cliente ao resultado persistido. A reaplicação controlada exige reconhecer o mesmo efeito caso ele já tenha ocorrido.",
      texto: "Compare os {1} confirmados ao banco recuperado. Reaplique operações faltantes com {2}.",
      respostas: ["identificadores de operação","idempotência"],
      banco: ["identificadores de operação","idempotência","nomes de réplicas","despejo por capacidade"],
      porque: ["O identificador distingue pedidos que o cliente recebeu como confirmados.","A idempotência impede repetir efeitos já existentes."]
    },
    {
      id: "replicas-leitura-q195", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-escalar-demanda-heterogenea-com-reserva", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma plataforma tem três réplicas de 1.500 leituras/s e duas de 2.400 leituras/s. A meta é tolerar a indisponibilidade de qualquer uma e receber 6.400 leituras/s. Qual folga sobra na pior perda?",
      explicacao: "A capacidade nominal é de 9.300 leituras/s. A pior perda é de 2.400, deixando 6.900 e uma folga de quinhentas leituras/s.",
      resposta: 500,
      unidade: "leituras/s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a capacidade das três menores","operacao":"multiplicacao","operandos":[3,1500]},{"rotulo":"Calcular a capacidade das duas maiores","operacao":"multiplicacao","operandos":[2,2400]},{"rotulo":"Somar a frota","operacao":"soma","operandos":[{"etapa":1},{"etapa":2}]},{"rotulo":"Remover a unidade de maior capacidade","operacao":"subtracao","operandos":[{"etapa":3},2400]},{"rotulo":"Subtrair a demanda","operacao":"subtracao","operandos":[{"etapa":4},6400]}]
    },
    {
      id: "replicas-leitura-q196", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-vazao-diferida-limite-de-commit-em-janela", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um primário confirma 80 transações por segundo. Quando ele cai, a cópia perdeu os três segundos mais recentes do fluxo. A fila independente preservou sessenta dessas transações para replay autorizado. Quantas ficam sem registro recuperável?",
      explicacao: "O último intervalo continha 240 transações. O canal independente preservou sessenta, restando 180 sem registro recuperável no cenário informado.",
      resposta: 180,
      unidade: "transações",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular transações confirmadas na janela","operacao":"multiplicacao","operandos":[80,3]},{"rotulo":"Descontar as que foram preservadas em outro canal","operacao":"subtracao","operandos":[{"etapa":1},60]}]
    },
    {
      id: "replicas-leitura-q197", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-calcular-ritmo-minimo-de-recuperacao", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma réplica tem 480 MB de WAL em fila e precisa zerá-la em doze segundos. A origem continua enviando 20 MB/s constantes. Qual é a menor capacidade de aplicação que atende ao prazo?",
      explicacao: "A fila inicial precisa perder 40 MB por segundo para atingir o prazo. A capacidade de aplicação deve ainda compensar os 20 MB/s que continuam chegando, resultando em 60 MB/s.",
      resposta: 60,
      unidade: "MB/s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a redução líquida por segundo requerida","operacao":"divisao","operandos":[480,12]},{"rotulo":"Somar o WAL novo que chega por segundo","operacao":"soma","operandos":[{"etapa":1},20]}]
    },
    {
      id: "replicas-leitura-q198", modulo: "replicas-leitura", tipo: "curta", secao: "exemplos",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-chamar-fluxo-por-intermediario-em-cascata", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Uma réplica no interior não recebe o WAL diretamente do primário. Ela segue outra réplica que, por sua vez, recebe e reapassa os registros. Qual nome se dá à topologia que encadeia esses consumidores?",
      explicacao: "Um seguidor pode receber o progresso de outro seguidor quando a configuração suporta essa relação. A topologia encadeada é chamada de replicação em cascata.",
      aceitas: ["replicação em cascata","cascading replication"]
    },
    {
      id: "replicas-leitura-q199", modulo: "replicas-leitura", tipo: "curta", secao: "caso",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-nome-do-identificador-ordenado-do-mandato", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Cada promoção gera um número maior, e o armazenamento rejeita qualquer gravação que apresente o número de um líder anterior. Qual mecanismo usa esse marcador para sustentar a autoridade do gravador atual?",
      explicacao: "A ordem dos números permite ao armazenamento reconhecer mandatos vencidos. Um token de cercamento impede que um líder antigo volte a produzir efeitos mesmo se ainda receber tráfego.",
      aceitas: ["token de cercamento","fencing token","token de fencing"]
    },
    {
      id: "replicas-leitura-q200", modulo: "replicas-leitura", tipo: "curta", secao: "contras",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-nome-do-conflito-replay-com-consulta-pg", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "Uma consulta longa em standby precisa de versões antigas de linhas, mas aplicar certa mudança do WAL entra em conflito com essa necessidade. Para avançar, o banco pode cancelar a consulta conforme a política. Que classe de problema descreve essa disputa?",
      explicacao: "A cópia tem de avançar na recuperação e também sustentar consultas locais. Quando as duas necessidades não podem coexistir, a política escolhe entre atrasar a aplicação ou cancelar a consulta conflitante.",
      aceitas: ["conflito de recuperação","conflito de replicação","hot standby conflict"]
    }
]);
