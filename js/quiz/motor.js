/* SD.quiz.motor: monta uma prova com semente e corrige. Sem DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/random.js'), require('./formatos.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.motor = factory(root.SD.core.random, root.SD.quiz.formatos);
  }
})(typeof self !== 'undefined' ? self : this, function (random, formatos) {
  'use strict';

  var NOTA_MINIMA = 70;

  function montarEscolha(q, g) {
    var idx = q.alternativas.map(function (_, i) { return i; });
    var ordem = q.tipo === 'vf' ? idx : g.shuffle(idx);
    var novo = {
      alternativas: ordem.map(function (i) { return q.alternativas[i]; }),
      porque: q.porque ? ordem.map(function (i) { return q.porque[i]; }) : null
    };
    if (q.tipo === 'varias') {
      novo.corretas = q.corretas.map(function (i) { return ordem.indexOf(i); });
    } else {
      novo.correta = ordem.indexOf(q.correta);
    }
    return novo;
  }

  function montarItem(q, g) {
    var item = Object.assign({}, q, { animacao: q.animacao || null });
    if (formatos.escolha(q.tipo)) { return Object.assign(item, montarEscolha(q, g)); }
    if (q.tipo === 'ordenar') {
      var ordem = g.shuffle(q.itens);
      if (ordem.every(function (v, i) { return v === q.itens[i]; })) { ordem.push(ordem.shift()); }
      item.opcoesEmbaralhadas = ordem;
    } else if (q.tipo === 'associar') {
      item.opcoesEmbaralhadas = g.shuffle(formatos.respostaCerta(q).concat(q.distratores));
    } else if (q.tipo === 'lacunas') {
      item.opcoesEmbaralhadas = g.shuffle(q.banco);
    }
    return item;
  }

  function montar(questoes, semente) {
    var g = random(semente);
    return g.shuffle(questoes).map(function (q) { return montarItem(q, g); });
  }

  function justificativas(q) {
    if (!Array.isArray(q.porque) || formatos.escolha(q.tipo)) { return null; }
    var itens = q.itens || q.respostas || (q.pares && q.pares.map(function (par) { return par.de + ' → ' + par.para; }));
    return itens ? itens.map(function (texto, i) { return { texto: texto, porque: q.porque[i] }; }) : null;
  }

  function devolutiva(q, resposta, pontuacao, nivelDe) {
    var n = nivelDe ? nivelDe(q.modulo) : null;
    return {
      id: q.id, modulo: q.modulo, tipo: q.tipo, enunciado: q.enunciado, contexto: q.contexto,
      explicacao: q.explicacao, dificuldade: q.dificuldade, fonte: q.fonte,
      resposta: resposta, pontuacao: pontuacao, suaResposta: formatos.descreverResposta(q, resposta),
      correta: formatos.descreverGabarito(q), opcoes: formatos.opcoes(q, resposta),
      justificativas: justificativas(q),
      passos: q.passos, animacao: q.animacao || null,
      link: 'nivel.html?n=' + (n === null || n === undefined ? 0 : n) + '#' + q.modulo + '-' + q.secao
    };
  }

  function corrigir(prova, respostas, nivelDe) {
    var acertos = 0;
    var dificuldades = { faceisMedias: { acertos: 0, total: 0 }, dificeis: { acertos: 0, total: 0 } };
    var itens = prova.map(function (q, i) {
      var resposta = respostas[i];
      var pontos = formatos.pontuar(q, resposta);
      acertos += pontos;
      if (q.dificuldade) {
        var faixa = q.dificuldade === 'dificil' ? dificuldades.dificeis : dificuldades.faceisMedias;
        faixa.acertos += pontos;
        faixa.total++;
      }
      return devolutiva(q, resposta, pontos, nivelDe);
    });
    var total = prova.length;
    var percentual = total ? (acertos / total) * 100 : 0;
    var aprovado = percentual >= NOTA_MINIMA || Math.abs(percentual - NOTA_MINIMA) <= 4 * Number.EPSILON * NOTA_MINIMA;
    var formatoNovo = prova.some(function (q) { return !formatos.escolha(q.tipo) || q.tipo === 'varias'; });
    var precisao = formatoNovo ? 100 : 1;
    var nota = Math.round(percentual * precisao) / precisao;
    if (nota >= NOTA_MINIMA && !aprovado) { nota = NOTA_MINIMA - 1 / precisao; }
    var erradas = itens.filter(function (item) { return item.pontuacao < 1; });
    var revisar = Array.from(new Set(erradas.map(function (item) { return item.modulo; })));
    return { acertos: acertos, total: total, nota: nota, aprovado: aprovado, itens: itens, erradas: erradas, revisar: revisar,
      pontuacoes: itens.map(function (item) { return item.pontuacao; }), dificuldades: dificuldades };
  }

  return { montar: montar, corrigir: corrigir, NOTA_MINIMA: NOTA_MINIMA };
});
