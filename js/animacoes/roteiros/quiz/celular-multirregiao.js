/* Quiz · celular-multirregiao: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/celular-multirregiao-q3', tipo: 'grafico', titulo: 'Custo desproporcional ao tamanho', max: 10, unidade: '× custo',
      passos: [
        { legenda: '5 mil usuários numa região, com várias zonas, atendem bem.', barras: [b('Uma região', 1, { destaque: true })] },
        { legenda: 'Ativo-ativo em duas regiões custa mais que o dobro e traz conflitos de escrita.', barras: [b('Uma região', 1), b('Ativo-ativo', 2.5, { alerta: true })] },
        { legenda: 'Só compensa quando ficar fora do ar custa mais que isso, em geral em escala muito grande.', barras: [b('Uma região', 1, { destaque: true }), b('Ativo-ativo', 2.5)] }
      ] },
    { id: 'quiz/celular-multirregiao-q4', titulo: 'Cada dado no seu lugar', nos: [n('br', 'Usuário no Brasil', 14, 18), n('eu', 'Usuário na Europa', 14, 82), n('sp', 'Região São Paulo', 72, 18), n('fr', 'Região Europa', 72, 82)],
      passos: [
        { legenda: 'Os dados do usuário brasileiro ficam na região de São Paulo.', ativos: ['sp'], pacotes: [{ de: 'br', para: 'sp' }] },
        { legenda: 'Os do usuário europeu, na região da Europa.', ativos: ['fr'], pacotes: [{ de: 'eu', para: 'fr' }] },
        { legenda: 'A lei pode restringir copiar dados pessoais entre regiões: a replicação tem de respeitar isso.', ativos: ['sp', 'fr'], notas: { sp: 'fica aqui', fr: 'fica aqui' } }
      ] }
  ]);
});
