/* SD.core.events: barramento de eventos. Único canal entre domínios (nenhum domínio chama outro direto). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.events = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var NOMES = Object.freeze({
    NIVEL_CONCLUIDO: 'nivel:concluido',
    QUIZ_APROVADO: 'quiz:aprovado',
    LAB_CONCLUIDO: 'lab:concluido',
    DESAFIO_CONCLUIDO: 'desafio:concluido',
    MODULO_CONCLUIDO: 'modulo:concluido',
    TESTE_APROVADO: 'teste:aprovado',
    TESTE_REPROVADO: 'teste:reprovado',
    TEMA_ALTERADO: 'tema:alterado'
  });

  function create(relatarErro) {
    var assinantes = {};
    var relatar = relatarErro || function (erro, nome) {
      if (typeof console !== 'undefined' && console.error) {
        console.error('SD.events: assinante de "' + nome + '" falhou', erro);
      }
    };

    function validar(nome, fn) {
      if (typeof nome !== 'string' || nome === '') { throw new TypeError('events: nome inválido'); }
      if (fn !== undefined && typeof fn !== 'function') { throw new TypeError('events: assinante precisa ser função'); }
    }

    function off(nome, fn) {
      var lista = assinantes[nome];
      if (!lista) { return; }
      var i = lista.indexOf(fn);
      if (i >= 0) { lista.splice(i, 1); }
    }

    function on(nome, fn) {
      validar(nome, fn);
      (assinantes[nome] = assinantes[nome] || []).push(fn);
      return function cancelar() { off(nome, fn); };
    }

    function once(nome, fn) {
      validar(nome, fn);
      var cancelar = on(nome, function embrulho(dados) {
        cancelar();
        fn(dados);
      });
      return cancelar;
    }

    function emit(nome, dados) {
      validar(nome);
      var lista = (assinantes[nome] || []).slice();
      lista.forEach(function (fn) {
        try { fn(dados); } catch (erro) { relatar(erro, nome); }
      });
      return lista.length;
    }

    return { on: on, once: once, off: off, emit: emit, NOMES: NOMES };
  }

  var padrao = create();
  padrao.create = create;
  return padrao;
});
