/* SD.desafios.render: painel dos desafios, tela de um desafio e resultado. Só SD.core.dom.
 * Estado sempre em texto e ícone, nunca só por cor (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.render = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  function decimal(n, casas) { return Number(n).toFixed(casas === undefined ? 1 : casas).replace('.', ','); }
  function pct(n, casas) { return decimal(n * 100, casas === undefined ? 2 : casas) + '%'; }

  function valorDoItem(item) {
    if (item.id === 'disponibilidade') { return pct(item.valor); }
    if (item.id === 'latencia') { return Math.round(item.valor) + ' ms'; }
    return '$ ' + decimal(item.valor, 2) + ' por hora';
  }

  function metaDoItem(item) {
    if (item.id === 'disponibilidade') { return 'mínimo ' + pct(item.meta, 1); }
    if (item.id === 'latencia') { return 'até ' + item.meta + ' ms'; }
    return 'até $ ' + decimal(item.meta, 2);
  }

  function painel(alvo, lista, melhores, doc) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h1', {}, 'Desafios de arquitetura', doc));
    alvo.appendChild(dom.el('p', {}, 'Escolha os padrões dentro do orçamento, rode no simulador e compare com a solução de referência.', doc));
    alvo.appendChild(dom.el('ul', { class: 'lista-desafios' }, lista.map(function (d) {
      var m = melhores[d.id];
      return dom.el('li', { class: 'cartao-desafio' }, [
        dom.el('h2', {}, d.titulo, doc),
        dom.el('p', {}, d.descricao, doc),
        dom.el('p', { class: 'melhor' }, m ? 'Melhor pontuação: ' + m.pontuacao + ' de 100' : 'Ainda sem tentativa', doc),
        dom.el('a', { class: 'botao', href: 'desafio.html?id=' + d.id }, 'Abrir o desafio', doc)
      ], doc);
    }), doc));
  }

  function naoEncontrado(alvo, doc) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h2', {}, 'Desafio não encontrado', doc));
    alvo.appendChild(dom.el('a', { class: 'botao', href: 'desafio.html' }, 'Ver todos os desafios', doc));
  }

  function tabelaItens(pontos, doc) {
    var cab = dom.el('tr', {}, ['Critério', 'Seu resultado', 'Meta', 'Nota (0 a 100)', 'Peso'].map(function (c) {
      return dom.el('th', { scope: 'col' }, c, doc);
    }), doc);
    var linhas = pontos.itens.map(function (i) {
      return dom.el('tr', {}, [i.rotulo, valorDoItem(i), metaDoItem(i), Math.round(i.nota * 100), Math.round(i.peso * 100) + '%'].map(function (v) {
        return dom.el('td', {}, String(v), doc);
      }), doc);
    });
    return dom.el('table', { class: 'tabela-desafio' }, [dom.el('thead', {}, [cab], doc), dom.el('tbody', {}, linhas, doc)], doc);
  }

  function lista(titulo, itens, doc) {
    if (!itens.length) { return null; }
    return dom.el('div', {}, [dom.el('h4', {}, titulo, doc), dom.el('ul', {}, itens.map(function (t) { return dom.el('li', {}, t, doc); }), doc)], doc);
  }

  function referencia(desafio, doc) {
    var passos = desafio.referencia.passos.map(function (p) {
      return dom.el('li', {}, [dom.el('strong', {}, p.padrao + ': ', doc), p.porque + ' ',
        dom.el('em', {}, 'Trade-off: ' + p.tradeoff, doc)], doc);
    });
    return dom.el('details', { class: 'referencia', open: true }, [
      dom.el('summary', {}, 'Solução de referência (' + desafio.referencia.padroes.join(', ') + ')', doc),
      dom.el('ol', {}, passos, doc)], doc);
  }

  /* dados: {pontos, resultado, comparacao, melhor (anterior ou null), novoRecorde, desafio}. */
  function resultado(alvo, dados, doc) {
    dom.clear(alvo);
    var p = dados.pontos;
    alvo.appendChild(dom.el('h2', {}, 'Resultado: ' + p.pontuacao + ' de 100', doc));
    alvo.appendChild(dom.el('p', { class: 'veredito' }, (p.aprovado ? '✔ Aprovado' : '✖ Abaixo de 70, tente de novo') +
      (dados.novoRecorde ? ' · novo recorde' : ''), doc));
    alvo.appendChild(dom.el('p', { class: 'orcamento' }, p.estourou ?
      '✖ Estourou o orçamento: custo $ ' + decimal(dados.resultado.custo, 2) + ' por hora, acima de $ ' + decimal(dados.desafio.orcamento, 2) +
        '. A pontuação fica limitada a ' + p.teto + '.' :
      '✔ Dentro do orçamento: $ ' + decimal(dados.resultado.custo, 2) + ' por hora, limite $ ' + decimal(dados.desafio.orcamento, 2) + '.', doc));
    alvo.appendChild(tabelaItens(p, doc));
    var c = dados.comparacao;
    alvo.appendChild(dom.el('h3', {}, 'Comparação com a solução de referência', doc));
    if (c.igual) {
      alvo.appendChild(dom.el('p', {}, '✔ Sua escolha é igual à solução de referência.', doc));
    }
    [lista('O que faltou', c.faltou.map(function (f) { return f.padrao + ': ' + f.porque; }), doc),
      lista('O que sobrou (custo sem ganho aqui)', c.sobrou.map(function (s) { return s.padrao + ': ' + s.custo; }), doc),
      lista('O que bateu com a referência', c.acertou, doc)].forEach(function (n) { if (n) { alvo.appendChild(n); } });
    alvo.appendChild(referencia(dados.desafio, doc));
  }

  function desafio(alvo, d, catalogo, acoes, doc) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h1', {}, 'Desafio: ' + d.titulo, doc));
    alvo.appendChild(dom.el('p', {}, d.descricao, doc));
    alvo.appendChild(dom.el('ul', { class: 'metas' }, [
      'Meta de disponibilidade: ' + pct(d.metas.disponibilidade, 1) + ' ou mais das requisições atendidas.',
      'Meta de latência: p95 de até ' + d.metas.p95 + ' ms.',
      'Orçamento: até $ ' + decimal(d.orcamento, 2) + ' por hora (custo médio do cenário).',
      'Pesos: disponibilidade ' + Math.round(d.pesos.disponibilidade * 100) + '%, latência ' + Math.round(d.pesos.latencia * 100) + '%, custo ' +
        Math.round(d.pesos.custo * 100) + '%.'].map(function (t) { return dom.el('li', {}, t, doc); }), doc));
    var caixas = catalogo.map(function (p) {
      var proibido = d.proibidos.indexOf(p.id) >= 0;
      var id = 'padrao-' + p.id;
      var cb = dom.el('input', { type: 'checkbox', id: id, value: p.id, disabled: proibido }, [], doc);
      return { id: p.id, cb: cb, proibido: proibido, no: dom.el('div', { class: 'padrao' }, [cb, dom.el('label', { for: id }, [p.nome,
        dom.el('span', { class: 'dica' }, proibido ? ' Proibido neste desafio: pagamento instantâneo exige confirmação na hora.' : ' ' + p.dica, doc)], doc)], doc) };
    });
    var rodar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-rodar' }, 'Rodar o desafio', doc);
    rodar.addEventListener('click', function () {
      acoes.aoRodar(caixas.filter(function (c) { return c.cb.checked && !c.proibido; }).map(function (c) { return c.id; }));
    });
    var saida = dom.el('div', { class: 'resultado-desafio', role: 'status', 'aria-live': 'polite' }, [], doc);
    var padroes = dom.el('fieldset', { class: 'padroes-desafio' }, [dom.el('legend', {}, 'Escolha os padrões', doc)]
      .concat(caixas.map(function (c) { return c.no; }), [rodar]), doc);
    alvo.appendChild(dom.el('div', { class: 'execucao-desafio' }, [padroes, saida], doc));
    return { caixas: caixas, rodar: rodar, saida: saida };
  }

  return { painel: painel, desafio: desafio, resultado: resultado, naoEncontrado: naoEncontrado, pct: pct, decimal: decimal };
});
