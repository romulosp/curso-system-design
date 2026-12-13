/* SD.progresso.historico: último panorama de cada avaliação, em sd.v1.progresso.panoramas via SD.core.store. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.historico = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHAVE = 'progresso.panoramas';

  function valido(p) {
    return !!p && typeof p === 'object' && typeof p.etapaId === 'string' && typeof p.titulo === 'string' &&
      typeof p.nota === 'number' && Array.isArray(p.cobriu) && Array.isArray(p.melhorar) && Array.isArray(p.estudar) && Array.isArray(p.fortes);
  }

  function todos(store) {
    var bruto = store.get(CHAVE, {});
    var limpo = {};
    if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) { return limpo; }
    Object.keys(bruto).forEach(function (id) { if (valido(bruto[id]) && bruto[id].etapaId === id) { limpo[id] = bruto[id]; } });
    return limpo;
  }

  /* Mantém o melhor panorama aprovado; um reprovado só ocupa o lugar de outro reprovado. */
  function salvar(store, p) {
    var t = todos(store);
    var atual = t[p.etapaId];
    if (atual && atual.aprovado && (!p.aprovado || atual.nota > p.nota)) { return false; }
    t[p.etapaId] = p;
    store.set(CHAVE, t);
    return true;
  }

  return { todos: todos, salvar: salvar, CHAVE: CHAVE };
});
