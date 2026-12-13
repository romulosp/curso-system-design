/* SD.guia.render: lista de sintomas com filtro por grupo. Só SD.core.dom. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../core/dom.js')); }
  else { root.SD.guia.render = factory(root.SD.core.dom); }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  function linha(rotulo, texto, doc) {
    return dom.el('p', {}, [dom.el('strong', {}, rotulo + ': ', doc), texto], doc);
  }

  /* op: {itemDe(modulo) -> {titulo, nivel}, animar(id) -> elemento ou null} */
  function entrada(e, op, doc) {
    var item = op.itemDe(e.modulo) || { titulo: e.modulo, nivel: 0 };
    var filhos = [dom.el('summary', {}, e.sintoma, doc),
      dom.el('p', { class: 'guia-padrao' }, 'Use: ' + item.titulo, doc),
      linha('Por quê', e.porque, doc), linha('O que você paga', e.custo, doc), linha('Antes disso, tente', e.antes, doc),
      dom.el('p', {}, dom.el('a', { href: 'nivel.html?n=' + item.nivel + '#' + e.modulo }, 'Estudar o módulo', doc), doc)];
    var animacao = op.animar ? op.animar(e.animacao) : null;
    if (animacao) { filhos.push(animacao); }
    return dom.el('details', { class: 'guia-item', 'data-grupo': e.grupo, id: e.id }, filhos, doc);
  }

  function montar(dados, op, doc) {
    var itens = dados.ENTRADAS.map(function (e) { return entrada(e, op, doc); });
    var status = dom.el('p', { role: 'status' }, itens.length + ' sintomas', doc);
    var botoes = ['Todos'].concat(dados.GRUPOS).map(function (grupo) {
      return dom.el('button', { type: 'button', class: 'guia-filtro', 'aria-pressed': grupo === 'Todos' ? 'true' : 'false' }, grupo, doc);
    });
    botoes.forEach(function (botao) {
      botao.addEventListener('click', function () {
        var grupo = botao.textContent;
        var visiveis = 0;
        botoes.forEach(function (b) { b.setAttribute('aria-pressed', b === botao ? 'true' : 'false'); });
        itens.forEach(function (d, i) {
          var mostra = grupo === 'Todos' || dados.ENTRADAS[i].grupo === grupo;
          d.hidden = !mostra;
          if (mostra) { visiveis++; }
        });
        status.textContent = visiveis + (visiveis === 1 ? ' sintoma' : ' sintomas');
      });
    });
    return dom.el('div', { class: 'guia' }, [
      dom.el('div', { class: 'guia-filtros', role: 'group', 'aria-label': 'Filtrar por tipo de problema' }, botoes, doc),
      status, dom.el('div', { class: 'guia-lista' }, itens, doc)], doc);
  }

  return { montar: montar };
});
