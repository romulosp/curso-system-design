/* SD.quiz.provas: plano das etapas (testes de módulo e provas cumulativas) e sorteio. Lógica pura. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/random.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.provas = factory(root.SD.core.random);
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  var PESO = { bloco3: 1, bloco6: 2, metade: 3, final: 4 };
  var NOMES = { bloco3: 'Prova dos 3 módulos', bloco6: 'Prova dos 6 módulos', metade: 'Prova da metade do curso', final: 'Prova final' };

  function cumulativa(tipo, id, modulos, ate) {
    var n = tipo === 'bloco3' ? 3 : tipo === 'bloco6' ? 6 : ate;
    var ini = tipo === 'bloco3' || tipo === 'bloco6' ? ate - n : 0;
    return { id: id, tipo: tipo, titulo: NOMES[tipo] + (tipo === 'bloco3' || tipo === 'bloco6' ? ' (módulos ' + (ini + 1) + ' a ' + ate + ')' : ''),
      modulos: modulos.slice(ini, ate) };
  }

  var NIVEL_BASE = 5;

  /* Os níveis acima do 5 entram depois da prova final, cada um com os testes dos módulos e uma prova do nível.
   * Assim as provas já feitas não mudam quando entram módulos novos. */
  function plano(modulos, nivelDe) {
    if (typeof nivelDe !== 'function') { return planoBase(modulos); }
    var etapas = planoBase(modulos.filter(function (m) { return nivelDe(m) <= NIVEL_BASE; }));
    var extras = modulos.filter(function (m) { return nivelDe(m) > NIVEL_BASE; });
    var niveis = [];
    extras.forEach(function (m) { if (niveis.indexOf(nivelDe(m)) < 0) { niveis.push(nivelDe(m)); } });
    niveis.forEach(function (n) {
      var doNivel = extras.filter(function (m) { return nivelDe(m) === n; });
      doNivel.forEach(function (m) {
        etapas.push({ id: 'modulo-' + m, tipo: 'modulo', titulo: 'Teste do módulo ' + (modulos.indexOf(m) + 1), modulos: [m] });
      });
      etapas.push({ id: 'nivel-' + n, tipo: 'nivel', titulo: 'Prova do Nível ' + n, modulos: doNivel });
    });
    return etapas;
  }

  /* modulos: lista ordenada de IDs. Devolve a sequência de etapas, sem aleatoriedade (D4: iguais viram uma). */
  function planoBase(modulos) {
    var n = modulos.length;
    var etapas = [];
    modulos.forEach(function (m, i) {
      var pos = i + 1;
      etapas.push({ id: 'modulo-' + m, tipo: 'modulo', titulo: 'Teste do módulo ' + pos, modulos: [m] });
      var novas = [];
      if (pos % 3 === 0) { novas.push(cumulativa('bloco3', 'bloco3-' + (pos / 3), modulos, pos)); }
      if (pos % 6 === 0) { novas.push(cumulativa('bloco6', 'bloco6-' + (pos / 6), modulos, pos)); }
      if (pos === Math.ceil(n / 2) && n > 1) { novas.push(cumulativa('metade', 'metade', modulos, pos)); }
      if (pos === n) { novas.push(cumulativa('final', 'final', modulos, pos)); }
      var unicas = [];
      novas.filter(function (e) { return e.modulos.length >= 2; }).forEach(function (e) {
        var chave = e.modulos.join('|');
        var j = unicas.findIndex(function (u) { return u.modulos.join('|') === chave; });
        if (j < 0) { unicas.push(e); } else if (PESO[e.tipo] > PESO[unicas[j].tipo]) { unicas[j] = e; }
      });
      unicas.sort(function (a, b) { return a.modulos.length - b.modulos.length || PESO[a.tipo] - PESO[b.tipo]; });
      /* uma etapa nova que cobre exatamente os mesmos módulos de outra já emitida substitui a anterior */
      unicas.forEach(function (e) {
        var chave = e.modulos.join('|');
        var j = etapas.findIndex(function (u) { return u.tipo !== 'modulo' && u.modulos.join('|') === chave; });
        if (j < 0) { etapas.push(e); } else if (PESO[e.tipo] > PESO[etapas[j].tipo]) { etapas[j] = e; }
      });
    });
    return etapas.map(function (e) { return { id: e.id, tipo: e.tipo, titulo: e.titulo, modulos: e.modulos }; });
  }

  /* Hash de texto determinístico (djb2), sem relógio. */
  function hash(texto) {
    var h = 5381;
    for (var i = 0; i < texto.length; i++) { h = ((h * 33) ^ texto.charCodeAt(i)) >>> 0; }
    return h;
  }

  function semente(etapaId, tentativa) { return (hash(etapaId) + tentativa * 7919) >>> 0; }

  function quantidade(tipo) { return tipo === 'bloco3' || tipo === 'nivel' ? 3 : 2; }

  /* Teste de módulo usa todas as questões; as cumulativas sorteiam N por módulo. */
  function sortear(etapa, banco, sem) {
    var g = random(sem);
    var saida = [];
    etapa.modulos.forEach(function (m) {
      var todas = banco.porModulo(m);
      if (etapa.tipo === 'modulo') { saida = saida.concat(todas); return; }
      saida = saida.concat(g.shuffle(todas).slice(0, quantidade(etapa.tipo)));
    });
    return saida;
  }

  return { plano: plano, sortear: sortear, semente: semente, hash: hash, quantidade: quantidade };
});
