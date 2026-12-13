/* Laboratório Sharding: hash simples, consistent hashing e hot key. Lógica pura. */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../../core/random.js') : root.SD.core.random);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica.sharding = api;
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  /* FNV-1a de 32 bits com acabamento de mistura (murmur3) para espalhar bem chaves parecidas. */
  function hash(texto) {
    var h = 0x811c9dc5;
    for (var i = 0; i < texto.length; i++) { h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193) >>> 0; }
    h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0;
    h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  }

  function hashSimples(chave, n) { return hash(chave) % n; }

  /* Anel com `virtuais` pontos por shard; a chave vai para o primeiro ponto com hash maior ou igual. */
  function criarAnel(shards, virtuais) {
    var pontos = [];
    for (var s = 0; s < shards; s++) {
      for (var v = 0; v < virtuais; v++) { pontos.push({ h: hash('shard-' + s + '#' + v), shard: s }); }
    }
    pontos.sort(function (a, b) { return a.h - b.h; });
    return {
      shardDe: function (chave) {
        var h = hash(chave);
        var lo = 0;
        var hi = pontos.length;
        while (lo < hi) { var m = (lo + hi) >> 1; if (pontos[m].h < h) { lo = m + 1; } else { hi = m; } }
        return pontos[lo % pontos.length].shard;
      },
      pontos: pontos.length
    };
  }

  /* Fração de chaves que muda de shard ao passar de n para n+1 shards. */
  function fracaoMovida(estrategia, n, chaves, virtuais) {
    var antes = estrategia === 'consistente' ? criarAnel(n, virtuais) : null;
    var depois = estrategia === 'consistente' ? criarAnel(n + 1, virtuais) : null;
    var moveu = 0;
    for (var i = 0; i < chaves; i++) {
      var k = 'chave-' + i;
      var a = antes ? antes.shardDe(k) : hashSimples(k, n);
      var b = depois ? depois.shardDe(k) : hashSimples(k, n + 1);
      if (a !== b) { moveu += 1; }
    }
    return moveu / chaves;
  }

  /* Carga por shard: hotPct% das requisições vão a uma só chave; com salting ela vira hot#0..hot#n-1. */
  function cargaPorShard(c) {
    var g = random(c.semente === undefined ? 2026 : c.semente);
    var anel = c.estrategia === 'consistente' ? criarAnel(c.shards, c.virtuais || 100) : null;
    var contagem = [];
    for (var s = 0; s < c.shards; s++) { contagem.push(0); }
    for (var i = 0; i < c.requisicoes; i++) {
      var quente = g.next() * 100 < c.hotPct;
      var chave = quente ? 'hot' + (c.salting ? '#' + g.int(0, c.shards - 1) : '') : 'u' + g.int(0, 99999);
      contagem[anel ? anel.shardDe(chave) : hashSimples(chave, c.shards)] += 1;
    }
    var max = Math.max.apply(null, contagem);
    return { contagem: contagem, maxima: max, parteMaxima: max / c.requisicoes };
  }

  return { hash: hash, hashSimples: hashSimples, criarAnel: criarAnel, fracaoMovida: fracaoMovida, cargaPorShard: cargaPorShard };
});
