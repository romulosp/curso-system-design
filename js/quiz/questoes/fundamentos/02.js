/* Banco de Fundamentos, questões 26 a 50. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('fundamentos', '02.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function q(n, tipo, secao, dificuldade, tema, grupo, fonte, enunciado, explicacao, detalhes) {
    return Object.assign({
      id: 'fundamentos-q' + n, modulo: 'fundamentos', tipo: tipo, secao: secao,
      dificuldade: dificuldade, tema: 'fundamentos-' + tema, grupo: 'fundamentos-' + grupo,
      fonte: fonte, enunciado: enunciado, explicacao: explicacao
    }, detalhes);
  }

  function entrevista(topico) { return { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — ' + topico }; }
  function stm(item) { return { tipo: 'concurso', referencia: 'Cebraspe 2025, STM, Analista Judiciário — Análise de Sistemas, item ' + item }; }
  function bnb(item) { return { tipo: 'concurso', referencia: 'Cebraspe 2022, BNB, Especialista Técnico — Desenvolvimento de Sistemas, item ' + item }; }
  function curso(secao) { return { tipo: 'original', referencia: 'Treinamento de System Design, Fundamentos — ' + secao }; }
  function passo(rotulo, operacao, operandos) { return { rotulo: rotulo, operacao: operacao, operandos: operandos }; }

  return [
    q(26, 'multipla', 'analogia', 'facil', 'requisicao', 'comanda-como-requisicao', curso('Pizzaria'),
      'Na analogia da pizzaria, qual elemento corresponde à mensagem que pede ao servidor que execute uma ação?',
      'A comanda descreve o trabalho solicitado pelo cliente. Ela circula entre as partes assim como uma requisição.',
      { alternativas: ['O forno', 'O salão', 'A comanda', 'O estoque'], correta: 2,
        porque: ['O forno representa um recurso de processamento.', 'O salão é o ambiente em que os clientes esperam.', 'A comanda contém o pedido que será atendido.', 'O estoque representa dados e insumos que podem ser consultados.'] }),

    q(27, 'cenario', 'animacao', 'media', 'requisicao', 'resposta-put-recurso', stm(87),
      'Na animação cliente-servidor, o navegador envia PUT para o endereço conhecido de uma reserva e recebe HTTP 204. Qual conclusão o cliente pode tirar?',
      'O código 204 indica que a operação foi processada com sucesso e que a resposta não tem corpo. Criar ou atualizar é uma distinção que depende da existência prévia do recurso e da resposta prevista pelo protocolo.',
      { alternativas: ['A solicitação foi bem-sucedida e o corpo da resposta está vazio.', 'Uma nova reserva foi criada em uma URL desconhecida.', 'O cliente deve interpretar o corpo como JSON da nova reserva.', 'A requisição ficou na fila e ainda não foi processada.'], correta: 0,
        porque: ['O sucesso com resposta sem corpo é o significado do 204.', 'O PUT apontava para um recurso com endereço conhecido.', 'O 204 não fornece um corpo JSON para leitura.', 'Uma aceitação para processamento posterior teria outra semântica, como a do 202.'] }),

    q(28, 'cenario', 'ideias', 'dificil', 'escalabilidade', 'escalar-camada-gargalo-aplicativo', entrevista('Performance vs scalability'),
      'Um site de ingresso atende 240 req/s com quatro servidores de aplicação e cada requisição usa uma consulta de um banco que atende 380 consultas/s. Com oito servidores, cada um ainda sustenta 60 req/s, e o pico previsto é 450 req/s. Qual decisão atende o pico, mantendo o mesmo padrão de consultas?',
      'O dobramento leva a capacidade da aplicação a 480 req/s, mas a passagem obrigatória pelo banco mantém o limite em 380 req/s. É preciso elevar a capacidade de ambas as etapas até que a menor alcance o pico previsto.',
      { alternativas: ['Dobrar somente os servidores de aplicação.', 'Aumentar somente a capacidade do banco para 500 req/s.', 'Dobrar a aplicação e manter o banco, aceitando uma fila que cresce continuamente.', 'Dobrar a aplicação e elevar o banco para pelo menos 450 req/s.'], correta: 3,
        porque: ['O banco continuaria o gargalo em 380 req/s.', 'A aplicação atual continua limitada a 240 req/s.', 'Uma fila não resolve excesso sustentado acima da capacidade.', 'Ambas as etapas passariam a sustentar a taxa alvo.'] }),

    q(29, 'cenario', 'casos', 'dificil', 'disponibilidade', 'capacidade-base-nuvem-transiente', bnb(112),
      'Um serviço de plantão deve continuar atendendo 220 req/s se as instâncias interrompíveis forem todas recolhidas. Cada instância alcança 100 req/s sob a meta de latência. Qual composição cumpre o requisito e usa a oferta interrompível para rajadas?',
      'O pico obrigatório precisa caber na frota que permanece após o recolhimento. Três instâncias regulares somam 300 req/s e permitem que as interrompíveis sirvam apenas como expansão opcional.',
      { alternativas: ['Duas regulares e duas interrompíveis.', 'Três regulares e interrompíveis apenas para excedentes.', 'Uma regular e quatro interrompíveis se estiverem em zonas diferentes.', 'Duas regulares e uma fila sem limite para sustentar 220 req/s.'], correta: 1,
        porque: ['Com as interrompíveis recolhidas, duas regulares sustentam apenas 200 req/s.', 'A capacidade regular de 300 req/s basta mesmo após a interrupção.', 'O requisito admite o recolhimento de todas as interrompíveis, mesmo em zonas diferentes.', 'A fila cresceria continuamente enquanto entrassem 220 req/s.'] }),

    q(30, 'cenario', 'conceitos', 'dificil', 'latencia', 'verificar-slo-atalho-url', entrevista('Exercício de encurtador de URL'),
      'Uma API de redirecionamento mantém p50 de 20 ms e 800 req/s atendidos antes e depois da implantação. O p99 sobe de 120 para 410 ms, acima de uma meta de 250 ms. Qual investigação responde ao impacto nos usuários?',
      'A taxa atendida e a mediana podem ficar estáveis mesmo quando a cauda piora. Separar os caminhos rápidos e lentos e decompor seus tempos permite localizar o trabalho adicional.',
      { alternativas: ['Comparar o p99 dos redirecionamentos servidos da memória e dos que consultam o armazenamento.', 'Somar o valor do p50 ao total de requisições por segundo.', 'Monitorar somente a taxa total porque ela inclui todos os redirecionamentos.', 'Aceitar a implantação com base na tendência da mediana.'], correta: 0,
        porque: ['A segmentação compara caminhos plausivelmente diferentes e preserva o foco na cauda.', 'Tempo e taxa têm unidades diferentes e a soma não informa a cauda.', 'Throughput estável pode coexistir com respostas excepcionalmente lentas.', 'A mediana permanece estável e não testa a meta de p99.'] }),

    q(31, 'cenario', 'ideias', 'dificil', 'particao', 'particao-cotas-estoque-unico', entrevista('CAP theorem'),
      'Duas regiões vendem o último ingresso do mesmo assento. Durante uma partição entre elas, o negócio proíbe emitir duas confirmações. A região oeste mantém acesso ao dono da reserva e a leste perdeu esse acesso. Qual resposta na região leste preserva o requisito?',
      'A confirmação do último assento deve passar pela autoridade que serializa a reserva. Quando essa autoridade não é acessível, recusar a confirmação nessa região preserva a correção ao custo de disponibilidade da compra.',
      { alternativas: ['Confirmar nas duas regiões e aceitar só a operação de maior timestamp.', 'Confirmar com base no último valor replicado e corrigir o histórico depois.', 'Informar indisponibilidade temporária da compra até voltar a consultar a autoridade.', 'Aceitar a compra duas vezes e juntar os registros por identificador do assento.'], correta: 2,
        porque: ['Escolher um registro depois não desfaz uma confirmação já enviada.', 'O valor replicado pode estar desatualizado durante a partição.', 'A compra perde disponibilidade local, mas nenhuma confirmação conflitante é emitida.', 'Deduplicação posterior não protege a experiência dos dois compradores.'] }),

    q(32, 'varias', 'analogia', 'media', 'gargalo', 'pizzaria-forno-efeito-capacidade', entrevista('Latency vs throughput'),
      'A pizzaria registra 70 pedidos por hora e o forno assa no máximo 50. A cozinha prepara 90 e a entrega comporta 80. Enquanto houver demanda de 70 por hora, quais observações seguem dos limites informados?',
      'A vazão permanece limitada aos 50 pedidos que o forno consegue assar por hora. O excedente acumula antes da etapa limitante enquanto não houver controle de entrada ou mais capacidade.',
      { alternativas: ['O tempo de espera pode crescer mesmo com a entrega longe do limite.', 'A taxa final pode chegar a 80 pedidos por hora com o forno atual.', 'A fila anterior ao forno cresce em 20 pedidos por hora sem perdas.', 'Contratar entregadores remove a limitação de 50 pizzas por hora.'], corretas: [0, 2],
        porque: ['A espera cresce no gargalo anterior à entrega.', 'A produção não atravessa o forno a uma taxa superior a 50.', 'Entram 70 por hora e saem 50, sobrando 20 na fila.', 'A entrega já tem capacidade acima da produção.'] }),

    q(33, 'varias', 'casos', 'dificil', 'latencia', 'caminho-critico-tela-catalogo', entrevista('Exercício de feed e busca'),
      'A tela de catálogo consulta preço (150 ms) e foto (280 ms) em paralelo. Somente depois de ambas as respostas, a renderização leva 70 ms. Quais alterações isoladas reduzem a duração de 350 ms, considerando os mesmos tempos?',
      'O caminho crítico passa pela consulta de imagem e pela renderização. Acelerar apenas a consulta de preço deixa o máximo dos tempos paralelos inalterado.',
      { alternativas: ['Reduzir a consulta de preço de 150 para 80 ms.', 'Reduzir o tempo de renderização de 70 para 40 ms.', 'Executar primeiro a consulta de preço e depois a de foto.', 'Reduzir a consulta de foto de 280 para 180 ms.'], corretas: [1, 3],
        porque: ['A foto ainda determina quando começa a renderização.', 'A mesma espera por foto seguida de renderização menor economiza 30 ms.', 'Serializar duas operações que hoje se sobrepõem aumenta o tempo total.', 'O ramo mais demorado cai para 180 ms e reduz o caminho crítico.'] }),

    q(34, 'varias', 'casos', 'dificil', 'fila', 'fila-cadastro-email-atrasada', stm(67),
      'O cadastro retorna sucesso ao persistir o usuário e enfileirar o envio de e-mail. Em um evento de 20 minutos, entram 80 cadastros/s e o consumidor conclui 50 e-mails/s. A fila não perde trabalho. Quais conclusões são sustentadas?',
      'Separar a entrega do e-mail remove esse tempo do cadastro síncrono, mas não aumenta a capacidade do consumidor. Durante o evento, o saldo é de 30 novas mensagens pendentes por segundo.',
      { alternativas: ['O atraso do e-mail pode crescer com a latência de cadastro estável.', 'A fila absorve a rajada e aumenta por si só a capacidade do consumidor para 80/s.', 'O tamanho da fila aumenta em 600 mensagens durante todo o evento.', 'A diferença de taxas soma 36.000 mensagens pendentes até o fim do evento.'], corretas: [0, 3],
        porque: ['O consumidor fica atrasado mesmo com o produtor respondendo rápido.', 'Persistir o trabalho não faz o consumidor executar mais envios por segundo.', 'Seiscentas mensagens correspondem a apenas 20 segundos de acúmulo.', 'A taxa líquida de 30 mensagens/s atua por 1.200 segundos.'] }),

    q(35, 'varias', 'ideias', 'dificil', 'disponibilidade', 'redundancia-dominio-compartilhado', entrevista('Availability patterns'),
      'Duas réplicas de uma API são independentes para falhas de processo, mas usam a mesma subestação elétrica e o mesmo banco primário. Quais mudanças eliminam uma causa comum de parada completa identificada nesse cenário?',
      'Redundância só cobre as falhas que deixam uma alternativa utilizável. Em serviço com dependências obrigatórias, cópias precisam de caminhos de energia e de dados que possam operar sem o componente perdido.',
      { alternativas: ['Criar mais réplicas no mesmo circuito elétrico.', 'Distribuir instâncias entre domínios elétricos independentes.', 'Adicionar failover do banco para outra zona testando a promoção.', 'Aumentar o limite de conexões no mesmo banco primário.'], corretas: [1, 2],
        porque: ['No mesmo circuito, todas as cópias podem perder energia juntas.', 'Um domínio elétrico deixa de ser obrigatório para todas as cópias.', 'Um primário substituível reduz a dependência de uma única instância de dados.', 'Mais conexões não substituem o primário quando ele está indisponível.'] }),

    q(36, 'varias', 'conceitos', 'dificil', 'medicao', 'distinguir-sucesso-de-repeticoes', entrevista('Latency vs throughput'),
      'Uma API recebe 1.100 tentativas/s, mas o negócio contabiliza 800 pedidos/s únicos concluídos. O cliente tenta novamente quando o prazo expira. Quais medidas ajudam a explicar a diferença sem confundi-la com ganho de capacidade?',
      'O cliente pode gerar mais de uma tentativa para a mesma operação lógica. Acompanhar tentativas, novos identificadores e operações concluídas separadamente permite distinguir repetição, falha e vazão útil.',
      { alternativas: ['Medir novas operações por identificador lógico.', 'Dividir todo o tráfego por um número fixo de retentativas.', 'Comparar os prazos excedidos com a taxa de novas tentativas.', 'Usar o total de mensagens recebidas como total de operações concluídas.', 'Medir a distribuição de tentativas por identificador de operação.'], corretas: [0, 2, 4],
        porque: ['Um identificador por operação separa a demanda lógica dos envios repetidos.', 'O número de tentativas varia por operação e não pode ser presumido constante.', 'A correlação temporal ajuda a identificar o gatilho de repetição.', 'O total recebido inclui repetição e pode conter operações que falharam.', 'O agrupamento revela quantas vezes o cliente enviou o mesmo trabalho.'] }),

    q(37, 'vf', 'conceitos', 'facil', 'escalabilidade', 'orquestracao-nao-define-capacidade', stm(62),
      'Instalar um orquestrador aumenta automaticamente a capacidade do banco, mesmo se nenhuma configuração ou recurso do banco mudar.',
      'Orquestrar processos pode facilitar a criação e substituição de instâncias. A capacidade de uma dependência separada não se altera por instalar o orquestrador.',
      { alternativas: ['Verdadeiro', 'Falso'], correta: 1,
        porque: ['A afirmação atribui ao orquestrador uma alteração no banco que não aconteceu.', 'Sem mudar recursos ou demanda, a restrição do banco permanece.'] }),

    q(38, 'ordenar', 'animacao', 'media', 'requisicao', 'cliente-consulta-dado-em-ordem', curso('Uma requisição indo e voltando'),
      'Ordene o caminho da consulta de um código do cardápio quando o servidor só responde depois de ler o registro no banco.',
      'O servidor recebe a pergunta antes de saber qual registro ler. Ele precisa dos dados devolvidos pelo banco para construir a resposta que chegará ao cliente.',
      { itens: ['Cliente envia o código solicitado.', 'Servidor consulta o registro correspondente.', 'Banco devolve o registro.', 'Servidor responde ao cliente.'],
        porque: ['A requisição informa qual dado deve ser lido.', 'A leitura começa depois que a requisição é conhecida.', 'O banco devolve a informação necessária para montar a resposta.', 'A devolução ao cliente encerra o fluxo síncrono.'] }),

    q(39, 'ordenar', 'casos', 'dificil', 'gargalo', 'experimento-atribuicao-gargalo', entrevista('Performance vs scalability'),
      'Em uma investigação, cada etapa produz artefato para a seguinte: medição de referência, identificação do componente, alteração isolada e comparação sob a mesma carga. Ordene as ações do diagnóstico.',
      'A medição original precisa preceder a intervenção para que sirva de referência. Repetir a carga depois de alterar só o componente suspeito reduz a chance de atribuir a melhora à variável errada.',
      { itens: ['Registrar o cenário e medir a referência.', 'Apontar o recurso limitante nos dados registrados.', 'Alterar apenas a capacidade do recurso apontado.', 'Repetir o teste e comparar vazão e cauda.'],
        porque: ['A referência documenta o estado sem a intervenção.', 'A localização do recurso usa os dados da referência.', 'A intervenção isolada usa o diagnóstico e limita outras variáveis.', 'A última medição usa o sistema alterado e compara o resultado.'] }),

    q(40, 'associar', 'analogia', 'facil', 'requisicao', 'pizzaria-papeis-servico', curso('Pizzaria'),
      'Associe os papéis de uma pizzaria aos elementos de um sistema de pedidos.',
      'A analogia separa quem inicia a operação de quem a executa e de onde o histórico é guardado. Essa separação ajuda a descrever a trajetória de uma requisição.',
      { pares: [{ de: 'Pessoa que liga para pedir', para: 'Cliente' }, { de: 'Equipe que atende o pedido', para: 'Servidor' }, { de: 'Caderno que conserva pedidos concluídos', para: 'Banco de dados' }],
        distratores: ['Latência'], porque: ['O cliente inicia a operação.', 'O servidor executa a ação solicitada.', 'O banco guarda informação para consultas posteriores.'] }),

    q(41, 'associar', 'conceitos', 'dificil', 'medicao', 'sinais-entrada-vazao-ocupacao', entrevista('Latency vs throughput'),
      'Uma transportadora quer diagnosticar se um novo lote afetou a demanda, a conclusão ou a ocupação. Associe cada observação coletada à medida que ela de fato representa.',
      'Medidas de entrada e saída descrevem fluxos distintos quando existe fila. A ocupação é um estoque instantâneo e precisa ser observada separadamente das taxas.',
      { pares: [{ de: 'Primeiras tentativas aceitas por segundo', para: 'Taxa de entrada' }, { de: 'Entregas confirmadas por segundo', para: 'Vazão de saída' }, { de: 'Pedidos aceitos ainda pendentes naquele instante', para: 'Trabalho em andamento' }],
        distratores: ['Tempo médio por pedido'], porque: ['O contador registra chegadas, mesmo que ainda não tenham terminado.', 'O contador usa operações concluídas no intervalo.', 'A foto instantânea conta operações que continuam no sistema.'] }),

    q(42, 'associar', 'ideias', 'dificil', 'fila', 'wip-reacao-limite-fluxo', stm(53),
      'Um forno admite três pizzas por leva. A equipe quer que a fila expressa cresça de forma controlada e precisa distinguir políticas que agem em pontos diferentes. Associe cada ação ao seu efeito imediato.',
      'Limitar o número de itens iniciados controla o estoque de trabalho no recurso. Já bloquear novas chegadas e aumentar a capacidade agem, respectivamente, na entrada e na saída.',
      { pares: [{ de: 'Começar uma pizza apenas quando restar um espaço no forno', para: 'Limitar trabalho em andamento' }, { de: 'Suspender novos pedidos quando o balcão lotar', para: 'Limitar admissão na fila' }, { de: 'Usar também um segundo forno com a mesma receita', para: 'Elevar vazão potencial de produção' }],
        distratores: ['Reduzir o tempo de assar uma pizza individual'], porque: ['O acesso ao recurso é condicionado à capacidade livre.', 'A ação regula quais clientes entram na fila, antes de utilizarem o forno.', 'Mais unidades permitem realizar mais trabalho em paralelo.'] }),

    q(43, 'lacunas', 'animacao', 'media', 'requisicao', 'fluxo-estoque-para-cliente', curso('Uma requisição indo e voltando'),
      'Complete o trajeto do pedido que depende do estoque, do ponto de vista dos papéis na animação.',
      'O pedido inicia no cliente e a equipe do serviço o interpreta. O estoque participa como armazenamento consultado a partir do servidor.',
      { texto: 'O navegador faz o pedido ao {1}, que consulta o {2} para confirmar o saldo.',
        respostas: ['servidor', 'banco de dados'], banco: ['fila de entrega', 'banco de dados', 'servidor', 'cliente'],
        porque: ['O servidor é o alvo direto da requisição do navegador.', 'O estoque persistido fica no banco de dados.'] }),

    q(44, 'lacunas', 'conceitos', 'dificil', 'latencia', 'envio-banco-em-lote-rede', stm(66),
      'Numa leitura de catálogo, o banco gasta igualmente 4 ms para cada um dos 10 registros. Compare dez consultas em série com uma consulta em lote, sem mudança no plano de execução.',
      'O lote reduz de dez para uma as idas e voltas entre aplicação e banco. O tempo de processamento informado continua em 40 ms no banco, então a melhora vem de outro ponto do caminho.',
      { texto: 'A vantagem direta está em menos {1}. O trabalho de leitura no banco, medido pelo enunciado, {2}.',
        respostas: ['idas e voltas de rede', 'permanece em 40 ms'],
        banco: ['permanece em 40 ms', 'novos índices de leitura', 'cai para 4 ms', 'idas e voltas de rede'],
        porque: ['Uma chamada em lote utiliza uma única troca de rede.', 'O custo informado é dez vezes 4 ms nas duas opções.'] }),

    q(45, 'numerica', 'casos', 'dificil', 'capacidade', 'dimensionar-arquivos-com-replicacao', entrevista('Estimativa de guardanapo — exercícios de sistemas de arquivos'),
      'Um serviço recebe 600 imagens novas por minuto durante 3 horas. Cada imagem ocupa 2 MB, é guardada em três cópias e permanece disponível por todo o período. Quantos GB decimais de armazenamento são consumidos ao final? Use 1 GB igual a 1.000 MB.',
      'Há 108.000 imagens novas ao final das três horas. Três cópias de 2 MB cada consomem 648.000 MB, que equivalem a 648 GB decimais.',
      { resposta: 648, unidade: 'GB', tolerancia: 0,
        passos: [passo('Converter horas em minutos', 'multiplicacao', [3, 60]),
          passo('Contar imagens recebidas', 'multiplicacao', [600, { etapa: 1 }]),
          passo('Calcular volume de uma cópia', 'multiplicacao', [{ etapa: 2 }, 2]),
          passo('Incluir três cópias', 'multiplicacao', [{ etapa: 3 }, 3]),
          passo('Converter MB em GB decimais', 'divisao', [{ etapa: 4 }, 1000])] }),

    q(46, 'numerica', 'analogia', 'dificil', 'fila', 'fornos-rajada-e-drenagem', entrevista('Latency vs throughput'),
      'Uma pizzaria com 66 pizzas/h de capacidade recebe 114 pedidos/h durante a primeira hora. Depois recebe somente 42 pedidos/h e mantém os dois fornos ativos. Quantas horas, contadas depois da rajada, são necessárias para zerar a fila? Admita fluxo uniforme e fila inicial vazia.',
      'A primeira hora deixa 48 pedidos acumulados. Com a entrada normal, os dois fornos eliminam 24 pedidos pendentes por hora além de atender os novos, e esvaziam a fila em duas horas.',
      { resposta: 2, unidade: 'horas', tolerancia: 0,
        passos: [passo('Calcular a sobra de pedidos por hora na rajada', 'subtracao', [114, 66]),
          passo('Projetar o acúmulo por uma hora', 'multiplicacao', [{ etapa: 1 }, 1]),
          passo('Encontrar a capacidade livre após a rajada', 'subtracao', [66, 42]),
          passo('Dividir fila pela vazão disponível', 'divisao', [{ etapa: 2 }, { etapa: 3 }])] }),

    q(47, 'numerica', 'ideias', 'dificil', 'capacidade', 'frota-garantir-folga-falha-instancias', entrevista('Performance vs scalability'),
      'Uma aplicação precisa atender 1.080 req/s mesmo com duas instâncias fora do ar. Cada instância ativa suporta 300 req/s a plena utilização, mas a meta limita cada uma a 75% desse valor. Qual é o tamanho mínimo da frota?',
      'Com a folga exigida, cada instância pode assumir 225 req/s. São necessárias cinco ativas, além das duas cuja falha a arquitetura precisa tolerar.',
      { resposta: 7, unidade: 'instâncias', tolerancia: 0,
        passos: [passo('Aplicar a meta de utilização', 'multiplicacao', [300, 0.75]),
          passo('Dividir o pico pelo limite de uma instância', 'divisao', [1080, { etapa: 1 }]),
          passo('Arredondar instâncias ativas para cima', 'arredondar-cima', [{ etapa: 2 }]),
          passo('Incluir instâncias que podem falhar', 'soma', [{ etapa: 3 }, 2])] }),

    q(48, 'curta', 'animacao', 'facil', 'requisicao', 'persistencia-estoque-reinicio', curso('Uma requisição indo e voltando'),
      'Na animação de Fundamentos, qual componente guarda o registro do estoque para que ele possa ser consultado depois de reiniciar o servidor da aplicação?',
      'O banco de dados tem a responsabilidade de guardar os registros persistentes. O servidor de aplicação lê esses registros ao atender as requisições.',
      { aceitas: ['banco de dados', 'banco', 'base de dados', 'BD'] }),

    q(49, 'curta', 'conceitos', 'media', 'medicao', 'vazao-unidade-leituras-concluidas', entrevista('Latency vs throughput'),
      'Um relatório exibe 540 consultas concluídas por segundo em vez de quantos milissegundos cada consulta levou. Qual é o nome da métrica exibida?',
      'A medida expressa quantas consultas foram realmente concluídas por unidade de tempo. O tempo de uma consulta individual pertence à métrica de latência.',
      { aceitas: ['throughput', 'vazão', 'taxa de saída', 'taxa de processamento', 'QPS', 'consultas por segundo'] }),

    q(50, 'curta', 'ideias', 'dificil', 'particao', 'particao-preferencia-leitura-recente', entrevista('CAP theorem'),
      'Um serviço de agendamento bloqueia novas reservas na réplica isolada, que não consegue validar o dono de um horário. Entre as duas garantias que entram em conflito no CAP durante a partição, qual o serviço preserva para as reservas?',
      'A regra evita que a réplica isolada possa confirmar uma reserva concorrente, protegendo a visão única dos horários. Reservas feitas nessa região perdem disponibilidade enquanto persistir a falha de comunicação.',
      { aceitas: ['consistência', 'consistência forte', 'linearizabilidade'] })
  ];
});
