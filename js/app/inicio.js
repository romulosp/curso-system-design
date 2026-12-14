/* SD.app.inicio: ponto de entrada do index.html. Liga store, tema, eventos e renderização. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.app = root.SD.app || {};
    root.SD.app.inicio = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function prefereEscuro(win) {
    try {
      return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var tema = SD.core.tema.create({
      store: SD.core.store,
      events: SD.core.events,
      raiz: doc.documentElement,
      preferenciaEscura: prefereEscuro(win)
    });
    var cabecalho = SD.core.dom.byId('cabecalho', doc);
    var trilha = SD.core.dom.byId('trilha', doc);
    var pagina = win.location ? win.location.pathname : 'index.html';
    SD.app.renderCabecalho.montar(cabecalho, SD.app.navegacao.itens(pagina), tema, doc);
    var ctx = SD.progresso && SD.quiz && SD.conteudo ? SD.progresso.contexto.montar(SD) : null;
    var niveis = SD.app.trilha.niveis(function (n) { return ctx ? ctx.niveis[n].estado : 'liberado'; })
      .map(function (n) {
        n.motivo = ctx ? ctx.niveis[n.numero].motivo : '';
        if (SD.conteudo && SD.conteudo.tempo) { n.minutos = SD.conteudo.tempo.doNivel(SD.conteudo.registro.porNivel(n.numero)); }
        return n;
      });
    SD.app.renderTrilha.montar(trilha, niveis, doc);
    SD.app.tema = tema;
    return { tema: tema, contexto: ctx };
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro };
});
