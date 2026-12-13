/* SD.quiz.motor: monta uma prova com semente e corrige. Sem DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/random.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.motor = factory(root.SD.core.random);
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  var NOTA_MINIMA = 70;

  /* Cada item da prova: a questão com alternativas embaralhadas e "correta" recalculada. */
  function montar(questoes, semente) {
    var g = random(semente);
    return g.shuffle(questoes).map(function (q) {
      var idx = q.alternativas.map(function (_, i) { return i; });
      var ordem = q.tipo === 'vf' ? idx : g.shuffle(idx);
      return {
        id: q.id, modulo: q.modulo, tipo: q.tipo, enunciado: q.enunciado, explicacao: q.explicacao,
        secao: q.secao, alternativas: ordem.map(function (i) { return q.alternativas[i]; }),
        correta: ordem.indexOf(q.correta),
        porque: q.porque ? ordem.map(function (i) { return q.porque[i]; }) : null, animacao: q.animacao || null
      };
    });
  }

  function corrigir(prova, respostas, nivelDe) {
    var erradas = [];
    var acertos = 0;
    prova.forEach(function (q, i) {
      if (respostas[i] === q.correta) { acertos++; return; }
      var n = nivelDe ? nivelDe(q.modulo) : null;
      erradas.push({
        id: q.id, modulo: q.modulo, enunciado: q.enunciado, explicacao: q.explicacao,
        suaResposta: typeof respostas[i] === 'number' ? q.alternativas[respostas[i]] : null,
        correta: q.alternativas[q.correta],
        opcoes: q.porque ? q.alternativas.map(function (texto, j) {
          return { texto: texto, porque: q.porque[j], certa: j === q.correta, marcada: j === respostas[i] };
        }) : null,
        animacao: q.animacao || null,
        link: 'nivel.html?n=' + (n === null || n === undefined ? 0 : n) + '#' + q.modulo + '-' + q.secao
      });
    });
    var total = prova.length;
    var nota = total ? Math.round((acertos / total) * 100) : 0;
    var revisar = [];
    erradas.forEach(function (e) { if (revisar.indexOf(e.modulo) < 0) { revisar.push(e.modulo); } });
    return { acertos: acertos, total: total, nota: nota, aprovado: nota >= NOTA_MINIMA, erradas: erradas, revisar: revisar };
  }

  return { montar: montar, corrigir: corrigir, NOTA_MINIMA: NOTA_MINIMA };
});
