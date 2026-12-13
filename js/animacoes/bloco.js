/* SD.animacoes.bloco: "Ver animação" fechado embaixo de um bloco do conteúdo. A animação só é montada na primeira
 * vez que a pessoa abre, para a página não ficar pesada. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../core/dom.js'), require('./render.js')); }
  else { root.SD.animacoes.bloco = factory(root.SD.core.dom, root.SD.animacoes.render); }
})(typeof self !== 'undefined' ? self : this, function (dom, render) {
  'use strict';

  function bloco(roteiro, doc) {
    if (!roteiro) { return null; }
    var montado = false;
    var detalhes = dom.el('details', { class: 'anim-bloco', 'data-roteiro': roteiro.id },
      [dom.el('summary', {}, 'Ver animação: ' + roteiro.titulo, doc)], doc);
    detalhes.addEventListener('toggle', function () {
      if (montado || !detalhes.open) { return; }
      montado = true;
      detalhes.appendChild(render.montar(roteiro, { doc: doc }));
    });
    return detalhes;
  }

  return { bloco: bloco };
});
