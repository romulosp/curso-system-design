/* SD.guia.pagina: ponto de entrada do guia.html. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else {
    root.SD.guia.pagina = api;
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
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'guia.html'), tema, doc);
    var alvo = dom.clear(dom.byId('guia', doc));
    alvo.appendChild(dom.el('h1', {}, 'Que padrão usar?', doc));
    alvo.appendChild(dom.el('p', { class: 'introducao' },
      'Comece pelo que você está vendo. Abra o sintoma para ver o padrão, o preço dele e o que tentar antes.', doc));
    var animar = SD.animacoes ? function (id) { return SD.animacoes.bloco.bloco(SD.animacoes.motor.obter(id), doc); } : null;
    alvo.appendChild(SD.guia.render.montar(SD.guia.dados, { itemDe: SD.conteudo.registro.porId, animar: animar }, doc));
    return { tema: tema };
  }

  return { iniciar: iniciar };
});
