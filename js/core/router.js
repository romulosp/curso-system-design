/* SD.core.router: lê parâmetros da URL (?n=, ?id=), inclusive em file://, e monta links relativos. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.router = api;
  }
})(typeof self !== 'undefined' ? self : this, function (root) {
  'use strict';

  function decodificar(texto) {
    var limpo = texto.replace(/\+/g, ' ');
    try { return decodeURIComponent(limpo); } catch (e) { return limpo; }
  }

  function searchAtual() {
    try { return root && root.location ? root.location.search : ''; } catch (e) { return ''; }
  }

  function parse(search) {
    var texto = typeof search === 'string' ? search : searchAtual();
    var resultado = {};
    texto.replace(/^\?/, '').split('&').forEach(function (par) {
      if (par === '') { return; }
      var i = par.indexOf('=');
      var nome = decodificar(i < 0 ? par : par.slice(0, i));
      var valor = i < 0 ? '' : decodificar(par.slice(i + 1));
      if (!Object.prototype.hasOwnProperty.call(resultado, nome)) { resultado[nome] = valor; }
    });
    return resultado;
  }

  function param(nome, search) {
    var todos = parse(search);
    return Object.prototype.hasOwnProperty.call(todos, nome) ? todos[nome] : null;
  }

  function intParam(nome, min, max, search) {
    var valor = param(nome, search);
    if (valor === null || !/^-?\d+$/.test(valor)) { return null; }
    var n = parseInt(valor, 10);
    return n < min || n > max ? null : n;
  }

  function href(pagina, params) {
    var partes = [];
    Object.keys(params || {}).forEach(function (k) {
      partes.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(params[k])));
    });
    return partes.length ? pagina + '?' + partes.join('&') : pagina;
  }

  return { parse: parse, param: param, intParam: intParam, href: href };
});
