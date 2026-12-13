/* SD.simulador.render: controles, números, tabela e gráficos do simulador. Só SD.core.dom e graficos.
 * Situação sempre em texto e ícone, nunca só por cor (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'), require('./graficos.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.simulador = root.SD.simulador || {};
    root.SD.simulador.render = factory(root.SD.core.dom, root.SD.simulador.graficos);
  }
})(typeof self !== 'undefined' ? self : this, function (dom, graficos) {
  'use strict';

  var VELOCIDADES = [1, 10, 100];

  function milhar(v) { return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function pct(v) { return (v * 100).toFixed(1).replace('.', ',') + '%'; }
  function ms(v) { return milhar(v) + ' ms'; }

  function situacaoErro(taxa) {
    if (taxa < 0.01) { return { icone: '✔', texto: 'saudável' }; }
    if (taxa < 0.1) { return { icone: '⚠', texto: 'atenção' }; }
    return { icone: '✖', texto: 'crítico' };
  }

  function grupo(titulo, filhos, doc) {
    return dom.el('fieldset', { class: 'grupo' }, [dom.el('legend', {}, titulo, doc)].concat(filhos), doc);
  }

  function seletorCenario(modelo, acoes, doc) {
    var sel = dom.el('select', { id: 'sel-cenario' }, modelo.cenarios.map(function (c) {
      return dom.el('option', { value: c.id, selected: c.id === modelo.estado.cenario }, c.titulo, doc);
    }), doc);
    var desc = dom.el('p', { class: 'descricao', id: 'desc-cenario' }, '', doc);
    function descrever(id) {
      var c = modelo.cenarios.filter(function (x) { return x.id === id; })[0];
      desc.textContent = c ? c.descricao : '';
    }
    descrever(modelo.estado.cenario);
    sel.addEventListener('change', function () { descrever(sel.value); acoes.aoMudarCenario(sel.value); });
    return grupo('Cenário', [dom.el('label', { for: 'sel-cenario' }, 'Curva de carga', doc), sel, desc], doc);
  }

  function checkboxes(modelo, acoes, doc) {
    var caixas = modelo.padroes.map(function (p) {
      var id = 'padrao-' + p.id;
      var cb = dom.el('input', { type: 'checkbox', id: id, value: p.id, checked: modelo.estado.padroes.indexOf(p.id) >= 0 }, [], doc);
      cb.checked = modelo.estado.padroes.indexOf(p.id) >= 0;
      return { id: p.id, cb: cb, no: dom.el('div', { class: 'padrao' }, [cb,
        dom.el('label', { for: id }, [p.nome, dom.el('span', { class: 'dica' }, ' ' + p.dica, doc)], doc)], doc) };
    });
    caixas.forEach(function (c) {
      c.cb.addEventListener('change', function () {
        acoes.aoMudarPadroes(caixas.filter(function (x) { return x.cb.checked; }).map(function (x) { return x.id; }));
      });
    });
    return { no: grupo('Padrões (interruptores)', caixas.map(function (c) { return c.no; }), doc), caixas: caixas };
  }

  function controles(modelo, acoes, doc) {
    var botoesVel = VELOCIDADES.map(function (v) {
      var b = dom.el('button', { type: 'button', class: 'botao botao-velocidade', 'aria-pressed': v === modelo.estado.velocidade ? 'true' : 'false' }, v + 'x', doc);
      b.addEventListener('click', function () { acoes.aoVelocidade(v); });
      return { v: v, b: b };
    });
    var pausa = dom.el('button', { type: 'button', class: 'botao', id: 'btn-pausa' }, 'Pausar', doc);
    pausa.addEventListener('click', function () { acoes.aoPausar(); });
    var reiniciar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-reiniciar' }, 'Reiniciar', doc);
    reiniciar.addEventListener('click', function () { acoes.aoReiniciar(); });
    var semente = dom.el('input', { type: 'number', id: 'campo-semente', value: modelo.estado.semente, min: 0, step: 1 }, [], doc);
    semente.value = String(modelo.estado.semente);
    semente.addEventListener('change', function () { acoes.aoSemente(semente.value); });
    var no = grupo('Controle', [
      dom.el('div', { class: 'linha' }, [dom.el('span', {}, 'Velocidade:', doc)].concat(botoesVel.map(function (x) { return x.b; })), doc),
      dom.el('div', { class: 'linha' }, [pausa, reiniciar,
        dom.el('label', { for: 'campo-semente' }, 'Semente', doc), semente], doc)
    ], doc);
    return { no: no, botoesVel: botoesVel, pausa: pausa, semente: semente };
  }

  var LINHAS = [
    ['t', 'Tempo simulado'], ['chegando', 'Chegando agora'], ['atendidas', 'Atendidas agora'],
    ['recusadas', 'Recusadas agora'], ['erros', 'Com erro agora'], ['taxaErro', 'Taxa de erro acumulada'],
    ['taxaRecusa', 'Taxa de recusa acumulada'], ['fila', 'Fila de requisições'], ['espera', 'Espera na sala (pessoas)'],
    ['backlog', 'Backlog de escritas'], ['servidores', 'Servidores'], ['p50', 'Latência p50'], ['p95', 'Latência p95'],
    ['p99', 'Latência p99'], ['custo', 'Custo estimado por hora']
  ];

  function numeros(doc) {
    var valores = {};
    var itens = [];
    LINHAS.forEach(function (l) {
      valores[l[0]] = dom.el('dd', { id: 'num-' + l[0] }, '–', doc);
      itens.push(dom.el('dt', {}, l[1], doc));
      itens.push(valores[l[0]]);
    });
    return { no: dom.el('dl', { class: 'numeros', 'aria-label': 'Números do simulador' }, itens, doc), valores: valores };
  }

  var GRAFICOS = [
    { id: 'vazao', titulo: 'Vazão', unidade: 'req/s', series: [['atendidas', 'Atendidas', 'verde'], ['recusadas', 'Recusadas', 'ambar'], ['erros', 'Erros', 'vermelho']] },
    { id: 'latencia', titulo: 'Latência', unidade: 'ms', series: [['p50', 'p50', 'azul'], ['p95', 'p95', 'violeta'], ['p99', 'p99', 'vermelho']] },
    { id: 'fila', titulo: 'Filas', unidade: 'requisições', series: [['fila', 'Fila', 'ambar'], ['espera', 'Sala', 'azul'], ['backlog', 'Backlog', 'violeta']] },
    { id: 'servidores', titulo: 'Servidores', unidade: 'instâncias', series: [['servidores', 'Servidores', 'verde']] }
  ];

  function paleta(doc) {
    var janela = doc.defaultView;
    var estilo = janela && janela.getComputedStyle(doc.documentElement);
    function cor(token, padrao) { return estilo && estilo.getPropertyValue(token).trim() || padrao; }
    return {
      grafico: { fundo: cor('--cor-superficie', graficos.CORES.fundo), eixo: cor('--cor-texto-suave', graficos.CORES.eixo),
        grade: cor('--cor-borda', graficos.CORES.grade), texto: cor('--cor-texto', graficos.CORES.texto) },
      verde: cor('--grafico-verde', '#1a7f37'), ambar: cor('--grafico-ambar', '#9a6700'), vermelho: cor('--grafico-vermelho', '#cf222e'),
      azul: cor('--grafico-azul', '#0969da'), violeta: cor('--grafico-violeta', '#8250df')
    };
  }

  function contexto(canvas) {
    try { return canvas.getContext ? canvas.getContext('2d') : null; } catch (e) { return null; }
  }

  function montar(alvo, modelo, acoes, doc) {
    dom.clear(alvo);
    var cores = paleta(doc);
    var cen = seletorCenario(modelo, acoes, doc);
    var pad = checkboxes(modelo, acoes, doc);
    var ctl = controles(modelo, acoes, doc);
    var aviso = dom.el('p', { class: 'aviso-sim', role: 'status', 'aria-live': 'polite' }, '', doc);
    var num = numeros(doc);
    var estado = dom.el('p', { class: 'estado-erro', id: 'estado-erro' }, '', doc);
    var telas = GRAFICOS.map(function (g) {
      var canvas = dom.el('canvas', { width: 480, height: 220, role: 'img', 'aria-label': 'Gráfico de ' + g.titulo.toLowerCase() }, [], doc);
      return { def: g, canvas: canvas };
    });
    alvo.appendChild(dom.el('div', { class: 'painel-config' }, [cen, pad.no, ctl.no], doc));
    alvo.appendChild(aviso);
    alvo.appendChild(dom.el('div', { class: 'painel-resultado' }, [
      dom.el('div', {}, [dom.el('h2', {}, 'Números', doc), estado, num.no], doc),
      dom.el('div', { class: 'graficos' }, telas.map(function (t) { return t.canvas; }), doc)
    ], doc));

    function atualizar(r, serie) {
      var s = serie, n = s.t.length - 1;
      var ultimo = function (c) { return n >= 0 ? s[c][n] : 0; };
      var v = num.valores;
      v.t.textContent = Math.round(r.t) + ' s de 600 s';
      v.chegando.textContent = milhar(ultimo('chegadas')) + ' req/s';
      v.atendidas.textContent = milhar(ultimo('atendidas')) + ' req/s';
      v.recusadas.textContent = milhar(ultimo('recusadas')) + ' req/s';
      v.erros.textContent = milhar(ultimo('erros')) + ' req/s';
      v.taxaErro.textContent = pct(r.taxaErro);
      v.taxaRecusa.textContent = pct(r.taxaRecusa);
      v.fila.textContent = milhar(r.fila);
      v.espera.textContent = milhar(r.espera) + (r.espera > 0 ? ' (≈ ' + milhar(r.esperaSegundos) + ' s)' : '');
      v.backlog.textContent = milhar(r.backlog);
      v.servidores.textContent = milhar(r.servidores);
      v.p50.textContent = ms(r.p50);
      v.p95.textContent = ms(r.p95);
      v.p99.textContent = ms(r.p99);
      v.custo.textContent = '$ ' + ultimo('custo').toFixed(2).replace('.', ',');
      var sit = situacaoErro(r.taxaErro);
      estado.textContent = sit.icone + ' Taxa de erro ' + pct(r.taxaErro) + ': ' + sit.texto +
        (r.breakerAberto ? ' · circuit breaker ABERTO' : '');
      telas.forEach(function (t) {
        var ctx = contexto(t.canvas);
        if (!ctx) { return; }
        graficos.desenhar(ctx, t.def.series.map(function (d) {
          return { rotulo: d[1], cor: cores[d[2]], valores: s[d[0]] };
        }), { titulo: t.def.titulo, unidade: t.def.unidade, xMax: 600, largura: 480, altura: 220, cores: cores.grafico });
      });
    }

    return {
      atualizar: atualizar, atualizarPaleta: function () { cores = paleta(doc); }, aviso: function (texto) { aviso.textContent = texto; },
      pausado: function (p, terminou) {
        ctl.pausa.textContent = p ? 'Continuar' : 'Pausar';
        ctl.pausa.setAttribute('aria-pressed', p ? 'true' : 'false');
        if (terminou) { ctl.pausa.setAttribute('disabled', ''); } else { ctl.pausa.removeAttribute && ctl.pausa.removeAttribute('disabled'); }
      },
      velocidade: function (v) {
        ctl.botoesVel.forEach(function (x) { x.b.setAttribute('aria-pressed', x.v === v ? 'true' : 'false'); });
      },
      telas: telas, valores: num.valores, estado: estado
    };
  }

  return { montar: montar, VELOCIDADES: VELOCIDADES, milhar: milhar, pct: pct, situacaoErro: situacaoErro, GRAFICOS: GRAFICOS };
});
