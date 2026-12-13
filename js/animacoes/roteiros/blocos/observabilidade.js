/* Nível 6 · observabilidade: animações dos algoritmos e métricas. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'observabilidade/';
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Os quatro sinais dourados',
      nos: [n('u', 'Usuários', 14, 50), n('s', 'Serviço', 50, 50), n('p', 'Painel', 86, 50)],
      passos: [
        { legenda: 'Os pedidos chegam: isso é o tráfego.', ativos: ['s'], pacotes: [{ de: 'u', para: 's' }] },
        { legenda: 'O tempo de resposta é a latência, e as respostas com falha são os erros.', ativos: ['s'], notas: { s: '300 ms, 2% de erro' }, pacotes: [{ de: 's', para: 'u' }] },
        { legenda: 'A saturação diz quanto falta para encher: CPU, memória, conexões.', ativos: ['s'], notas: { s: 'conexões 95%' } },
        { legenda: 'Os quatro números vão para o painel do serviço.', ativos: ['p'], pacotes: [{ de: 's', para: 'p' }] }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'Alerta por consumo do orçamento de erro', max: 100, unidade: '% do orçamento',
      passos: [
        { legenda: 'O mês começa com 100% do orçamento de erro.',
          barras: [b('Saldo', 100, { destaque: true })] },
        { legenda: 'Erro normal: em uma semana foram gastos 20%. Nenhum alerta.',
          barras: [b('Saldo', 80, { destaque: true })] },
        { legenda: 'Um deploy ruim consome 30% em uma hora: o alerta dispara na hora.',
          barras: [b('Saldo', 50, { alerta: true })] },
        { legenda: 'Sem saldo, o time para de publicar novidades e cuida da estabilidade.',
          barras: [b('Saldo', 0, { texto: '0%', alerta: true })] }
      ] },
    { id: P + 'alg-2', titulo: 'Rastreamento distribuído',
      nos: [n('g', 'Gateway', 14, 50), n('p', 'Pedidos', 40, 18), n('a', 'Antifraude', 66, 82), n('b', 'Banco', 86, 18)],
      passos: [
        { legenda: 'O pedido entra e ganha o trace ID "7f3".', ativos: ['g'], notas: { g: 'id 7f3' } },
        { legenda: 'O gateway repassa o mesmo ID ao serviço de pedidos.', ativos: ['p'], notas: { p: '20 ms' }, pacotes: [{ de: 'g', para: 'p' }] },
        { legenda: 'Pedidos consulta o banco e o antifraude.', ativos: ['b', 'a'], notas: { b: '15 ms', a: '2.400 ms' }, pacotes: [{ de: 'p', para: 'b' }, { de: 'p', para: 'a' }] },
        { legenda: 'O trace mostra o culpado: o antifraude.', ativos: ['a'], notas: { a: '2.400 ms ⚠' } }
      ] },
    { id: P + 'alg-3', titulo: 'Logs estruturados e amostragem',
      nos: [n('s', 'Serviço', 14, 50), n('a', 'Amostrador', 50, 50), n('e', 'Armazenamento', 86, 50)],
      passos: [
        { legenda: 'O serviço emite 1.000 registros por segundo: 990 de sucesso e 10 de erro.', ativos: ['s'], pacotes: [{ de: 's', para: 'a' }] },
        { legenda: 'Todos os 10 erros são guardados.', ativos: ['a', 'e'], notas: { a: 'erros: 100%' }, pacotes: [{ de: 'a', para: 'e' }] },
        { legenda: 'Dos sucessos, só 1 em cada 100 é guardado.', ativos: ['a'], notas: { a: 'sucessos: 1%' }, pacotes: [{ de: 'a', para: 'e' }] },
        { legenda: 'Guarda-se cerca de 20 por segundo, sem perder nenhum erro.', ativos: ['e'], notas: { e: '20/s' } }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Disponibilidade e latência (SLI)', max: 1000, unidade: 'pedidos',
      passos: [
        { legenda: 'De 1.000 pedidos, 998 respondem sem erro.',
          barras: [b('Total', 1000), b('Sem erro', 998, { destaque: true })] },
        { legenda: 'Desses, 990 respondem em menos de 300 ms. O SLI é 99,0%.',
          barras: [b('Total', 1000), b('Bons', 990, { texto: '99,0%', destaque: true })] },
        { legenda: 'A meta é 99,9%: faltam bons pedidos, e o orçamento está estourado.',
          barras: [b('Meta', 999), b('Bons', 990, { texto: '99,0%', alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Percentis p95 e p99', max: 2500, unidade: 'ms',
      passos: [
        { legenda: 'A média é 120 ms e parece ótima.',
          barras: [b('Média', 120, { destaque: true })] },
        { legenda: 'O p95 já mostra 600 ms.',
          barras: [b('Média', 120), b('p95', 600, { destaque: true })] },
        { legenda: 'O p99 é 2.400 ms: 1 em cada 100 pedidos espera mais de 2 segundos.',
          barras: [b('Média', 120), b('p95', 600), b('p99', 2400, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Taxa de queima do orçamento', max: 30, unidade: 'dias até acabar',
      passos: [
        { legenda: 'Taxa 1: o orçamento dura os 30 dias.',
          barras: [b('Dias', 30, { destaque: true })] },
        { legenda: 'Taxa 2: dura 15 dias.',
          barras: [b('Dias', 15, { destaque: true })] },
        { legenda: 'Taxa 10: acaba em 30 ÷ 10 = 3 dias. É caso de acordar alguém.',
          barras: [b('Dias', 3, { alerta: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Tempo para detectar e para recuperar', max: 60, unidade: 'minutos',
      passos: [
        { legenda: 'Sem bons alertas: 40 minutos para perceber e 20 para corrigir.',
          barras: [b('Detectar', 40, { alerta: true }), b('Recuperar', 20)] },
        { legenda: 'Com alerta no SLO: 3 minutos para perceber.',
          barras: [b('Detectar', 3, { destaque: true }), b('Recuperar', 20)] },
        { legenda: 'Com trace para achar a causa: 8 minutos para corrigir.',
          barras: [b('Detectar', 3, { destaque: true }), b('Recuperar', 8, { destaque: true })] }
      ] }
  ]);
});
