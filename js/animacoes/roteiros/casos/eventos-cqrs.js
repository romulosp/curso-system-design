/* Nível 5 · Eventos e CQRS: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('eventos-cqrs', [

    { titulo: 'Um aviso, vários interessados',
      nos: [['p', 'Pedidos', 0, 1], ['b', 'Barramento', 1, 1], ['e', 'Email', 2, 0], ['s', 'Estoque', 2, 1], ['r', 'Relatório', 2, 2]],
      passos: [
        ['Situação: quando há uma venda, o email, o estoque e o relatório precisam saber.', 'p>b', { notas: { p: 'vendeu' } }],
        ['Problema: se o serviço de pedidos chamasse um por um, cada novo interessado exigiria mexer nele.', 'p>e p>s p>r', { ocultos: 'b' }],
        ['Solução: pedidos publica o fato "venda feita" no barramento, e quem quiser escuta.', 'p>b b>e b>s b>r', { notas: { b: 'venda feita' } }],
        ['Resultado: dá para somar um novo interessado sem mudar o serviço de pedidos.', 'b>e b>s b>r']
      ] },
    { titulo: 'Gravar de um jeito, ler de outro',
      nos: [['u', 'Usuário', 0, 1], ['w', 'Banco escrita', 1, 0], ['p', 'Projetor', 2, 1], ['v', 'Visão pronta', 1, 2]],
      passos: [
        ['Situação: a tela "meus pedidos" junta dados de várias tabelas do banco.', 'u>w w>u', { ocultos: 'p v' }],
        ['Problema: juntar tudo a cada visita é lento e disputa o banco com as compras.', 'u>w w>u', { ocultos: 'p v', notas: { w: 'disputado' } }],
        ['Solução: a cada mudança, um projetor monta a tela já pronta num banco só de leitura.', 'w>p p>v', { notas: { v: 'tela pronta' } }],
        ['Resultado: a leitura vira uma busca simples. A tela pode atrasar um instante em relação à escrita (CQRS).', 'u>v v>u']
      ] },
    { titulo: 'Guardar a história, não só o saldo',
      nos: [['c', 'Caixa', 0, 1], ['h', 'Histórico', 1, 1], ['s', 'Saldo', 2, 1]],
      passos: [
        ['Situação: numa carteira digital, cada operação é guardada como um evento que não se apaga.', 'c>h', { notas: { h: '+100' } }],
        ['Entra um saque de 30. O histórico agora tem os dois fatos, e o saldo é a conta: 100 - 30 = 70.', 'c>h h>s', { notas: { h: '+100, -30', s: '70' } }],
        ['Problema: o saldo aparece errado por um defeito no cálculo. Só com o número final, não haveria como refazer.', 'h>s', { notas: { s: 'errado' } }],
        ['Solução e resultado: corrige-se o código e repassa-se o histórico. O saldo é recalculado certo (event sourcing).', 'h>s', { notas: { h: '+100, -30', s: '70' } }]
      ] }
  ]);
});
