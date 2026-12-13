/* SD.quiz.banco: valida, registra e consulta as questões. Cada arquivo js/quiz/questoes/<modulo>.js
 * registra um array de questões aqui (no navegador). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.banco = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TIPOS = ['multipla', 'vf', 'cenario'];
  var SECOES = ['o-que-e', 'situacao-ideal', 'pros', 'contras', 'trade-off', 'exemplos', 'caso', 'aprofundamento',
    'erros', 'analogia', 'conceitos', 'ideias'];
  var VF = ['Verdadeiro', 'Falso'];

  function texto(v) { return typeof v === 'string' && v.trim() !== ''; }

  function validar(q) {
    var erros = [];
    if (!q || typeof q !== 'object') { return ['questão ausente']; }
    ['id', 'modulo', 'enunciado', 'explicacao'].forEach(function (c) {
      if (!texto(q[c])) { erros.push('campo "' + c + '" ausente ou vazio'); }
    });
    if (TIPOS.indexOf(q.tipo) < 0) { erros.push('tipo desconhecido'); }
    if (SECOES.indexOf(q.secao) < 0) { erros.push('seção desconhecida'); }
    if (texto(q.id) && texto(q.modulo) && q.id.indexOf(q.modulo + '-q') !== 0) {
      erros.push('id deve começar com "' + q.modulo + '-q"');
    }
    var alt = q.alternativas;
    if (!Array.isArray(alt) || !alt.every(texto)) {
      erros.push('alternativas inválidas');
    } else if (q.tipo === 'vf') {
      if (alt.length !== 2 || alt[0] !== VF[0] || alt[1] !== VF[1]) { erros.push('vf exige Verdadeiro e Falso'); }
    } else if (TIPOS.indexOf(q.tipo) >= 0 && (alt.length < 3 || alt.length > 5)) {
      erros.push('exige de 3 a 5 alternativas');
    }
    if (!Array.isArray(alt) || !Number.isInteger(q.correta) || q.correta < 0 || q.correta >= alt.length) {
      erros.push('correta fora da faixa');
    }
    /* "porque" (opcional na validação, exigido pelo teste de integridade): uma frase por alternativa, na mesma ordem. */
    if (q.porque !== undefined && !(Array.isArray(q.porque) && Array.isArray(alt) && q.porque.length === alt.length &&
      q.porque.every(texto))) {
      erros.push('porque: use uma frase por alternativa');
    }
    return erros;
  }

  function create() {
    var itens = {};
    var ordem = [];
    var api = {
      validar: validar,
      registrar: function (q) {
        var erros = validar(q);
        if (erros.length) { throw new Error('questão "' + (q && q.id) + '" inválida: ' + erros.join('; ')); }
        if (itens[q.id]) { throw new Error('questão "' + q.id + '" já registrada'); }
        itens[q.id] = q;
        ordem.push(q.id);
        return q;
      },
      registrarLista: function (lista) { return lista.map(api.registrar); },
      porId: function (id) { return itens[id] || null; },
      todas: function () { return ordem.map(function (id) { return itens[id]; }); },
      porModulo: function (modulo) {
        return api.todas().filter(function (q) { return q.modulo === modulo; });
      }
    };
    return api;
  }

  var padrao = create();
  padrao.create = create;
  padrao.TIPOS = TIPOS;
  padrao.SECOES = SECOES;
  return padrao;
});
