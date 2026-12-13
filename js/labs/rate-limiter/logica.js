/* Laboratório Rate limiter: token bucket, janela fixa e janela deslizante. Lógica pura. */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../../core/random.js') : root.SD.core.random);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica['rate-limiter'] = api;
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  var ALGORITMOS = ['token-bucket', 'janela-fixa', 'janela-deslizante'];

  /* Cada limitador tem permitir(t) (t em segundos, não decrescente) e devolve true quando aceita. */
  function tokenBucket(c) {
    var tokens = c.capacidade;
    var ultimo = 0;
    return {
      permitir: function (t) {
        tokens = Math.min(c.capacidade, tokens + (t - ultimo) * c.taxa);
        ultimo = t;
        if (tokens >= 1) { tokens -= 1; return true; }
        return false;
      }
    };
  }

  function janelaFixa(c) {
    var janelaAtual = null;
    var contador = 0;
    return {
      permitir: function (t) {
        var id = Math.floor(t / c.janela);
        if (id !== janelaAtual) { janelaAtual = id; contador = 0; }
        if (contador < c.limite) { contador += 1; return true; }
        return false;
      }
    };
  }

  function janelaDeslizante(c) {
    var aceitas = [];
    return {
      permitir: function (t) {
        while (aceitas.length && aceitas[0] <= t - c.janela) { aceitas.shift(); }
        if (aceitas.length < c.limite) { aceitas.push(t); return true; }
        return false;
      }
    };
  }

  function criar(algoritmo, c) {
    if (algoritmo === 'token-bucket') { return tokenBucket(c); }
    if (algoritmo === 'janela-fixa') { return janelaFixa(c); }
    if (algoritmo === 'janela-deslizante') { return janelaDeslizante(c); }
    throw new RangeError('rate-limiter: algoritmo desconhecido "' + algoritmo + '"');
  }

  /* Maior número de instantes dentro de qualquer intervalo [t, t + janela). */
  function maximoNaJanela(instantes, janela) {
    var max = 0;
    var ini = 0;
    for (var i = 0; i < instantes.length; i++) {
      while (instantes[i] - instantes[ini] >= janela) { ini += 1; }
      max = Math.max(max, i - ini + 1);
    }
    return max;
  }

  function simular(algoritmo, cfg, instantes) {
    var l = criar(algoritmo, cfg);
    var permitidas = instantes.filter(function (t) { return l.permitir(t); });
    return { permitidas: permitidas, negadas: instantes.length - permitidas.length,
      maxNaJanela: maximoNaJanela(permitidas, cfg.janela || 1) };
  }

  /* Padrões de chegada, em segundos: uniforme, rajada (tudo no começo) e fronteira (metade antes e metade depois da virada de janela). */
  function chegadas(c) {
    var g = random(c.semente === undefined ? 2026 : c.semente);
    var t = [];
    var i;
    if (c.padrao === 'fronteira') {
      for (i = 0; i < c.total; i++) {
        var antes = i < c.total / 2;
        t.push(antes ? c.janela - 0.001 * (c.total - i) / c.total - 0.0001 : c.janela + 0.0001 + 0.001 * i / c.total);
      }
      return t.sort(function (a, b) { return a - b; });
    }
    for (i = 0; i < c.total; i++) {
      t.push(c.padrao === 'rajada' ? g.next() * c.janela * 0.1 : g.next() * c.duracao);
    }
    return t.sort(function (a, b) { return a - b; });
  }

  return { criar: criar, simular: simular, chegadas: chegadas, maximoNaJanela: maximoNaJanela, ALGORITMOS: ALGORITMOS };
});
