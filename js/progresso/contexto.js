/* SD.progresso.contexto: junta conteúdo, quiz e XP para as páginas que mostram o progresso. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.contexto = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ULTIMO_NIVEL = 5;

  function montar(SD) {
    var conteudo = SD.conteudo.registro;
    var modulos = conteudo.todos().map(function (i) { return i.id; });
    var nivelDe = function (id) { var i = conteudo.porId(id); return i ? i.nivel : 0; };
    var tituloDe = function (id) { var i = conteudo.porId(id); return i ? i.titulo : id; };
    var plano = SD.quiz.provas.plano(modulos, nivelDe);
    var res = SD.quiz.resultados.create({ store: SD.core.store, events: SD.core.events, plano: plano, nivelDe: nivelDe });
    var ultimo = conteudo.todos().reduce(function (m, i) { return Math.max(m, i.nivel); }, ULTIMO_NIVEL);
    var aprovados = SD.progresso.estado.aprovadosPorNivel(plano, res.dados, nivelDe, ultimo);
    var xp = SD.progresso.xp.create({ store: SD.core.store, events: SD.core.events });
    return { plano: plano, resultados: res, nivelDe: nivelDe, tituloDe: tituloDe, aprovados: aprovados,
      niveis: SD.progresso.estado.niveis(aprovados, ultimo), xp: xp };
  }

  /* Liga o XP nas páginas que emitem eventos (quiz, laboratórios, desafios, níveis). */
  function ligar(SD) {
    var xp = SD.progresso.xp.create({ store: SD.core.store, events: SD.core.events });
    xp.ligar();
    return xp;
  }

  return { montar: montar, ligar: ligar, ULTIMO_NIVEL: ULTIMO_NIVEL };
});
