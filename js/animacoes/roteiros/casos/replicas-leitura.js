/* Nível 2 · Réplicas de leitura: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('replicas-leitura', [

    { titulo: 'Muita gente lendo, pouca escrevendo',
      nos: [['u', 'Leitores', 0, 1], ['a', 'App', 1, 1], ['p', 'Principal', 2, 0], ['r', 'Réplica', 2, 2]],
      passos: [
        ['Situação: num site de notícias, quase todo mundo só lê. Poucos jornalistas escrevem.', 'u>a a>p', { ocultos: 'r' }],
        ['Problema: as leituras enchem o banco, e até publicar uma notícia fica lento.', 'u>a a>p', { ocultos: 'r', notas: { p: 'cheio' } }],
        ['Solução: criar uma réplica, que é uma cópia do banco atualizada o tempo todo, só para leitura.', 'p>r', { notas: { r: 'cópia' } }],
        ['Resultado: as leituras vão para a réplica e as escritas continuam no principal, agora com folga.', 'u>a a>r a>p', { notas: { p: 'só grava' } }]
      ] },
    { titulo: 'Salvei e não apareceu',
      nos: [['u', 'Usuário', 0, 1], ['a', 'App', 1, 1], ['p', 'Principal', 2, 0], ['r', 'Réplica', 2, 2]],
      passos: [
        ['Situação: o usuário muda o endereço. A escrita vai para o principal.', 'u>a a>p', { notas: { p: 'endereço novo' } }],
        ['Problema: a tela recarrega lendo da réplica, que ainda não recebeu a mudança. Aparece o endereço velho.', 'a>r r>a', { notas: { r: 'ainda velho' } }],
        ['Solução: logo depois de gravar, ler os dados daquele usuário direto do principal por alguns segundos.', 'a>p p>a', { notas: { p: 'endereço novo' } }],
        ['Resultado: quem gravou vê na hora o que gravou. Os outros continuam lendo da réplica.', 'a>u p>r', { notas: { r: 'chegando' } }]
      ] },
    { titulo: 'O banco principal morreu',
      nos: [['a', 'App', 0, 1], ['p', 'Principal', 1, 0], ['r', 'Réplica', 1, 2], ['m', 'Monitor', 2, 1]],
      passos: [
        ['Situação: o principal recebe as escritas e a réplica acompanha. Um monitor observa os dois.', 'a>p p>r m>p'],
        ['Problema: a máquina do principal para. Ninguém consegue gravar.', 'a>p', { caidos: 'p' }],
        ['Solução: o monitor promove a réplica, que vira o novo principal.', 'm>r', { caidos: 'p', notas: { r: 'promovida' } }],
        ['Resultado: a aplicação volta a gravar em pouco tempo. O que não tinha sido copiado ainda pode se perder.', 'a>r', { caidos: 'p', notas: { r: 'principal' } }]
      ] }
  ]);
});
