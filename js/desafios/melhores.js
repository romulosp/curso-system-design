/* SD.desafios.melhores: melhor pontuação de cada desafio, em sd.v1.desafios.melhores via SD.core.store. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.melhores = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHAVE = 'desafios.melhores';

  function valido(v) {
    return v && typeof v === 'object' && typeof v.pontuacao === 'number' && v.pontuacao >= 0 && v.pontuacao <= 100 && Array.isArray(v.padroes);
  }

  function create(opcoes) {
    var store = opcoes.store;

    function todos() {
      var bruto = store.get(CHAVE, {});
      var limpo = {};
      if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) { return limpo; }
      Object.keys(bruto).forEach(function (id) { if (valido(bruto[id])) { limpo[id] = bruto[id]; } });
      return limpo;
    }

    return {
      todos: todos,
      melhor: function (id) { return todos()[id] || null; },
      /* Devolve true quando a tentativa vira o melhor resultado. */
      registrar: function (id, pontuacao, padroes) {
        var t = todos();
        if (t[id] && t[id].pontuacao >= pontuacao) { return false; }
        t[id] = { pontuacao: pontuacao, padroes: padroes.slice() };
        store.set(CHAVE, t);
        return true;
      }
    };
  }

  return { create: create, CHAVE: CHAVE };
});
