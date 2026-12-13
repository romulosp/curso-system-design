/* Nível 7 · Consistência e consenso: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('consistencia-consenso', [

    { titulo: 'A última vaga do curso',
      nos: [['a', 'Aluno A', 0, 0], ['b', 'Aluno B', 0, 2], ['s', 'Sistema', 1, 1], ['d', 'Vagas', 2, 1]],
      passos: [
        ['Situação: resta 1 vaga, e dois alunos clicam em "matricular" ao mesmo tempo.', 'a>s b>s', { notas: { d: '1 vaga' } }],
        ['Problema: se cada um ler "1 vaga" antes de o outro gravar, os dois entram.', 's>d d>s', { notas: { d: '1 vaga' } }],
        ['Solução: tirar a vaga num passo só: "diminua se ainda for maior que zero".', 's>d', { notas: { d: '0 vaga' } }],
        ['Resultado: um consegue e o outro recebe "esgotado". Nenhuma vaga é vendida duas vezes.', 's>a s>b', { notas: { a: 'entrou', b: 'esgotado' } }]
      ] },
    { titulo: 'Três cópias, duas bastam',
      nos: [['c', 'Cliente', 0, 1], ['a', 'Cópia 1', 1, 0], ['b', 'Cópia 2', 1, 1], ['d', 'Cópia 3', 1, 2], ['l', 'Leitor', 2, 1]],
      passos: [
        ['Situação: o dado fica em 3 cópias.', 'c>a c>b c>d', { ocultos: 'l' }],
        ['Problema: uma cópia sai do ar na hora de gravar. Exigir as 3 pararia o sistema.', 'c>a c>b c>d', { ocultos: 'l', caidos: 'd' }],
        ['Solução: considerar gravado quando 2 das 3 confirmam, que é a maioria.', 'a>c b>c', { ocultos: 'l', caidos: 'd', notas: { a: 'gravou', b: 'gravou' } }],
        ['Resultado: lendo também de 2 cópias, ao menos uma tem o dado novo, porque 2 + 2 é mais que 3.', 'b>l d>l', { notas: { b: 'novo', d: 'velho' } }]
      ] },
    { titulo: 'Quem manda agora',
      nos: [['a', 'Nó A', 0, 1], ['b', 'Nó B', 1, 0], ['c', 'Nó C', 1, 2], ['v', 'Votação', 2, 1]],
      passos: [
        ['Situação: três nós escolheram A como líder, o único que aceita gravações.', 'a>b a>c', { ocultos: 'v', notas: { a: 'líder' } }],
        ['Problema: A para de responder, e sem líder ninguém grava.', 'b>c', { ocultos: 'v', caidos: 'a' }],
        ['Solução: B pede votos. Com o voto de C, ele tem 2 de 3, que é maioria.', 'b>v c>v', { caidos: 'a', notas: { v: '2 de 3' } }],
        ['Resultado: B vira líder. Se A voltar, percebe que há um líder mais novo e passa a obedecer.', 'b>a b>c', { ocultos: 'v', notas: { b: 'líder', a: 'segue B' } }]
      ] }
  ]);
});
