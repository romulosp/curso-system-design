/* Nível 8 · Busca com contexto: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('busca-contexto', [

    { titulo: 'A regra de férias da empresa',
      nos: [['u', 'Funcionário', 0, 1], ['a', 'Assistente', 1, 1], ['d', 'Manuais', 2, 0], ['m', 'Modelo', 2, 2]],
      passos: [
        ['Situação: um funcionário pergunta em quantas vezes pode dividir as férias.', 'u>a'],
        ['Problema: o modelo sozinho não conhece as regras da empresa e pode inventar.', 'a>m m>a', { ocultos: 'd', notas: { m: 'chute' } }],
        ['Solução: antes de responder, buscar nos manuais o trecho sobre férias e mandá-lo junto da pergunta.', 'a>d d>a a>m', { notas: { d: 'trecho férias' } }],
        ['Resultado: a resposta sai baseada no manual e mostra de onde veio, para o funcionário conferir.', 'm>a a>u', { notas: { a: 'com a fonte' } }]
      ] },
    { titulo: 'Quando não há resposta',
      nos: [['u', 'Cliente', 0, 1], ['a', 'Assistente', 1, 1], ['d', 'Documentos', 2, 1]],
      passos: [
        ['Situação: o cliente pergunta sobre um produto que não está nos documentos.', 'u>a a>d'],
        ['Problema: a busca traz trechos que pouco têm a ver, e o modelo pode juntá-los numa resposta errada.', 'd>a', { notas: { d: 'pouco útil' } }],
        ['Solução: só responder se o trecho achado for parecido o bastante com a pergunta.', 'd>a', { notas: { a: 'confere' } }],
        ['Resultado: o assistente diz "não encontrei" e chama uma pessoa. Admitir é melhor que inventar.', 'a>u', { notas: { a: 'não achei' } }]
      ] },
    { titulo: 'Salário é só para quem pode',
      nos: [['u', 'Estagiário', 0, 1], ['a', 'Assistente', 1, 1], ['p', 'Manual geral', 2, 0], ['s', 'Folha salarial', 2, 2]],
      passos: [
        ['Situação: o assistente busca em todos os documentos da empresa.', 'a>p a>s'],
        ['Problema: um estagiário pergunta o salário do chefe, e a busca acharia a folha salarial.', 'u>a a>s', { notas: { u: 'salário?' } }],
        ['Solução: filtrar pelo acesso de quem pergunta antes de buscar. A folha nem chega ao modelo.', 'a>p', { notas: { s: 'fora' } }],
        ['Resultado: cada pessoa só recebe respostas tiradas do que já podia ver.', 'a>u', { notas: { a: 'sem acesso' } }]
      ] }
  ]);
});
