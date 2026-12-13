/* Laboratório Eventos e CQRS: fan-out de um post para timelines e projeção a partir do log. Lógica pura. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica['eventos-cqrs'] = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ESTRATEGIAS = ['push', 'pull', 'hibrido'];

  /* push (fan-out na escrita): 1 escrita por seguidor; a leitura consulta 1 timeline pronta.
   * pull (fan-out na leitura): 1 escrita no log; a leitura junta os posts de quem a pessoa segue.
   * híbrido: push para autores comuns e pull para famosos (seguidores >= limiarFamoso). */
  function fanout(c) {
    if (ESTRATEGIAS.indexOf(c.estrategia) < 0) { throw new RangeError('eventos-cqrs: estratégia desconhecida "' + c.estrategia + '"'); }
    var modo = c.estrategia === 'hibrido' ? (c.seguidores >= c.limiarFamoso ? 'pull' : 'push') : c.estrategia;
    return modo === 'push'
      ? { modo: 'push', escritas: c.seguidores, consultasNaLeitura: 1 }
      : { modo: 'pull', escritas: 1, consultasNaLeitura: Math.max(1, c.seguindo) };
  }

  /* Modelo de leitura (CQRS): reconstrói as timelines só a partir do log de eventos. Idempotente. */
  function projetar(eventos, seguidoresDe) {
    var vistos = {};
    var timelines = {};
    eventos.forEach(function (e) {
      if (vistos[e.id]) { return; }
      vistos[e.id] = true;
      (seguidoresDe[e.autor] || []).forEach(function (u) { (timelines[u] = timelines[u] || []).push(e); });
    });
    Object.keys(timelines).forEach(function (u) {
      timelines[u].sort(function (a, b) { return b.t - a.t; });
    });
    return timelines;
  }

  return { fanout: fanout, projetar: projetar, ESTRATEGIAS: ESTRATEGIAS };
});
