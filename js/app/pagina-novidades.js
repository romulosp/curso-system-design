/* SD.app.paginaNovidades: ponto de entrada do novidades.html. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else {
    root.SD.app.paginaNovidades = api;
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
    var dom = SD.core.dom;
    var tema = SD.core.tema.create({ store: SD.core.store, events: SD.core.events, raiz: doc.documentElement,
      preferenciaEscura: prefereEscuro(win) });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc),
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'novidades.html'), tema, doc);
    var alvo = dom.clear(dom.byId('novidades', doc));
    alvo.appendChild(dom.el('h1', {}, 'O que há de novo', doc));
    alvo.appendChild(dom.el('p', { class: 'introducao' }, 'Versão atual: ' + SD.core.versao.NUMERO + '. ' + SD.core.versao.CREDITO + '.', doc));
    SD.core.versao.NOVIDADES.forEach(function (v) {
      alvo.appendChild(dom.el('h2', {}, 'Versão ' + v.versao + ' · ' + v.data.split('-').reverse().join('/'), doc));
      alvo.appendChild(dom.el('ul', {}, v.itens.map(function (t) { return dom.el('li', {}, t, doc); }), doc));
    });
    return { tema: tema };
  }

  return { iniciar: iniciar };
});
