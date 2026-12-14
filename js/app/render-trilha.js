/* SD.app.renderTrilha: monta os cartões dos níveis. Estado mostrado com texto e ícone, não só cor (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'), require('./trilha.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.app = root.SD.app || {};
    root.SD.app.renderTrilha = factory(root.SD.core.dom, root.SD.app.trilha);
  }
})(typeof self !== 'undefined' ? self : this, function (dom, trilha) {
  'use strict';

  var SIMBOLOS = ['›_', '⋮─⋮', '◈', '▤', '⌘', '◎', '⌁', '▥', '✧'];

  function cartao(nivel, doc) {
    var estado = trilha.rotuloEstado(nivel.estado);
    var idTitulo = 'nivel-' + nivel.numero + '-titulo';
    return dom.el('li', { class: ['cartao-nivel', 'estado-' + nivel.estado], 'data-nivel': nivel.numero }, [
      dom.el('article', { 'aria-labelledby': idTitulo }, [
        dom.el('p', { class: 'nivel-numero' }, 'Nível ' + nivel.numero, doc),
        dom.el('span', { class: 'icone-arquitetura', 'aria-hidden': 'true' }, SIMBOLOS[nivel.numero], doc),
        dom.el('h2', { id: idTitulo }, nivel.titulo, doc),
        dom.el('p', { class: 'nivel-quando' }, nivel.quando, doc),
        dom.el('ul', { class: 'nivel-padroes', 'aria-label': 'Padrões do nível' },
          nivel.padroes.map(function (p) { return dom.el('li', {}, p, doc); }), doc),
        nivel.minutos ? dom.el('p', { class: 'nivel-tempo' }, [dom.el('span', { 'aria-hidden': 'true' }, '⏱ ', doc),
          '≈ ' + nivel.minutos + ' min de leitura'], doc) : null,
        dom.el('p', { class: 'nivel-estado' }, [
          dom.el('span', { 'aria-hidden': 'true' }, estado.icone + ' ', doc),
          estado.rotulo
        ], doc),
        nivel.estado === 'bloqueado' ?
          dom.el('p', { class: 'nivel-motivo' }, nivel.motivo || 'Conclua os níveis anteriores para liberar.', doc) :
          dom.el('a', { class: 'link-nivel', href: 'nivel.html?n=' + nivel.numero,
            'aria-describedby': idTitulo }, 'Estudar o nível ' + nivel.numero, doc)
      ], doc)
    ], doc);
  }

  function montar(container, niveis, doc) {
    dom.clear(container);
    container.appendChild(dom.el('ol', { class: 'trilha', 'aria-label': 'Trilha de níveis' },
      niveis.map(function (n) { return cartao(n, doc); }), doc));
    return container;
  }

  return { montar: montar, cartao: cartao };
});
