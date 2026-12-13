/* SD.core.namespace: cria caminhos no namespace global sem apagar o que existe.
 * Primeiro script de toda página. Padrão UMD: window.SD no navegador, module.exports no Node. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.namespace = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function ensure(base, caminho) {
    if (!base || typeof base !== 'object') {
      throw new TypeError('namespace.ensure: base precisa ser um objeto');
    }
    if (typeof caminho !== 'string' || caminho.trim() === '') {
      throw new TypeError('namespace.ensure: caminho precisa ser um texto como "a.b.c"');
    }
    var partes = caminho.split('.');
    var atual = base;
    for (var i = 0; i < partes.length; i++) {
      var nome = partes[i];
      if (nome === '') {
        throw new TypeError('namespace.ensure: caminho com parte vazia: ' + caminho);
      }
      if (!atual[nome] || typeof atual[nome] !== 'object') {
        atual[nome] = {};
      }
      atual = atual[nome];
    }
    return atual;
  }

  return { ensure: ensure };
});
