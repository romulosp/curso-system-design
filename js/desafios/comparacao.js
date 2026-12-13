/* SD.desafios.comparacao: diferenças entre a escolha da pessoa e a solução de referência. Lógica pura. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.comparacao = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* custos: custo extra por hora de cada padrão no modelo, só para explicar o que sobrou. */
  var CUSTO_EXTRA = { 'load-balancer': 'servidores extras', cache: 'cache (0,80 por hora)', replicas: 'três nós de leitura (3,60 por hora)',
    'rate-limiting': 'quase nenhum custo, mas a pessoa espera', fila: 'fila (0,30 por hora)', 'circuit-breaker': 'quase nenhum custo',
    sharding: 'três shards extras (4,50 por hora)' };

  function comparar(desafio, escolha) {
    var ref = desafio.referencia;
    var faltou = ref.passos.filter(function (p) { return escolha.indexOf(p.padrao) < 0; })
      .map(function (p) { return { padrao: p.padrao, porque: p.porque, tradeoff: p.tradeoff }; });
    var sobrou = escolha.filter(function (id) { return ref.padroes.indexOf(id) < 0; })
      .map(function (id) { return { padrao: id, custo: CUSTO_EXTRA[id] || 'custo adicional' }; });
    var acertou = escolha.filter(function (id) { return ref.padroes.indexOf(id) >= 0; });
    return { faltou: faltou, sobrou: sobrou, acertou: acertou, igual: !faltou.length && !sobrou.length };
  }

  return { comparar: comparar, CUSTO_EXTRA: CUSTO_EXTRA };
});
