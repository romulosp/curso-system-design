/* SD.quiz.resultados: guarda notas por etapa, calcula o estado de cada etapa e emite os eventos.
 * Única gravação do domínio: sd.v1.quiz.resultados (via SD.core.store). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./provas.js'), require('./motor.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.resultados = factory(root.SD.quiz.provas, root.SD.quiz.motor);
  }
})(typeof self !== 'undefined' ? self : this, function (provas, motor) {
  'use strict';

  var CHAVE = 'quiz.resultados';

  function create(opcoes) {
    var store = opcoes.store;
    var events = opcoes.events;
    var plano = opcoes.plano;
    var nivelDe = opcoes.nivelDe;

    function ler() {
      var v = store.get(CHAVE, {});
      return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    }

    function dados(id) {
      var d = ler()[id];
      if (!d || typeof d !== 'object') { return { tentativas: 0, melhorNota: 0, aprovado: false, ultima: null }; }
      return {
        tentativas: Number(d.tentativas) || 0, melhorNota: Number(d.melhorNota) || 0,
        aprovado: d.aprovado === true, ultima: d.ultima || null
      };
    }

    function estados() {
      var saida = {};
      var anteriorOk = true;
      plano.forEach(function (e) {
        var ok = dados(e.id).aprovado;
        saida[e.id] = ok ? 'aprovada' : anteriorOk ? 'liberada' : 'bloqueada';
        anteriorOk = anteriorOk && ok;
      });
      return saida;
    }

    function etapa(id) {
      return plano.filter(function (e) { return e.id === id; })[0] || null;
    }

    function pendencia(id) {
      var anterior = null;
      for (var i = 0; i < plano.length; i++) {
        if (plano[i].id === id) { return anterior; }
        if (!dados(plano[i].id).aprovado) { anterior = plano[i]; return anterior; }
      }
      return null;
    }

    function proximaSemente(id) { return provas.semente(id, dados(id).tentativas); }

    function nivelCompleto(nivel) {
      var mods = plano.filter(function (e) { return e.tipo === 'modulo' && nivelDe(e.modulos[0]) === nivel; });
      if (!mods.length || !mods.every(function (e) { return dados(e.id).aprovado; })) { return null; }
      var soma = mods.reduce(function (s, e) { return s + dados(e.id).melhorNota; }, 0);
      return Math.round(soma / mods.length);
    }

    function registrar(id, nota, semente, questoes) {
      var e = etapa(id);
      if (!e) { throw new RangeError('quiz: etapa desconhecida "' + id + '"'); }
      var todos = ler();
      var antes = dados(id);
      var aprovado = nota >= motor.NOTA_MINIMA;
      todos[id] = {
        tentativas: antes.tentativas + 1, melhorNota: Math.max(antes.melhorNota, nota),
        aprovado: antes.aprovado || aprovado, ultima: { nota: nota, semente: semente }
      };
      if (Array.isArray(questoes)) { todos[id].ultima.questoes = questoes.slice(); }
      store.set(CHAVE, todos);
      var N = events.NOMES;
      events.emit(aprovado ? N.TESTE_APROVADO : N.TESTE_REPROVADO, { provaId: id, nota: nota });
      if (aprovado && !antes.aprovado && e.tipo === 'modulo') {
        events.emit(N.MODULO_CONCLUIDO, { modulo: e.modulos[0] });
        var nivel = nivelDe(e.modulos[0]);
        var media = nivelCompleto(nivel);
        if (media !== null) { events.emit(N.QUIZ_APROVADO, { nivel: nivel, nota: media }); }
      }
      return dados(id);
    }

    return { dados: dados, estados: estados, etapa: etapa, pendencia: pendencia, proximaSemente: proximaSemente,
      registrar: registrar, plano: plano };
  }

  return { create: create, CHAVE: CHAVE };
});
