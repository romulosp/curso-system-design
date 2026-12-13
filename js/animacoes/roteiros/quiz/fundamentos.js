/* Quiz · fundamentos: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/fundamentos-q1', titulo: 'Latência: do pedido à resposta', nos: [n('c', 'Cliente', 16, 50), n('s', 'Servidor', 82, 50)],
      passos: [
        { legenda: 'O cliente faz o pedido: o relógio começa a contar.', ativos: ['c'], pacotes: [{ de: 'c', para: 's' }] },
        { legenda: 'O servidor processa o pedido.', ativos: ['s'], notas: { s: 'processando' } },
        { legenda: 'A resposta chega. O tempo entre pedir e receber é a latência, por exemplo 120 ms.', ativos: ['c'], notas: { c: '120 ms' }, pacotes: [{ de: 's', para: 'c' }] }
      ] },
    { id: 'quiz/fundamentos-q2', tipo: 'grafico', titulo: 'Throughput e latência são medidas diferentes', max: 500, unidade: '',
      passos: [
        { legenda: 'Latência: quanto tempo uma requisição leva.', barras: [b('Latência', 120, { destaque: true, texto: '120 ms' })] },
        { legenda: 'Throughput: quantas requisições são atendidas por segundo. É outra medida.', barras: [b('Latência', 120, { texto: '120 ms' }), b('Throughput', 400, { destaque: true, texto: '400 req/s' })] }
      ] },
    { id: 'quiz/fundamentos-q3', titulo: 'O forno é o gargalo da pizzaria', nos: [n('p', 'Pedidos: 200/h', 16, 50), n('f', 'Forno: 40/h', 50, 50), n('e', 'Entregas', 84, 50)],
      passos: [
        { legenda: 'Chegam 200 pedidos por hora.', ativos: ['p'], pacotes: [{ de: 'p', para: 'f' }] },
        { legenda: 'O forno só assa 40 por hora: os pedidos se acumulam na frente dele.', ativos: ['f'], notas: { f: 'fila de 160' } },
        { legenda: 'Saem 40 por hora. A parte mais lenta limita tudo: ela é o gargalo.', ativos: ['f', 'e'], notas: { e: '40/h' }, pacotes: [{ de: 'f', para: 'e' }] }
      ] },
    { id: 'quiz/fundamentos-q4', tipo: 'grafico', titulo: '99,9% de disponibilidade em horas', max: 88, unidade: 'h/ano',
      passos: [
        { legenda: 'O ano tem 8.760 horas (365 × 24). Com 99% de disponibilidade, fica fora 1% delas: 87,6 horas.', barras: [b('99%', 87.6)] },
        { legenda: 'Com 99,9%, o tempo fora é 0,1% do ano: cerca de 8,8 horas.', barras: [b('99%', 87.6), b('99,9%', 8.8, { destaque: true })] },
        { legenda: 'Cada "9" a mais divide o tempo fora por dez: 99,99% dá menos de 1 hora.', barras: [b('99%', 87.6), b('99,9%', 8.8, { destaque: true }), b('99,99%', 0.9)] }
      ] },
    { id: 'quiz/fundamentos-q7', titulo: 'Lei de Little: 200 × 0,05 = 10', nos: [n('c', 'Chegam 200/s', 16, 50), n('s', 'Servidor', 50, 50), n('f', 'Saem 200/s', 84, 50)],
      passos: [
        { legenda: 'Chegam 200 requisições por segundo.', ativos: ['c'], pacotes: [{ de: 'c', para: 's' }] },
        { legenda: 'Cada uma fica 50 ms (0,05 s) dentro do sistema.', ativos: ['s'], notas: { s: '50 ms cada' } },
        { legenda: 'Em média há 200 × 0,05 = 10 requisições em andamento ao mesmo tempo.', ativos: ['s'], notas: { s: '10 em andamento' }, pacotes: [{ de: 's', para: 'f' }] }
      ] },
    { id: 'quiz/fundamentos-q10', titulo: 'Primeiro perguntar, depois desenhar', nos: [n('p', 'Perguntar', 16, 50), n('e', 'Estimar', 50, 50), n('d', 'Desenhar', 84, 50)],
      passos: [
        { legenda: 'Pergunte o volume, o pico e o que pode dar errado.', ativos: ['p'], notas: { p: 'volume e pico' } },
        { legenda: 'Estime os números: requisições por segundo, espaço, conexões.', ativos: ['e'], notas: { e: 'req/s e GB' }, pacotes: [{ de: 'p', para: 'e' }] },
        { legenda: 'Só então desenhe e escolha as ferramentas que os números pedem.', ativos: ['d'], pacotes: [{ de: 'e', para: 'd' }] }
      ] }
  ]);
});
