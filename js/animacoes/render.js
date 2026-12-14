/* SD.animacoes.render: monta qualquer roteiro (o palco vem de SD.animacoes.tipos) com controles, legenda e barra de
 * progresso. Começa parado. Com "reduzir movimento", nada se desloca. A velocidade também acelera os movimentos do CSS
 * (--anim-vel) e, com o foco na animação, as setas, o espaço e Home controlam os passos. */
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
  var TECLAS = { ArrowRight: 'proximo', ArrowLeft: 'anterior', Home: 'reiniciar', ' ': 'alternar', Spacebar: 'alternar' };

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
    var preenchido = dom.el('span', { class: 'anim-progresso-barra' }, '', doc);
    var progresso = dom.el('div', { class: 'anim-progresso', 'aria-hidden': 'true' }, [preenchido], doc);
    var ultimoPasso = -1;
    var troca = 'b';

    function botao(rotulo, acao) {
      return dom.el('button', { type: 'button', class: 'botao anim-botao', onclick: function () { acao(); desenhar(); agendar(); } }, rotulo, doc);
    }

    function alternar() { if (estado.tocando()) { estado.pausar(); } else { estado.tocar(); } }
    var tocar = botao('Reproduzir', alternar);
    var seletor = dom.el('select', { class: 'anim-velocidade', 'aria-label': 'Velocidade' }, VELOCIDADES.map(function (v) {
      return dom.el('option', { value: v[0], selected: v[0] === '1' }, v[1], doc);
    }), doc);
    seletor.value = '1';
    seletor.addEventListener('change', function () {
      velocidade = Number(seletor.value) || 1;
      figura.setAttribute('style', '--anim-vel:' + velocidade);
      agendar();
    });

    function desenhar() {
      var p = roteiro.passos[estado.passo()];
      palco.desenhar(p);
      legenda.textContent = p.legenda;
      /* Alterna entre duas classes com o mesmo efeito para a legenda nova surgir de novo a cada troca de passo. */
      if (estado.passo() !== ultimoPasso) { troca = troca === 'a' ? 'b' : 'a'; ultimoPasso = estado.passo(); }
      legenda.className = 'anim-legenda troca-' + troca;
      preenchido.setAttribute('style', 'width:' + Math.round(((estado.passo() + 1) / roteiro.passos.length) * 100) + '%');
      figura.className = 'animacao' + (estado.tocando() ? ' tocando' : '') + (estado.noFim() ? ' no-fim' : '');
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
    var acoes = { proximo: estado.proximo, anterior: estado.anterior, reiniciar: estado.reiniciar, alternar: alternar };
    var figura = dom.el('figure', { class: 'animacao', 'data-animacao': roteiro.id, tabindex: '0', style: '--anim-vel:1',
      'aria-keyshortcuts': 'ArrowLeft ArrowRight Space Home' },
      [dom.el('figcaption', {}, roteiro.titulo, doc), palco.el, progresso, legenda, controles, descricao], doc);
    /* Só com o foco na própria figura: nos botões e no seletor as teclas mantêm o comportamento normal. */
    figura.addEventListener('keydown', function (e) {
      var acao = TECLAS[e.key];
      if (!acao || e.target !== figura) { return; }
      if (e.preventDefault) { e.preventDefault(); }
      acoes[acao]();
      desenhar();
      agendar();
    });
    desenhar();
    return figura;
  }

  return { montar: montar, INTERVALO: INTERVALO };
});
