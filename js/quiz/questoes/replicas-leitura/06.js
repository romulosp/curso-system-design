/* Réplicas de leitura, parte 06. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('replicas-leitura', '06.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "replicas-leitura-q126", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-papel-dos-nos", grupo: "replicas-leitura-autoridade-unica-de-escrita", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "O cluster permite mudanças somente em um nó autorizado, enquanto outros respondem consultas. Qual papel concentra os commits das transações?",
      explicacao: "O primário é o gravador autorizado naquele instante. As cópias seguem suas alterações sem dividir o volume original dos commits.",
      alternativas: ["Papel de cache de arquivos","Papel de observador da eleição","Papel de primário","Papel de leitor do painel"],
      porque: ["O cache não decide commits do banco.","Observar a eleição não concede autoridade de escrita.","O papel aceita e confirma as escritas.","Esse cliente consome registros."],
      correta: 2
    },
    {
      id: "replicas-leitura-q127", modulo: "replicas-leitura", tipo: "multipla", secao: "pros",
      tema: "replicas-leitura-isolamento", grupo: "replicas-leitura-analitica-guardada-em-copia", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Qual benefício imediato uma consulta pesada pode obter ao ser movida da produção para uma réplica dedicada?",
      explicacao: "A consulta passa a operar em recursos de banco próprios. O primário deixa de competir com ela por parte da CPU e do disco.",
      alternativas: ["Redefinição automática da tabela","Isolamento do custo da consulta","Nova regra de autorização de clientes","Escrita repartida por todas as réplicas"],
      porque: ["O esquema pode permanecer igual.","O relatório usa o nó dedicado.","A mudança não cria privilégios automaticamente.","A réplica dedicada continua sendo leitora."],
      correta: 1
    },
    {
      id: "replicas-leitura-q128", modulo: "replicas-leitura", tipo: "multipla", secao: "exemplos",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-escolher-sinal-de-progresso", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Qual informação indica até onde uma réplica já aplicou as mudanças, em vez de apenas medir se ela aceita conexões?",
      explicacao: "A posição aplicada registra o progresso do replay. Uma conexão ativa só demonstra que uma sessão pode ser aberta.",
      alternativas: ["Posição aplicada do log","Endereço da conexão","Quantidade de colunas no relatório","Hora do último login do usuário"],
      porque: ["O valor informa o ponto materializado.","O endereço identifica o destino acessado.","A estrutura não informa o atraso.","O login não acompanha a cópia dos dados."],
      correta: 0
    },
    {
      id: "replicas-leitura-q129", modulo: "replicas-leitura", tipo: "multipla", secao: "o-que-e",
      tema: "replicas-leitura-replicacao-assincrona", grupo: "replicas-leitura-receber-depois-da-escrita", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Em uma cópia assíncrona, a escrita pode ser confirmada enquanto ainda acontece qual etapa remota?",
      explicacao: "O primário responde conforme sua política local sem esperar a cópia. A réplica pode continuar recebendo e aplicando o registro depois da resposta.",
      alternativas: ["Validação da própria sessão que enviou o pedido","Requisição do cliente ao primário","Definição dos dados da transação pelo usuário","Envio ou aplicação do log na réplica"],
      porque: ["O pedido precisa chegar antes da confirmação.","A escrita não pode ser confirmada antes de chegar ao gravador.","O conteúdo da operação é necessário para registrá-la.","A confirmação não depende do progresso remoto."],
      correta: 3
    },
    {
      id: "replicas-leitura-q130", modulo: "replicas-leitura", tipo: "multipla", secao: "situacao-ideal",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-preferir-replica-para-fechamento-semanal", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma consulta de planejamento usa dados até a noite anterior, mas concorre com pedidos atuais no primário. A cópia de ontem já foi verificada em uma réplica. Qual passo remove a concorrência diretamente?",
      explicacao: "A consulta tolera um recorte anterior e a cópia já o contém. Mover a consulta à máquina verificada livra o primário desse custo.",
      alternativas: ["Aumentar o atraso da cópia verificadamente correta","Adicionar um índice ao navegador","Rodar o planejamento na réplica verificada","Tomar posse da autoridade de escrita"],
      porque: ["Isso não libera o trabalho até mudar o destino da consulta.","O navegador não executa o acesso aos dados.","A cópia satisfaz o corte da consulta.","Não é necessário gravar para consultar a visão."],
      correta: 2
    },
    {
      id: "replicas-leitura-q131", modulo: "replicas-leitura", tipo: "multipla", secao: "contras",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-avaliar-retirada-dois-nos-inaptos", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma frota possui quatro réplicas de 2.000 leituras/s cada. Uma não passou pela sonda e outra está acima do atraso permitido. A demanda é 5.000 leituras/s. Qual a situação da rota?",
      explicacao: "Dois nós estão aptos segundo explicitado pelo contrato. Eles somam 4.000 leituras por segundo, insuficientes em mil para o tráfego declarado.",
      alternativas: ["A meta de atraso cancela a necessidade de vazão","Faltam 1.000 leituras/s de capacidade elegível","Há 3.000 leituras/s de folga","A carga cabe exatamente na frota apta"],
      porque: ["A classe exige capacidade e atualidade ao mesmo tempo.","Somente os dois nós aprovados entram na conta.","Esse número inclui nós que não podem atender.","Quatro mil não são cinco mil."],
      correta: 1
    },
    {
      id: "replicas-leitura-q132", modulo: "replicas-leitura", tipo: "multipla", secao: "trade-off",
      tema: "replicas-leitura-confirmacao", grupo: "replicas-leitura-parar-ou-reduzir-garantia-nunca-automaticamente", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Uma aplicação considera flexibilizar o modo de confirmação durante a pane da réplica exigida. Que informação precisa ficar explícita antes de ativar essa política?",
      explicacao: "Alterar a confirmação muda os efeitos de uma falha posterior. O plano deve informar se aceita atrasar a escrita ou aceitar mais risco de perda sob um contrato aprovado.",
      alternativas: ["A nova garantia de durabilidade e o risco aceito pela rota","Só o nome do nó que foi reiniciado","O número de telas na aplicação","O endereço do servidor DNS interno"],
      porque: ["A escolha muda o compromisso assumido com o escritor.","O nome não descreve a garantia em modo degradado.","O volume de telas não define o risco de perda.","O endereço não estabelece o que já foi registrado antes de confirmar."],
      correta: 0
    },
    {
      id: "replicas-leitura-q133", modulo: "replicas-leitura", tipo: "varias", secao: "pros",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-provar-leitura-sem-aumentar-custo-de-lag", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma aplicação move relatórios ao pool de cópias e quer saber se o primário ganhou margem. O que medir no mesmo período de carga?",
      explicacao: "A queda de consultas de relatório no primário comprova a mudança de caminho. O tempo de resposta do commit mostra se a folga beneficiou a função que fica no primário.",
      alternativas: ["Latência de confirmação das escritas do primário","Número de atalhos no computador do analista","Contagem de idiomas da interface","Consultas de relatório executadas no primário"],
      porque: ["A métrica verifica o efeito sobre as operações críticas.","Os atalhos não indicam a carga do banco.","O número de idiomas não participa desse experimento.","A contagem mostra se o trabalho saiu do nó."],
      corretas: [0,3]
    },
    {
      id: "replicas-leitura-q134", modulo: "replicas-leitura", tipo: "varias", secao: "exemplos",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-caminhos-depois-de-mudar-o-pedido", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma aplicação acabou de ajustar um pedido. Duas réplicas não aplicaram a alteração, mas o primário continua disponível. Que decisões evitam que a próxima tela confunda o usuário?",
      explicacao: "A leitura deve usar um destino no qual a alteração esteja visível. Ela pode ir direto ao primário ou esperar uma réplica atingir a posição exigida.",
      alternativas: ["Selecionar uma das cópias por ordem alfabética","Dividir a tela entre as duas réplicas atrasadas","Ler do primário que confirmou a operação","Aguardar em prazo limitado a aplicação na réplica candidata"],
      porque: ["O nome do nó não comprova aplicação.","Os dois destinos não aplicaram a alteração.","Esse caminho pode observar a mudança já confirmada.","A cópia pode voltar a ser elegível quando alcançar o marcador."],
      corretas: [2,3]
    },
    {
      id: "replicas-leitura-q135", modulo: "replicas-leitura", tipo: "varias", secao: "casos",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-mandato-do-consenso-e-canal-de-script", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Durante partição, a região isolada perdeu comunicação com observadores, mas seus clientes ainda acessam o primário antigo. O outro lado tem maioria. O que sustenta uma promoção segura?",
      explicacao: "A promoção depende de autoridade de maioria e capacidade de impedir escritas concorrentes. O roteamento e o log recuperável ainda precisam ser verificados antes de expor o sucessor.",
      alternativas: ["Promover com base só na falta de resposta de um único observador","Obter autorização de maioria do grupo de decisão","Aplicar a revogação efetiva das escritas no nó isolado","Confirmar que a candidata possui o histórico requerido"],
      porque: ["Uma perda de comunicação local é insuficiente.","Uma minoria não pode definir a promoção sozinha.","O bloqueio precisa alcançar clientes que ainda o conseguem acessar.","A promoção deve manter o limite de dados definido."],
      corretas: [1,2,3]
    },
    {
      id: "replicas-leitura-q136", modulo: "replicas-leitura", tipo: "varias", secao: "erros",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-operar-com-taxa-de-entrada-maior-que-replay", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma cópia ficou atrasada em 1 GB e continua aplicando 50 MB/s, mas a origem gera 70 MB/s. Quais medidas podem inverter a tendência sem esconder o problema no painel?",
      explicacao: "A fila aumenta enquanto a entrada for maior que a saída. Para reduzi-la é preciso elevar a capacidade de aplicação, limitar o trabalho que chega ou combinar as duas ações.",
      alternativas: ["Remover concorrência de relatórios para dar I/O ao aplicador","Controlar lotes de escrita não urgentes na fonte durante a recuperação","Medir a inclinação da fila depois da medida","Mudar a escala do gráfico para esconder o crescimento"],
      porque: ["O aplicador pode aumentar sua taxa se o disco for o gargalo observado.","Reduzir a entrada ajuda a alcançar um saldo líquido favorável.","A tendência indica se o atraso passou a diminuir.","O backlog real continuaria aumentando."],
      corretas: [0,1,2]
    },
    {
      id: "replicas-leitura-q137", modulo: "replicas-leitura", tipo: "vf", secao: "contras",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-mais-replicas-por-si-so-rpo-zero", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Banrisul 2025, caderno 001, questões 70 e 71 — replicação assíncrona e semissíncrona"},
      enunciado: "Manter muitas réplicas assíncronas garante RPO zero para uma falha do primário, mesmo se nenhuma tiver recebido os últimos commits confirmados.",
      explicacao: "A quantidade de cópias por si só não comprova presença do log após a falha. Se a promoção só encontra versões antigas, as confirmações mais recentes podem faltar.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["Nenhuma cópia recebeu o trecho necessário para assegurar perda zero.","Uma política de confirmação adequada ao domínio de falha precisa garantir o registro recuperável."]
    },
    {
      id: "replicas-leitura-q138", modulo: "replicas-leitura", tipo: "vf", secao: "trade-off",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-pouco-lag-nao-ler-a-propria-transacao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma média de atraso de um segundo no pool, medida ao longo do minuto, basta para garantir que uma réplica escolhida aleatoriamente já aplicou o commit recém-confirmado de uma sessão.",
      explicacao: "A média combina intervalos e destinos com progressos diferentes. A garantia da sessão exige verificar a posição mínima da transação ou usar o gravador apropriado.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["A média não aponta o progresso da candidata na leitura específica.","Uma decisão por posição oferece evidência para a escrita que a sessão precisa observar."]
    },
    {
      id: "replicas-leitura-q139", modulo: "replicas-leitura", tipo: "ordenar", secao: "casos",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-migrar-slot-sem-acumular-dois-historicos", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Para substituir uma réplica, o grupo precisa criar a nova cópia, acompanhar o ponto aplicado e só se livrar da retenção da antiga depois que a substituta estiver apta. Ordene a operação.",
      explicacao: "Preparar o novo consumidor antes de descartar o anterior mantém continuidade. A troca depende da prova de leitura no ponto certo e do teste de capacidade.",
      itens: ["Criar a cópia nova a partir de estado-base compatível","Transferir e aplicar o restante do histórico","Testar posição e capacidade antes de torná-la elegível","Retirar a antiga e ajustar sua retenção de logs autorizada"],
      porque: ["A réplica precisa iniciar sobre uma base válida.","O replay aproxima a cópia do ponto atual.","A substituição exige satisfazer os requisitos da rota.","A liberação ocorre quando a cobertura nova já foi verificada."]
    },
    {
      id: "replicas-leitura-q140", modulo: "replicas-leitura", tipo: "ordenar", secao: "caso",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-exercicio-de-perda-com-corte-previsto", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Um exercício deve verificar quais commits foram perdidos e quanto demora o retorno. Os marcadores de escrita precisam existir antes da pane. Ordene a preparação e medição.",
      explicacao: "As escritas de referência devem existir antes da interrupção para que se possa compará-las depois. A hora de início e a primeira escrita recuperada delimitam o tempo fora.",
      itens: ["Gravar e registrar marcadores dos commits confirmados","Iniciar a falha simulada e marcar seu instante","Registrar o primeiro commit válido após a recuperação","Conferir a lacuna de marcadores no destino recuperado"],
      porque: ["Os marcadores definem o conjunto que a recuperação pode preservar.","O relógio do teste começa com a interrupção.","O evento mostra quando o caminho de escrita voltou.","O resultado compara perda de dados e tempo de retorno separadamente."]
    },
    {
      id: "replicas-leitura-q141", modulo: "replicas-leitura", tipo: "ordenar", secao: "exemplos",
      tema: "replicas-leitura-roteamento", grupo: "replicas-leitura-regiao-distante-com-consulta-tolerante-e-corte", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Um site quer iniciar leituras locais em uma região distante. Essa cópia precisa alcançar um limiar, passar por ensaio de carga e ser introduzida primeiro num grupo pequeno. Ordene a ativação.",
      explicacao: "A cópia atual e pronta precisa ser verificada antes de receber usuários. Um canário mede a experiência real antes da liberação regional completa.",
      itens: ["Aplicar o log até atingir a posição elegível","Testar conectividade, capacidade e erro na cópia apta","Ativar uma pequena parcela de leituras da região","Verificar metas e ampliar a parcela se forem cumpridas"],
      porque: ["O site respeita a atualidade contratada.","O nó mostra que consegue atender às consultas previstas.","O grupo inicial mede o comportamento real.","A expansão depende dos resultados observados."]
    },
    {
      id: "replicas-leitura-q142", modulo: "replicas-leitura", tipo: "associar", secao: "aprofundamento",
      tema: "replicas-leitura-durabilidade", grupo: "replicas-leitura-escolher-reserva-perda-do-host-de-disco-e-zona", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, Sebrae Nacional 2024, Banco de Dados, questões 19 a 21 — sincronismo e failover"},
      enunciado: "Associe cada teste de falha à cópia necessária para preservar as confirmações no cenário. Considere que, dentro de cada caso, os recursos fora do domínio mencionado continuam disponíveis.",
      explicacao: "A localização dos dados precisa ser decidida a partir da pane que se quer suportar. Registros que compartilham o recurso perdido não servem como prova de recuperação.",
      pares: [{"de":"Perda de um disco, sem perder o restante do host","para":"Cópia durável independente daquele disco"},{"de":"Perda do host gravador completo","para":"Registro durável em outro host elegível"},{"de":"Perda de uma zona inteira","para":"Registro durável em outra zona"}],
      distratores: ["Guardar o log no cache de uma aba"],
      porque: ["A redundância precisa sobreviver ao dano especificado.","O desligamento elimina todos os discos acessíveis só pelo host perdido.","O destino não deve dividir o mesmo domínio de falha."]
    },
    {
      id: "replicas-leitura-q143", modulo: "replicas-leitura", tipo: "associar", secao: "erros",
      tema: "replicas-leitura-medicao", grupo: "replicas-leitura-distinguir-mediquetas-metrica-do-banco", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Associe cada risco operacional à métrica que o evidencia primeiro. O painel atual usa apenas CPU total do cluster.",
      explicacao: "Separar métricas por caminho permite responder a perguntas diferentes. CPU total não mostra progresso de replay nem corrupção do contrato de liderança.",
      pares: [{"de":"Consulta atrasada após mudança visível no primário","para":"Diferença entre posição confirmada e aplicada"},{"de":"Retorno lento de novas gravações após pane","para":"Tempo até o primeiro commit válido na rota nova"},{"de":"Discussão sobre capacidade real de leitura","para":"Vazão das réplicas elegíveis sob a meta de latência"}],
      distratores: ["Número de imagens do site"],
      porque: ["O indicador mostra se a cópia inclui a mudança.","O evento encerra a indisponibilidade de escrita.","A medida não contabiliza máquinas retiradas do pool."]
    },
    {
      id: "replicas-leitura-q144", modulo: "replicas-leitura", tipo: "lacunas", secao: "casos",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-pensar-frota-apos-nodo-excluido", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Complete o cálculo de uma frota de leitura em que algumas cópias estão fora de serviço e outras apenas atrasadas. A meta não admite levar usuário a cópias antigas.",
      explicacao: "Os dois tipos de exclusão removem capacidade útil para aquela rota. A análise deve medir se os destinos que restam mantêm margem para redistribuir a carga.",
      texto: "Some apenas os nós {1}. Aplique a previsão de tráfego sobre a {2} de cada nó aprovado.",
      respostas: ["elegíveis","capacidade útil dentro do SLA"],
      banco: ["elegíveis","capacidade útil dentro do SLA","instalados","quantidade de interfaces de rede"],
      porque: ["A elegibilidade exclui falhas de funcionamento e de atraso.","A vazão dentro da meta é o limite real suportado pela rota."]
    },
    {
      id: "replicas-leitura-q145", modulo: "replicas-leitura", tipo: "lacunas", secao: "erros",
      tema: "replicas-leitura-consistencia", grupo: "replicas-leitura-duas-edicoes-navegador-em-failover", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Complete a proteção de uma sessão que já viu a edição 300, mas encontra uma cópia recém-restaurada na edição 294. O aplicativo promete não voltar a edições já superadas na mesma sessão.",
      explicacao: "A volta para versões mais antigas viola a leitura monotônica. Comparar a versão observada com o replay permite esperar ou escolher outro destino.",
      texto: "Guarde a {1} já vista pela sessão. Não envie a consulta para uma cópia com {2} anterior.",
      respostas: ["versão mínima","posição aplicada"],
      banco: ["versão mínima","posição aplicada","latência média","nome do catálogo"],
      porque: ["O marcador registra o que não pode regredir.","A posição confirma a revisão que está disponível naquele destino."]
    },
    {
      id: "replicas-leitura-q146", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-capacidade", grupo: "replicas-leitura-replicas-com-diferentes-capacidades-e-remove-lenta", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "As três réplicas restantes atendem 2.200, 1.900 e 1.300 leituras/s. A de 1.900 excede a idade permitida e o primário pode absorver até 400 leituras/s. Qual capacidade total permanece elegível para a rota?",
      explicacao: "A cópia atrasada precisa sair do orçamento. As outras duas somam 3.500 leituras por segundo, com mais 400 no primário, totalizando 3.900.",
      resposta: 3900,
      unidade: "leituras/s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular capacidade das cópias que permanecem","operacao":"soma","operandos":[2200,1300]},{"rotulo":"Somar a cota do primário","operacao":"soma","operandos":[{"etapa":1},400]}]
    },
    {
      id: "replicas-leitura-q147", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-lag", grupo: "replicas-leitura-calcular-fila-com-contencao-de-relatorio", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"AlgoMaster, Scaling Read Traffic — leitura em escala com réplicas"},
      enunciado: "Uma cópia tem 280 MB de WAL por aplicar. Um relatório reduz a aplicação a 32 MB/s por 15 s, enquanto chegam 44 MB/s. Ao terminar o relatório, qual fila resta?",
      explicacao: "Durante o relatório, entram doze megabytes a mais por segundo do que são aplicados. Em quinze segundos a fila ganha 180 MB, ficando com 460 MB.",
      resposta: 460,
      unidade: "MB",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular o crescimento da fila por segundo","operacao":"subtracao","operandos":[44,32]},{"rotulo":"Estender o crescimento a quinze segundos","operacao":"multiplicacao","operandos":[{"etapa":1},15]},{"rotulo":"Somar o crescimento à fila anterior","operacao":"soma","operandos":[280,{"etapa":2}]}]
    },
    {
      id: "replicas-leitura-q148", modulo: "replicas-leitura", tipo: "numerica", secao: "pratique",
      tema: "replicas-leitura-rpo-rto", grupo: "replicas-leitura-recuperar-grupo-com-limites-de-deteccao", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Réplicas de leitura — cenário autoral"},
      enunciado: "Uma pane é detectada em 12 s. A eleição leva 4 s. O log, que começa a ser aplicado após eleição, precisa de 18 s, e só depois há 6 s de redirecionamento. A meta total é 55 s. Qual margem fica?",
      explicacao: "As quatro etapas sequenciais somam quarenta segundos. Comparar com a meta deixa quinze segundos antes de exceder o limite.",
      resposta: 15,
      unidade: "s",
      tolerancia: 0,
      passos: [{"rotulo":"Somar detecção e eleição","operacao":"soma","operandos":[12,4]},{"rotulo":"Agregar o tempo de replay","operacao":"soma","operandos":[{"etapa":1},18]},{"rotulo":"Acrescentar o redirecionamento","operacao":"soma","operandos":[{"etapa":2},6]},{"rotulo":"Subtrair o tempo observado da meta","operacao":"subtracao","operandos":[55,{"etapa":3}]}]
    },
    {
      id: "replicas-leitura-q149", modulo: "replicas-leitura", tipo: "curta", secao: "caso",
      tema: "replicas-leitura-failover", grupo: "replicas-leitura-nome-do-discutido-consenso-por-maioria", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 108 — balanceamento, replicação e failover"},
      enunciado: "Em cinco observadores, uma promoção só acontece se pelo menos três emitirem o mesmo voto. Qual nome recebe esse limiar operacional que impede duas minorias de promover?",
      explicacao: "Um quórum de maioria exige mais da metade do conjunto de votos. Duas minorias isoladas não conseguem autorizar sucessores cada uma por sua conta.",
      aceitas: ["quórum","quórum de maioria","maioria absoluta"]
    },
    {
      id: "replicas-leitura-q150", modulo: "replicas-leitura", tipo: "curta", secao: "aprofundamento",
      tema: "replicas-leitura-log", grupo: "replicas-leitura-nome-do-consumidor-que-prende-wal", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, PCDF, edital 2024, item 77 — leitura e defasagem em réplica PostgreSQL"},
      enunciado: "No PostgreSQL, qual recurso mantém WAL que uma réplica ainda pode precisar, registrando a posição do consumidor mesmo quando ele fica desconectado?",
      explicacao: "O slot de replicação registra o progresso relevante do consumidor. Se ele deixar de avançar, é preciso monitorar os registros retidos no gravador.",
      aceitas: ["slot de replicação","replication slot"]
    }
]);
