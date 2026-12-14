/* Controles dos formatos com texto, múltipla seleção e posicionamento. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../core/dom.js')); }
  else { root.SD.quiz.campos = factory(root.SD.core.dom); }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  function escolhas(q, grupo, responder, doc) {
    var varias = q.tipo === 'varias';
    var marcadas = [];
    return q.alternativas.map(function (alt, j) {
      var id = grupo + '-a' + j;
      var entrada = dom.el('input', { type: varias ? 'checkbox' : 'radio', name: grupo, id: id, value: j }, [], doc);
      entrada.addEventListener('change', function () {
        marcadas[j] = entrada.checked;
        responder(varias ? marcadas.flatMap(function (sim, k) { return sim ? [k] : []; }) : j);
      });
      return dom.el('div', { class: 'alternativa' }, [entrada, dom.el('label', { for: id }, alt, doc)], doc);
    });
  }

  function escrita(q, grupo, responder, doc) {
    var numerica = q.tipo === 'numerica';
    var rotulo = numerica && q.unidade ? 'Resposta em ' + q.unidade : 'Sua resposta';
    var entrada = dom.el('input', { type: 'text', id: grupo + '-texto', inputmode: numerica ? 'decimal' : null,
      autocomplete: 'off', 'aria-describedby': q.dica ? grupo + '-dica' : null }, [], doc);
    entrada.addEventListener('input', function () { responder(entrada.value); });
    return [dom.el('label', { for: grupo + '-texto' }, rotulo, doc), entrada,
      q.dica ? dom.el('p', { id: grupo + '-dica' }, q.dica, doc) : null];
  }

  function posicoes(q) {
    if (q.tipo === 'associar') { return q.pares.map(function (par) { return par.de; }); }
    if (q.tipo === 'lacunas') { return q.respostas.map(function (_, i) { return 'Lacuna ' + (i + 1); }); }
    return q.itens.map(function (_, i) { return 'Posição ' + (i + 1); });
  }

  function moverFoco(evento, botoes, i) {
    var passos = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
    if (!passos[evento.key]) { return; }
    evento.preventDefault();
    var proximo = (i + passos[evento.key] + botoes.length) % botoes.length;
    botoes[proximo].focus();
  }

  function posicionar(q, grupo, responder, doc) {
    var rotulos = posicoes(q);
    var resposta = rotulos.map(function () { return null; });
    var selecionado = null;
    var area = dom.el('div', { class: 'posicionamento' }, [], doc);
    var status = dom.el('p', { role: 'status' }, '', doc);

    function atualizar(i, valor) {
      if (valor !== null && q.tipo !== 'lacunas') {
        var anterior = resposta.indexOf(valor);
        if (anterior >= 0 && anterior !== i) { resposta[anterior] = resposta[i]; }
      }
      resposta[i] = valor;
      origem.forEach(function (botao) { botao.setAttribute('aria-pressed', 'false'); });
      selecionado = null;
      destinos.forEach(function (botao, n) { botao.textContent = rotulos[n] + ' — ' + (resposta[n] || 'vazia'); });
      status.textContent = rotulos[i] + (valor === null ? ' limpa.' : ': ' + valor + '.');
      responder(resposta.slice());
    }

    var destinos = rotulos.map(function (rotulo, i) {
      return dom.el('button', { type: 'button', class: 'destino-questao', id: grupo + '-destino-' + i,
        onclick: function () { atualizar(i, selecionado); },
        onkeydown: function (evento) { moverFoco(evento, destinos, i); }
      }, rotulo + ' — vazia', doc);
    });
    var origem = q.opcoesEmbaralhadas.map(function (valor, i) {
      var origemPonteiro = null;
      var arrastou = false;
      var botao = dom.el('button', { type: 'button', class: 'item-questao', 'aria-pressed': 'false',
        onclick: function (evento) {
          if (arrastou && evento.detail > 0) { arrastou = false; return; }
          selecionado = selecionado === valor ? null : valor;
          origem.forEach(function (b) { b.setAttribute('aria-pressed', String(b === botao && selecionado !== null)); });
          status.textContent = selecionado ? valor + ' selecionado. Escolha um destino.' : 'Seleção cancelada.';
        },
        onkeydown: function (evento) { moverFoco(evento, origem, i); },
        onpointerdown: function (evento) {
          if (!evento.isPrimary || evento.button !== 0) { return; }
          arrastou = false;
          origemPonteiro = { x: evento.clientX, y: evento.clientY };
          botao.setPointerCapture(evento.pointerId);
        },
        onpointercancel: function () { origemPonteiro = null; },
        onpointerup: function (evento) {
          var inicio = origemPonteiro;
          origemPonteiro = null;
          if (!inicio || Math.hypot(evento.clientX - inicio.x, evento.clientY - inicio.y) < 6) { return; }
          arrastou = true;
          var alvo = doc.elementFromPoint(evento.clientX, evento.clientY);
          var destino = destinos.indexOf(alvo && alvo.closest('button'));
          if (destino >= 0) {
            atualizar(destino, valor);
            destinos[destino].focus();
          }
        }
      }, valor, doc);
      return botao;
    });
    area.appendChild(dom.el('p', {}, 'Arraste um item até o destino ou use Enter para selecionar e confirmar. Use as setas para percorrer os itens ou os destinos.', doc));
    if (q.tipo === 'lacunas') {
      area.appendChild(dom.el('p', {}, q.texto.replace(/\{(\d+)\}/g, '[$1]'), doc));
    }
    area.appendChild(dom.el('div', { class: 'itens-questao' }, origem, doc));
    area.appendChild(dom.el('div', { class: 'destinos-questao' }, destinos, doc));
    area.appendChild(status);
    return [area];
  }

  return { escolhas: escolhas, escrita: escrita, posicionar: posicionar };
});
