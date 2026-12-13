/* SD.progresso.estado: estado dos níveis da trilha a partir das notas do quiz. Lógica pura. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.estado = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Níveis cujos testes de módulo estão todos aprovados: {0: true, 1: false, ...}.
   * plano: etapas do quiz; dadosDe(id) -> {aprovado}; nivelDe(modulo) -> número do nível. */
  function aprovadosPorNivel(plano, dadosDe, nivelDe, ultimoNivel) {
    var saida = {};
    for (var n = 0; n <= ultimoNivel; n++) {
      var mods = plano.filter(function (e) { return e.tipo === 'modulo' && nivelDe(e.modulos[0]) === n; });
      saida[n] = mods.length > 0 && mods.every(function (e) { return dadosDe(e.id).aprovado; });
    }
    return saida;
  }

  /* aprovados: {0: bool, ...}. Devolve [{numero, estado, motivo}]. */
  function niveis(aprovados, ultimoNivel) {
    var ultimo = ultimoNivel === undefined ? 5 : ultimoNivel;
    var lista = [];
    var anterioresOk = true;
    for (var n = 0; n <= ultimo; n++) {
      var concluido = aprovados[n] === true;
      var estado = concluido ? 'concluido' : anterioresOk ? 'liberado' : 'bloqueado';
      lista.push({ numero: n, estado: estado, motivo: estado === 'bloqueado' ? 'Aprove os testes do nível ' + primeiroPendente(aprovados, n) + ' para liberar.' : '' });
      anterioresOk = anterioresOk && concluido;
    }
    return lista;
  }

  function primeiroPendente(aprovados, ate) {
    for (var n = 0; n < ate; n++) { if (aprovados[n] !== true) { return n; } }
    return ate;
  }

  return { niveis: niveis, aprovadosPorNivel: aprovadosPorNivel };
});
