/* SD.core.dom: criação segura de elementos. Texto sempre por textContent, nunca innerHTML. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.dom = api;
  }
})(typeof self !== 'undefined' ? self : this, function (root) {
  'use strict';

  function docPadrao(doc) {
    var d = doc || (root && root.document);
    if (!d) { throw new Error('dom: documento indisponível'); }
    return d;
  }

  function el(tag, attrs, filhos, doc) {
    var d = docPadrao(doc);
    var elemento = d.createElement(tag);
    Object.keys(attrs || {}).forEach(function (nome) {
      var valor = attrs[nome];
      if (valor === null || valor === undefined || valor === false) { return; }
      if (nome.indexOf('on') === 0 && typeof valor === 'function') {
        elemento.addEventListener(nome.slice(2).toLowerCase(), valor);
      } else if (nome === 'class') {
        elemento.className = Array.isArray(valor) ? valor.filter(Boolean).join(' ') : String(valor);
      } else if (nome === 'text') {
        elemento.textContent = String(valor);
      } else {
        elemento.setAttribute(nome, valor === true ? '' : String(valor));
      }
    });
    [].concat(filhos === undefined || filhos === null ? [] : filhos).forEach(function (filho) {
      if (filho === null || filho === undefined || filho === false) { return; }
      elemento.appendChild(typeof filho === 'object' ? filho : d.createTextNode(String(filho)));
    });
    return elemento;
  }

  function clear(elemento) {
    while (elemento.firstChild) { elemento.removeChild(elemento.firstChild); }
    return elemento;
  }

  function byId(id, doc) {
    return docPadrao(doc).getElementById(id);
  }

  return { el: el, clear: clear, byId: byId };
});
