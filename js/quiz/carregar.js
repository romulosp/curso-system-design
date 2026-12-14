/* Carrega um banco por módulo usando scripts clássicos, inclusive por file://. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory; }
  else {
    var expandidos = root.SD.conteudo.registro.todos().filter(function (item) {
      return item.questoes.length === 200;
    }).map(function (item) { return item.id; });
    root.SD.quiz.carregar = factory(root.document, root.SD.quiz.banco, expandidos);
  }
})(typeof self !== 'undefined' ? self : this, function (doc, banco, expandidos) {
  'use strict';

  var pendentes = Object.create(null);

  function script(caminho) {
    return new Promise(function (resolver, rejeitar) {
      var elemento = doc.createElement('script');
      function remover() { elemento.parentNode.removeChild(elemento); }
      elemento.addEventListener('load', function () { remover(); resolver(); });
      elemento.addEventListener('error', function () {
        remover();
        rejeitar(new Error('Falha ao carregar ' + caminho));
      });
      elemento.setAttribute('src', 'js/quiz/questoes/' + caminho);
      doc.head.appendChild(elemento);
    });
  }

  function registrarIndice(modulo, partes) {
    var estado = pendentes[modulo];
    if (estado && Array.isArray(partes) && partes.length === 8 && partes.every(function (parte, i) {
      return parte === '0' + (i + 1) + '.js';
    })) { estado.indice = partes.slice(); }
  }

  function registrarParte(modulo, parte, lista) {
    var estado = pendentes[modulo];
    if (estado && estado.indice && estado.indice.indexOf(parte) >= 0 &&
        Array.isArray(lista) && lista.length === 25 && lista.every(function (q) { return q && q.modulo === modulo; })) {
      estado.partes[parte] = lista;
    }
  }

  function carregarExpandido(modulo, estado) {
    return script(modulo + '/indice.js').then(function () {
      if (!estado.indice) { throw new Error('Índice inválido: ' + modulo); }
      return Promise.allSettled(estado.indice.map(function (parte) { return script(modulo + '/' + parte); }));
    }).then(function (cargas) {
      if (cargas.some(function (carga) { return carga.status === 'rejected'; }) ||
          !estado.indice.every(function (parte) { return estado.partes[parte]; })) {
        throw new Error('Banco incompleto: ' + modulo);
      }
      banco.registrarLista(estado.indice.flatMap(function (parte) { return estado.partes[parte]; }));
    });
  }

  function carregar(modulo) {
    if (pendentes[modulo]) { return pendentes[modulo].promessa; }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(modulo)) {
      return Promise.reject(new Error('Módulo inválido: ' + modulo));
    }
    if (banco.porModulo(modulo).length) { return Promise.resolve(); }
    var estado = { indice: null, partes: Object.create(null) };
    pendentes[modulo] = estado;
    var expandido = expandidos.indexOf(modulo) >= 0;
    var carga = expandido ? carregarExpandido(modulo, estado) : script(modulo + '.js');
    estado.promessa = carga.then(function () {
      if (!banco.porModulo(modulo).length) { throw new Error('Banco vazio: ' + modulo); }
    }).finally(function () { delete pendentes[modulo]; });
    return estado.promessa;
  }

  return {
    carregar: function (modulos) { return Promise.all(modulos.map(carregar)); },
    registrarIndice: registrarIndice,
    registrarParte: registrarParte
  };
});
