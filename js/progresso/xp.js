/* SD.progresso.xp: XP por eventos oficiais, uma vez por fonte. Única gravação: sd.v1.progresso.xp (via SD.core.store).
 * Não conhece os outros domínios: só escuta o barramento de eventos. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.xp = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHAVE = 'progresso.xp';
  var PONTOS = { leitura: 20, modulo: 30, prova: 50, lab: 40, desafio: 60 };
  var FAIXAS = [
    { minimo: 0, nome: 'Iniciante' }, { minimo: 100, nome: 'Aprendiz' }, { minimo: 250, nome: 'Praticante' },
    { minimo: 450, nome: 'Arquiteto' }, { minimo: 700, nome: 'Expert' }
  ];

  function nivelDe(total) {
    var i = 0;
    FAIXAS.forEach(function (f, j) { if (total >= f.minimo) { i = j; } });
    var proximo = FAIXAS[i + 1] || null;
    return { indice: i, nome: FAIXAS[i].nome, minimo: FAIXAS[i].minimo, proximo: proximo ? proximo.minimo : null,
      faltam: proximo ? proximo.minimo - total : 0 };
  }

  function create(opcoes) {
    var store = opcoes.store;
    var events = opcoes.events;
    var ligado = false;

    function fontes() {
      var bruto = store.get(CHAVE, {});
      var limpo = {};
      if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) { return limpo; }
      Object.keys(bruto).forEach(function (k) {
        if (typeof bruto[k] === 'number' && bruto[k] > 0 && bruto[k] <= 1000) { limpo[k] = bruto[k]; }
      });
      return limpo;
    }

    function total() {
      var f = fontes();
      return Object.keys(f).reduce(function (s, k) { return s + f[k]; }, 0);
    }

    /* Devolve os pontos ganhos agora (0 quando a fonte já tinha sido contada). */
    function registrar(chave, pontos) {
      var f = fontes();
      if (f[chave] !== undefined) { return 0; }
      f[chave] = pontos;
      store.set(CHAVE, f);
      return pontos;
    }

    function ligar() {
      if (ligado) { return; }
      ligado = true;
      var N = events.NOMES;
      events.on(N.NIVEL_CONCLUIDO, function (d) { registrar('leitura-' + d.nivel, PONTOS.leitura); });
      events.on(N.TESTE_APROVADO, function (d) {
        var modulo = String(d.provaId).indexOf('modulo-') === 0;
        registrar((modulo ? 'teste-' : 'prova-') + d.provaId, modulo ? PONTOS.modulo : PONTOS.prova);
      });
      events.on(N.LAB_CONCLUIDO, function (d) { registrar('lab-' + d.id, PONTOS.lab); });
      events.on(N.DESAFIO_CONCLUIDO, function (d) { registrar('desafio-' + d.id, PONTOS.desafio); });
    }

    return { ligar: ligar, registrar: registrar, fontes: fontes, total: total, nivel: function () { return nivelDe(total()); } };
  }

  return { create: create, nivelDe: nivelDe, CHAVE: CHAVE, PONTOS: PONTOS, FAIXAS: FAIXAS };
});
