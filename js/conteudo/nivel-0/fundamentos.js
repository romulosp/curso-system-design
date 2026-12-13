/* Conteúdo do nível 0: conceitos básicos (fonte: Guia dos 10 padrões, nível 0). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'conceitos',
    id: 'fundamentos',
    nivel: 0,
    ordem: 1,
    titulo: 'Conceitos básicos: servidor, requisição, banco, latência',
    resumo: 'Oito palavras e três ideias que aparecem em todo o curso, explicadas com uma pizzaria.',
    analogia: 'Pense numa pizzaria: o cliente faz o pedido, o atendente recebe, a cozinha prepara e o estoque ' +
      'guarda os ingredientes. Quase todo sistema na internet funciona assim, só que com milhões de pedidos.',
    conceitos: [
      { termo: 'Cliente', oQueE: 'O app ou navegador que pede algo.', pizzaria: 'A pessoa que liga para pedir.' },
      { termo: 'Requisição', oQueE: 'Um pedido enviado pela internet (abrir uma página, curtir um post).', pizzaria: 'Um pedido de pizza.' },
      { termo: 'Servidor', oQueE: 'Computador que recebe requisições e devolve respostas.', pizzaria: 'O atendente e a cozinha.' },
      { termo: 'Banco de dados', oQueE: 'Onde os dados ficam guardados de forma permanente.', pizzaria: 'O estoque e o caderno de pedidos.' },
      { termo: 'Latência', oQueE: 'Tempo entre pedir e receber a resposta, em milissegundos (ms).', pizzaria: 'Tempo até a pizza chegar.' },
      { termo: 'Throughput', oQueE: 'Quantas requisições o sistema atende por segundo.', pizzaria: 'Quantas pizzas saem por hora.' },
      { termo: 'Gargalo', oQueE: 'A parte mais lenta, que limita o sistema todo.', pizzaria: 'Um único forno para 200 pedidos.' },
      { termo: 'Disponibilidade', oQueE: 'Percentual do tempo em que o sistema funciona; 99,9% = cerca de 8,8 horas fora do ar por ano.', pizzaria: 'Dias do ano em que a pizzaria abre.' }
    ],
    ideias: [
      'Escalar é aguentar mais carga. Verticalmente, com uma máquina maior (um forno maior); horizontalmente, com mais máquinas (mais fornos).',
      'Trade-off é a troca que todo padrão exige: ganha-se em uma coisa e perde-se em outra. Não existe padrão sem custo.',
      'Teorema CAP: quando a rede entre servidores falha, o sistema precisa escolher entre responder sempre (disponibilidade) ou responder só com o dado certo (consistência). Um feed de rede social escolhe responder; um saldo bancário escolhe estar certo.'
    ],
    estudoDeCaso: {
      titulo: 'O número que evitou a obra errada',
      situacao: 'Um time ia dividir o banco em vários porque "o sistema vai crescer muito".',
      decisao: 'Antes, fizeram a conta: pico de 80 escritas por segundo e 30 GB por ano.',
      resultado: 'Um banco com réplica atende com folga. A divisão foi adiada, com um número definido para rever a decisão.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Lei de Little (L = λ × W)',
          explicacao: 'O número médio de pedidos dentro do sistema (L) é a taxa de chegada (λ) vezes o tempo médio que cada um fica lá (W). ' +
            'Com 200 req/s e 50 ms de resposta, há em média 200 × 0,05 = 10 requisições em andamento. Serve para dimensionar threads, conexões e filas.' },
        { nome: 'Utilização e fila (ρ = λ / μ)',
          explicacao: 'Utilização é chegada dividida pela capacidade de atendimento. Numa fila simples, o tempo de espera cresce como ρ / (1 − ρ): ' +
            'a 50% de uso a espera é 1 unidade; a 90%, 9; a 99%, 99. Por isso sistemas saudáveis trabalham com folga, perto de 60% a 70% no pico.' },
        { nome: 'Disponibilidade em série e em paralelo',
          explicacao: 'Componentes em série multiplicam disponibilidades: 99,9% × 99,9% = 99,8%. Em paralelo (redundância), a chance de todos falharem ' +
            'se multiplica: dois servidores de 99% juntos dão 1 − 0,01² = 99,99%.' },
        { nome: 'Estimativa de guardanapo', explicacao: 'Comece pelos usuários, chegue às requisições por segundo no pico e ao volume guardado. Números redondos bastam para escolher o desenho.' },
        { nome: 'Lei de Amdahl', explicacao: 'O ganho de colocar mais máquinas é limitado pela parte que só roda uma de cada vez. Com 10% em série, o ganho nunca passa de 10 vezes.' }
      ],
      metricas: [
        { nome: 'Percentis de latência (p50, p95, p99)', explicacao: 'p99 = 300 ms significa que 1 em cada 100 requisições demora mais que 300 ms. Média esconde a cauda; decisões usam p95 e p99.' },
        { nome: 'Throughput (req/s ou QPS)', explicacao: 'Quanto o sistema entrega por segundo. Compare sempre com a capacidade medida, não com a teórica.' },
        { nome: 'Taxa de erro', explicacao: 'Percentual de respostas com falha (HTTP 5xx, timeouts). Um SLO comum é menos de 0,1% de erro no mês.' },
        { nome: 'Saturação', explicacao: 'Quão perto do limite está cada recurso: CPU, memória, conexões do banco, tamanho da fila. É o aviso antes da queda.' },
        { nome: 'Concorrência (pedidos em andamento)', explicacao: 'Quantos pedidos estão dentro do sistema ao mesmo tempo. Ela dimensiona threads, conexões e memória.' },
        { nome: 'Custo por mil pedidos', explicacao: 'Quanto a infraestrutura custa dividido pelo que ela atende. Mostra se o crescimento está ficando mais caro ou mais barato.' }
      ],
      modosDeFalha: [
        { falha: 'Gargalo único: um banco ou serviço sem folga derruba tudo que depende dele.', mitigacao: 'Medir saturação de cada componente e escalar o gargalo, não o que é fácil de escalar.' },
        { falha: 'Fila que cresce sem parar quando a chegada passa da capacidade (ρ ≥ 1).', mitigacao: 'Limitar entrada (rate limiting), aumentar capacidade ou descartar trabalho de baixa prioridade.' },
        { falha: 'Dependência em série demais: dez serviços de 99,9% em série dão só 99,0% juntos.', mitigacao: 'Reduzir a cadeia síncrona, usar redundância e respostas degradadas.' }
      ],
      capacidade: {
        enunciado: 'Uma loja tem 1 milhão de visitas por dia e espera 10 vezes isso no pico da Black Friday. Cada servidor atende 500 req/s com folga. Quantos servidores?',
        passos: [
          'Média diária: 1.000.000 ÷ 86.400 s ≈ 12 req/s.',
          'O tráfego real não é uniforme: um pico diário costuma ser 3 a 5 vezes a média. Usando 5: 12 × 5 = 60 req/s.',
          'Black Friday: 10 vezes o pico normal = 600 req/s; cada visita gera em média 10 requisições (página, imagens via API, carrinho): 6.000 req/s.',
          'Servidores: 6.000 ÷ 500 = 12. Com margem de 30% para falhas e picos: 12 ÷ 0,7 ≈ 18 servidores.'
        ],
        resultado: 'Cerca de 18 servidores no pico, contra 1 ou 2 num dia comum. Esse salto é o motivo de existirem load balancer, autoscaling e pré-escalonamento (nível 1).'
      }
    },
    errosEntrevista: [
      'Falar de tecnologias (Kafka, Redis) antes de perguntar o volume, o pico e o que pode dar errado.',
      'Usar média de latência em vez de percentis, escondendo os usuários mais lentos.',
      'Tratar o teorema CAP como escolha permanente: a escolha só vale durante uma partição de rede, e pode ser diferente para cada dado.',
      'Esquecer de estimar números (req/s, GB, conexões) antes de desenhar a arquitetura.'
    ],
    laboratorio: null,
    questoes: ['fundamentos-q1', 'fundamentos-q2', 'fundamentos-q3', 'fundamentos-q4', 'fundamentos-q5',
      'fundamentos-q6', 'fundamentos-q7', 'fundamentos-q8', 'fundamentos-q9', 'fundamentos-q10', 'fundamentos-q11', 'fundamentos-q12', 'fundamentos-q13', 'fundamentos-q14', 'fundamentos-q15']
  };
});
