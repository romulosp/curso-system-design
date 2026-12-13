/* Nível 1 · Cache e CDN: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('cache-cdn', [

    { titulo: 'O vídeo longe de casa',
      nos: [['u', 'Aluno no Norte', 0, 1], ['c', 'CDN perto', 1, 1], ['o', 'Servidor longe', 2, 1]],
      passos: [
        ['Situação: um aluno assiste a uma aula em vídeo guardada num servidor do outro lado do país.', 'u>o'],
        ['Problema: o caminho é longo e o vídeo trava. Cada aluno da mesma cidade repete a viagem.', 'o>u', { notas: { u: 'travando' } }],
        ['Solução: a CDN guarda uma cópia do vídeo num ponto perto. Só o primeiro pedido vai até o servidor.', 'u>c c>o o>c', { notas: { c: 'guarda cópia' } }],
        ['Resultado: os próximos alunos recebem a cópia de perto. O vídeo não trava e o servidor trabalha menos.', 'c>u', { notas: { c: 'já tenho', u: 'liso' } }]
      ] },
    { titulo: 'A home que todos abrem',
      nos: [['u', 'Visitantes', 0, 1], ['a', 'App', 1, 1], ['k', 'Cache', 2, 0], ['b', 'Banco', 2, 2]],
      passos: [
        ['Situação: a página inicial lista os produtos mais vendidos, e a lista muda poucas vezes por dia.', 'u>a a>b', { ocultos: 'k' }],
        ['Problema: cada visita refaz a mesma conta pesada no banco, e ele vive sobrecarregado.', 'u>a a>b', { ocultos: 'k', notas: { b: 'sofrendo' } }],
        ['Solução: guardar a lista pronta no cache por 5 minutos (esse prazo se chama TTL).', 'a>b b>a a>k', { notas: { k: 'vale 5 min' } }],
        ['Resultado: o banco faz a conta uma vez a cada 5 minutos, e não a cada visita. A lista pode estar até 5 minutos atrasada.', 'u>a a>k k>a', { notas: { b: 'tranquilo' } }]
      ] },
    { titulo: 'A foto de perfil antiga',
      nos: [['u', 'Usuário', 0, 1], ['a', 'App', 1, 1], ['k', 'Cache', 2, 0], ['b', 'Banco', 2, 2]],
      passos: [
        ['Situação: a foto de perfil fica no cache para aparecer rápido em todas as telas.', 'a>k k>a'],
        ['Problema: o usuário troca a foto. O banco muda, mas o cache continua mostrando a antiga.', 'u>a a>b', { notas: { b: 'foto nova', k: 'foto velha' } }],
        ['Solução: ao salvar a foto nova, apagar a antiga do cache.', 'a>k', { notas: { k: 'apagada' } }],
        ['Resultado: a próxima tela busca no banco, guarda a foto nova e todos passam a vê-la.', 'a>b b>a a>k', { notas: { k: 'foto nova' } }]
      ] }
  ]);
});
