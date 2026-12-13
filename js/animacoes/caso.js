/* SD.animacoes.caso: atalho para escrever os "casos na prática" como diagramas.
 * Cada caso: { titulo, nos: [[id, rótulo, coluna 0-2, linha 0-2]], passos: [[legenda, fluxo, extra]] }.
 * fluxo é "de>para de>para" (os dois lados ficam em destaque); extra = { ativos, caidos, ocultos, notas }. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('./motor.js')); }
  else { root.SD.animacoes.caso = factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (motor) {
  'use strict';

  var X = [15, 50, 85];
  var Y = [18, 50, 82];

  function palavras(texto) { return texto ? texto.split(' ') : []; }

  function passo(p) {
    var extra = p[2] || {};
    var pacotes = palavras(p[1]).map(function (par) {
      var lados = par.split('>');
      return { de: lados[0], para: lados[1] };
    });
    var ativos = palavras(extra.ativos);
    pacotes.forEach(function (k) {
      [k.de, k.para].forEach(function (id) { if (ativos.indexOf(id) < 0) { ativos.push(id); } });
    });
    return { legenda: p[0], ativos: ativos, caidos: palavras(extra.caidos), ocultos: palavras(extra.ocultos),
      notas: extra.notas || {}, pacotes: pacotes };
  }

  /* Registra os casos de um conteúdo como "<conteudo>/caso-0", "caso-1"... */
  function registrar(conteudo, casos) {
    return motor.registrarTodos(casos.map(function (c, i) {
      return { id: conteudo + '/caso-' + i, titulo: c.titulo,
        nos: c.nos.map(function (n) { return motor.no(n[0], n[1], X[n[2]], Y[n[3]]); }),
        passos: c.passos.map(passo) };
    }));
  }

  return { registrar: registrar };
});
