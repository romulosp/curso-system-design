/* SD.conteudo.tempo: tempo previsto de leitura de cada conteúdo, calculado do próprio texto (Change 43).
 * Conta: palavras ÷ 200 por minuto + 2 min para "Veja funcionando" e os casos na prática, arredondado para cima. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.conteudo = root.SD.conteudo || {};
    root.SD.conteudo.tempo = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PALAVRAS_POR_MINUTO = 200;
  var MINUTOS_ANIMACOES = 2;
  var IGNORAR = ['id', 'tipo', 'desde', 'questoes', 'laboratorio'];

  function contar(valor) {
    if (typeof valor === 'string') {
      var t = valor.trim();
      return t ? t.split(/\s+/).length : 0;
    }
    if (Array.isArray(valor)) { return valor.reduce(function (s, v) { return s + contar(v); }, 0); }
    if (valor && typeof valor === 'object') {
      return Object.keys(valor).reduce(function (s, k) { return IGNORAR.indexOf(k) >= 0 ? s : s + contar(valor[k]); }, 0);
    }
    return 0;
  }

  function minutos(item) {
    return Math.ceil(contar(item) / PALAVRAS_POR_MINUTO + MINUTOS_ANIMACOES);
  }

  function doNivel(itens) {
    return (itens || []).reduce(function (s, i) { return s + minutos(i); }, 0);
  }

  function rotulo(min) { return '≈ ' + min + ' min de leitura'; }

  return { contar: contar, minutos: minutos, doNivel: doNivel, rotulo: rotulo,
    PALAVRAS_POR_MINUTO: PALAVRAS_POR_MINUTO, MINUTOS_ANIMACOES: MINUTOS_ANIMACOES };
});
