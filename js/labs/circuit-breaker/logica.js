/* Laboratório Circuit breaker: estados, limiar, tempo aberto e retry com backoff. Lógica pura. */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../../core/random.js') : root.SD.core.random);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica['circuit-breaker'] = api;
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  /* Fechado -> (limiar de falhas seguidas) -> aberto -> (tempoAberto) -> meio-aberto -> sucesso fecha, falha reabre. */
  function criarBreaker(c) {
    var estado = 'fechado';
    var falhas = 0;
    var abertoEm = 0;
    return {
      estado: function (t) {
        if (estado === 'aberto' && t - abertoEm >= c.tempoAberto) { estado = 'meio-aberto'; }
        return estado;
      },
      registrar: function (sucesso, t) {
        if (estado === 'meio-aberto') {
          if (sucesso) { estado = 'fechado'; falhas = 0; } else { estado = 'aberto'; abertoEm = t; }
        } else if (sucesso) {
          falhas = 0;
        } else {
          falhas += 1;
          if (falhas >= c.limiar) { estado = 'aberto'; abertoEm = t; }
        }
      }
    };
  }

  /* A dependência está fora do ar de quedaDe a quedaAte (ticks). Uma chamada por tick. */
  function simular(c) {
    var b = criarBreaker(c);
    var r = { sucessos: 0, falhasReais: 0, rejeitadas: 0, transicoes: [] };
    var ultimo = 'fechado';
    for (var t = 0; t < c.passos; t++) {
      var estado = b.estado(t);
      if (estado !== ultimo) { r.transicoes.push({ t: t, estado: estado }); ultimo = estado; }
      if (estado === 'aberto') { r.rejeitadas += 1; continue; }
      var ok = !(t >= c.quedaDe && t < c.quedaAte);
      if (ok) { r.sucessos += 1; } else { r.falhasReais += 1; }
      b.registrar(ok, t);
      var depois = b.estado(t);
      if (depois !== ultimo) { r.transicoes.push({ t: t, estado: depois }); ultimo = depois; }
    }
    return r;
  }

  /* Esperas de retry com backoff exponencial limitado por teto e jitter de ±jitter (fração). */
  function esperas(c) {
    var g = random(c.semente === undefined ? 2026 : c.semente);
    var lista = [];
    for (var k = 0; k < c.tentativas; k++) {
      var bruto = Math.min(c.teto, c.base * Math.pow(c.fator, k));
      lista.push(Math.round(bruto * (1 + (g.next() * 2 - 1) * c.jitter)));
    }
    return lista;
  }

  return { criarBreaker: criarBreaker, simular: simular, esperas: esperas };
});
