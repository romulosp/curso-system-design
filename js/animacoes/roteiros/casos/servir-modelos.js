/* Nível 8 · Servir modelos: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('servir-modelos', [

    { titulo: 'Atender vários de uma vez',
      nos: [['a', 'Pedido A', 0, 0], ['b', 'Pedido B', 0, 1], ['c', 'Pedido C', 0, 2], ['g', 'Placa de vídeo', 2, 1]],
      passos: [
        ['Situação: o modelo roda numa placa de vídeo (GPU), que é cara.', 'a>g', { ocultos: 'b c' }],
        ['Problema: atendendo um pedido por vez, a placa fica quase parada e os outros esperam.', 'a>g', { notas: { b: 'esperando', c: 'esperando' } }],
        ['Solução: processar os três juntos, num lote. Quando um termina, outro entra no lugar.', 'a>g b>g c>g', { notas: { g: 'lote de 3' } }],
        ['Resultado: a mesma placa atende mais pedidos, e o custo por resposta cai.', 'g>a g>b g>c', { notas: { g: 'aproveitada' } }]
      ] },
    { titulo: 'A mesma pergunta de sempre',
      nos: [['u', 'Alunos', 0, 1], ['a', 'App', 1, 1], ['k', 'Cache', 2, 0], ['m', 'Modelo', 2, 2]],
      passos: [
        ['Situação: muitos alunos perguntam "como emito o certificado?".', 'u>a a>m', { ocultos: 'k' }],
        ['Problema: cada pergunta igual paga uma nova resposta do modelo.', 'a>m m>a', { ocultos: 'k', notas: { m: 'paga de novo' } }],
        ['Solução: guardar a resposta aprovada no cache e usá-la quando a pergunta se repetir.', 'm>a a>k', { notas: { k: 'guardada' } }],
        ['Resultado: a resposta chega na hora e sem custo do modelo. Ao mudar a regra, apaga-se o cache.', 'u>a a>k k>a a>u', { notas: { m: 'descansa' } }]
      ] },
    { titulo: 'Ver a resposta sendo escrita',
      nos: [['u', 'Usuário', 0, 1], ['a', 'App', 1, 1], ['m', 'Modelo', 2, 1]],
      passos: [
        ['Situação: o usuário pede um resumo longo, que leva 10 segundos para ficar pronto.', 'u>a a>m'],
        ['Problema: 10 segundos de tela parada parecem defeito, e a pessoa desiste.', 'a>m', { notas: { u: 'desistindo' } }],
        ['Solução: mandar cada pedaço assim que sai do modelo (streaming).', 'm>a a>u', { notas: { a: 'aos poucos' } }],
        ['Resultado: o total continua 10 segundos, mas o texto começa a aparecer em cerca de 1, e a espera fica leve.', 'm>a a>u', { notas: { u: 'lendo' } }]
      ] }
  ]);
});
