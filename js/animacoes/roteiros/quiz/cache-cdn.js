/* Quiz · cache-cdn: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/cache-cdn-q2', titulo: 'A cópia pode ficar velha', nos: [n('app', 'Aplicação', 14, 50), n('cache', 'Cache', 50, 20), n('banco', 'Banco', 82, 70)],
      passos: [
        { legenda: 'O cache guarda uma cópia do preço: R$ 10.', ativos: ['cache'], notas: { cache: 'R$ 10', banco: 'R$ 10' } },
        { legenda: 'O preço muda no banco para R$ 12.', ativos: ['banco'], notas: { cache: 'R$ 10', banco: 'R$ 12' }, pacotes: [{ de: 'app', para: 'banco' }] },
        { legenda: 'Até expirar ou ser apagada, a leitura no cache ainda devolve R$ 10.', ativos: ['cache'], notas: { cache: 'R$ 10 (velho)', banco: 'R$ 12' }, pacotes: [{ de: 'cache', para: 'app' }] }
      ] }
  ]);
});
