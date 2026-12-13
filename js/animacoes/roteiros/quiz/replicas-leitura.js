/* Quiz · replicas-leitura: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/replicas-leitura-q1', tipo: 'grafico', titulo: 'Réplicas multiplicam a leitura', max: 3000, unidade: 'por s',
      passos: [
        { legenda: 'Um banco sozinho lê 1.000 por segundo e grava 500.', barras: [b('Leitura', 1000), b('Escrita', 500)] },
        { legenda: 'Com duas réplicas, a leitura triplica; a escrita não muda.', barras: [b('Leitura', 3000, { destaque: true }), b('Escrita', 500)] }
      ] },
    { id: 'quiz/replicas-leitura-q2', titulo: 'Toda escrita passa pelo principal', nos: [n('app', 'Aplicação', 14, 50), n('p', 'Principal', 50, 50), n('r1', 'Réplica 1', 84, 18), n('r2', 'Réplica 2', 84, 82)],
      passos: [
        { legenda: 'Toda escrita vai para o principal.', ativos: ['p'], pacotes: [{ de: 'app', para: 'p' }] },
        { legenda: 'E cada réplica precisa repetir a mesma escrita.', ativos: ['r1', 'r2'], pacotes: [{ de: 'p', para: 'r1' }, { de: 'p', para: 'r2' }] },
        { legenda: 'Somar réplicas não aumenta a escrita: o principal continua sendo um só.', ativos: ['p'], notas: { p: 'mesmo limite' }, pacotes: [{ de: 'app', para: 'p' }] }
      ] },
    { id: 'quiz/replicas-leitura-q5', titulo: 'Muita leitura, pouca escrita', nos: [n('e', 'Redação', 14, 18), n('l', 'Leitores', 14, 75), n('p', 'Principal', 52, 18), n('r1', 'Réplica 1', 84, 55), n('r2', 'Réplica 2', 84, 85)],
      passos: [
        { legenda: 'A redação publica poucas notícias: escritas no principal.', ativos: ['p'], pacotes: [{ de: 'e', para: 'p' }] },
        { legenda: 'O principal copia para as réplicas.', ativos: ['r1', 'r2'], pacotes: [{ de: 'p', para: 'r1' }, { de: 'p', para: 'r2' }] },
        { legenda: 'Os milhares de leitores são divididos entre as réplicas e o banco deixa de saturar.', ativos: ['l', 'r1', 'r2'], pacotes: [{ de: 'l', para: 'r1' }, { de: 'l', para: 'r2' }] }
      ] }
  ]);
});
