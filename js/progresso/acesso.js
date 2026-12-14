/* SD.progresso.acesso: decide se o aluno pode abrir um nível ou um laboratório.
 * O endereço (?n=, ?id=) só diz o que se quer abrir; quem libera é o progresso gravado (testes de módulo aprovados),
 * o mesmo cálculo da trilha. Assim, trocar o número na URL não pula etapas. Lógica pura sobre SD.progresso.contexto. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.acesso = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* niveis: [{numero, estado, motivo}] (SD.progresso.estado.niveis). */
  function doNivel(niveis, n) {
    var info = niveis[n];
    if (!info || info.numero !== n) { return { liberado: false, estado: 'bloqueado', motivo: 'Este nível não faz parte da trilha.' }; }
    return { liberado: info.estado !== 'bloqueado', estado: info.estado, motivo: info.motivo || '' };
  }

  /* Primeiro nível ainda não concluído (onde o aluno deve estudar agora). */
  function atual(niveis) {
    for (var i = 0; i < niveis.length; i++) { if (niveis[i].estado !== 'concluido') { return niveis[i].numero; } }
    return niveis.length ? niveis[niveis.length - 1].numero : 0;
  }

  /* itens: conteúdo registrado [{nivel, laboratorio}]. Nível do primeiro módulo que indica o laboratório, ou null. */
  function nivelDoLab(itens, id) {
    var niveis = itens.filter(function (i) { return i.laboratorio === id; }).map(function (i) { return i.nivel; });
    return niveis.length ? Math.min.apply(null, niveis) : null;
  }

  function create(SD) {
    var ctx = SD.progresso.contexto.montar(SD);
    var itens = SD.conteudo.registro.todos();
    function nivel(n) { return doNivel(ctx.niveis, n); }
    function lab(id) {
      var n = nivelDoLab(itens, id);
      if (n === null) { return { liberado: true, estado: 'liberado', motivo: '', nivel: null }; }
      var r = nivel(n);
      r.nivel = n;
      if (!r.liberado) { r.motivo = 'Este laboratório é do nível ' + n + '. ' + r.motivo; }
      return r;
    }
    return { nivel: nivel, lab: lab, atual: function () { return atual(ctx.niveis); }, contexto: ctx };
  }

  return { create: create, doNivel: doNivel, atual: atual, nivelDoLab: nivelDoLab };
});
