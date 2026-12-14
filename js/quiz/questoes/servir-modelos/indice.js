/* Índice do banco de Servir modelos de linguagem para o carregador do curso e ferramentas Node. */
(function (root) {
  'use strict';
  var partes = ['01.js', '02.js', '03.js', '04.js', '05.js', '06.js', '07.js', '08.js'];
  if (typeof module === 'object' && module.exports) {
    module.exports = partes.flatMap(function (parte) { return require('./' + parte); });
  } else {
    root.SD.quiz.carregar.registrarIndice('servir-modelos', partes);
  }
})(typeof self !== 'undefined' ? self : this);
