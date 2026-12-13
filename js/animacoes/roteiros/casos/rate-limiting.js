/* Nível 2 · Rate limiting: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('rate-limiting', [

    { titulo: 'O robô que testa senhas',
      nos: [['r', 'Robô', 0, 0], ['u', 'Aluno', 0, 2], ['l', 'Limitador', 1, 1], ['s', 'Login', 2, 1]],
      passos: [
        ['Situação: a tela de login atende alunos e também quem tenta adivinhar senhas.', 'u>l l>s'],
        ['Problema: um robô manda centenas de tentativas por minuto, tentando senha atrás de senha.', 'r>l l>s', { notas: { r: 'sem parar' } }],
        ['Solução: permitir só 5 tentativas por minuto para a mesma conta. A sexta é recusada na porta.', 'r>l', { notas: { l: 'recusa' } }],
        ['Resultado: adivinhar a senha fica inviável, e o aluno que erra uma ou duas vezes entra normalmente.', 'u>l l>s', { notas: { u: 'entra' } }]
      ] },
    { titulo: 'O ingresso que abre ao meio-dia',
      nos: [['u', 'Multidão', 0, 1], ['f', 'Sala de espera', 1, 1], ['s', 'Venda', 2, 1]],
      passos: [
        ['Situação: os ingressos abrem ao meio-dia e muita gente chega no mesmo segundo.', 'u>s', { ocultos: 'f' }],
        ['Problema: o sistema de venda só aguenta uma parte dessa gente. Com todos dentro, ninguém compra.', 'u>s', { ocultos: 'f', caidos: 's' }],
        ['Solução: uma sala de espera guarda a fila e deixa entrar só o tanto que a venda aguenta.', 'u>f f>s', { notas: { f: 'aos poucos' } }],
        ['Resultado: cada um vê a sua vez chegando e o sistema fica de pé. É melhor esperar do que receber erro.', 'f>s s>u', { notas: { s: 'no ar' } }]
      ] },
    { titulo: 'Fichas num balde',
      nos: [['c', 'Cliente', 0, 1], ['b', 'Balde', 1, 1], ['a', 'API', 2, 1]],
      passos: [
        ['Situação: cada cliente tem um balde com 10 fichas, e cada pedido gasta uma. Entra 1 ficha nova por segundo.', 'c>b', { notas: { b: '10 fichas' } }],
        ['Uma rajada de 10 pedidos passa de uma vez, porque o balde estava cheio.', 'c>b b>a', { notas: { b: '0 fichas' } }],
        ['Problema: o 11º pedido chega em seguida e não há ficha. Ele é recusado com o aviso "tente daqui a pouco".', 'c>b b>c', { notas: { b: 'vazio' } }],
        ['Solução e resultado: esperando 1 segundo, entra uma ficha e o pedido passa. A API permite rajadas curtas sem ser afogada.', 'c>b b>a', { notas: { b: '+1 ficha' } }]
      ] }
  ]);
});
