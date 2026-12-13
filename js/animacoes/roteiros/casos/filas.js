/* Nível 3 · Filas: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('filas', [

    { titulo: 'Fila de vídeos para converter',
      nos: [['u', 'Usuários', 0, 1], ['a', 'App', 1, 1], ['f', 'Fila', 2, 0], ['w', 'Conversor', 2, 2]],
      passos: [
        ['Situação: usuários enviam vídeos que precisam ser convertidos, e cada conversão leva minutos.', 'u>a a>w', { ocultos: 'f' }],
        ['Problema: se o site esperar a conversão terminar, a tela trava e o envio dá erro.', 'a>w', { ocultos: 'f', notas: { w: 'ocupado' } }],
        ['Solução: guardar o pedido numa fila e responder "recebemos". O conversor pega um de cada vez.', 'u>a a>f f>w', { notas: { f: '3 na fila' } }],
        ['Resultado: ninguém fica preso na tela. Em dia cheio a fila cresce, mas nada se perde.', 'a>u f>w', { notas: { f: 'guardado' } }]
      ] },
    { titulo: 'A mensagem que chegou duas vezes',
      nos: [['f', 'Fila', 0, 1], ['w', 'Cobrança', 1, 1], ['b', 'Banco', 2, 1]],
      passos: [
        ['Situação: a fila manda o pedido 77 para o serviço que cobra o cartão.', 'f>w w>b', { notas: { f: 'pedido 77' } }],
        ['Problema: o aviso de "terminei" se perde, e a fila entrega o pedido 77 de novo. O cliente pagaria duas vezes.', 'f>w', { notas: { f: 'de novo 77' } }],
        ['Solução: antes de cobrar, o serviço pergunta ao banco se o pedido 77 já foi cobrado.', 'w>b b>w', { notas: { b: '77 já pago' } }],
        ['Resultado: a segunda entrega é ignorada. Repetir a mensagem não repete a cobrança (isso é idempotência).', 'w>f', { notas: { w: 'ignora' } }]
      ] },
    { titulo: 'O pedido com defeito',
      nos: [['f', 'Fila', 0, 1], ['w', 'Trabalhador', 1, 1], ['d', 'Fila de erros', 2, 1]],
      passos: [
        ['Situação: um trabalhador processa os pedidos da fila, um depois do outro.', 'f>w', { ocultos: 'd' }],
        ['Problema: um pedido veio com dado quebrado. Ele sempre falha, volta para a fila e trava os outros.', 'f>w w>f', { ocultos: 'd', notas: { w: 'falha' } }],
        ['Solução: depois de 3 tentativas, mover o pedido para uma fila de erros, separada.', 'w>d', { notas: { d: '1 guardado' } }],
        ['Resultado: os pedidos bons voltam a andar, e alguém analisa o defeituoso com calma.', 'f>w', { notas: { w: 'livre', d: 'analisar' } }]
      ] }
  ]);
});
