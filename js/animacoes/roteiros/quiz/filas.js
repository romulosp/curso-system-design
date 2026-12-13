/* Quiz · filas: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/filas-q1', titulo: 'Gravar, responder e processar depois', nos: [n('u', 'Usuário', 14, 50), n('s', 'Checkout', 40, 50), n('f', 'Fila', 62, 20), n('t', 'Trabalhador', 86, 65)],
      passos: [
        { legenda: 'O usuário finaliza o pedido.', ativos: ['s'], pacotes: [{ de: 'u', para: 's' }] },
        { legenda: 'O pedido é gravado na fila.', ativos: ['f'], pacotes: [{ de: 's', para: 'f' }] },
        { legenda: 'O sistema responde na hora: "recebemos".', ativos: ['u'], notas: { u: 'recebemos' }, pacotes: [{ de: 's', para: 'u' }] },
        { legenda: 'Depois, um trabalhador processa o pagamento no ritmo que aguenta.', ativos: ['t'], pacotes: [{ de: 'f', para: 't' }] }
      ] },
    { id: 'quiz/filas-q4', tipo: 'grafico', titulo: '200 ÷ 2,5 = 80 consumidores', max: 250, unidade: 'pedidos/s',
      passos: [
        { legenda: 'Chegam 200 pedidos por segundo. Um consumidor processa 2,5.', barras: [b('Chegada', 200), b('1 consumidor', 2.5, { destaque: true })] },
        { legenda: 'Com 40 consumidores saem 100 por segundo: a fila cresce.', barras: [b('Chegada', 200), b('40 consumidores', 100, { alerta: true })] },
        { legenda: 'Com 80, saem 200 por segundo: acompanham a chegada.', barras: [b('Chegada', 200), b('80 consumidores', 200, { destaque: true })] }
      ] },
    { id: 'quiz/filas-q5', titulo: 'No caixa, a resposta é agora', nos: [n('c', 'Cliente no caixa', 14, 50), n('s', 'Caixa', 48, 50), n('b2', 'Banco do cartão', 84, 50)],
      passos: [
        { legenda: 'O cliente passa o cartão e espera no caixa.', ativos: ['c'], pacotes: [{ de: 'c', para: 's' }] },
        { legenda: 'A chamada é síncrona: o caixa pergunta ao banco e aguarda.', ativos: ['b2'], pacotes: [{ de: 's', para: 'b2' }] },
        { legenda: 'O "aprovado" volta na hora. Uma fila só diria "recebemos", e isso não libera a compra.', ativos: ['c'], notas: { c: 'aprovado' }, pacotes: [{ de: 'b2', para: 's' }, { de: 's', para: 'c' }] }
      ] }
  ]);
});
