/* Desafio interativo "Final da Copa no delivery" (estilo iFood / Uber Eats): incidente ao vivo (Change 43).
 * O aluno lê métricas, logs e traces e age com o relógio correndo; cada ação tem custo e tempo para fazer efeito. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'), require('./base.js'), require('./ui.js'));
  } else {
    var D = root.SD.desafios;
    D.interativos.registrar(factory(root.SD.core.dom, D.interativos, D.ui));
  }
})(typeof self !== 'undefined' ? self : this, function (dom, base, ui) {
  'use strict';

  var DURACAO = 900;
  var INICIO_PICO = 60;
  var INICIO_FALHA = 120;
  var ACOES = [
    { id: 'breaker', rotulo: 'Ligar circuit breaker na recomendação', espera: 10, custo: 0, detalhe: 'efeito em 10 s; mostra os mais pedidos' },
    { id: 'flag', rotulo: 'Desligar a recomendação (feature flag)', espera: 30, custo: 0, detalhe: 'efeito em 30 s; perde a vitrine personalizada' },
    { id: 'rollback', rotulo: 'Reverter o deploy das 19h', espera: 120, custo: 0, detalhe: 'efeito em 2 min; corrige a causa' },
    { id: 'servidores', rotulo: 'Dobrar os servidores do checkout', espera: 60, custo: 6, detalhe: 'efeito em 1 min; + $ 6 por hora' },
    { id: 'replicas', rotulo: 'Mais réplicas do banco', espera: 90, custo: 4, detalhe: 'efeito em 1,5 min; + $ 4 por hora' },
    { id: 'sala', rotulo: 'Abrir sala de espera', espera: 0, custo: 0.5, detalhe: 'na hora; parte das pessoas espera' }
  ];
  var CUSTO_BASE = 8;

  function simular() {
    var s = { feitas: {}, ativas: {}, pedidos: 0, ok: 0, alertaEm: null, recuperouEm: null, estavel: 0, custo: CUSTO_BASE,
      somaCusto: 0, p95: 0, erro: 0, recMs: 0, logs: [], vistos: {} };
    function taxa(t) { return t < INICIO_PICO ? 50 : 300; }
    function ativa(id) { return !!s.ativas[id]; }
    function log(t, texto) { s.logs.push({ t: t, texto: texto }); if (s.logs.length > 6) { s.logs.shift(); } }
    var sim = base.criarSim({
      duracao: DURACAO,
      passo: function (t) {
        Object.keys(s.feitas).forEach(function (id) {
          if (!s.ativas[id] && t >= s.feitas[id]) {
            s.ativas[id] = true;
            sim.registrar('Fez efeito: ' + ACOES.filter(function (a) { return a.id === id; })[0].rotulo + '.');
          }
        });
        var quebrada = t >= INICIO_FALHA && !ativa('rollback');
        var cortada = ativa('breaker') || ativa('flag');
        s.recMs = cortada ? 0 : quebrada ? 2800 : 80;
        var capacidade = ativa('servidores') ? 600 : 300;
        var chegam = taxa(t);
        var entram = ativa('sala') ? Math.min(chegam, 240) : chegam;
        var ocupacao = entram * (0.25 + s.recMs / 1000) / (capacidade * 0.5);
        var erroBase = quebrada && !cortada ? 0.35 : 0.002;
        s.erro = Math.min(0.95, erroBase + Math.max(0, ocupacao - 1) * 0.5);
        var aceitos = entram * (1 - s.erro) + (chegam - entram) * 0.9;
        s.pedidos += chegam;
        s.ok += aceitos;
        s.p95 = 120 + 40 + s.recMs + Math.max(0, ocupacao - 0.8) * 2000 + (ativa('sala') && chegam > entram ? 400 : 0);
        s.custo = CUSTO_BASE + Object.keys(s.ativas).reduce(function (x, id) {
          return x + ACOES.filter(function (a) { return a.id === id; })[0].custo;
        }, 0);
        s.somaCusto += s.custo;
        if (t === INICIO_PICO) { sim.registrar('Intervalo da final: os pedidos sobem 6 vezes.'); }
        if (t === INICIO_FALHA) { log(t, 'WARN recomendacao: tempo de resposta acima de 2 s (versão das 19h)'); }
        if (quebrada && !cortada && t % 20 === 0) { log(t, 'ERROR checkout: timeout esperando recomendacao (3 s)'); }
        var ruim = s.erro > 0.05 || s.p95 > 1000;
        if (ruim && s.alertaEm === null) {
          s.alertaEm = t;
          sim.registrar('🔔 Alerta: erros no checkout acima de 5% e p95 acima de 1 s.');
          log(t, 'ALERT checkout: SLO de pedidos em risco');
        }
        if (s.alertaEm !== null && s.recuperouEm === null) {
          s.estavel = ruim ? 0 : s.estavel + 1;
          if (s.estavel >= 30) {
            s.recuperouEm = t - 29;
            sim.registrar('✔ Recuperado: erros e p95 normais por 30 s seguidos.');
          }
        }
      },
      acoes: function () {
        return ACOES.map(function (a) {
          return { id: a.id, rotulo: s.feitas[a.id] !== undefined ? '✔ ' + a.rotulo : a.rotulo, detalhe: a.detalhe,
            disponivel: s.feitas[a.id] === undefined };
        });
      },
      agir: function (id, t) {
        var a = ACOES.filter(function (x) { return x.id === id; })[0];
        s.feitas[id] = t + a.espera;
        sim.registrar('Ação: ' + a.rotulo + '.');
      },
      estado: function (t) {
        return { t: t, pedidosPorSeg: taxa(t), erro: s.erro, p95: s.p95, custo: s.custo, logs: s.logs.slice(), recMs: s.recMs,
          alerta: s.alertaEm !== null && s.recuperouEm === null, recuperado: s.recuperouEm !== null };
      },
      metricas: function () {
        var fim = s.recuperouEm === null ? DURACAO : s.recuperouEm;
        return { disponibilidade: s.pedidos ? s.ok / s.pedidos : 1, mttr: s.alertaEm === null ? 0 : fim - s.alertaEm,
          p95: s.p95, custo: s.somaCusto / DURACAO };
      }
    });
    return sim;
  }

  function quadro(st, doc) {
    var trace = [['pagamento', 120], ['estoque', 40], ['recomendação', st.recMs]];
    var total = trace.reduce(function (s, x) { return s + x[1]; }, 0);
    return dom.el('div', { class: 'painel-incidente' }, [
      dom.el('p', { class: st.alerta ? 'alerta-ativo' : 'alerta-ok' }, st.alerta ? '🔔 ALERTA: SLO de pedidos em risco' :
        st.recuperado ? '✔ Sistema recuperado' : '✔ Sem alertas', doc),
      dom.el('h3', {}, 'Métricas', doc),
      ui.barra('Erros no checkout', st.erro / 0.5, base.decimal(st.erro * 100, 1) + '%', doc, st.erro > 0.05),
      ui.barra('Checkout p95', st.p95 / 4000, base.milhar(st.p95) + ' ms', doc, st.p95 > 1000),
      ui.metricas([['Pedidos chegando', base.milhar(st.pedidosPorSeg) + ' por segundo'], ['Custo agora', base.formatar(st.custo, '$')]], doc),
      dom.el('h3', {}, 'Trace de um checkout', doc),
      dom.el('div', {}, trace.map(function (x) { return ui.barra(x[0], total ? x[1] / total : 0, base.milhar(x[1]) + ' ms', doc, x[1] > 1000); }), doc),
      dom.el('h3', {}, 'Logs', doc),
      dom.el('ul', { class: 'logs-incidente' }, st.logs.length ? st.logs.map(function (l) {
        return dom.el('li', {}, '[' + l.t + ' s] ' + l.texto, doc);
      }) : [dom.el('li', {}, 'Sem logs de erro.', doc)], doc)
    ], doc);
  }

  function controles(doc) {
    return { no: dom.el('div', { class: 'briefing' }, [
      dom.el('h3', {}, 'Briefing do plantão', doc),
      dom.el('p', {}, 'Às 19h saiu uma versão nova do serviço de recomendação. O checkout chama a recomendação antes de fechar o pedido, com timeout de 3 s. Você está de plantão: quando algo der errado, descubra a causa nos painéis e use as ações.', doc)
    ], doc), escolhas: function () { return {}; } };
  }

  function comparar(e, sim) {
    var feitas = sim ? sim.eventos().filter(function (x) { return x.texto.indexOf('Ação: ') === 0; }).map(function (x) { return x.texto.slice(6, -1); }) : [];
    var tem = function (r) { return feitas.indexOf(r) >= 0; };
    return [
      { rotulo: 'Cortar a dependência que falha', sua: tem(ACOES[0].rotulo) || tem(ACOES[1].rotulo) ? 'cortou' : 'não cortou', referencia: 'circuit breaker logo no primeiro alerta', igual: tem(ACOES[0].rotulo) || tem(ACOES[1].rotulo) },
      { rotulo: 'Corrigir a causa', sua: tem(ACOES[2].rotulo) ? 'reverteu o deploy' : 'não reverteu', referencia: 'reverter o deploy das 19h', igual: tem(ACOES[2].rotulo) },
      { rotulo: 'Gastar com capacidade', sua: tem(ACOES[3].rotulo) || tem(ACOES[4].rotulo) ? 'aumentou servidores ou réplicas' : 'não aumentou', referencia: 'não aumentar: o gargalo não é capacidade', igual: !(tem(ACOES[3].rotulo) || tem(ACOES[4].rotulo)) }
    ];
  }

  return {
    id: 'final-copa-delivery', titulo: 'Final da Copa no delivery', inspirado: 'iFood e Uber Eats', mecanica: 'incidente ao vivo',
    descricao: 'Intervalo da final: os pedidos sobem 6 vezes e, logo depois, o checkout começa a falhar. Em 15 minutos simulados, descubra a causa olhando métricas, logs e traces, e aja antes que o orçamento de erros acabe.',
    comoJogar: ['Leia o briefing e clique em Rodar: o relógio começa a andar (dá para pausar).',
      'Quando o alerta tocar, olhe o trace: qual parte do checkout ficou lenta?',
      'Use as ações. Cada uma tem custo e tempo para fazer efeito; ações erradas gastam sem resolver.',
      'No fim, veja a linha do tempo com cada alerta e cada ação.'],
    criterios: [
      { id: 'disponibilidade', rotulo: 'Pedidos concluídos', tipo: 'minimo', meta: 0.97, piso: 0.7, unidade: '%', peso: 0.35 },
      { id: 'mttr', rotulo: 'Tempo até recuperar (MTTR)', tipo: 'maximo', meta: 120, unidade: 's', peso: 0.3 },
      { id: 'p95', rotulo: 'Checkout p95 no fim', tipo: 'maximo', meta: 800, unidade: 'ms', peso: 0.15 },
      { id: 'custo', rotulo: 'Custo médio', tipo: 'custo', unidade: '$', peso: 0.2 }],
    orcamento: 10, passo: 3, niveis: [4, 6],
    referencia: { escolhas: {}, passos: [
      { titulo: 'Olhar o trace', porque: 'O trace mostra que o checkout passa quase 3 s esperando a recomendação: o problema não é falta de servidor.', tradeoff: 'Investigar leva alguns segundos de alerta tocando.' },
      { titulo: 'Circuit breaker na recomendação', porque: 'Corta a dependência que falha em 10 s e responde com a lista dos mais pedidos.', tradeoff: 'A vitrine fica genérica até a correção.' },
      { titulo: 'Reverter o deploy das 19h', porque: 'Corrige a causa; depois a recomendação volta ao normal.', tradeoff: 'A novidade da versão nova sai do ar.' }] },
    simular: simular, controles: controles, quadro: quadro, comparar: comparar, ACOES: ACOES,
    resumir: function () { return ['incidente']; }
  };
});
