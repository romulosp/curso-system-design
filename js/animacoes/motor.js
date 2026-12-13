/* SD.animacoes.motor: estado de uma animação em passos (puro, sem DOM) e registro dos roteiros por conteúdo.
 * Roteiro do tipo diagrama (padrão): { id, titulo, nos: [{id, rotulo, x, y}], passos: [{legenda, ativos, caidos, ocultos, notas, pacotes}] }.
 * Outros tipos: grafico { max, unidade, passos: [{legenda, barras: [{rotulo, valor, destaque, alerta, texto}]}] },
 * calculo { linhas, passos: [{legenda, ate}] } e falhas { pares: [{falha, mitigacao}], passos: [{legenda, par, estado}] }. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else { root.SD = root.SD || {}; root.SD.animacoes = root.SD.animacoes || {}; root.SD.animacoes.motor = api; }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var roteiros = {};

  function numero(v) { return typeof v === 'number' && isFinite(v) && v >= 0; }

  /* Problemas específicos de cada tipo, passo a passo. */
  var CHECAGENS = {
    diagrama: function (r, p, i, erros) {
      var ids = r.nos.map(function (n) { return n.id; });
      var citados = [].concat(p.ativos || [], p.caidos || [], p.ocultos || [], Object.keys(p.notas || {}));
      (p.pacotes || []).forEach(function (k) { citados.push(k.de, k.para); });
      citados.forEach(function (id) { if (ids.indexOf(id) < 0) { erros.push('passo ' + i + ' cita nó desconhecido: ' + id); } });
    },
    grafico: function (r, p, i, erros) {
      if (!Array.isArray(p.barras) || !p.barras.length || !p.barras.every(function (b) { return b.rotulo && numero(b.valor); })) {
        erros.push('passo ' + i + ' com barras inválidas');
      }
    },
    calculo: function (r, p, i, erros) {
      if (!(p.ate >= 0 && p.ate < r.linhas.length)) { erros.push('passo ' + i + ' fora das linhas'); }
    },
    falhas: function (r, p, i, erros) {
      if (!r.pares[p.par] || ['falha', 'mitigacao'].indexOf(p.estado) < 0) { erros.push('passo ' + i + ' com par inválido'); }
    }
  };

  var BASES = { diagrama: 'nos', grafico: 'passos', calculo: 'linhas', falhas: 'pares' };

  /* Devolve a lista de problemas do roteiro; vazia quando ele é válido. */
  function validar(r) {
    var tipo = r && (r.tipo || 'diagrama');
    if (!r || !r.id || !r.titulo || !CHECAGENS[tipo] || !Array.isArray(r[BASES[tipo]]) || !Array.isArray(r.passos) || !r.passos.length) {
      return ['roteiro incompleto'];
    }
    if (tipo === 'grafico' && !(r.max > 0)) { return ['gráfico sem máximo']; }
    var erros = [];
    r.passos.forEach(function (p, i) {
      if (!p.legenda) { erros.push('passo ' + i + ' sem legenda'); }
      CHECAGENS[tipo](r, p, i, erros);
    });
    return erros;
  }

  function registrar(r) {
    var erros = validar(r);
    if (erros.length) { throw new Error('animacoes: ' + erros.join('; ')); }
    roteiros[r.id] = r;
    return r;
  }

  function registrarTodos(lista) { return lista.map(registrar); }

  /* Atalhos para escrever roteiros: uma barra de gráfico e um nó de diagrama. */
  function barra(rotulo, valor, extra) {
    var x = { rotulo: rotulo, valor: valor };
    Object.keys(extra || {}).forEach(function (k) { x[k] = extra[k]; });
    return x;
  }
  function no(id, rotulo, x, y) { return { id: id, rotulo: rotulo, x: x, y: y }; }

  function obter(id) { return Object.prototype.hasOwnProperty.call(roteiros, id) ? roteiros[id] : null; }

  function create(total) {
    var passo = 0;
    var tocando = false;
    function ir(n) { passo = Math.max(0, Math.min(total - 1, n)); return passo; }
    return {
      passo: function () { return passo; },
      tocando: function () { return tocando; },
      noFim: function () { return passo === total - 1; },
      proximo: function () { tocando = false; return ir(passo + 1); },
      anterior: function () { tocando = false; return ir(passo - 1); },
      reiniciar: function () { tocando = false; return ir(0); },
      pausar: function () { tocando = false; },
      /* Começa a tocar; no último passo, volta ao começo. */
      tocar: function () { if (passo === total - 1) { passo = 0; } tocando = true; },
      /* Um tique da reprodução: avança e para sozinho no último passo. */
      avancar: function () {
        if (tocando) { ir(passo + 1); if (passo === total - 1) { tocando = false; } }
        return passo;
      }
    };
  }

  return { validar: validar, registrar: registrar, registrarTodos: registrarTodos, barra: barra, no: no, obter: obter, create: create };
});
