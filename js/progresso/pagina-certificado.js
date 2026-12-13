/* SD.progresso.paginaCertificado: ponto de entrada do certificado.html (página própria para imprimir). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.paginaCertificado = api;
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
    var dom = SD.core.dom;
    var P = SD.progresso;
    var tema = SD.core.tema.create({ store: SD.core.store, events: SD.core.events, raiz: doc.documentElement, preferenciaEscura: prefereEscuro(win) });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc), SD.app.navegacao.itens(win.location ? win.location.pathname : 'certificado.html'), tema, doc);
    var alvo = dom.byId('certificado', doc);
    var ctx = P.contexto.montar(SD);
    var liberado = P.certificado.disponivel(ctx.niveis);
    if (!liberado) {
      P.render.bloqueado(alvo, doc);
      return { liberado: false };
    }
    var titulos = SD.app.trilha.niveis().map(function (n) { return n.titulo; });
    var dados = P.certificado.dados({ nome: P.certificado.nome(SD.core.store), niveis: ctx.niveis, titulos: titulos, agora: new Date() });
    P.render.certificado(alvo, dados, { aoImprimir: function () { win.print(); } }, doc);
    if (P.certificado.avancado(ctx.niveis)) {
      var extra = dom.el('div', { class: 'certificado-avancado' }, [], doc);
      alvo.appendChild(extra);
      P.render.certificado(extra, P.certificado.dados({ nome: dados.nome, niveis: ctx.niveis, titulos: titulos,
        agora: new Date(), avancado: true }), { aoImprimir: function () { win.print(); } }, doc);
    }
    return { liberado: true, dados: dados, tema: tema };
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro };
});
