/* SD.conteudo.render: monta um item de conteúdo (padrão ou conceitos) em seções, só com SD.core.dom.
 * Cada seção recebe um id "<item>-<secao>" usado pelo sumário da página. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    require('../animacoes/roteiros/indice.js');
    module.exports = factory(require('../core/dom.js'), require('../animacoes/motor.js'), require('../animacoes/render.js'),
      require('../animacoes/bloco.js'), require('../animacoes/gerar.js'), require('./tempo.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.conteudo = root.SD.conteudo || {};
    var anim = root.SD.animacoes || {};
    root.SD.conteudo.render = factory(root.SD.core.dom, anim.motor, anim.render, anim.bloco, anim.gerar, root.SD.conteudo.tempo);
  }
})(typeof self !== 'undefined' ? self : this, function (dom, motor, animacao, blocos, gerar, tempo) {
  'use strict';

  /* "Ver animação" embaixo de um bloco, quando há roteiro (Change 14). */
  function anim(chave, doc) { return blocos && motor ? blocos.bloco(motor.obter(chave), doc) : null; }

  function gerado(tipo, item, doc) { return blocos && gerar ? blocos.bloco(gerar[tipo](item), doc) : null; }

  function roteiroDe(item) { return motor && animacao ? motor.obter(item.id) : null; }

  /* "Veja funcionando", quando o conteúdo tem roteiro de animação. */
  function veja(item, doc) {
    var roteiro = roteiroDe(item);
    return roteiro ? secao(item, 'animacao', 'Veja funcionando', [animacao.montar(roteiro, { doc: doc })], doc) : null;
  }

  var NOMES_LAB = {
    'load-balancer': 'Load balancer', cache: 'Cache', replicas: 'Réplicas de leitura',
    'rate-limiter': 'Rate limiter', fila: 'Fila assíncrona', sharding: 'Sharding',
    'circuit-breaker': 'Circuit breaker', 'eventos-cqrs': 'Eventos e CQRS'
  };

  function paragrafos(lista, doc) {
    return [].concat(lista).map(function (t) { return dom.el('p', {}, t, doc); });
  }

  function lista(itens, doc, classe, chave) {
    return dom.el('ul', { class: classe || null }, itens.map(function (t, i) {
      return dom.el('li', {}, [t, chave ? anim(chave + i, doc) : null], doc);
    }), doc);
  }

  function pares(itens, a, b, doc, chave) {
    return dom.el('dl', { class: 'pares' }, itens.reduce(function (acc, x, i) {
      acc.push(dom.el('dt', {}, x[a], doc));
      acc.push(dom.el('dd', {}, [x[b], anim(chave + i, doc)], doc));
      return acc;
    }, []), doc);
  }

  function secao(item, chave, titulo, filhos, doc, nivelTitulo) {
    var id = item.id + '-' + chave;
    return dom.el('section', { class: 'secao secao-' + chave, 'aria-labelledby': id }, [
      dom.el(nivelTitulo || 'h3', { id: id }, titulo, doc)
    ].concat(filhos), doc);
  }

  /* Primeiro de onde vem cada número; depois cada passo com o objetivo, a conta e o porquê. */
  function calculo(item, doc) {
    var cap = item.aprofundamento.capacidade;
    return dom.el('div', { class: 'calculo' }, [
      dom.el('p', { class: 'enunciado' }, cap.enunciado, doc),
      dom.el('h5', {}, 'De onde vêm os números', doc), pares(cap.dados, 'valor', 'origem', doc, item.id + '/dado-'),
      dom.el('h5', {}, 'A conta, passo a passo', doc),
      dom.el('ol', { class: 'passos-calculo' }, cap.passos.map(function (p) {
        return dom.el('li', {}, [
          dom.el('p', { class: 'passo-objetivo' }, p.objetivo, doc),
          dom.el('p', { class: 'passo-conta' }, p.conta, doc),
          dom.el('p', { class: 'passo-porque' }, p.porque, doc)
        ], doc);
      }), doc),
      dom.el('p', { class: 'resultado' }, [dom.el('strong', {}, 'Resultado: ', doc), cap.resultado], doc)
    ], doc);
  }

  function aprofundamento(item, doc) {
    var ap = item.aprofundamento;
    return secao(item, 'aprofundamento', 'Aprofundamento técnico', [
      dom.el('h4', {}, 'Algoritmos e técnicas', doc), pares(ap.algoritmos, 'nome', 'explicacao', doc, item.id + '/alg-'),
      dom.el('h4', {}, 'Métricas de decisão', doc), pares(ap.metricas, 'nome', 'explicacao', doc, item.id + '/met-'),
      dom.el('h4', {}, 'Modos de falha e mitigação', doc),
      dom.el('table', { class: 'tabela' }, [
        dom.el('thead', {}, dom.el('tr', {}, [
          dom.el('th', { scope: 'col' }, 'Falha', doc), dom.el('th', { scope: 'col' }, 'Mitigação', doc)
        ], doc), doc),
        dom.el('tbody', {}, ap.modosDeFalha.map(function (m) {
          return dom.el('tr', {}, [dom.el('td', {}, m.falha, doc), dom.el('td', {}, m.mitigacao, doc)], doc);
        }), doc)
      ], doc),
      gerado('falhas', item, doc),
      dom.el('h4', {}, 'Cálculo de capacidade', doc),
      calculo(item, doc),
      gerado('capacidade', item, doc)
    ], doc);
  }

  function pratique(item, doc) {
    var filhos = [];
    if (item.laboratorio) {
      filhos.push(dom.el('p', {}, 'Laboratório: ' + (NOMES_LAB[item.laboratorio] || item.laboratorio) + '.', doc));
      filhos.push(dom.el('a', { class: 'link-nivel', href: 'lab.html?id=' + item.laboratorio }, 'Abrir o laboratório', doc));
    }
    var quantidade = Math.min(item.questoes.length, 15);
    filhos.push(dom.el('p', {}, quantidade + ' questões no teste deste módulo.', doc));
    filhos.push(dom.el('a', { class: 'link-nivel', href: 'quiz.html?prova=modulo-' + item.id }, 'Fazer o teste do módulo', doc));
    return secao(item, 'pratique', 'Pratique', filhos, doc);
  }

  /* Três situações diferentes, contadas em animação, quando o módulo tem (Change 40). */
  function roteirosDeCasos(item) {
    var lista = [];
    for (var i = 0; motor && motor.obter(item.id + '/caso-' + i); i++) { lista.push(motor.obter(item.id + '/caso-' + i)); }
    return lista;
  }

  function casos(item, doc) {
    var lista = roteirosDeCasos(item);
    return lista.length ? secao(item, 'casos', 'Casos na prática', [dom.el('p', {},
      'Três situações diferentes. Cada uma mostra o problema e a solução passo a passo.', doc)].concat(
      lista.map(function (r) { return blocos.bloco(r, doc); })), doc) : null;
  }

  /* Situação, decisão e resultado de um exemplo, quando o módulo tem. */
  function caso(item, doc) {
    var c = item.estudoDeCaso;
    return c ? secao(item, 'caso', 'Estudo de caso', [dom.el('p', {}, [dom.el('strong', {}, c.titulo, doc)], doc)].concat(
      [['Situação', c.situacao], ['Decisão', c.decisao], ['Resultado', c.resultado]].map(function (x) {
        return dom.el('p', {}, [dom.el('strong', {}, x[0] + ': ', doc), x[1]], doc);
      })), doc) : null;
  }

  function secoesPadrao(item, doc) {
    return [
      secao(item, 'o-que-e', 'O que é', paragrafos(item.oQueE, doc), doc),
      veja(item, doc),
      secao(item, 'situacao-ideal', 'Situação ideal', paragrafos(item.situacaoIdeal, doc), doc),
      secao(item, 'pros', 'Pontos positivos', [lista(item.pros, doc, 'lista-pros')], doc),
      secao(item, 'contras', 'Pontos negativos', [lista(item.contras, doc, 'lista-contras')], doc),
      secao(item, 'trade-off', 'Trade-off central', [dom.el('p', { class: 'trade-off' }, item.tradeOff, doc)], doc),
      secao(item, 'exemplos', 'Exemplos reais', paragrafos(item.exemplos, doc), doc),
      caso(item, doc),
      casos(item, doc),
      aprofundamento(item, doc),
      secao(item, 'erros', 'Erros comuns em entrevista', [lista(item.errosEntrevista, doc)], doc),
      pratique(item, doc)
    ];
  }

  function secoesConceitos(item, doc) {
    return [
      secao(item, 'analogia', 'Analogia', paragrafos(item.analogia, doc), doc),
      veja(item, doc),
      secao(item, 'conceitos', 'Conceitos', [dom.el('table', { class: 'tabela' }, [
        dom.el('thead', {}, dom.el('tr', {}, ['Termo', 'O que é', 'Na pizzaria'].map(function (t) {
          return dom.el('th', { scope: 'col' }, t, doc);
        }), doc), doc),
        dom.el('tbody', {}, item.conceitos.map(function (c) {
          return dom.el('tr', {}, [
            dom.el('th', { scope: 'row' }, c.termo, doc), dom.el('td', {}, c.oQueE, doc), dom.el('td', {}, c.pizzaria, doc)
          ], doc);
        }), doc)
      ], doc)], doc),
      secao(item, 'ideias', 'Três ideias que aparecem em todo o curso', [lista(item.ideias, doc, null, item.id + '/ideia-')], doc),
      caso(item, doc),
      casos(item, doc),
      aprofundamento(item, doc),
      secao(item, 'erros', 'Erros comuns em entrevista', [lista(item.errosEntrevista, doc)], doc),
      pratique(item, doc)
    ];
  }

  function titulos(item) {
    var base = item.tipo === 'conceitos'
      ? [['analogia', 'Analogia'], ['conceitos', 'Conceitos'], ['ideias', 'Três ideias']]
      : [['o-que-e', 'O que é'], ['situacao-ideal', 'Situação ideal'], ['pros', 'Pontos positivos'],
        ['contras', 'Pontos negativos'], ['trade-off', 'Trade-off central'], ['exemplos', 'Exemplos reais']];
    if (roteiroDe(item)) { base.splice(1, 0, ['animacao', 'Veja funcionando']); }
    if (item.estudoDeCaso) { base.push(['caso', 'Estudo de caso']); }
    if (roteirosDeCasos(item).length) { base.push(['casos', 'Casos na prática']); }
    return base.concat([['aprofundamento', 'Aprofundamento técnico'], ['erros', 'Erros comuns em entrevista'],
      ['pratique', 'Pratique']]).map(function (p) { return { id: item.id + '-' + p[0], rotulo: p[1] }; });
  }

  function item(dados, doc) {
    var cabeca = (dados.numero ? 'Padrão ' + dados.numero + ' · ' : '') + dados.titulo;
    var corpo = dados.tipo === 'conceitos' ? secoesConceitos(dados, doc) : secoesPadrao(dados, doc);
    return dom.el('article', { class: 'item-conteudo', id: dados.id, 'aria-labelledby': dados.id + '-titulo' }, [
      dom.el('h2', { id: dados.id + '-titulo' }, cabeca, doc),
      dados.desde ? dom.el('p', { class: 'selo selo-novo' }, 'Novo na versão ' + dados.desde, doc) : null,
      tempo ? dom.el('p', { class: 'tempo-leitura' }, [dom.el('span', { 'aria-hidden': 'true' }, '⏱ ', doc),
        tempo.rotulo(tempo.minutos(dados))], doc) : null,
      dom.el('p', { class: 'resumo' }, dados.resumo, doc)
    ].concat(corpo), doc);
  }

  function sumario(itens, doc) {
    return dom.el('nav', { class: 'sumario', 'aria-label': 'Sumário do nível' }, [
      dom.el('h2', {}, 'Sumário', doc),
      dom.el('ol', {}, itens.map(function (i) {
        return dom.el('li', {}, [
          dom.el('a', { href: '#' + i.id }, i.titulo, doc),
          tempo ? dom.el('span', { class: 'tempo-sumario' }, ' (≈ ' + tempo.minutos(i) + ' min)', doc) : null,
          dom.el('ol', {}, titulos(i).map(function (t) {
            return dom.el('li', {}, dom.el('a', { href: '#' + t.id }, t.rotulo, doc), doc);
          }), doc)
        ], doc);
      }), doc)
    ], doc);
  }

  return { item: item, sumario: sumario, titulos: titulos, NOMES_LAB: NOMES_LAB };
});
