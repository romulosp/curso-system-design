/* SD.animacoes.tipos: o "palco" de cada tipo de animação. Cada tipo recebe o roteiro e devolve
 * { el, desenhar(passo) }. Tipos: diagrama (caixas e pacotes), grafico (barras), calculo (contas em passos)
 * e falhas (falha e mitigação). Só cores das variáveis de base.css; estado nunca só por cor. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../core/dom.js'), root); }
  else { root.SD.animacoes.tipos = factory(root.SD.core.dom, root); }
})(typeof self !== 'undefined' ? self : this, function (dom, root) {
  'use strict';

  function reduzMovimento(win) {
    try { return !!win.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function posicionar(el, no) { el.setAttribute('style', 'left:' + no.x + '%;top:' + no.y + '%'); }

  function contem(lista, id) { return (lista || []).indexOf(id) >= 0; }

  function diagrama(r, doc, win) {
    var porId = {};
    var nos = r.nos.map(function (n) {
      porId[n.id] = n;
      var el = dom.el('div', { class: 'anim-no' }, n.rotulo, doc);
      posicionar(el, n);
      return el;
    });
    var pacotes = dom.el('div', { class: 'anim-pacotes' }, [], doc);
    return {
      el: dom.el('div', { class: 'anim-palco', 'aria-hidden': 'true' }, nos.concat([pacotes]), doc),
      desenhar: function (p) {
        r.nos.forEach(function (n, i) {
          var caido = contem(p.caidos, n.id);
          nos[i].className = ['anim-no', contem(p.ativos, n.id) && 'ativo', caido && 'caido', contem(p.ocultos, n.id) && 'oculto']
            .filter(Boolean).join(' ');
          nos[i].textContent = n.rotulo + (caido ? ' (fora)' : '') + (p.notas && p.notas[n.id] ? ': ' + p.notas[n.id] : '');
        });
        dom.clear(pacotes);
        var reduz = reduzMovimento(win);
        (p.pacotes || []).forEach(function (k) {
          var el = dom.el('span', { class: 'anim-pacote' }, '', doc);
          posicionar(el, porId[reduz ? k.para : k.de]);
          pacotes.appendChild(el);
          if (!reduz) { win.setTimeout(function () { posicionar(el, porId[k.para]); }, 40); }
        });
      }
    };
  }

  function numero(v) { return String(v).replace('.', ','); }

  function grafico(r, doc) {
    var barras = dom.el('div', { class: 'anim-barras' }, [], doc);
    return {
      el: dom.el('div', { class: 'anim-palco anim-palco-grafico', 'aria-hidden': 'true' }, [barras], doc),
      desenhar: function (p) {
        while (barras.children.length > p.barras.length) { barras.removeChild(barras.children[barras.children.length - 1]); }
        p.barras.forEach(function (b, i) {
          var col = barras.children[i];
          if (!col) {
            col = dom.el('div', { class: 'anim-coluna' }, [dom.el('span', { class: 'anim-valor' }, '', doc),
              dom.el('div', { class: 'anim-barra' }, '', doc), dom.el('span', { class: 'anim-rotulo' }, '', doc)], doc);
            barras.appendChild(col);
          }
          var altura = Math.max(1, Math.min(100, (b.valor / r.max) * 100));
          col.className = 'anim-coluna' + (b.destaque ? ' destaque' : '') + (b.alerta ? ' alerta' : '');
          col.children[0].textContent = (b.texto || numero(b.valor) + (r.unidade ? ' ' + r.unidade : '')) + (b.alerta ? ' ⚠' : '');
          col.children[1].setAttribute('style', 'height:' + altura + '%');
          col.children[2].textContent = b.rotulo;
        });
      }
    };
  }

  function calculo(r, doc) {
    var linhas = r.linhas.map(function (t) { return dom.el('li', { class: 'anim-linha' }, t, doc); });
    return {
      el: dom.el('div', { class: 'anim-palco anim-palco-texto', 'aria-hidden': 'true' }, [dom.el('ol', { class: 'anim-conta' }, linhas, doc)], doc),
      desenhar: function (p) {
        linhas.forEach(function (li, i) {
          li.className = ['anim-linha', i > p.ate && 'oculto', i === p.ate && 'atual'].filter(Boolean).join(' ');
        });
      }
    };
  }

  function falhas(r, doc) {
    var cartao = function (rotulo) {
      return dom.el('div', { class: 'anim-cartao' }, [dom.el('strong', {}, rotulo, doc), dom.el('p', {}, '', doc)], doc);
    };
    var falha = cartao('Falha');
    var mitigacao = cartao('Mitigação');
    var status = dom.el('p', { class: 'anim-status' }, '', doc);
    return {
      el: dom.el('div', { class: 'anim-palco anim-palco-texto', 'aria-hidden': 'true' }, [status, falha, mitigacao], doc),
      desenhar: function (p) {
        var par = r.pares[p.par];
        var resolvido = p.estado === 'mitigacao';
        status.textContent = 'Falha ' + (p.par + 1) + ' de ' + r.pares.length + ' · Sistema: ' + (resolvido ? 'protegido ✔' : 'em risco ✖');
        falha.className = 'anim-cartao' + (resolvido ? '' : ' caido');
        falha.children[1].textContent = par.falha;
        mitigacao.className = 'anim-cartao' + (resolvido ? ' ativo' : ' oculto');
        mitigacao.children[1].textContent = par.mitigacao;
      }
    };
  }

  return { diagrama: diagrama, grafico: grafico, calculo: calculo, falhas: falhas, reduzMovimento: reduzMovimento, _root: root };
});
