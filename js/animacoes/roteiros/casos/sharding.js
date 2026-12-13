/* Nível 3 · Sharding: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('sharding', [

    { titulo: 'Alunos divididos por número',
      nos: [['a', 'App', 0, 1], ['b', 'Banco único', 1, 1], ['p', 'Banco par', 2, 0], ['i', 'Banco ímpar', 2, 2]],
      passos: [
        ['Situação: um banco só guarda todos os alunos de uma escola que cresce muito.', 'a>b', { ocultos: 'p i' }],
        ['Problema: o banco não dá mais conta das gravações, e já é a maior máquina disponível.', 'a>b', { ocultos: 'p i', notas: { b: 'no limite' } }],
        ['Solução: dividir em dois bancos. Aluno de número par vai para um, ímpar para o outro.', 'a>p a>i', { ocultos: 'b' }],
        ['Resultado: cada banco recebe metade do trabalho. O número do aluno é a chave que diz onde procurar.', 'a>p', { ocultos: 'b', notas: { p: 'aluno 42' } }]
      ] },
    { titulo: 'Uma chave mal escolhida',
      nos: [['a', 'App', 0, 1], ['x', 'Banco Sul', 1, 0], ['y', 'Banco Norte', 1, 2], ['z', 'Por cliente', 2, 1]],
      passos: [
        ['Situação: as vendas foram divididas por região, um banco para o Sul e outro para o Norte.', 'a>x a>y', { ocultos: 'z' }],
        ['Problema: quase todos os clientes são do Sul. Um banco lota e o outro fica parado.', 'a>x', { ocultos: 'z', notas: { x: 'lotado', y: 'parado' } }],
        ['Solução: trocar a chave para o código do cliente, que espalha as vendas de forma parecida.', 'a>z', { notas: { z: 'nova chave' } }],
        ['Resultado: os dois bancos passam a receber cargas parecidas. A chave decide se a divisão funciona.', 'a>x a>y', { ocultos: 'z', notas: { x: 'metade', y: 'metade' } }]
      ] },
    { titulo: 'A soma que precisa de todos',
      nos: [['g', 'Gerente', 0, 1], ['a', 'App', 1, 1], ['x', 'Shard 1', 2, 0], ['y', 'Shard 2', 2, 1], ['z', 'Shard 3', 2, 2]],
      passos: [
        ['Situação: os pedidos estão divididos em três bancos.', 'a>x a>y a>z'],
        ['Problema: o gerente quer o total do mês, e nenhum banco sozinho sabe a resposta.', 'g>a', { notas: { g: 'total?' } }],
        ['Solução: perguntar aos três e somar as respostas, o que é mais lento que perguntar a um só.', 'a>x a>y a>z x>a y>a z>a'],
        ['Resultado: a resposta sai, mas custa três consultas. Relatório assim costuma virar um resumo calculado antes.', 'a>g', { notas: { a: 'soma' } }]
      ] }
  ]);
});
