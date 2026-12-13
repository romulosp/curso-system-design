/* Nível 0 · animações embaixo de cada bloco: três ideias, algoritmos e métricas (Change 14). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (motor) {
  'use strict';
  var n = motor.no;
  var P = 'fundamentos/';
  function b(rotulo, valor, extra) { var x = { rotulo: rotulo, valor: valor }; for (var k in extra) { x[k] = extra[k]; } return x; }
  return motor.registrarTodos([
    { id: P + 'ideia-0', titulo: 'Escalar na vertical e na horizontal',
      nos: [{ id: 'pedidos', rotulo: 'Pedidos', x: 14, y: 50 }, { id: 'f1', rotulo: 'Forno', x: 60, y: 50 },
        { id: 'f2', rotulo: 'Forno 2', x: 85, y: 22 }, { id: 'f3', rotulo: 'Forno 3', x: 85, y: 78 }],
      passos: [
        { legenda: 'Um forno atende os pedidos de uma pizzaria pequena.', ocultos: ['f2', 'f3'], pacotes: [{ de: 'pedidos', para: 'f1' }] },
        { legenda: 'Escala vertical: troca por um forno maior. Simples, mas tem limite e é um ponto único de falha.', ocultos: ['f2', 'f3'],
          ativos: ['f1'], notas: { f1: 'maior' }, pacotes: [{ de: 'pedidos', para: 'f1' }] },
        { legenda: 'Escala horizontal: mais fornos iguais lado a lado. Cresce quase sem limite e um forno quebrado não para a pizzaria.',
          ativos: ['f1', 'f2', 'f3'], pacotes: [{ de: 'pedidos', para: 'f1' }, { de: 'pedidos', para: 'f2' }, { de: 'pedidos', para: 'f3' }] }
      ] },
    { id: P + 'ideia-1', tipo: 'grafico', titulo: 'Todo padrão é uma troca', max: 10,
      passos: [
        { legenda: 'Antes de um cache: leitura lenta, mas o dado está sempre atualizado.', barras: [b('Velocidade', 3), b('Dado atualizado', 10, { destaque: true })] },
        { legenda: 'Com cache: a leitura fica muito mais rápida, e o dado pode estar alguns segundos velho. Ganha-se de um lado, perde-se do outro.',
          barras: [b('Velocidade', 9, { destaque: true }), b('Dado atualizado', 6, { alerta: true })] }
      ].map(function (p) { p.barras.forEach(function (x) { x.texto = x.valor + ' de 10'; }); return p; }) },
    { id: P + 'ideia-2', titulo: 'Teorema CAP na prática',
      nos: [{ id: 'u', rotulo: 'Usuário', x: 14, y: 50 }, { id: 'a', rotulo: 'Servidor A', x: 55, y: 22 }, { id: 'b', rotulo: 'Servidor B', x: 55, y: 78 },
        { id: 'rede', rotulo: 'Rede entre A e B', x: 86, y: 50 }],
      passos: [
        { legenda: 'Dois servidores guardam cópias do mesmo dado e conversam pela rede.', ativos: ['a', 'b', 'rede'], pacotes: [{ de: 'a', para: 'b' }] },
        { legenda: 'A rede entre eles cai (uma partição). B não sabe se A recebeu alguma mudança.', caidos: ['rede'] },
        { legenda: 'Feed de rede social escolhe disponibilidade: B responde com o que tem, mesmo que fique um pouco desatualizado.',
          caidos: ['rede'], ativos: ['b', 'u'], notas: { b: 'responde' }, pacotes: [{ de: 'b', para: 'u' }] },
        { legenda: 'Saldo bancário escolhe consistência: B recusa responder até ter certeza do valor certo.', caidos: ['rede'],
          ativos: ['b'], notas: { b: 'aguarde' } }
      ] },
    { id: P + 'alg-0', titulo: 'Lei de Little: L = λ × W',
      nos: [{ id: 'entrada', rotulo: 'Chegam 200 req/s', x: 14, y: 50 }, { id: 'sistema', rotulo: 'Sistema', x: 52, y: 50 },
        { id: 'saida', rotulo: 'Respostas', x: 88, y: 50 }],
      passos: [
        { legenda: 'Chegam 200 requisições por segundo (λ = 200).', ativos: ['entrada'], pacotes: [{ de: 'entrada', para: 'sistema' }] },
        { legenda: 'Cada uma fica 50 ms dentro do sistema (W = 0,05 s).', ativos: ['sistema'], notas: { sistema: '50 ms cada' } },
        { legenda: 'Logo, há em média L = 200 × 0,05 = 10 requisições em andamento ao mesmo tempo.', ativos: ['sistema'],
          notas: { sistema: '10 em andamento' }, pacotes: [{ de: 'sistema', para: 'saida' }] },
        { legenda: 'Se a resposta piora para 500 ms, passam a ser 100 em andamento: é por isso que threads e conexões acabam.',
          caidos: [], ativos: ['sistema'], notas: { sistema: '100 em andamento' } }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'A espera explode perto de 100% de uso', max: 100, unidade: 'un.',
      passos: [
        { legenda: 'A 50% de uso, a espera na fila vale 1 unidade.', barras: [b('50%', 1, { destaque: true })] },
        { legenda: 'A 90%, ρ / (1 − ρ) = 9: nove vezes mais espera.', barras: [b('50%', 1), b('90%', 9, { destaque: true })] },
        { legenda: 'A 99%, a espera vai a 99. Por isso sistemas saudáveis trabalham perto de 60% a 70% no pico.',
          barras: [b('50%', 1), b('90%', 9), b('99%', 99, { alerta: true })] }
      ] },
    { id: P + 'alg-2', tipo: 'grafico', titulo: 'Disponibilidade em série e em paralelo', max: 100, unidade: '%',
      passos: [
        { legenda: 'Uma peça sozinha com 99,9% de disponibilidade.', barras: [b('Uma peça', 99.9, { destaque: true })] },
        { legenda: 'Duas peças em série: as duas precisam funcionar. 99,9% × 99,9% = 99,8%, um pouco pior.',
          barras: [b('Uma peça', 99.9), b('Em série', 99.8, { alerta: true })] },
        { legenda: 'Duas peças de 99% em paralelo: basta uma funcionar. 1 − 0,01² = 99,99%, bem melhor.',
          barras: [b('Uma peça', 99.9), b('Em série', 99.8), b('Em paralelo', 99.99, { destaque: true })] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Percentis: a média esconde os mais lentos', max: 320, unidade: 'ms',
      passos: [
        { legenda: 'A média das respostas é 60 ms. Parece ótimo.', barras: [b('Média', 60, { destaque: true })] },
        { legenda: 'p50 = 40 ms: metade das pessoas espera menos que isso.', barras: [b('Média', 60), b('p50', 40, { destaque: true })] },
        { legenda: 'p95 = 120 ms: 5 em cada 100 esperam mais.', barras: [b('Média', 60), b('p50', 40), b('p95', 120, { destaque: true })] },
        { legenda: 'p99 = 300 ms: 1 em cada 100 espera cinco vezes a média. Decisões usam p95 e p99.',
          barras: [b('Média', 60), b('p50', 40), b('p95', 120), b('p99', 300, { alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Throughput contra a capacidade medida', max: 1200, unidade: 'req/s',
      passos: [
        { legenda: 'O sistema entrega 400 req/s; a capacidade medida em teste é 1.000.', barras: [b('Entregue', 400, { destaque: true }), b('Capacidade', 1000)] },
        { legenda: 'No pico, entrega 900 req/s: perto do limite medido, hora de escalar.', barras: [b('Entregue', 900, { destaque: true }), b('Capacidade', 1000)] },
        { legenda: 'A capacidade "teórica" de 1.200 nunca foi medida: não confie nela.',
          barras: [b('Entregue', 900), b('Capacidade', 1000), b('Teórica', 1200, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Taxa de erro contra o SLO', max: 1, unidade: '%',
      passos: [
        { legenda: 'Meta (SLO): menos de 0,1% de respostas com erro no mês.', barras: [b('SLO', 0.1), b('Hoje', 0.05, { destaque: true })] },
        { legenda: 'Um deploy com problema faz os erros 5xx e timeouts subirem para 0,8%: bem acima da meta.',
          barras: [b('SLO', 0.1), b('Hoje', 0.8, { alerta: true })] },
        { legenda: 'Depois de desfazer o deploy, a taxa volta para baixo da meta.', barras: [b('SLO', 0.1), b('Hoje', 0.04, { destaque: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Saturação: o aviso antes da queda', max: 100, unidade: '%',
      passos: [
        { legenda: 'Dia normal: CPU, conexões do banco e fila com folga.', barras: [b('CPU', 45), b('Conexões', 40), b('Fila', 10)] },
        { legenda: 'O tráfego sobe: as conexões do banco chegam a 85%.', barras: [b('CPU', 60), b('Conexões', 85, { destaque: true }), b('Fila', 35)] },
        { legenda: 'As conexões chegam a 100% e a fila cresce. A saturação avisou antes; agora os erros começam.',
          barras: [b('CPU', 65), b('Conexões', 100, { alerta: true }), b('Fila', 90, { alerta: true })] }
      ] },
    { id: 'fundamentos/alg-3', titulo: 'Estimativa de guardanapo',
      nos: [n('u', 'Usuários', 14, 50), n('r', 'Pedidos por segundo', 50, 50), n('d', 'Dados por ano', 86, 50)],
      passos: [
        { legenda: '1 milhão de pessoas usam por dia, com 10 pedidos cada.', ativos: ['u'], notas: { u: '1 milhão' } },
        { legenda: '10 milhões ÷ 86.400 (os segundos de um dia) = cerca de 115 pedidos por segundo; no pico, 3 vezes mais.', ativos: ['r'], notas: { r: 'pico 350/s' }, pacotes: [{ de: 'u', para: 'r' }] },
        { legenda: 'Se 1 em 10 grava 1 KB, são cerca de 365 GB por ano.', ativos: ['d'], notas: { d: '365 GB' }, pacotes: [{ de: 'r', para: 'd' }] }
      ] },
    { id: 'fundamentos/alg-4', tipo: 'grafico', titulo: 'Lei de Amdahl', max: 10, unidade: 'vezes mais rápido',
      passos: [
        { legenda: '10% do trabalho é em série. Com 2 máquinas, ganho de 1,8.',
          barras: [b('2 máquinas', 1.8, { destaque: true })] },
        { legenda: 'Com 10 máquinas, ganho de 5,3.',
          barras: [b('2 máquinas', 1.8), b('10 máquinas', 5.3, { destaque: true })] },
        { legenda: 'Com 1.000 máquinas, só 9,9: a parte em série manda.',
          barras: [b('2 máquinas', 1.8), b('10 máquinas', 5.3), b('1000 máquinas', 9.9, { alerta: true })] }
      ] },
    { id: 'fundamentos/met-4', tipo: 'grafico', titulo: 'Concorrência (pedidos em andamento)', max: 1000, unidade: 'pedidos em andamento',
      passos: [
        { legenda: '200 pedidos por segundo que levam 50 ms: 10 em andamento.',
          barras: [b('Em andamento', 10, { destaque: true })] },
        { legenda: 'Se o banco fica lento e cada um leva 2 s: 400 em andamento.',
          barras: [b('Em andamento', 400, { alerta: true })] },
        { legenda: 'Com um limite de 100 conexões, os outros ficam na fila.',
          barras: [b('Em andamento', 400), b('Limite', 100)] }
      ] },
    { id: 'fundamentos/met-5', tipo: 'grafico', titulo: 'Custo por mil pedidos', max: 100, unidade: 'custo relativo',
      passos: [
        { legenda: 'Máquinas quase paradas: cada pedido sai caro.',
          barras: [b('Ocioso', 100, { alerta: true })] },
        { legenda: 'Com capacidade ajustada à demanda, o custo por pedido cai.',
          barras: [b('Ocioso', 100), b('Ajustado', 40, { destaque: true })] }
      ] }
  ]);
});
