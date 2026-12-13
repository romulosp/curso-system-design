/* SD.animacoes.render: monta qualquer roteiro (o palco vem de SD.animacoes.tipos) com controles e legenda.
 * Começa parado. Com "reduzir movimento", nada se desloca. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'), require('./motor.js'), require('./tipos.js'), root);
  } else {
    root.SD.animacoes.render = factory(root.SD.core.dom, root.SD.animacoes.motor, root.SD.animacoes.tipos, root);
  }
})(typeof self !== 'undefined' ? self : this, function (dom, motor, tipos, root) {
  'use strict';

  var INTERVALO = 2200;
  var VELOCIDADES = [['0.5', 'Devagar'], ['1', 'Normal'], ['2', 'Rápido']];

  /* opcoes: { doc, janela } (padrão: ambiente do navegador). */
  function montar(roteiro, opcoes) {
    var o = opcoes || {};
    var doc = o.doc;
    var win = o.janela || root;
    var estado = motor.create(roteiro.passos.length);
    var velocidade = 1;
    var timer = null;
    var palco = tipos[roteiro.tipo || 'diagrama'](roteiro, doc, win);
    var legenda = dom.el('p', { class: 'anim-legenda', 'aria-live': 'polite' }, '', doc);
    var contador = dom.el('span', { class: 'anim-contador' }, '', doc);

    function botao(rotulo, acao) {
      return dom.el('button', { type: 'button', class: 'botao anim-botao', onclick: function () { acao(); desenhar(); agendar(); } }, rotulo, doc);
    }

    var tocar = botao('Reproduzir', function () { if (estado.tocando()) { estado.pausar(); } else { estado.tocar(); } });
    var seletor = dom.el('select', { class: 'anim-velocidade', 'aria-label': 'Velocidade' }, VELOCIDADES.map(function (v) {
      return dom.el('option', { value: v[0], selected: v[0] === '1' }, v[1], doc);
    }), doc);
    seletor.value = '1';
    seletor.addEventListener('change', function () { velocidade = Number(seletor.value) || 1; agendar(); });

    function desenhar() {
      var p = roteiro.passos[estado.passo()];
      palco.desenhar(p);
      legenda.textContent = p.legenda;
      contador.textContent = 'Passo ' + (estado.passo() + 1) + ' de ' + roteiro.passos.length;
      tocar.textContent = estado.tocando() ? 'Pausar' : 'Reproduzir';
    }

    function agendar() {
      if (timer !== null) { win.clearTimeout(timer); timer = null; }
      if (!estado.tocando()) { return; }
      timer = win.setTimeout(function () { timer = null; estado.avancar(); desenhar(); agendar(); }, INTERVALO / velocidade);
    }

    var controles = dom.el('div', { class: 'anim-controles', role: 'group', 'aria-label': 'Controles da animação' },
      [tocar, botao('Anterior', estado.anterior), botao('Próximo', estado.proximo), botao('Reiniciar', estado.reiniciar), seletor, contador], doc);
    var descricao = dom.el('details', { class: 'anim-descricao' }, [dom.el('summary', {}, 'Descrição em texto', doc),
      dom.el('ol', {}, roteiro.passos.map(function (p) { return dom.el('li', {}, p.legenda, doc); }), doc)], doc);
    var figura = dom.el('figure', { class: 'animacao', 'data-animacao': roteiro.id },
      [dom.el('figcaption', {}, roteiro.titulo, doc), palco.el, legenda, controles, descricao], doc);
    desenhar();
    return figura;
  }

  return { montar: montar, INTERVALO: INTERVALO };
});
