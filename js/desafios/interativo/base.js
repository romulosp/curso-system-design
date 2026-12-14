/* SD.desafios.interativos: registro, relógio e pontuação dos desafios interativos (Change 43).
 * Cada desafio registra {id, titulo, inspirado, descricao, comoJogar, criterios, orcamento, referencia,
 * controles(doc, sim), quadro(estado, doc), simular(escolhas, semente), resumir(escolhas), comparar(escolhas)}. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.interativos = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TETO_ORCAMENTO = 89;
  var APROVACAO = 70;
  var lista = [];

  function registrar(def) {
    if (!def || !def.id || lista.some(function (d) { return d.id === def.id; })) {
      throw new Error('desafios interativos: id ausente ou repetido "' + (def && def.id) + '"');
    }
    var pesos = def.criterios.reduce(function (s, c) { return s + c.peso; }, 0);
    if (Math.abs(pesos - 1) > 1e-9) { throw new Error('desafios interativos: pesos de "' + def.id + '" somam ' + pesos); }
    lista.push(def);
    return def;
  }

  function todos() { return lista.slice(); }
  function porId(id) { return lista.filter(function (d) { return d.id === id; })[0] || null; }

  function limitar(x) { return Math.max(0, Math.min(1, x)); }

  /* Nota de 0 a 1 de um critério. minimo: quanto maior, melhor; maximo e zero: quanto menor, melhor.
   * No maximo, a nota chega a zero em (1 + folga) × meta; a folga padrão é 3, como nos desafios clássicos. */
  function nota(c, v, orcamento) {
    if (c.tipo === 'minimo') {
      var piso = c.piso === undefined ? 0.5 : c.piso;
      return limitar((v - piso) / (c.meta - piso));
    }
    if (c.tipo === 'custo') { return v <= orcamento ? 1 : limitar(1 - 2 * (v / orcamento - 1)); }
    if (c.tipo === 'zero' || c.meta === 0) { return v <= 0 ? 1 : limitar(1 - v / c.limite); }
    var folga = c.folga === undefined ? 3 : c.folga;
    return v <= c.meta ? 1 : limitar(1 - (v - c.meta) / (folga * c.meta));
  }

  function pontuar(def, metricas) {
    var itens = def.criterios.map(function (c) {
      var meta = c.tipo === 'custo' ? def.orcamento : c.meta;
      return { id: c.id, rotulo: c.rotulo, unidade: c.unidade, tipo: c.tipo, valor: metricas[c.id], meta: meta, peso: c.peso,
        nota: nota(c, metricas[c.id], def.orcamento) };
    });
    var bruto = Math.round(100 * itens.reduce(function (s, i) { return s + i.peso * i.nota; }, 0));
    var custo = itens.filter(function (i) { return i.tipo === 'custo'; })[0];
    var estourou = !!custo && custo.valor > def.orcamento;
    var tetos = [100];
    if (estourou) { tetos.push(TETO_ORCAMENTO); }
    var regra = def.teto ? def.teto(metricas) : null;
    if (regra) { tetos.push(regra.valor); }
    var pontuacao = Math.min(bruto, Math.min.apply(null, tetos));
    return { itens: itens, pontuacao: pontuacao, aprovado: pontuacao >= APROVACAO, estourou: estourou,
      regra: regra && regra.valor < bruto ? regra : null, tetoOrcamento: TETO_ORCAMENTO };
  }

  /* Relógio comum: passo(t) avança 1 s simulado; pendente() pausa o relógio até decidir(). */
  function criarSim(m) {
    var t = 0;
    var eventos = [];
    var api = {
      get t() { return t; },
      duracao: m.duracao,
      get terminou() { return t >= m.duracao; },
      registrar: function (texto) { eventos.push({ t: t, texto: texto }); },
      eventos: function () { return eventos.slice(); },
      pendente: function () { return m.pendente ? m.pendente(t) : null; },
      decidir: function (id) { if (m.decidir) { m.decidir(id, t); } },
      acoes: function () { return m.acoes ? m.acoes(t) : []; },
      agir: function (id) {
        var a = api.acoes().filter(function (x) { return x.id === id && x.disponivel !== false; })[0];
        if (a && m.agir) { m.agir(id, t); }
        return !!a;
      },
      estado: function () { return m.estado(t); },
      metricas: function () { return m.metricas(); },
      avancar: function (seg) {
        for (var i = 0; i < seg && t < m.duracao && !api.pendente(); i++) { m.passo(t); t += 1; }
        return t;
      }
    };
    return api;
  }

  /* Roda um desafio até o fim, sem tela: decisoes {id: opcao}, acoes [{t, id}]. Usado nos testes e no "Pular". */
  function executar(def, escolhas, opcoes) {
    var o = opcoes || {};
    var sim = def.simular(escolhas, o.semente === undefined ? 2026 : o.semente);
    var agenda = (o.acoes || []).slice().sort(function (a, b) { return a.t - b.t; });
    while (!sim.terminou) {
      while (agenda.length && agenda[0].t <= sim.t) { sim.agir(agenda.shift().id); }
      var p = sim.pendente();
      if (p) { sim.decidir((o.decisoes || {})[p.id] || p.opcoes[0].id); continue; }
      sim.avancar(1);
    }
    var metricas = sim.metricas();
    return { sim: sim, metricas: metricas, pontos: pontuar(def, metricas) };
  }

  function milhar(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function decimal(n, casas) { return Number(n).toFixed(casas).replace('.', ','); }

  function formatar(valor, unidade) {
    if (unidade === '%') { return decimal(valor * 100, 2) + '%'; }
    if (unidade === 'ms') { return milhar(valor) + ' ms'; }
    if (unidade === 's') { return decimal(valor, 1) + ' s'; }
    if (unidade === '$') { return '$ ' + decimal(valor, 2) + ' por hora'; }
    return milhar(valor);
  }

  function limpar() { lista = []; }

  return { registrar: registrar, todos: todos, porId: porId, nota: nota, pontuar: pontuar, criarSim: criarSim,
    executar: executar, formatar: formatar, milhar: milhar, decimal: decimal, limpar: limpar, APROVACAO: APROVACAO };
});
