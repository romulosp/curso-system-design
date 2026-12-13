/* Roteiro do nível 0: requisição, latência, throughput, gargalo e disponibilidade (a pizzaria do conteúdo). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (motor) {
  'use strict';
  var extras = ['cliente2', 'cliente3'];
  return motor.registrar({
    id: 'fundamentos',
    titulo: 'Uma requisição indo e voltando',
    nos: [
      { id: 'cliente2', rotulo: 'Cliente 2', x: 14, y: 18 },
      { id: 'cliente', rotulo: 'Cliente', x: 14, y: 50 },
      { id: 'cliente3', rotulo: 'Cliente 3', x: 14, y: 82 },
      { id: 'servidor', rotulo: 'Servidor', x: 50, y: 50 },
      { id: 'banco', rotulo: 'Banco de dados', x: 84, y: 50 }
    ],
    passos: [
      { legenda: 'Três peças, como numa pizzaria: o cliente pede, o servidor (atendente e cozinha) prepara e o banco de dados (o estoque) guarda os dados.',
        ocultos: extras },
      { legenda: 'O cliente envia uma requisição pela internet. Só a ida leva uns 40 ms. Latência até aqui: 40 ms.',
        ocultos: extras, ativos: ['cliente', 'servidor'], pacotes: [{ de: 'cliente', para: 'servidor' }] },
      { legenda: 'O servidor precisa de dados e consulta o banco: mais 5 ms. Latência até aqui: 45 ms.',
        ocultos: extras, ativos: ['servidor', 'banco'], pacotes: [{ de: 'servidor', para: 'banco' }] },
      { legenda: 'O banco devolve os dados (5 ms) e o servidor monta a resposta (10 ms). Latência até aqui: 60 ms.',
        ocultos: extras, ativos: ['banco', 'servidor'], pacotes: [{ de: 'banco', para: 'servidor' }] },
      { legenda: 'A resposta volta ao cliente: mais 40 ms. Latência total: 100 ms, o tempo entre pedir e receber.',
        ocultos: extras, ativos: ['servidor', 'cliente'], pacotes: [{ de: 'servidor', para: 'cliente' }] },
      { legenda: 'Agora muitos clientes pedem ao mesmo tempo. Quantos pedidos o sistema atende por segundo é o throughput.',
        ativos: ['cliente', 'cliente2', 'cliente3', 'servidor'],
        pacotes: [{ de: 'cliente', para: 'servidor' }, { de: 'cliente2', para: 'servidor' }, { de: 'cliente3', para: 'servidor' }] },
      { legenda: 'Todos os pedidos precisam do banco, que atende um número limitado por segundo. A parte mais lenta limita o sistema todo: é o gargalo, como um único forno para 200 pedidos.',
        ativos: ['banco'], pacotes: [{ de: 'servidor', para: 'banco' }] },
      { legenda: 'O banco cai. Sem ele, o servidor não consegue responder e o sistema fica fora do ar. Disponibilidade é o tempo em que tudo funciona: 99,9% são cerca de 8,8 horas fora por ano.',
        caidos: ['banco'], ativos: ['servidor'] }
    ]
  });
});
