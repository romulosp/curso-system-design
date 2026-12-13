/* Nível 7 · Busca e processamento: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('busca-processamento', [

    { titulo: 'Achar uma palavra em milhões',
      nos: [['u', 'Usuário', 0, 1], ['a', 'Busca', 1, 1], ['t', 'Textos', 2, 0], ['i', 'Índice', 2, 2]],
      passos: [
        ['Situação: o usuário procura "mochila" no meio de milhões de descrições de produtos.', 'u>a', { ocultos: 'i' }],
        ['Problema: ler descrição por descrição demora demais.', 'a>t', { ocultos: 'i', notas: { t: 'um a um' } }],
        ['Solução: montar antes um índice invertido, que diz em quais produtos cada palavra aparece.', 't>i', { notas: { i: 'mochila: 7, 9' } }],
        ['Resultado: a busca vai direto na palavra e acha os produtos 7 e 9 sem ler o resto.', 'u>a a>i i>a', { notas: { i: '7 e 9' } }]
      ] },
    { titulo: 'Fechar o caixa à noite',
      nos: [['v', 'Vendas', 0, 1], ['l', 'Lote noturno', 1, 1], ['r', 'Relatório', 2, 1]],
      passos: [
        ['Situação: durante o dia, a loja registra cada venda.', 'v>l', { ocultos: 'r' }],
        ['Problema: somar tudo a cada vez que o gerente abre a tela pesa no banco.', 'v>l l>v', { ocultos: 'r' }],
        ['Solução: um processamento em lote soma as vendas de madrugada, quando o movimento é baixo.', 'v>l l>r', { notas: { l: 'soma à noite' } }],
        ['Resultado: de manhã o relatório já está pronto. Ele mostra até ontem, não o minuto atual.', 'l>r', { notas: { r: 'até ontem' } }]
      ] },
    { titulo: 'Fraude vista na hora',
      nos: [['c', 'Cartão', 0, 1], ['f', 'Fluxo', 1, 1], ['a', 'Alerta', 2, 0], ['o', 'Banco', 2, 2]],
      passos: [
        ['Situação: cada compra no cartão vira um evento que entra num fluxo contínuo.', 'c>f f>o', { ocultos: 'a' }],
        ['Problema: num relatório noturno, a fraude só apareceria no dia seguinte.', 'f>o', { ocultos: 'a', notas: { o: 'só amanhã' } }],
        ['Solução: analisar o fluxo em janelas curtas. Três compras em cidades diferentes em 1 minuto é suspeito.', 'c>f', { notas: { f: '3 em 1 min' } }],
        ['Resultado: o alerta sai em segundos e o cartão pode ser bloqueado antes da próxima compra.', 'f>a a>c', { notas: { c: 'bloqueado' } }]
      ] }
  ]);
});
