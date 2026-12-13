/* SD.simulador.padroes: interruptores dos padrões e parâmetros-base do modelo. Lógica pura. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.simulador = root.SD.simulador || {};
    root.SD.simulador.padroes = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PADROES = [
    { id: 'load-balancer', nome: 'Load balancer + autoscaling', dica: 'Vários servidores; novos levam 60 s para entrar.' },
    { id: 'cache', nome: 'Cache (90% de acerto)', dica: 'Leituras repetidas não chegam ao banco.' },
    { id: 'replicas', nome: 'Réplicas de leitura (3)', dica: 'Multiplica a capacidade de leitura do banco.' },
    { id: 'rate-limiting', nome: 'Rate limiting + sala de espera', dica: 'Limita a entrada; o excesso espera e, depois de 5 minutos, é recusado.' },
    { id: 'fila', nome: 'Fila assíncrona de escritas', dica: 'Aceita a escrita na hora e grava no ritmo do banco.' },
    { id: 'circuit-breaker', nome: 'Circuit breaker', dica: 'Para de chamar o banco que falha e responde com plano B.' },
    { id: 'sharding', nome: 'Sharding (4 shards)', dica: 'Multiplica a capacidade de escrita.' }
  ];

  /* Parâmetros-base do modelo (D2 da spec). Mude aqui, nunca espalhado no motor. */
  var BASE = {
    dt: 0.1, capacidadeServidor: 500, servicoMs: 50, fracaoLeitura: 0.9, bancoLeitura: 2000, bancoEscrita: 1000,
    timeout: 3, acertoCache: 0.9, aquecimentoCache: 30, replicas: 3, shards: 4, desequilibrioShards: 0.8,
    servidoresIniciais: 4, servidoresMax: 400, utilizacaoAlvo: 0.6, atrasoEscala: 60, fracaoEntrada: 0.9,
    esperaMaxSala: 300, backlogMax: 5000000, janelaBreaker: 5, limiteBreaker: 0.5, aberturaBreaker: 10, ruido: 0.03,
    custo: { servidor: 0.4, noBanco: 1.2, shard: 1.5, cache: 0.8, fila: 0.3 }
  };

  function configurar(ids) {
    var ativos = ids || [];
    var conhecidos = PADROES.map(function (p) { return p.id; });
    ativos.forEach(function (id) {
      if (conhecidos.indexOf(id) < 0) { throw new RangeError('simulador: padrão desconhecido "' + id + '"'); }
    });
    var tem = function (id) { return ativos.indexOf(id) >= 0; };
    return {
      ids: conhecidos.filter(tem),
      balanceador: tem('load-balancer'),
      servidoresIniciais: tem('load-balancer') ? BASE.servidoresIniciais : 1,
      cache: tem('cache'),
      replicas: tem('replicas') ? BASE.replicas : 0,
      limite: tem('rate-limiting'),
      fila: tem('fila'),
      breaker: tem('circuit-breaker'),
      shards: tem('sharding') ? BASE.shards : 1
    };
  }

  return { PADROES: PADROES, BASE: BASE, configurar: configurar };
});
