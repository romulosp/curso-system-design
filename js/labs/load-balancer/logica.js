/* Laboratório Load balancer: round robin, menos conexões, pesos e health check. Lógica pura. */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../../core/random.js') : root.SD.core.random);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.logica = root.SD.labs.logica || {};
    root.SD.labs.logica['load-balancer'] = api;
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  var ALGORITMOS = ['round-robin', 'menos-conexoes', 'pesos'];

  function criarBalanceador(algoritmo, servidores) {
    if (ALGORITMOS.indexOf(algoritmo) < 0) { throw new RangeError('load-balancer: algoritmo desconhecido "' + algoritmo + '"'); }
    var lista = servidores.map(function (s) {
      return { id: s.id, peso: s.peso || 1, ativo: s.ativo !== false, conexoes: 0, atual: 0 };
    });
    var rr = 0;
    var ativos = function () { return lista.filter(function (s) { return s.ativo; }); };
    var porId = function (id) { return lista.filter(function (s) { return s.id === id; })[0]; };

    function escolher() {
      var a = ativos();
      if (!a.length) { return null; }
      if (algoritmo === 'round-robin') { return a[rr++ % a.length].id; }
      if (algoritmo === 'menos-conexoes') {
        return a.reduce(function (m, s) { return s.conexoes < m.conexoes ? s : m; }, a[0]).id;
      }
      var total = a.reduce(function (n, s) { return n + s.peso; }, 0);
      var melhor = a[0];
      a.forEach(function (s) { s.atual += s.peso; if (s.atual > melhor.atual) { melhor = s; } });
      melhor.atual -= total;
      return melhor.id;
    }

    return {
      escolher: escolher,
      abrir: function (id) { porId(id).conexoes += 1; },
      fechar: function (id) { var s = porId(id); s.conexoes = Math.max(0, s.conexoes - 1); },
      marcar: function (id, ativo) { porId(id).ativo = ativo; },
      conexoes: function (id) { return porId(id).conexoes; },
      ativos: function () { return ativos().map(function (s) { return s.id; }); }
    };
  }

  /* Uma requisição por tick. O servidor "cai" no tick caiEm; a cada intervaloSaude ticks o health check
   * testa os servidores e remove quem falhou limiteSaude verificações seguidas. */
  function simular(c) {
    var g = random(c.semente === undefined ? 2026 : c.semente);
    var b = criarBalanceador(c.algoritmo, c.servidores);
    var vivo = {};
    var porServidor = {};
    var checks = {};
    c.servidores.forEach(function (s) { vivo[s.id] = true; porServidor[s.id] = 0; checks[s.id] = 0; });
    var abertas = [];
    var falhas = 0;
    var removidoEm = null;
    for (var i = 0; i < c.requisicoes; i++) {
      abertas = abertas.filter(function (a) { if (a.fim <= i) { b.fechar(a.id); return false; } return true; });
      if (c.caiServidor && i === c.caiEm) { vivo[c.caiServidor] = false; }
      if (c.intervaloSaude > 0 && i > 0 && i % c.intervaloSaude === 0) {
        b.ativos().forEach(function (id) {
          checks[id] = vivo[id] ? 0 : checks[id] + 1;
          if (checks[id] >= c.limiteSaude) { b.marcar(id, false); if (removidoEm === null) { removidoEm = i; } }
        });
      }
      var id = b.escolher();
      if (id === null || !vivo[id]) { falhas += 1; continue; }
      porServidor[id] += 1;
      b.abrir(id);
      abertas.push({ id: id, fim: i + g.int(1, c.duracaoMax || 5) });
    }
    return { porServidor: porServidor, falhas: falhas, removidoEm: removidoEm, total: c.requisicoes };
  }

  return { criarBalanceador: criarBalanceador, simular: simular, ALGORITMOS: ALGORITMOS };
});
