/* Nível 4 · Circuit breaker: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('circuit-breaker', [

    { titulo: 'O frete que não responde',
      nos: [['c', 'Cliente', 0, 1], ['l', 'Loja', 1, 1], ['f', 'Frete', 2, 0], ['t', 'Tabela fixa', 2, 2]],
      passos: [
        ['Situação: para fechar a compra, a loja pergunta o preço do frete a um serviço de fora.', 'c>l l>f', { ocultos: 't' }],
        ['Problema: o serviço de frete para de responder. A loja fica esperando e a compra não fecha.', 'c>l l>f', { ocultos: 't', caidos: 'f', notas: { l: 'esperando' } }],
        ['Solução: depois de várias falhas, o disjuntor abre. A loja para de perguntar e usa um frete estimado.', 'l>t t>l', { caidos: 'f', notas: { l: 'aberto' } }],
        ['Resultado: a venda continua, com um preço aproximado. Melhor um plano B que uma tela parada.', 'l>c', { caidos: 'f' }]
      ] },
    { titulo: 'Testando se já voltou',
      nos: [['l', 'Loja', 0, 1], ['d', 'Disjuntor', 1, 1], ['s', 'Pagamento', 2, 1]],
      passos: [
        ['Situação: o pagamento falhou muito e o disjuntor está aberto. Nenhum pedido passa.', 'l>d', { caidos: 's', notas: { d: 'aberto' } }],
        ['Problema: se ele ficar aberto para sempre, a loja não percebe que o pagamento voltou.', 'l>d', { notas: { d: 'aberto', s: 'já voltou' } }],
        ['Solução: depois de um tempo ele fica meio aberto e deixa passar um único pedido de teste.', 'l>d d>s', { notas: { d: 'meio aberto' } }],
        ['Resultado: o teste deu certo, então o disjuntor fecha e tudo volta. Se falhasse, abriria de novo.', 's>d d>l', { notas: { d: 'fechado' } }]
      ] },
    { titulo: 'Compartimentos separados',
      nos: [['a', 'App', 0, 1], ['r', 'Fila relatório', 1, 0], ['v', 'Fila vendas', 1, 2], ['x', 'Relatório', 2, 0], ['y', 'Vendas', 2, 2]],
      passos: [
        ['Situação: a aplicação usa conexões separadas para relatórios e para vendas.', 'a>r a>v r>x v>y'],
        ['Problema: o serviço de relatórios fica muito lento e as conexões dele enchem.', 'a>r r>x', { notas: { r: 'cheia', x: 'lento' } }],
        ['Solução: como o limite é separado, o relatório só consegue ocupar o próprio espaço (bulkhead).', 'a>v', { notas: { r: 'cheia', v: 'livre' } }],
        ['Resultado: as vendas seguem normais. É como o navio com paredes internas: um furo não alaga tudo.', 'a>v v>y', { notas: { x: 'lento', y: 'ok' } }]
      ] }
  ]);
});
