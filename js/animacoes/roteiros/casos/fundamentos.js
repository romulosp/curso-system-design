/* Nível 0: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('fundamentos', [

    { titulo: 'A tela que demora 2 segundos',
      nos: [['c', 'Celular', 0, 1], ['s', 'Servidor', 1, 1], ['b', 'Banco', 2, 1]],
      passos: [
        ['Situação: um aluno abre a tela de notas. O celular pede, o servidor busca no banco e devolve.', 'c>s s>b'],
        ['Problema: a tela demora 2 segundos. O banco leva quase tudo: 1,8 s procurando linha por linha.', 's>b', { notas: { b: '1,8 s' } }],
        ['Solução: criar um índice no banco, que funciona como o índice de um livro: vai direto na página certa.', 's>b', { notas: { b: 'com índice' } }],
        ['Resultado: a busca cai para milésimos de segundo e a tela abre rápido. Primeiro se mede onde está a demora.', 'b>s s>c', { notas: { b: 'rápido' } }]
      ] },
    { titulo: 'O cadastro que manda email',
      nos: [['c', 'Usuário', 0, 1], ['s', 'Servidor', 1, 1], ['m', 'Email', 2, 0], ['f', 'Fila', 2, 2]],
      passos: [
        ['Situação: ao se cadastrar, o usuário espera o servidor enviar um email de boas-vindas.', 'c>s s>m', { ocultos: 'f' }],
        ['Problema: o serviço de email está lento, e o usuário fica olhando a tela girar sem precisar.', 's>m', { ocultos: 'f', notas: { m: 'lento' } }],
        ['Solução: o servidor só anota "enviar email" numa fila e responde na hora. O envio acontece depois.', 's>f s>c', { notas: { f: 'anotado' } }],
        ['Resultado: o usuário não espera o que não precisa esperar. O email chega alguns segundos depois.', 'f>m', { notas: { f: 'no ritmo dele' } }]
      ] },
    { titulo: 'Um servidor só é um risco',
      nos: [['c', 'Clientes', 0, 1], ['d', 'Divisor', 1, 1], ['a', 'Servidor A', 2, 0], ['b', 'Servidor B', 2, 2]],
      passos: [
        ['Situação: a loja roda em um único servidor, e tudo funciona num dia comum.', 'c>d d>a', { ocultos: 'b' }],
        ['Problema: o servidor queima. Como é o único, a loja inteira sai do ar.', 'c>d', { ocultos: 'b', caidos: 'a' }],
        ['Solução: colocar um segundo servidor igual e um divisor na frente, que manda cada pedido para quem está de pé.', 'c>d d>b', { caidos: 'a', notas: { b: 'assume' } }],
        ['Resultado: quando um cai, o outro atende. Ter peça de reserva é o que dá disponibilidade.', 'c>d d>a d>b']
      ] }
  ]);
});
