/* Laboratório Fila: produtores, consumidores, reprocessamento, fila de mensagens mortas (DLQ) e idempotência. */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../../core/random.js') : root.SD.core.random);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica.fila = api;
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  /* Por tick: os produtores publicam e cada consumidor processa uma mensagem. Falha volta ao fim da fila
   * até maxTentativas e depois vai para a DLQ. Entrega duplicada (at-least-once) reentrega a mensagem já
   * concluída; sem idempotência o efeito é aplicado de novo. */
  function simular(c) {
    var g = random(c.semente === undefined ? 2026 : c.semente);
    var fila = [];
    var publicadas = 0;
    var r = { mensagens: c.mensagens, concluidas: 0, dlq: 0, tentativas: 0, efeitos: 0, efeitosDuplicados: 0, ticks: 0, entregasDuplicadas: 0 };
    var feitas = {};
    var limite = c.mensagens * Math.max(1, c.maxTentativas) * 4 + 100;
    while ((publicadas < c.mensagens || fila.length) && r.ticks < limite) {
      r.ticks += 1;
      for (var p = 0; p < c.produtores && publicadas < c.mensagens; p++) { fila.push({ id: publicadas++, tent: 0, dup: false }); }
      for (var k = 0; k < c.consumidores && fila.length; k++) {
        var m = fila.shift();
        if (m.dup) {
          if (!c.idempotente || !feitas[m.id]) { r.efeitos += 1; r.efeitosDuplicados += 1; }
          continue;
        }
        r.tentativas += 1;
        if (g.next() < c.taxaFalha) {
          m.tent += 1;
          if (m.tent >= c.maxTentativas) { r.dlq += 1; } else { fila.push(m); }
          continue;
        }
        r.concluidas += 1;
        r.efeitos += 1;
        feitas[m.id] = true;
        if (g.next() < c.taxaDuplicada) { r.entregasDuplicadas += 1; fila.push({ id: m.id, tent: 0, dup: true }); }
      }
    }
    return r;
  }

  return { simular: simular };
});
