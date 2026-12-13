/* SD.labs.registro: catálogo dos laboratórios. Cada render.js registra a sua definição. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.registro = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var IDS = ['load-balancer', 'cache', 'replicas', 'rate-limiter', 'fila', 'sharding', 'circuit-breaker', 'eventos-cqrs'];

  function validar(d) {
    var erro = function (m) { throw new TypeError('labs: laboratório "' + (d && d.id) + '" inválido: ' + m); };
    if (!d || IDS.indexOf(d.id) < 0) { erro('ID fora do catálogo'); }
    ['titulo', 'objetivo'].forEach(function (c) { if (typeof d[c] !== 'string' || d[c].length < 10) { erro(c); } });
    if (!Array.isArray(d.passos) || d.passos.length < 3) { erro('passos (mínimo 3)'); }
    if (!Array.isArray(d.controles) || d.controles.length < 1) { erro('controles'); }
    d.controles.forEach(function (c) {
      if (!c.id || !c.rotulo || (c.tipo !== 'numero' && c.tipo !== 'opcoes')) { erro('controle ' + c.id); }
      if (c.tipo === 'numero' && !(c.min <= c.padrao && c.padrao <= c.max)) { erro('padrão do controle ' + c.id); }
      if (c.tipo === 'opcoes' && !(c.opcoes || []).some(function (o) { return o.valor === c.padrao; })) { erro('padrão do controle ' + c.id); }
    });
    if (typeof d.executar !== 'function') { erro('executar'); }
    var p = d.pergunta;
    if (!p || !p.enunciado || !Array.isArray(p.alternativas) || p.alternativas.length < 3 || p.alternativas.length > 4 ||
        !(p.correta >= 0 && p.correta < p.alternativas.length) || !p.explicacao) { erro('pergunta'); }
  }

  function create() {
    var mapa = {};
    return {
      registrar: function (d) {
        validar(d);
        if (mapa[d.id]) { throw new Error('labs: laboratório duplicado "' + d.id + '"'); }
        mapa[d.id] = d;
        return d;
      },
      lista: function () { return IDS.filter(function (i) { return mapa[i]; }).map(function (i) { return mapa[i]; }); },
      porId: function (id) { return Object.prototype.hasOwnProperty.call(mapa, id) ? mapa[id] : null; },
      IDS: IDS
    };
  }

  var padrao = create();
  padrao.create = create;
  return padrao;
});
