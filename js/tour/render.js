/* SD.tour.render: cartão do tour, destaque do item e bloqueio do resto da página no tour obrigatório. */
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
  /* O botão de sair do aplicativo desktop continua valendo durante o bloqueio. */
  var LIVRES = [ID, 'btn-sair-app'];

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

  /* inert: sem clique nem teclado em tudo que não é o cartão. */
  function travar(doc, sim) {
    Array.prototype.forEach.call(doc.body.children, function (no) {
      var id = no.getAttribute && no.getAttribute('id');
      no.inert = sim && LIVRES.indexOf(id) < 0;
    });
  }

  function fechar(doc) {
    var antigo = doc.getElementById(ID);
    if (antigo && antigo.parentNode) { antigo.parentNode.removeChild(antigo); }
    if (doc.tourAlvo) {
      doc.tourAlvo.className = doc.tourAlvo.className.split(' ').filter(function (c) { return c && c !== CLASSE; }).join(' ');
      doc.tourAlvo = null;
    }
    if (doc.body) {
      travar(doc, false);
      doc.body.className = String(doc.body.className || '').split(' ').filter(function (c) { return c && c !== 'tour-aberto'; }).join(' ');
    }
  }

  /* c: {titulo, texto, contador?, acoes, travado?}. */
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
    if (c.travado) { travar(doc, true); }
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

  return { ID: ID, CLASSE: CLASSE, cartao: cartao, destacar: destacar, achar: achar, travar: travar, fechar: fechar };
});
