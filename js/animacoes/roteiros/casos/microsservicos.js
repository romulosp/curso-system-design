/* Nível 4 · Microsserviços: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('microsservicos', [

    { titulo: 'Uma porta só de entrada',
      nos: [['c', 'App celular', 0, 1], ['g', 'Gateway', 1, 1], ['p', 'Produtos', 2, 0], ['o', 'Pedidos', 2, 1], ['u', 'Contas', 2, 2]],
      passos: [
        ['Situação: o sistema foi dividido em três serviços: produtos, pedidos e contas.', 'p>o', { ocultos: 'g' }],
        ['Problema: o celular teria de saber o endereço de cada um e conferir o login três vezes.', 'c>p c>o c>u', { ocultos: 'g' }],
        ['Solução: um API gateway recebe tudo, confere o login uma vez e encaminha ao serviço certo.', 'c>g g>p g>o g>u', { notas: { g: 'confere login' } }],
        ['Resultado: o celular conversa com um endereço só. Os serviços podem mudar por trás sem ele saber.', 'c>g g>c']
      ] },
    { titulo: 'A compra que deu errado no meio',
      nos: [['p', 'Pedido', 0, 1], ['e', 'Estoque', 1, 0], ['g', 'Pagamento', 1, 2], ['n', 'Entrega', 2, 1]],
      passos: [
        ['Situação: uma compra passa por três serviços: reservar estoque, cobrar e entregar.', 'p>e p>g p>n'],
        ['O estoque é reservado com sucesso.', 'p>e', { notas: { e: 'reservado' } }],
        ['Problema: o cartão é recusado. Ficaria um produto preso no estoque sem ninguém ter pago.', 'p>g', { notas: { e: 'reservado', g: 'recusou' } }],
        ['Solução e resultado: o sistema desfaz o que já fez e libera a reserva. Essa sequência com desfazer é a saga.', 'p>e', { notas: { e: 'liberado', g: 'recusou' } }]
      ] },
    { titulo: 'Achar o culpado da lentidão',
      nos: [['c', 'Cliente', 0, 1], ['a', 'Carrinho', 1, 1], ['b', 'Preço', 2, 0], ['d', 'Cupom', 2, 2]],
      passos: [
        ['Situação: abrir o carrinho chama o serviço de preço e o de cupom.', 'c>a a>b a>d'],
        ['Problema: o carrinho ficou lento e ninguém sabe qual dos serviços é o responsável.', 'c>a', { notas: { a: 'lento?' } }],
        ['Solução: cada pedido leva um número de rastreio, e cada serviço anota quanto tempo gastou.', 'a>b a>d b>a d>a', { notas: { b: 'nº 9: rápido', d: 'nº 9: 3 s' } }],
        ['Resultado: o registro mostra que o cupom gasta quase todo o tempo. Conserta-se o lugar certo.', 'a>d', { notas: { d: 'culpado' } }]
      ] }
  ]);
});
