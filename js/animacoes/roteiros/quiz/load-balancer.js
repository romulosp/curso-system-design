/* Quiz · load-balancer: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/load-balancer-q2', titulo: 'Sessão presa num servidor', nos: [n('u', 'Usuário', 14, 50), n('lb', 'Balanceador', 40, 50), n('a', 'Servidor A', 74, 18), n('b2', 'Servidor B', 74, 50), n('r', 'Sessão comum (Redis)', 74, 85)],
      passos: [
        { legenda: 'O usuário entra e a sessão fica só na memória do servidor A.', ocultos: ['r'], ativos: ['a'], notas: { a: 'sessão' }, pacotes: [{ de: 'u', para: 'lb' }, { de: 'lb', para: 'a' }] },
        { legenda: 'O pedido seguinte vai para B, que não conhece a sessão: o usuário é deslogado.', ocultos: ['r'], ativos: ['b2'], notas: { a: 'sessão', b2: 'quem é?' }, pacotes: [{ de: 'lb', para: 'b2' }] },
        { legenda: 'Guardando a sessão num lugar comum, qualquer servidor atende.', ativos: ['r', 'b2'], notas: { r: 'sessão' }, pacotes: [{ de: 'b2', para: 'r' }] }
      ] },
    { id: 'quiz/load-balancer-q5', tipo: 'grafico', titulo: 'O gargalo mudou de lugar', max: 100, unidade: '% CPU',
      passos: [
        { legenda: 'Com um servidor, ele é quem está no limite.', barras: [b('Servidor', 100, { alerta: true }), b('Banco', 30)] },
        { legenda: 'Com balanceador e dez servidores, cada um fica folgado, mas todos consultam o mesmo banco.', barras: [b('Cada servidor', 20, { destaque: true }), b('Banco', 75)] },
        { legenda: 'O banco chega a 100%: ele é o próximo a cair.', barras: [b('Cada servidor', 20), b('Banco', 100, { alerta: true })] }
      ] }
  ]);
});
