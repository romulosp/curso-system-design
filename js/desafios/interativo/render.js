/* SD.desafios.renderInterativo: tela comum dos desafios interativos (Change 43): montar, rodar ao vivo com pausas
 * para decidir e ações durante a execução, e resultado com linha do tempo e comparação. Só SD.core.dom.
 * Estado sempre em texto e ícone, nunca só por cor (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'), require('./base.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.renderInterativo = factory(root.SD.core.dom, root.SD.desafios.interativos);
  }
})(typeof self !== 'undefined' ? self : this, function (dom, base) {
  'use strict';

  var MS_POR_TICK = 100;

  function metaTexto(c, def) {
    if (c.tipo === 'custo') { return 'até ' + base.formatar(def.orcamento, '$'); }
    if (c.tipo === 'minimo') { return 'mínimo ' + base.formatar(c.meta, c.unidade); }
    if (c.tipo === 'zero') { return 'zero'; }
    return 'até ' + base.formatar(c.meta, c.unidade);
  }

  function cabecalho(alvo, def, doc) {
    alvo.appendChild(dom.el('h1', {}, 'Desafio: ' + def.titulo, doc));
    alvo.appendChild(dom.el('p', { class: 'inspirado' }, 'Inspirado em ' + def.inspirado + '.', doc));
    alvo.appendChild(dom.el('p', {}, def.descricao, doc));
    alvo.appendChild(dom.el('h2', {}, 'Como se joga', doc));
    alvo.appendChild(dom.el('ol', { class: 'como-jogar' }, def.comoJogar.map(function (t) { return dom.el('li', {}, t, doc); }), doc));
    alvo.appendChild(dom.el('ul', { class: 'metas' }, def.criterios.map(function (c) {
      return dom.el('li', {}, c.rotulo + ': ' + metaTexto(c, def) + ' (peso ' + Math.round(c.peso * 100) + '%)', doc);
    }), doc));
  }

  function tabela(pontos, doc) {
    var cab = dom.el('tr', {}, ['Critério', 'Seu resultado', 'Meta', 'Nota (0 a 100)', 'Peso'].map(function (c) {
      return dom.el('th', { scope: 'col' }, c, doc);
    }), doc);
    var linhas = pontos.itens.map(function (i) {
      var meta = i.tipo === 'custo' ? 'até ' + base.formatar(i.meta, '$') : i.tipo === 'zero' ? 'zero' :
        (i.tipo === 'minimo' ? 'mínimo ' : 'até ') + base.formatar(i.meta, i.unidade);
      return dom.el('tr', {}, [i.rotulo, base.formatar(i.valor, i.unidade), meta, Math.round(i.nota * 100),
        Math.round(i.peso * 100) + '%'].map(function (v) { return dom.el('td', {}, String(v), doc); }), doc);
    });
    return dom.el('table', { class: 'tabela-desafio' }, [dom.el('thead', {}, [cab], doc), dom.el('tbody', {}, linhas, doc)], doc);
  }

  function resultado(alvo, def, dados, doc) {
    dom.clear(alvo);
    var p = dados.pontos;
    alvo.appendChild(dom.el('h2', {}, 'Resultado: ' + p.pontuacao + ' de 100', doc));
    alvo.appendChild(dom.el('p', { class: 'veredito' }, (p.aprovado ? '✔ Aprovado' : '✖ Abaixo de 70, tente de novo') +
      (dados.novoRecorde ? ' · novo recorde' : ''), doc));
    if (p.estourou) { alvo.appendChild(dom.el('p', { class: 'orcamento' }, '✖ Estourou o orçamento: a pontuação fica limitada a ' + p.tetoOrcamento + '.', doc)); }
    if (p.regra) { alvo.appendChild(dom.el('p', { class: 'orcamento' }, '✖ ' + p.regra.motivo + ' A pontuação fica limitada a ' + p.regra.valor + '.', doc)); }
    alvo.appendChild(tabela(p, doc));
    var eventos = dados.eventos || [];
    if (eventos.length) {
      alvo.appendChild(dom.el('h3', {}, 'Linha do tempo', doc));
      alvo.appendChild(dom.el('ol', { class: 'linha-tempo' }, eventos.map(function (e) {
        return dom.el('li', {}, [dom.el('strong', {}, relogio(e.t) + ' ', doc), e.texto], doc);
      }), doc));
    }
    alvo.appendChild(dom.el('h3', {}, 'Comparação com a solução de referência', doc));
    alvo.appendChild(dom.el('ul', { class: 'comparacao' }, def.comparar(dados.escolhas, dados.sim).map(function (c) {
      return dom.el('li', {}, (c.igual ? '✔ ' : '✖ ') + c.rotulo + ': você escolheu ' + c.sua + '; a referência usa ' + c.referencia + '.', doc);
    }), doc));
    alvo.appendChild(dom.el('details', { class: 'referencia', open: true }, [
      dom.el('summary', {}, 'Solução de referência', doc),
      dom.el('ol', {}, def.referencia.passos.map(function (r) {
        return dom.el('li', {}, [dom.el('strong', {}, r.titulo + ': ', doc), r.porque + ' ', dom.el('em', {}, 'Trade-off: ' + r.tradeoff, doc)], doc);
      }), doc)], doc));
  }

  function relogio(seg) {
    var m = Math.floor(seg / 60);
    var s = Math.floor(seg % 60);
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* opcoes: {win, aoTerminar({pontos, metricas, escolhas, sim}) → {novoRecorde}}. */
  function montar(alvo, def, opcoes, doc) {
    dom.clear(alvo);
    cabecalho(alvo, def, doc);
    var montagem = def.controles(doc);
    var rodar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-rodar' }, 'Rodar o desafio', doc);
    var tempo = dom.el('p', { class: 'relogio-desafio', role: 'timer' }, '', doc);
    var quadro = dom.el('div', { class: 'quadro-desafio', 'aria-live': 'off' }, [], doc);
    var acoes = dom.el('div', { class: 'acoes-desafio' }, [], doc);
    var decisao = dom.el('div', { class: 'decisao-desafio', role: 'status', 'aria-live': 'assertive' }, [], doc);
    var pausar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-pausar' }, 'Pausar', doc);
    var pular = dom.el('button', { type: 'button', class: 'botao', id: 'btn-pular' }, 'Pular para o fim', doc);
    var aoVivo = dom.el('section', { class: 'ao-vivo', hidden: true, 'aria-label': 'Execução ao vivo' },
      [tempo, decisao, acoes, quadro, dom.el('p', { class: 'controles-execucao' }, [pausar, ' ', pular], doc)], doc);
    var saida = dom.el('div', { class: 'resultado-desafio', role: 'status', 'aria-live': 'polite' }, [], doc);
    alvo.appendChild(dom.el('section', { class: 'montagem-desafio', 'aria-label': 'Monte a sua solução' }, [montagem.no, rodar], doc));
    alvo.appendChild(aoVivo);
    alvo.appendChild(saida);

    var win = opcoes.win || {};
    var estado = { sim: null, timer: null, pausado: false, escolhas: null, rodando: false };

    function parar() { if (estado.timer !== null && win.clearInterval) { win.clearInterval(estado.timer); } estado.timer = null; }

    function desenharAcoes() {
      dom.clear(acoes);
      var lista = estado.sim.acoes();
      if (!lista.length) { return; }
      acoes.appendChild(dom.el('h3', {}, 'Ações disponíveis agora', doc));
      lista.forEach(function (a) {
        acoes.appendChild(dom.el('button', { type: 'button', class: 'botao acao', 'data-acao': a.id, disabled: a.disponivel === false,
          onclick: function () { estado.sim.agir(a.id); desenhar(); } }, a.rotulo + (a.detalhe ? ' (' + a.detalhe + ')' : ''), doc));
      });
    }

    function desenharDecisao() {
      dom.clear(decisao);
      var p = estado.sim.pendente();
      if (!p) { return null; }
      decisao.appendChild(dom.el('p', { class: 'pergunta' }, '⚠ ' + p.pergunta, doc));
      p.opcoes.forEach(function (o) {
        decisao.appendChild(dom.el('button', { type: 'button', class: 'botao opcao-decisao', 'data-opcao': o.id, onclick: function () {
          estado.sim.decidir(o.id);
          dom.clear(decisao);
          if (!estado.pausado) { continuar(); }
        } }, o.rotulo, doc));
        if (o.detalhe) { decisao.appendChild(dom.el('p', { class: 'dica' }, o.detalhe, doc)); }
      });
      return p;
    }

    function desenhar() {
      tempo.textContent = '⏱ ' + relogio(estado.sim.t) + ' de ' + relogio(estado.sim.duracao);
      dom.clear(quadro);
      quadro.appendChild(def.quadro(estado.sim.estado(), doc));
      desenharAcoes();
    }

    function terminar() {
      parar();
      estado.rodando = false;
      var metricas = estado.sim.metricas();
      var pontos = base.pontuar(def, metricas);
      var extra = opcoes.aoTerminar ? opcoes.aoTerminar({ pontos: pontos, metricas: metricas, escolhas: estado.escolhas, sim: estado.sim }) : {};
      resultado(saida, def, { pontos: pontos, escolhas: estado.escolhas, eventos: estado.sim.eventos(), sim: estado.sim,
        novoRecorde: extra && extra.novoRecorde }, doc);
      rodar.disabled = false;
      rodar.textContent = 'Rodar de novo';
    }

    function tick(segundos) {
      if (!estado.rodando) { return; }
      estado.sim.avancar(segundos);
      desenhar();
      if (desenharDecisao()) { parar(); return; }
      if (estado.sim.terminou) { terminar(); }
    }

    function continuar() {
      parar();
      if (win.setInterval) { estado.timer = win.setInterval(function () { tick(def.passo || 5); }, MS_POR_TICK); }
    }

    rodar.addEventListener('click', function () {
      estado.escolhas = montagem.escolhas();
      estado.sim = def.simular(estado.escolhas, 2026);
      estado.rodando = true;
      estado.pausado = false;
      pausar.textContent = 'Pausar';
      rodar.disabled = true;
      dom.clear(saida);
      aoVivo.hidden = false;
      if (montagem.aoRodar) { montagem.aoRodar(estado.sim); }
      desenhar();
      continuar();
    });
    pausar.addEventListener('click', function () {
      if (!estado.rodando) { return; }
      estado.pausado = !estado.pausado;
      pausar.textContent = estado.pausado ? 'Continuar' : 'Pausar';
      if (estado.pausado) { parar(); } else if (!estado.sim.pendente()) { continuar(); }
    });
    pular.addEventListener('click', function () {
      while (estado.rodando && !estado.sim.terminou && !estado.sim.pendente()) { tick(60); }
    });
    return { estado: estado, rodar: rodar, pausar: pausar, pular: pular, saida: saida, quadro: quadro, decisao: decisao,
      acoes: acoes, montagem: montagem, tick: tick };
  }

  function cartoes(lista, melhores, doc) {
    return dom.el('ul', { class: 'lista-desafios' }, lista.map(function (d) {
      var m = melhores[d.id];
      return dom.el('li', { class: 'cartao-desafio cartao-interativo' }, [
        dom.el('h2', {}, d.titulo, doc),
        dom.el('p', { class: 'inspirado' }, 'Inspirado em ' + d.inspirado + ' · ' + d.mecanica, doc),
        dom.el('p', {}, d.descricao, doc),
        dom.el('p', { class: 'melhor' }, m ? 'Melhor pontuação: ' + m.pontuacao + ' de 100' : 'Ainda sem tentativa', doc),
        dom.el('a', { class: 'botao', href: 'desafio.html?id=' + d.id }, 'Abrir o desafio', doc)
      ], doc);
    }), doc);
  }

  return { montar: montar, resultado: resultado, cartoes: cartoes, relogio: relogio, MS_POR_TICK: MS_POR_TICK };
});
