/* Nível 1 · Load balancer: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('load-balancer', [

    { titulo: 'Promoção de sexta à noite',
      nos: [['c', 'Clientes', 0, 1], ['l', 'Balanceador', 1, 1], ['a', 'App 1', 2, 0], ['b', 'App 2', 2, 1], ['n', 'App 3', 2, 2]],
      passos: [
        ['Situação: duas cópias da aplicação atendem a loja. O balanceador divide os pedidos entre elas.', 'c>l l>a l>b', { ocultos: 'n' }],
        ['Problema: começa a promoção, as duas cópias ficam cheias e as respostas passam a demorar.', 'l>a l>b', { ocultos: 'n', notas: { a: 'cheia', b: 'cheia' } }],
        ['Solução: ligar uma terceira cópia igual. O balanceador passa a mandar uma parte para ela.', 'l>a l>b l>n', { notas: { n: 'nova' } }],
        ['Resultado: cada cópia recebe cerca de um terço dos pedidos, em vez da metade. A loja volta a responder rápido.', 'c>l l>a l>b l>n']
      ] },
    { titulo: 'O carrinho que sumia',
      nos: [['c', 'Cliente', 0, 1], ['l', 'Balanceador', 1, 1], ['a', 'App 1', 2, 0], ['b', 'App 2', 2, 2], ['r', 'Sessões', 1, 2]],
      passos: [
        ['Situação: o cliente põe um tênis no carrinho. A App 1 guarda o carrinho na própria memória.', 'c>l l>a', { ocultos: 'r', notas: { a: 'tem carrinho' } }],
        ['Problema: o pedido seguinte cai na App 2, que não sabe de nada. O carrinho parece vazio.', 'c>l l>b', { ocultos: 'r', notas: { b: 'vazio' } }],
        ['Solução: guardar o carrinho fora das aplicações, num lugar que todas consultam.', 'l>a a>r', { notas: { r: 'carrinho' } }],
        ['Resultado: tanto faz qual cópia atende, o carrinho está lá. A aplicação ficou sem estado.', 'l>b b>r r>b', { notas: { r: 'carrinho' } }]
      ] },
    { titulo: 'Trocar de versão sem derrubar',
      nos: [['c', 'Clientes', 0, 1], ['l', 'Balanceador', 1, 1], ['a', 'App 1', 2, 0], ['b', 'App 2', 2, 2]],
      passos: [
        ['Situação: é preciso publicar uma versão nova com os clientes usando o site.', 'c>l l>a l>b'],
        ['Problema: desligar tudo para atualizar deixaria o site fora do ar.', 'c>l', { caidos: 'a b' }],
        ['Solução: tirar uma cópia por vez. A App 1 sai, atualiza, e só volta quando responde que está pronta.', 'c>l l>b', { notas: { a: 'atualizando' } }],
        ['Resultado: depois é a vez da App 2. O cliente nem percebe que o sistema mudou de versão.', 'c>l l>a', { notas: { a: 'nova', b: 'atualizando' } }]
      ] }
  ]);
});
