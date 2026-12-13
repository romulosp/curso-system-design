/* Nível 7 · busca-processamento: animações dos algoritmos e métricas. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'busca-processamento/';
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Índice invertido',
      nos: [n('q', 'Busca', 14, 50), n('i', 'Índice', 50, 50), n('d', 'Produtos', 86, 50)],
      passos: [
        { legenda: 'A pessoa busca "tênis corrida".', ativos: ['q'], pacotes: [{ de: 'q', para: 'i' }] },
        { legenda: '"tênis" aparece nos produtos 3, 7 e 9.', ativos: ['i'], notas: { i: '3, 7, 9' } },
        { legenda: '"corrida" aparece nos produtos 7, 9 e 12.', ativos: ['i'], notas: { i: '7, 9, 12' } },
        { legenda: 'A interseção é 7 e 9, buscados e devolvidos.', ativos: ['d'], notas: { d: '7 e 9' }, pacotes: [{ de: 'i', para: 'd' }] }
      ] },
    { id: P + 'alg-1', titulo: 'Partições e espalhar e juntar',
      nos: [n('c', 'Coordenador', 20, 50), n('a', 'Parte 1', 80, 18), n('b', 'Parte 2', 80, 50), n('d', 'Parte 3', 80, 82)],
      passos: [
        { legenda: 'O coordenador envia a consulta a todas as partes.', ativos: ['c'], pacotes: [{ de: 'c', para: 'a' }, { de: 'c', para: 'b' }, { de: 'c', para: 'd' }] },
        { legenda: 'Cada parte devolve os seus 10 melhores.', ativos: ['a', 'b', 'd'], pacotes: [{ de: 'a', para: 'c' }, { de: 'b', para: 'c' }, { de: 'd', para: 'c' }] },
        { legenda: 'O coordenador junta e ordena os 30, e devolve 10.', ativos: ['c'], notas: { c: 'top 10' } }
      ] },
    { id: P + 'alg-2', titulo: 'Mapear e reduzir',
      nos: [n('e', 'Vendas', 14, 50), n('m1', 'Mapa 1', 50, 18), n('m2', 'Mapa 2', 50, 82), n('r', 'Redução', 86, 50)],
      passos: [
        { legenda: 'Os registros do dia são divididos em blocos.', ativos: ['m1', 'm2'], pacotes: [{ de: 'e', para: 'm1' }, { de: 'e', para: 'm2' }] },
        { legenda: 'Cada mapa emite pares "loja, valor".', ativos: ['m1', 'm2'], notas: { m1: 'A:10', m2: 'A:5' } },
        { legenda: 'Os pares da mesma loja vão para a mesma redução.', ativos: ['r'], pacotes: [{ de: 'm1', para: 'r' }, { de: 'm2', para: 'r' }] },
        { legenda: 'A redução soma e grava o total.', ativos: ['r'], notas: { r: 'A:15' } }
      ] },
    { id: P + 'alg-3', tipo: 'grafico', titulo: 'Janelas e marca d\'água no fluxo', max: 100, unidade: 'compras',
      passos: [
        { legenda: 'Janela das 10h00 às 10h01: chegam as primeiras compras.',
          barras: [b('10h00', 40, { destaque: true }), b('10h01', 0, { texto: 'aberta' })] },
        { legenda: 'Um evento das 10h00 chega atrasado, dentro da tolerância: entra na janela certa.',
          barras: [b('10h00', 41, { destaque: true }), b('10h01', 20)] },
        { legenda: 'A marca d\'água passa: a janela fecha e o total é publicado.',
          barras: [b('10h00', 41, { texto: 'fechada' }), b('10h01', 55, { destaque: true })] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Latência de busca (p99)', max: 500, unidade: 'ms',
      passos: [
        { legenda: '5 partes: p99 de 80 ms.',
          barras: [b('5 partes', 80, { destaque: true })] },
        { legenda: '200 partes: uma lenta basta para atrasar, e o p99 sobe.',
          barras: [b('5 partes', 80), b('200 partes', 450, { alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Atraso de indexação', max: 120, unidade: 'segundos',
      passos: [
        { legenda: 'Normal: aparece em 2 segundos.',
          barras: [b('Atraso', 2, { destaque: true })] },
        { legenda: 'Numa carga em massa, a fila de indexação cresce.',
          barras: [b('Atraso', 120, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Vazão do processamento', max: 2000, unidade: 'eventos/s',
      passos: [
        { legenda: 'Chegam 1.000 e o processamento aguenta 1.500: há folga.',
          barras: [b('Chegada', 1000), b('Capacidade', 1500, { destaque: true })] },
        { legenda: 'No pico chegam 2.000: o atraso cresce 500 por segundo.',
          barras: [b('Chegada', 2000, { alerta: true }), b('Capacidade', 1500)] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Tempo do lote e janela disponível', max: 8, unidade: 'horas',
      passos: [
        { legenda: 'A janela da madrugada é de 6 horas e o lote leva 2.',
          barras: [b('Janela', 6), b('Lote', 2, { destaque: true })] },
        { legenda: 'Com o crescimento leva 7 horas: estoura a janela.',
          barras: [b('Janela', 6), b('Lote', 7, { alerta: true })] }
      ] }
  ]);
});
