/* SD.tour.render: cartão do tour e destaque do item. Não bloqueia a tela; só SD.core.dom. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.tour = root.SD.tour || {};
    root.SD.tour.render = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  var ID = 'tour-cartao';
  var CLASSE = 'tour-alvo';

  /* acao: {rotulo, id, href?, principal?, aoClicar?}. Com href vira link, que leva o progresso junto. */
  function acao(a, doc) {
    var attrs = { class: a.principal ? 'botao tour-principal' : 'botao', id: a.id };
    var no;
    if (a.href) {
      attrs.href = a.href;
      no = dom.el('a', attrs, a.rotulo, doc);
    } else {
      attrs.type = 'button';
      no = dom.el('button', attrs, a.rotulo, doc);
    }
    if (a.aoClicar) { no.addEventListener('click', a.aoClicar); }
    return no;
  }

  function fechar(doc) {
    var antigo = doc.getElementById(ID);
    if (antigo && antigo.parentNode) { antigo.parentNode.removeChild(antigo); }
    if (doc.tourAlvo) {
      doc.tourAlvo.className = doc.tourAlvo.className.split(' ').filter(function (c) { return c && c !== CLASSE; }).join(' ');
      doc.tourAlvo = null;
    }
    if (doc.body) {
      doc.body.className = String(doc.body.className || '').split(' ').filter(function (c) { return c && c !== 'tour-aberto'; }).join(' ');
    }
  }

  /* c: {titulo, texto, contador?, acoes}. */
  function cartao(doc, c) {
    fechar(doc);
    var principal = null;
    var botoes = c.acoes.map(function (a) {
      var no = acao(a, doc);
      if (a.principal) { principal = no; }
      return no;
    });
    var no = dom.el('div', { id: ID, class: 'tour-cartao', role: 'dialog', 'aria-labelledby': 'tour-titulo', 'aria-describedby': 'tour-texto' }, [
      c.contador ? dom.el('p', { class: 'tour-contador' }, c.contador, doc) : null,
      dom.el('h2', { id: 'tour-titulo' }, c.titulo, doc),
      dom.el('p', { id: 'tour-texto' }, c.texto, doc),
      dom.el('div', { class: 'tour-acoes' }, botoes, doc)
    ], doc);
    doc.body.appendChild(no);
    doc.body.className = (doc.body.className ? doc.body.className + ' ' : '') + 'tour-aberto';
    if (principal && principal.focus) { principal.focus({ preventScroll: true }); }
    return no;
  }

  function achar(doc, alvo, secao) {
    var no = alvo.charAt(0) === '.' ? doc.querySelector && doc.querySelector(alvo) : doc.getElementById(alvo);
    return no && secao ? no.parentNode : no || null;
  }

  /* Contorna o item e rola até ele na hora; sem o item, o cartão aparece sozinho. */
  function destacar(doc, alvo, secao) {
    var no = achar(doc, alvo, secao);
    if (!no) { return null; }
    no.className = (no.className ? no.className + ' ' : '') + CLASSE;
    doc.tourAlvo = no;
    if (no.scrollIntoView) { no.scrollIntoView({ block: 'start', behavior: 'instant' }); }
    return no;
  }

  return { ID: ID, CLASSE: CLASSE, cartao: cartao, destacar: destacar, achar: achar, fechar: fechar };
});
