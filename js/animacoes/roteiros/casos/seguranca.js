/* Nível 6 · Segurança: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('seguranca', [

    { titulo: 'Senha que o banco não conhece',
      nos: [['u', 'Usuário', 0, 1], ['a', 'App', 1, 1], ['b', 'Banco', 2, 1]],
      passos: [
        ['Situação: o usuário cria uma senha para entrar no site.', 'u>a'],
        ['Problema: se o banco guardar a senha como foi digitada, um vazamento entrega todas.', 'a>b', { notas: { b: 'sol123' } }],
        ['Solução: guardar só um resumo embaralhado da senha (hash), feito de um jeito lento e com um sal.', 'a>b', { notas: { a: 'embaralha', b: 'x9$f...' } }],
        ['Resultado: quem roubar o banco não lê as senhas. No login, o sistema embaralha de novo e compara.', 'u>a a>b b>a', { notas: { b: 'x9$f...' } }]
      ] },
    { titulo: 'O boleto do vizinho',
      nos: [['u', 'Ana', 0, 1], ['a', 'App', 1, 1], ['x', 'Boleto da Ana', 2, 0], ['y', 'Boleto do Beto', 2, 2]],
      passos: [
        ['Situação: Ana abre o próprio boleto pelo endereço que termina em 41.', 'u>a a>x x>a'],
        ['Problema: ela troca o 41 por 42 no endereço e vê o boleto do Beto.', 'u>a a>y y>a', { notas: { u: 'pede 42' } }],
        ['Solução: em todo pedido, o servidor confere se o boleto é mesmo de quem está logado.', 'u>a', { notas: { a: 'é dono?' } }],
        ['Resultado: o 42 é negado para Ana. Estar logado não basta: precisa ter permissão sobre aquele dado.', 'a>u', { notas: { a: 'negado' } }]
      ] },
    { titulo: 'O texto que vira comando',
      nos: [['u', 'Atacante', 0, 1], ['a', 'App', 1, 1], ['b', 'Banco', 2, 1]],
      passos: [
        ['Situação: um campo de busca recebe o nome de um produto e consulta o banco.', 'u>a a>b'],
        ['Problema: o atacante digita um pedaço de comando. Colado na consulta, o banco obedece.', 'u>a a>b', { notas: { u: 'comando', b: 'obedece' } }],
        ['Solução: enviar a consulta e o texto digitado separados (consulta parametrizada).', 'a>b', { notas: { a: 'separa' } }],
        ['Resultado: o banco trata o que foi digitado como texto de busca, nunca como ordem (fim da injeção de SQL).', 'b>a a>u', { notas: { b: 'só texto' } }]
      ] }
  ]);
});
