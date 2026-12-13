/* Nível 5 · Células e multi-região: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('celular-multirregiao', [

    { titulo: 'Clientes em células separadas',
      nos: [['c', 'Clientes', 0, 1], ['r', 'Roteador', 1, 1], ['a', 'Célula 1', 2, 0], ['b', 'Célula 2', 2, 1], ['d', 'Célula 3', 2, 2]],
      passos: [
        ['Situação: o sistema tem três cópias completas, chamadas células, e cada cliente mora em uma.', 'c>r r>a r>b r>d'],
        ['Problema: um defeito derruba a célula 2.', 'r>b', { caidos: 'b' }],
        ['Solução: como cada célula tem os próprios servidores e banco, o defeito não passa para as outras.', 'r>a r>d', { caidos: 'b' }],
        ['Resultado: cerca de um terço dos clientes é afetado, em vez de todos. O estrago fica limitado.', 'c>r r>a r>d', { caidos: 'b', notas: { a: 'normal', d: 'normal' } }]
      ] },
    { titulo: 'Uma região inteira cai',
      nos: [['u', 'Usuários', 0, 1], ['d', 'DNS', 1, 1], ['s', 'São Paulo', 2, 0], ['v', 'Virgínia', 2, 2]],
      passos: [
        ['Situação: o sistema roda em São Paulo, com uma cópia pronta na Virgínia.', 'u>d d>s s>v', { notas: { v: 'reserva' } }],
        ['Problema: a região de São Paulo fica fora do ar.', 'u>d d>s', { caidos: 's' }],
        ['Solução: o DNS, que diz o endereço do site, passa a apontar para a Virgínia.', 'u>d d>v', { caidos: 's', notas: { v: 'assume' } }],
        ['Resultado: o site volta, um pouco mais lento por causa da distância. A reserva precisa ser testada antes.', 'v>u', { caidos: 's', notas: { v: 'no ar' } }]
      ] },
    { titulo: 'Atualizar uma célula por vez',
      nos: [['e', 'Equipe', 0, 1], ['a', 'Célula 1', 1, 0], ['b', 'Célula 2', 1, 2], ['m', 'Métricas', 2, 1]],
      passos: [
        ['Situação: há uma versão nova para publicar em todas as células.', 'e>a e>b', { ocultos: 'm' }],
        ['Problema: publicar em todas de uma vez espalha um erro escondido para todo mundo.', 'e>a e>b', { ocultos: 'm', caidos: 'a b' }],
        ['Solução: publicar só na célula 1 e olhar os números antes de seguir.', 'e>a a>m', { notas: { a: 'nova', m: 'erro subiu' } }],
        ['Resultado: o erro aparece em uma célula só. Ela volta à versão anterior e as outras nem foram tocadas.', 'e>a', { notas: { a: 'voltou', b: 'intacta' } }]
      ] }
  ]);
});
