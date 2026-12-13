/* SD.labs.comum: tela comum de um laboratório (objetivo, passos, controles, resultado, pergunta). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.comum = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  function limitar(controle, texto) {
    if (controle.tipo === 'opcoes') {
      var ok = controle.opcoes.some(function (o) { return String(o.valor) === String(texto); });
      return ok ? texto : controle.padrao;
    }
    var n = Number(texto);
    if (texto === '' || texto === null || texto === undefined || !isFinite(n)) { return controle.padrao; }
    return Math.min(controle.max, Math.max(controle.min, n));
  }

  function montarControle(c, doc) {
    var id = 'ctl-' + c.id;
    var campo;
    if (c.tipo === 'opcoes') {
      campo = dom.el('select', { id: id }, c.opcoes.map(function (o) {
        return dom.el('option', { value: o.valor, selected: o.valor === c.padrao }, o.rotulo, doc);
      }), doc);
      campo.value = String(c.padrao);
    } else {
      campo = dom.el('input', { id: id, type: 'number', min: c.min, max: c.max, step: c.passo || 1, value: c.padrao }, [], doc);
      campo.value = String(c.padrao);
    }
    var no = dom.el('div', { class: 'controle' }, [dom.el('label', { for: id }, c.rotulo, doc), campo,
      c.ajuda ? dom.el('span', { class: 'dica' }, c.ajuda, doc) : null], doc);
    return { no: no, campo: campo, def: c };
  }

  function tabela(resultado, doc) {
    var cabeca = dom.el('tr', {}, resultado.colunas.map(function (c) { return dom.el('th', { scope: 'col' }, c, doc); }), doc);
    var corpo = resultado.linhas.map(function (l) {
      return dom.el('tr', {}, l.map(function (v) { return dom.el('td', {}, String(v), doc); }), doc);
    });
    return dom.el('table', { class: 'tabela-lab' }, [dom.el('thead', {}, [cabeca], doc), dom.el('tbody', {}, corpo, doc)], doc);
  }

  /* ctx: { doc, emitir(nome, dados) }. Devolve { estado } para os testes. */
  function montar(alvo, def, ctx) {
    var doc = ctx.doc;
    var estado = { executou: false, concluiu: false };
    var controles = def.controles.map(function (c) { return montarControle(c, doc); });
    var saida = dom.el('div', { class: 'resultado-lab', role: 'status', 'aria-live': 'polite' }, [], doc);
    var executar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-executar' }, 'Executar', doc);
    executar.addEventListener('click', function () {
      var valores = {};
      controles.forEach(function (c) { valores[c.def.id] = limitar(c.def, c.campo.value); });
      var r = def.executar(valores);
      estado.executou = true;
      estado.valores = valores;
      dom.clear(saida);
      saida.appendChild(tabela(r, doc));
      saida.appendChild(dom.el('p', { class: 'resumo-lab' }, r.resumo, doc));
    });
    var p = def.pergunta;
    var radios = p.alternativas.map(function (a, i) {
      var id = 'alt-' + i;
      var r = dom.el('input', { type: 'radio', name: 'pergunta-lab', id: id, value: i }, [], doc);
      return { i: i, no: dom.el('div', { class: 'alternativa' }, [r, dom.el('label', { for: id }, a, doc)], doc), r: r };
    });
    var feedback = dom.el('p', { class: 'feedback-lab', role: 'status', 'aria-live': 'polite' }, '', doc);
    var verificar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-verificar' }, 'Verificar', doc);
    verificar.addEventListener('click', function () {
      var marcada = radios.filter(function (x) { return x.r.checked; })[0];
      if (!marcada) { feedback.textContent = 'Escolha uma alternativa.'; return; }
      if (marcada.i !== p.correta) { feedback.textContent = '✖ Ainda não. ' + p.explicacao; return; }
      if (!estado.executou) { feedback.textContent = 'Execute o laboratório ao menos uma vez antes de concluir.'; return; }
      feedback.textContent = '✔ Correto! ' + p.explicacao;
      if (!estado.concluiu) {
        estado.concluiu = true;
        if (ctx.emitir) { ctx.emitir('lab:concluido', { id: def.id }); }
      }
    });
    dom.clear(alvo);
    alvo.appendChild(dom.el('h1', {}, def.titulo, doc));
    alvo.appendChild(dom.el('p', { class: 'objetivo-lab' }, def.objetivo, doc));
    alvo.appendChild(dom.el('h2', {}, 'Passo a passo', doc));
    alvo.appendChild(dom.el('ol', {}, def.passos.map(function (s) { return dom.el('li', {}, s, doc); }), doc));
    var parametros = dom.el('fieldset', { class: 'controles-lab' }, [dom.el('legend', {}, 'Parâmetros', doc)]
      .concat(controles.map(function (c) { return c.no; }), [executar]), doc);
    alvo.appendChild(dom.el('div', { class: 'execucao-lab' }, [parametros, saida], doc));
    alvo.appendChild(dom.el('fieldset', { class: 'pergunta-lab' }, [dom.el('legend', {}, 'Pergunta de verificação', doc),
      dom.el('p', {}, p.enunciado, doc)].concat(radios.map(function (x) { return x.no; }), [verificar, feedback]), doc));
    return { estado: estado, controles: controles, executar: executar, verificar: verificar, saida: saida, feedback: feedback, radios: radios };
  }

  return { montar: montar, limitar: limitar };
});
