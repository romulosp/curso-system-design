/* SD.desafios.ui: controles acessíveis dos desafios interativos (Change 43): grupo de opções, controle deslizante,
 * caixa de marcar, barra com texto e lista de métricas. Todo estado também em texto (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.ui = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  function lido(input, atributo) {
    var v = input[atributo];
    return v === undefined || v === null ? input.getAttribute(atributo) : v;
  }

  /* opcoes: [{id, rotulo, dica}]. aoMudar(id) é chamado a cada troca. */
  function opcoes(nome, legenda, lista, marcado, doc, aoMudar) {
    var inputs = [];
    var itens = lista.map(function (o) {
      var id = nome + '-' + o.id;
      var input = dom.el('input', { type: 'radio', name: nome, id: id, value: o.id, checked: o.id === marcado }, [], doc);
      input.checked = o.id === marcado;
      input.addEventListener('change', function () {
        inputs.forEach(function (i) { i.checked = i === input; });
        if (aoMudar) { aoMudar(o.id); }
      });
      inputs.push(input);
      return dom.el('div', { class: 'opcao-desafio' }, [input, dom.el('label', { for: id }, [o.rotulo,
        o.dica ? dom.el('span', { class: 'dica' }, ' ' + o.dica, doc) : null], doc)], doc);
    });
    return {
      no: dom.el('fieldset', { class: 'grupo-desafio' }, [dom.el('legend', {}, legenda, doc)].concat(itens), doc),
      valor: function () {
        var m = inputs.filter(function (i) { return i.checked; })[0];
        return m ? lido(m, 'value') : marcado;
      },
      inputs: inputs
    };
  }

  /* Controle deslizante com o valor escrito ao lado. formatar(valor) devolve o texto. */
  function deslizante(id, rotulo, cfg, doc, aoMudar) {
    var input = dom.el('input', { type: 'range', id: id, min: cfg.min, max: cfg.max, step: cfg.passo || 1, value: cfg.valor }, [], doc);
    input.value = String(cfg.valor);
    var saida = dom.el('output', { for: id, class: 'valor-deslizante' }, cfg.formatar(cfg.valor), doc);
    function valor() { return Number(lido(input, 'value')); }
    input.addEventListener('input', function () {
      saida.textContent = cfg.formatar(valor());
      if (aoMudar) { aoMudar(valor()); }
    });
    return { no: dom.el('p', { class: 'deslizante' }, [dom.el('label', { for: id }, rotulo + ' ', doc), input, ' ', saida], doc),
      valor: valor, input: input,
      definir: function (v) { input.value = String(v); saida.textContent = cfg.formatar(v); } };
  }

  function caixa(id, rotulo, marcado, doc, aoMudar, dica) {
    var input = dom.el('input', { type: 'checkbox', id: id, checked: marcado }, [], doc);
    input.checked = !!marcado;
    input.addEventListener('change', function () { if (aoMudar) { aoMudar(!!input.checked); } });
    return { no: dom.el('div', { class: 'opcao-desafio' }, [input, dom.el('label', { for: id }, [rotulo,
      dica ? dom.el('span', { class: 'dica' }, ' ' + dica, doc) : null], doc)], doc),
      valor: function () { return !!input.checked; }, input: input };
  }

  /* Barra horizontal: a largura acompanha o valor e o texto diz o número (nunca só a cor). */
  function barra(rotulo, fracao, texto, doc, alerta) {
    var f = Math.max(0, Math.min(1, fracao || 0));
    return dom.el('div', { class: ['barra-desafio', alerta ? 'barra-alerta' : null] }, [
      dom.el('span', { class: 'barra-rotulo' }, (alerta ? '⚠ ' : '') + rotulo, doc),
      dom.el('span', { class: 'barra-trilho', 'aria-hidden': 'true' },
        [dom.el('span', { class: 'barra-cheia', style: 'width:' + Math.round(f * 100) + '%' }, [], doc)], doc),
      dom.el('span', { class: 'barra-texto' }, texto, doc)
    ], doc);
  }

  function metricas(pares, doc) {
    return dom.el('dl', { class: 'metricas-desafio' }, pares.reduce(function (acc, p) {
      acc.push(dom.el('dt', {}, p[0], doc));
      acc.push(dom.el('dd', {}, p[1], doc));
      return acc;
    }, []), doc);
  }

  return { opcoes: opcoes, deslizante: deslizante, caixa: caixa, barra: barra, metricas: metricas, lido: lido };
});
