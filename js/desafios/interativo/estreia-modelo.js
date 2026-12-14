/* Modelo do desafio "Estreia mundial da série" (estilo Netflix): CDN por região, pré-aquecimento e bitrate adaptativo. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./base.js'));
  } else {
    root.SD.desafios.estreia = factory(root.SD.desafios.interativos);
  }
})(typeof self !== 'undefined' ? self : this, function (base) {
  'use strict';

  var REGIOES = [
    { id: 'an', nome: 'América do Norte', publico: 2.4e6 }, { id: 'eu', nome: 'Europa', publico: 2.2e6 },
    { id: 'as', nome: 'América do Sul', publico: 1.6e6 }, { id: 'asia', nome: 'Ásia', publico: 1.4e6 },
    { id: 'oc', nome: 'Oceania', publico: 0.4e6 }];
  var DIST = { 'an-as': 0.5, 'an-eu': 0.6, 'eu-asia': 0.7, 'asia-oc': 0.4, 'as-eu': 0.8, 'an-asia': 0.9, 'as-asia': 1.3,
    'as-oc': 1.4, 'an-oc': 1.1, 'eu-oc': 1.2 };
  var M = { porNo: 1.5e6, maxNos: 6, maxPorRegiao: 3, inicioLocal: 0.6, frio: 0.9, origem: 'an', origemCap: 1.5e6, inicioOrigem: 1.0,
    custoNo: 1, custoPreaquecer: 0.8, custoOrigemPorMilhao: 2, custoFrio: 0.3, subida: 120, duracao: 300 };

  function dist(a, b) { return a === b ? 0 : DIST[a + '-' + b] || DIST[b + '-' + a]; }
  function nome(id) { return REGIOES.filter(function (r) { return r.id === id; })[0].nome; }

  /* Distribui o público de cada região: primeiro nos nós locais, depois na região mais perto com sobra, depois na origem. */
  function distribuir(e, fracao) {
    var sobra = {};
    REGIOES.forEach(function (r) { sobra[r.id] = (e.nos[r.id] || 0) * M.porNo; });
    var fatias = [];
    REGIOES.forEach(function (r) {
      var resta = r.publico * fracao;
      var local = Math.min(resta, sobra[r.id]);
      if (local > 0) { fatias.push({ regiao: r.id, de: r.id, n: local }); sobra[r.id] -= local; resta -= local; }
      REGIOES.map(function (x) { return x.id; }).filter(function (x) { return x !== r.id; })
        .sort(function (a, b) { return dist(r.id, a) - dist(r.id, b); }).forEach(function (x) {
          var n = Math.min(resta, sobra[x]);
          if (n > 0) { fatias.push({ regiao: r.id, de: x, n: n }); sobra[x] -= n; resta -= n; }
        });
      if (resta > 0) { fatias.push({ regiao: r.id, de: 'origem', n: resta }); }
    });
    return fatias;
  }

  function avaliar(e, fracao, frio) {
    var fatias = distribuir(e, fracao);
    var naOrigem = fatias.filter(function (f) { return f.de === 'origem'; }).reduce(function (s, f) { return s + f.n; }, 0);
    var frias = REGIOES.filter(function (r) { return (e.nos[r.id] || 0) > 0 && !e.preaquecer[r.id]; }).length;
    var cargaOrigem = (naOrigem + (frio ? frias * 0.25e6 : 0)) / M.origemCap;
    var excesso = Math.max(0, cargaOrigem - 1);
    var porRegiao = {};
    fatias.forEach(function (f) {
      var inicio, trava;
      if (f.de === 'origem') {
        inicio = M.inicioOrigem + dist(M.origem, f.regiao) + 2 * excesso;
        trava = 0.02 + 0.05 * excesso;
      } else {
        inicio = M.inicioLocal + dist(f.de, f.regiao) + (frio && !e.preaquecer[f.de] ? M.frio * (1 + excesso) : 0);
        trava = 0.003 + (f.de === f.regiao ? 0 : 0.008);
      }
      if (e.abr) { trava *= 0.3; }
      var p = porRegiao[f.regiao] = porRegiao[f.regiao] || { n: 0, inicio: 0, trava: 0, faixas: [] };
      p.n += f.n; p.inicio += inicio * f.n; p.trava += trava * f.n; p.faixas.push([inicio, f.n]);
    });
    var regioes = REGIOES.map(function (r) {
      var p = porRegiao[r.id] || { n: 0, inicio: 0, trava: 0, faixas: [] };
      return { id: r.id, nome: r.nome, n: p.n, inicio: p.n ? p.inicio / p.n : 0, trava: p.n ? p.trava / p.n : 0, faixas: p.faixas,
        nos: e.nos[r.id] || 0, preaquecido: !!e.preaquecer[r.id] };
    });
    var nos = REGIOES.reduce(function (s, r) { return s + (e.nos[r.id] || 0); }, 0);
    var pre = REGIOES.filter(function (r) { return (e.nos[r.id] || 0) > 0 && e.preaquecer[r.id]; }).length;
    var custo = nos * M.custoNo + pre * M.custoPreaquecer + naOrigem / 1e6 * M.custoOrigemPorMilhao + (frio ? frias * M.custoFrio : 0);
    return { regioes: regioes, cargaOrigem: cargaOrigem, naOrigem: naOrigem, custo: custo };
  }

  function quantil(faixas, q) {
    var total = faixas.reduce(function (s, f) { return s + f[1]; }, 0);
    var ord = faixas.slice().sort(function (a, b) { return a[0] - b[0]; });
    var acc = 0;
    for (var i = 0; i < ord.length; i++) { acc += ord[i][1]; if (acc >= q * total) { return ord[i][0]; } }
    return 0;
  }

  function simular(e) {
    var ultimo = null;
    var somaCusto = 0;
    var pico = null;
    var sim = base.criarSim({
      duracao: M.duracao,
      passo: function (t) {
        if (t === 0) { sim.registrar('00h: a série estreou. Em 2 minutos, 8 milhões de pessoas apertam play.'); }
        var frio = t < 180;
        ultimo = avaliar(e, Math.min(1, (t + 1) / M.subida), frio);
        somaCusto += ultimo.custo;
        if (t === 179) { pico = ultimo; }
        if (t === 180) { sim.registrar('Os caches frios já aqueceram: o que não foi pré-carregado agora está na borda.'); }
        if (ultimo.cargaOrigem > 1 && !sim.avisouOrigem) { sim.avisouOrigem = true; sim.registrar('⚠ A banda da origem estourou: os vídeos começam mais devagar e travam.'); }
      },
      estado: function (t) { return { t: t, aval: ultimo || avaliar(e, 0, true) }; },
      metricas: function () {
        var a = pico || ultimo;
        var faixas = [].concat.apply([], a.regioes.map(function (r) { return r.faixas; }));
        var total = a.regioes.reduce(function (s, r) { return s + r.n; }, 0);
        return { inicioP95: quantil(faixas, 0.95), piorRegiao: Math.max.apply(null, a.regioes.map(function (r) { return r.inicio; })),
          travamentos: total ? a.regioes.reduce(function (s, r) { return s + r.trava * r.n; }, 0) / total : 0, custo: somaCusto / M.duracao };
      }
    });
    return sim;
  }

  return { REGIOES: REGIOES, M: M, dist: dist, nome: nome, distribuir: distribuir, avaliar: avaliar, simular: simular, quantil: quantil };
});
