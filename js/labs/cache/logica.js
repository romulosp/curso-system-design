/* Laboratório Cache: LRU, LFU, TTL, capacidade e cache stampede. Lógica pura. */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../../core/random.js') : root.SD.core.random);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica.cache = api;
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  function criarCache(cfg) {
    if (cfg.politica !== 'lru' && cfg.politica !== 'lfu') { throw new RangeError('cache: política desconhecida "' + cfg.politica + '"'); }
    var itens = {};
    var tamanho = 0;
    var uso = 0;
    var st = { acertos: 0, erros: 0, evicoes: 0, expirados: 0 };

    function remover(chave) { delete itens[chave]; tamanho -= 1; }

    function pior(a, b) {
      if (cfg.politica === 'lru') { return a.usado < b.usado; }
      return a.freq < b.freq || (a.freq === b.freq && a.usado < b.usado);
    }

    function evitar() {
      var vitima = null;
      Object.keys(itens).forEach(function (k) {
        if (vitima === null || pior(itens[k], itens[vitima])) { vitima = k; }
      });
      remover(vitima);
      st.evicoes += 1;
    }

    return {
      get: function (chave, t) {
        var it = itens[chave];
        if (it && it.expira <= t) { remover(chave); st.expirados += 1; it = null; }
        if (!it) { st.erros += 1; return false; }
        it.freq += 1;
        it.usado = ++uso;
        st.acertos += 1;
        return true;
      },
      set: function (chave, t) {
        var it = itens[chave];
        if (it) { it.expira = t + cfg.ttl; it.usado = ++uso; return; }
        if (tamanho >= cfg.capacidade) { evitar(); }
        itens[chave] = { freq: 1, usado: ++uso, expira: t + cfg.ttl };
        tamanho += 1;
      },
      tem: function (chave) { return Object.prototype.hasOwnProperty.call(itens, chave); },
      tamanho: function () { return tamanho; },
      stats: function () { return Object.assign({}, st); }
    };
  }

  /* Chaves com popularidade 1/(posição+1)^skew; cada requisição é um instante de tempo. */
  function simular(c) {
    var g = random(c.semente === undefined ? 2026 : c.semente);
    var acumulado = [];
    var soma = 0;
    for (var i = 0; i < c.chaves; i++) { soma += 1 / Math.pow(i + 1, c.skew); acumulado.push(soma); }
    var cache = criarCache({ politica: c.politica, capacidade: c.capacidade, ttl: c.ttl });
    for (var t = 0; t < c.requisicoes; t++) {
      var alvo = g.next() * soma;
      var lo = 0;
      var hi = acumulado.length - 1;
      while (lo < hi) {
        var meio = (lo + hi) >> 1;
        if (acumulado[meio] < alvo) { lo = meio + 1; } else { hi = meio; }
      }
      var chave = 'k' + lo;
      if (!cache.get(chave, t)) { cache.set(chave, t); }
    }
    var s = cache.stats();
    return Object.assign(s, { taxaAcerto: s.acertos / c.requisicoes });
  }

  /* Cache stampede: a chave quente expira e `concorrentes` requisições chegam juntas. */
  function stampede(c) {
    var n = Math.max(1, c.concorrentes);
    return c.protecao ? { cargasNoBanco: 1, esperaram: n - 1 } : { cargasNoBanco: n, esperaram: 0 };
  }

  return { criarCache: criarCache, simular: simular, stampede: stampede };
});
