/* Só para Node (testes): carrega todos os roteiros, como o nivel.html faz com uma tag <script> para cada um. */
'use strict';
['../roteiros/load-balancer.js', '../roteiros/fundamentos.js'].concat(require('./lista.js').map(function (id) { return './blocos/' + id + '.js'; }),
  require('./lista.js').map(function (id) { return './casos/' + id + '.js'; }),
  require('./lista.js').map(function (id) { return './quiz/' + id + '.js'; }).filter(function (c) {
    return require('node:fs').existsSync(require('node:path').join(__dirname, c));
  }))
  .forEach(function (caminho) { require(caminho.replace('../roteiros/', './')); });
