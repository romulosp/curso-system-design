/* Quiz · rate-limiting: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/rate-limiting-q1', tipo: 'grafico', titulo: 'A carga nunca passa da capacidade', max: 3000, unidade: 'req/s',
      passos: [
        { legenda: 'O sistema aguenta 1.000 requisições por segundo.', barras: [b('Capacidade', 1000), b('Chegando', 800, { destaque: true })] },
        { legenda: 'Num pico chegam 3.000: sem limite, o sistema cai.', barras: [b('Capacidade', 1000), b('Chegando', 3000, { alerta: true })] },
        { legenda: 'Com rate limiting e sala de espera, só 1.000 entram; o resto espera.', barras: [b('Capacidade', 1000), b('Entram', 1000, { destaque: true }), b('Esperam', 2000)] }
      ] },
    { id: 'quiz/rate-limiting-q3', tipo: 'grafico', titulo: '100 do balde + 50 repostas = 150', max: 150, unidade: 'requisições',
      passos: [
        { legenda: 'O balde começa cheio com 100 fichas: passam 100.', barras: [b('Do balde', 100, { destaque: true })] },
        { legenda: 'Em 5 segundos entram 10 × 5 = 50 fichas novas.', barras: [b('Do balde', 100), b('Repostas', 50, { destaque: true })] },
        { legenda: 'No máximo passam 100 + 50 = 150.', barras: [b('Do balde', 100), b('Repostas', 50), b('Total', 150, { destaque: true })] }
      ] },
    { id: 'quiz/rate-limiting-q4', titulo: 'Alguém fica de fora', nos: [n('u', 'Usuários', 14, 50), n('l', 'Limite: 100/s', 50, 50), n('s', 'Sistema', 84, 20), n('r', 'Recusados (429)', 84, 80)],
      passos: [
        { legenda: 'Chegam 150 pedidos num segundo e o limite é 100.', ativos: ['u', 'l'], pacotes: [{ de: 'u', para: 'l' }] },
        { legenda: '100 seguem para o sistema, que continua no ar.', ativos: ['s'], notas: { s: '100' }, pacotes: [{ de: 'l', para: 's' }] },
        { legenda: 'Os outros 50 são recusados ou esperam: esse é o preço pago.', ativos: ['r'], notas: { s: '100', r: '50' }, pacotes: [{ de: 'l', para: 'r' }] }
      ] }
  ]);
});
