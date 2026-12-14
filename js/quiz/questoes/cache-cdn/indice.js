/* Índice do banco de Cache e CDN para o browser e as ferramentas Node. */
(function (root) {
  'use strict';
  var partes = ['01.js', '02.js', '03.js', '04.js', '05.js', '06.js', '07.js', '08.js'];
  if (typeof module === 'object' && module.exports) {
    module.exports = partes.flatMap(function (parte) { return require('./' + parte); });
  } else {
    root.SD.quiz.carregar.registrarIndice('cache-cdn', partes);
  }
})(typeof self !== 'undefined' ? self : this);
