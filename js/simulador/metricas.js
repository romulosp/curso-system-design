/* SD.simulador.metricas: histograma logarítmico de latência e coletor de séries por segundo. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.simulador = root.SD.simulador || {};
    root.SD.simulador.metricas = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MIN_MS = 1;
  var MAX_MS = 120000;
  var BALDES = 160;
  var FATOR = Math.log(MAX_MS / MIN_MS) / BALDES;

  function indice(ms) {
    var v = Math.min(MAX_MS, Math.max(MIN_MS, ms));
    return Math.min(BALDES - 1, Math.floor(Math.log(v / MIN_MS) / FATOR));
  }

  function limiteSuperior(i) { return MIN_MS * Math.exp((i + 1) * FATOR); }

  function criarHistograma() {
    var baldes = new Array(BALDES).fill(0);
    var total = 0;
    return {
      adicionar: function (ms, peso) {
        if (!(peso > 0)) { return; }
        baldes[indice(ms)] += peso;
        total += peso;
      },
      quantil: function (q) {
        if (total <= 0) { return 0; }
        var alvo = total * q;
        var soma = 0;
        for (var i = 0; i < BALDES; i++) {
          soma += baldes[i];
          if (soma >= alvo) { return Math.round(limiteSuperior(i)); }
        }
        return Math.round(MAX_MS);
      },
      total: function () { return total; },
      limpar: function () { baldes.fill(0); total = 0; },
      dados: function () { return baldes; },
      incorporar: function (outro) {
        var d = outro.dados();
        for (var i = 0; i < BALDES; i++) { baldes[i] += d[i]; }
        total += outro.total();
      }
    };
  }

  var CAMPOS = ['chegadas', 'atendidas', 'recusadas', 'erros', 'fila', 'espera', 'backlog', 'servidores', 'cpu', 'banco',
    'p50', 'p95', 'p99', 'custo'];

  /* Coletor: o motor chama fechar(t, instantaneo) a cada segundo simulado. Guarda cumulativos para janelas. */
  function criarColetor() {
    var serie = {};
    CAMPOS.forEach(function (c) { serie[c] = []; });
    serie.t = [];
    var acum = { chegadas: [0], atendidas: [0], recusadas: [0], erros: [0] };
    var ultimo = { chegadas: 0, atendidas: 0, recusadas: 0, erros: 0 };
    return {
      serie: serie,
      fechar: function (t, v) {
        serie.t.push(t);
        CAMPOS.forEach(function (c) { serie[c].push(v[c] || 0); });
        ['chegadas', 'atendidas', 'recusadas', 'erros'].forEach(function (c) {
          ultimo[c] = v.cumulativo[c];
          acum[c].push(v.cumulativo[c]);
        });
      },
      /* Soma de um campo cumulativo entre os segundos [de, ate]. */
      janela: function (de, ate) {
        var saida = {};
        ['chegadas', 'atendidas', 'recusadas', 'erros'].forEach(function (c) {
          var fim = Math.min(acum[c].length - 1, ate);
          saida[c] = acum[c][fim] - acum[c][Math.min(fim, de)];
        });
        saida.taxaErro = saida.chegadas > 0 ? saida.erros / saida.chegadas : 0;
        saida.taxaRecusa = saida.chegadas > 0 ? saida.recusadas / saida.chegadas : 0;
        return saida;
      },
      ultimo: ultimo
    };
  }

  function maximo(lista) {
    return lista.reduce(function (m, x) { return x > m ? x : m; }, 0);
  }

  function media(lista) {
    return lista.length ? lista.reduce(function (s, x) { return s + x; }, 0) / lista.length : 0;
  }

  return { criarHistograma: criarHistograma, criarColetor: criarColetor, maximo: maximo, media: media, CAMPOS: CAMPOS };
});
