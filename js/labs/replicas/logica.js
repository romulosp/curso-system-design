/* Laboratório Réplicas de leitura: atraso de replicação e leitura desatualizada. Lógica pura. */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../../core/random.js') : root.SD.core.random);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica.replicas = api;
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  /* Cada usuário tem uma chave. Escritas e leituras acontecem em instantes aleatórios (ms). A réplica só
   * enxerga uma escrita `atrasoMs` depois. Leitura do próprio autor pode ir ao primário (read-your-writes). */
  function simular(c) {
    var g = random(c.semente === undefined ? 2026 : c.semente);
    var duracao = c.duracaoSeg * 1000;
    var escritas = {};
    var i;
    for (i = 0; i < c.escritas; i++) {
      var u = g.int(0, c.usuarios - 1);
      (escritas[u] = escritas[u] || []).push(g.next() * duracao);
    }
    var r = { leituras: 0, desatualizadas: 0, doAutor: 0, doAutorDesatualizadas: 0, lidasDoPrimario: 0 };
    for (i = 0; i < c.leituras; i++) {
      var usuario = g.int(0, c.usuarios - 1);
      var proprio = g.next() < 0.5;
      var t = g.next() * duracao;
      var ultima = (escritas[usuario] || []).reduce(function (m, w) { return w <= t && w > m ? w : m; }, -Infinity);
      r.leituras += 1;
      if (proprio) { r.doAutor += 1; }
      if (proprio && c.primarioMs > 0 && t - ultima < c.primarioMs) { r.lidasDoPrimario += 1; continue; }
      if (t - ultima < c.atrasoMs) {
        r.desatualizadas += 1;
        if (proprio) { r.doAutorDesatualizadas += 1; }
      }
    }
    r.taxa = r.leituras ? r.desatualizadas / r.leituras : 0;
    return r;
  }

  return { simular: simular };
});
