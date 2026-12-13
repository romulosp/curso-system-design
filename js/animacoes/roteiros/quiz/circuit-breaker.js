/* Quiz · circuit-breaker: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/circuit-breaker-q2', titulo: 'Há coisas sem resposta substituta', nos: [n('c', 'Checkout', 16, 50), n('r', 'Recomendações', 80, 18), n('p', 'Pagamento', 80, 82)],
      passos: [
        { legenda: 'Recomendações caem: dá para mostrar os mais vendidos.', caidos: ['r'], ativos: ['c'], notas: { c: 'mais vendidos' } },
        { legenda: 'O pagamento cai: não dá para inventar um "pago".', caidos: ['p'], ativos: ['c'], notas: { c: 'sem substituto' }, pacotes: [{ de: 'c', para: 'p' }] },
        { legenda: 'O certo é avisar o erro ou tentar depois. Nem todo serviço tem fallback.', caidos: ['p'], ativos: ['c'], notas: { c: 'avisa o erro' } }
      ] },
    { id: 'quiz/circuit-breaker-q3', titulo: 'Recomendações fora, loja no ar', nos: [n('u', 'Cliente', 14, 50), n('s', 'Loja', 46, 50), n('r', 'Recomendações', 82, 18), n('m', 'Mais vendidos', 82, 82)],
      passos: [
        { legenda: 'O serviço de recomendações cai.', caidos: ['r'], pacotes: [{ de: 'u', para: 's' }] },
        { legenda: 'O disjuntor abre e a loja para de chamar quem não responde.', caidos: ['r'], ativos: ['s'], notas: { s: 'disjuntor aberto' } },
        { legenda: 'A página mostra "mais vendidos" e a venda continua.', caidos: ['r'], ativos: ['m', 'u'], pacotes: [{ de: 'm', para: 's' }, { de: 's', para: 'u' }] }
      ] },
    { id: 'quiz/circuit-breaker-q5', tipo: 'grafico', titulo: '1.000 req/s × 2 s = 2.000 threads', max: 2000, unidade: 'threads',
      passos: [
        { legenda: 'O pool tem 500 threads. Chegam 1.000 requisições por segundo.', barras: [b('Pool', 500), b('Ocupadas', 100, { destaque: true })] },
        { legenda: 'Cada uma espera 2 s pelo serviço lento: em 0,5 s o pool já esgotou.', barras: [b('Pool', 500), b('Ocupadas', 500, { alerta: true })] },
        { legenda: 'Seriam precisas 2.000 threads. O checkout para de responder.', barras: [b('Pool', 500), b('Necessárias', 2000, { alerta: true })] }
      ] }
  ]);
});
