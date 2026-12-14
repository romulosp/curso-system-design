/* SD.quiz.banco: valida, registra e consulta as questões dos módulos. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./formatos.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.banco = factory(root.SD.quiz.formatos);
  }
})(typeof self !== 'undefined' ? self : this, function (formatos) {
  'use strict';

  var SECOES = ['o-que-e', 'situacao-ideal', 'pros', 'contras', 'trade-off', 'exemplos', 'caso', 'aprofundamento',
    'erros', 'analogia', 'conceitos', 'ideias', 'animacao', 'casos', 'pratique'];
  var DIFICULDADES = ['facil', 'media', 'dificil'];
  var FONTES = ['entrevista', 'concurso', 'original'];

  function texto(v) { return typeof v === 'string' && v.trim() !== ''; }

  function validar(q) {
    if (!q || typeof q !== 'object') { return ['questão ausente']; }
    var erros = [];
    ['id', 'modulo', 'enunciado', 'explicacao'].forEach(function (c) {
      if (!texto(q[c])) { erros.push('campo "' + c + '" ausente ou vazio'); }
    });
    if (SECOES.indexOf(q.secao) < 0) { erros.push('seção desconhecida'); }
    if (texto(q.id) && texto(q.modulo) && q.id.indexOf(q.modulo + '-q') !== 0) {
      erros.push('id deve começar com "' + q.modulo + '-q"');
    }
    if (q.contexto !== undefined && !texto(q.contexto)) { erros.push('contexto inválido'); }
    var legado = q.tipo === 'multipla' || q.tipo === 'cenario' || q.tipo === 'vf';
    var temMetadados = q.dificuldade !== undefined || q.grupo !== undefined || q.fonte !== undefined;
    if (!legado || temMetadados) {
      if (DIFICULDADES.indexOf(q.dificuldade) < 0) { erros.push('dificuldade desconhecida'); }
      if (!texto(q.grupo)) { erros.push('grupo ausente ou vazio'); }
      if (!q.fonte || FONTES.indexOf(q.fonte.tipo) < 0 || !texto(q.fonte.referencia)) {
        erros.push('fonte exige tipo e referência');
      }
    }
    return erros.concat(formatos.validar(q));
  }

  function create() {
    var itens = new Map();
    var modulos = new Map();

    function verificar(q, idsDoLote) {
      var erros = validar(q);
      if (erros.length) { throw new Error('questão "' + (q && q.id) + '" inválida: ' + erros.join('; ')); }
      if (itens.has(q.id) || (idsDoLote && idsDoLote.has(q.id))) {
        throw new Error('questão "' + q.id + '" já registrada');
      }
    }

    function inserir(q) {
      itens.set(q.id, q);
      if (!modulos.has(q.modulo)) { modulos.set(q.modulo, []); }
      modulos.get(q.modulo).push(q);
      return q;
    }

    return {
      validar: validar,
      registrar: function (q) {
        verificar(q);
        return inserir(q);
      },
      registrarLista: function (lista) {
        if (!Array.isArray(lista)) { throw new TypeError('lista de questões inválida'); }
        var idsDoLote = new Set();
        for (var i = 0; i < lista.length; i++) {
          verificar(lista[i], idsDoLote);
          idsDoLote.add(lista[i].id);
        }
        return lista.map(inserir);
      },
      porId: function (id) { return itens.get(id) || null; },
      todas: function () { return Array.from(itens.values()); },
      porModulo: function (modulo) { return (modulos.get(modulo) || []).slice(); }
    };
  }

  var padrao = create();
  padrao.create = create;
  padrao.TIPOS = formatos.TIPOS;
  padrao.SECOES = SECOES;
  return padrao;
});
