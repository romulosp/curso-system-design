/* SD.app.paginaSimples: cabeçalho e tema das páginas só de texto (privacidade.html). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else {
    root.SD.app.paginaSimples = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function prefereEscuro(win) {
    try { return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var tema = SD.core.tema.create({ store: SD.core.store, events: SD.core.events, raiz: doc.documentElement,
      preferenciaEscura: prefereEscuro(win) });
    SD.app.renderCabecalho.montar(SD.core.dom.byId('cabecalho', doc),
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'privacidade.html'), tema, doc);
    return { tema: tema };
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro };
});
