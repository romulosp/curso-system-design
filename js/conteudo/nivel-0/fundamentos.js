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
      { termo: 'Disponibilidade', oQueE: 'Parte do tempo em que o sistema funciona. 99,9% quer dizer fora do ar 0,1% do tempo: 0,001 × 8.760 horas do ano (365 × 24) = cerca de 8,8 horas.', pizzaria: 'Dias do ano em que a pizzaria abre.' }
    ],
    ideias: [
      'Escalar é aguentar mais carga. Verticalmente, com uma máquina maior (um forno maior); horizontalmente, com mais máquinas (mais fornos).',
      'Trade-off é a troca que todo padrão exige: ganha-se em uma coisa e perde-se em outra. Não existe padrão sem custo.',
      'Teorema CAP: quando a rede entre servidores falha, o sistema precisa escolher entre responder sempre (disponibilidade) ou responder só com o dado certo (consistência). Um feed de rede social escolhe responder; um saldo bancário escolhe estar certo.'
    ],
    estudoDeCaso: {
      titulo: 'O número que evitou a obra errada',
      situacao: 'Um time ia dividir o banco em vários porque "o sistema vai crescer muito".',
      decisao: 'Antes, fizeram a conta: pico de 80 escritas por segundo e 30 GB por ano. Um banco costuma aceitar milhares de escritas por segundo e guardar centenas de GB.',
      resultado: 'Um banco com réplica atende com folga. A divisão foi adiada, com um número definido para rever a decisão.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Lei de Little (L = λ × W)',
          explicacao: 'O número médio de pedidos dentro do sistema (L) é a taxa de chegada (λ, pedidos por segundo) vezes o tempo que cada um fica lá (W, em segundos). Com 200 req/s e 50 ms de resposta (50 ÷ 1.000 = 0,05 s), há em média 200 × 0,05 = 10 requisições em andamento. Serve para dimensionar threads, conexões e filas.' },
        { nome: 'Utilização e fila (ρ = λ / μ)',
          explicacao: 'Utilização (ρ) é o que chega (λ) dividido pelo que o sistema consegue atender (μ): chegando 700 e cabendo 1.000, ρ = 0,7, ou 70%. Numa fila simples a espera cresce como ρ ÷ (1 − ρ), o ocupado dividido pelo livre: a 50% dá 0,5 ÷ 0,5 = 1 unidade; a 90%, 0,9 ÷ 0,1 = 9; a 99%, 0,99 ÷ 0,01 = 99. Por isso se planeja trabalhar com 60% a 70% no pico.' },
        { nome: 'Disponibilidade em série e em paralelo',
          explicacao: 'Em série (um depende do outro), as disponibilidades se multiplicam: 0,999 × 0,999 = 0,998, ou 99,8%. Em paralelo (um cobre o outro), só há queda se todos caírem: cada servidor de 99% falha 1% do tempo (0,01), os dois juntos 0,01 × 0,01 = 0,0001, então a disponibilidade é 1 − 0,0001 = 99,99%.' },
        { nome: 'Estimativa de guardanapo', explicacao: 'Comece pelos usuários, chegue às requisições por segundo no pico e ao volume guardado. Números redondos bastam para escolher o desenho.' },
        { nome: 'Lei de Amdahl', explicacao: 'O ganho de colocar mais máquinas é limitado pela parte que só roda uma de cada vez. Se ela é 10% do trabalho (0,1), mesmo que os outros 90% levassem tempo zero sobraria 0,1 do tempo, e o ganho máximo é 1 ÷ 0,1 = 10 vezes.' }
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
        { falha: 'Dependência em série demais: dez serviços de 99,9% em série dão só 99,0% juntos (0,999 multiplicado 10 vezes ≈ 0,990).', mitigacao: 'Reduzir a cadeia síncrona, usar redundância e respostas degradadas.' }
      ],
      capacidade: {
        enunciado: 'Uma loja tem 1 milhão de visitas por dia e espera 10 vezes isso no pico da Black Friday. Cada servidor atende ' +
          '500 req/s com folga. Quantos servidores?',
        dados: [
          { valor: '1 milhão de visitas por dia',
            origem: 'Vem do enunciado.' },
          { valor: '86.400 segundos',
            origem: 'É um dia inteiro: 24 horas × 60 minutos × 60 segundos. Dividir o total do dia por ele dá a média por segundo.' },
          { valor: 'pico diário = 5 vezes a média',
            origem: 'Premissa: as pessoas não acessam de forma uniforme, há horário de almoço e de noite. Costuma-se usar de 3 a 5 ' +
              'vezes; escolhemos 5 para não faltar. Num projeto real, esse número sai do seu histórico de acessos.' },
          { valor: 'Black Friday = 10 vezes',
            origem: 'Vem do enunciado.' },
          { valor: '10 requisições por visita',
            origem: 'Premissa: abrir a loja pede a página, as imagens, o carrinho e outras chamadas. Cada uma é uma requisição que ' +
              'o servidor precisa atender.' },
          { valor: '500 req/s por servidor',
            origem: 'Vem do enunciado. Na vida real, é medido com um teste de carga.' },
          { valor: '0,7 (trabalhar a 70%)',
            origem: 'É a utilização alvo: planejamos cada servidor ocupado em no máximo 70%. Os 30% que sobram absorvem um pico ' +
              'maior que o previsto ou a queda de um servidor. Perto de 100% a fila explode (veja "Utilização e fila").' }
        ],
        passos: [
          { objetivo: 'Quantas visitas por segundo num dia comum, em média',
            conta: '1.000.000 ÷ 86.400 ≈ 11,6 visitas/s',
            porque: 'Total do dia dividido pelos segundos do dia. Arredondamos para 12.' },
          { objetivo: 'Visitas por segundo no horário de pico de um dia comum',
            conta: '12 × 5 = 60 visitas/s',
            porque: 'A média esconde o horário cheio; por isso multiplicamos pelo fator de pico.' },
          { objetivo: 'Visitas por segundo no pico da Black Friday',
            conta: '60 × 10 = 600 visitas/s',
            porque: 'O enunciado diz que a Black Friday tem 10 vezes o pico normal.' },
          { objetivo: 'Requisições por segundo que chegam aos servidores',
            conta: '600 × 10 = 6.000 req/s',
            porque: 'Cada visita gera cerca de 10 requisições, e o servidor é medido em requisições.' },
          { objetivo: 'Servidores necessários se todos trabalhassem a 100%',
            conta: '6.000 ÷ 500 = 12 servidores',
            porque: 'É o mínimo absoluto, sem nenhuma sobra.' },
          { objetivo: 'Servidores para trabalhar a 70%',
            conta: '12 ÷ 0,7 ≈ 17,1 servidores',
            porque: 'Dividir por 0,7 aumenta a frota até cada um ficar em 70%. Não existe 0,1 servidor, então arredondamos para ' +
              'cima: 18.' }
        ],
        resultado: '18 servidores no pico da Black Friday. Num dia comum o pico é de 60 visitas/s, ou 600 req/s, e 2 servidores ' +
          'bastam. Esse salto é o motivo de existirem load balancer, autoscaling e pré-escalonamento (nível 1).'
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
