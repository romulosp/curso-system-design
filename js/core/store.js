/* SD.core.store: armazenamento JSON com prefixo versionado "sd.v1." (R10).
 * Se o localStorage estiver ausente, bloqueado ou cheio, passa a operar em memória sem lançar erro. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.store = api;
  }
})(typeof self !== 'undefined' ? self : this, function (root) {
  'use strict';

  var PREFIXO = 'sd.v1.';

  function criarMemoria() {
    var dados = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(dados, k) ? dados[k] : null; },
      setItem: function (k, v) { dados[k] = String(v); },
      removeItem: function (k) { delete dados[k]; },
      key: function (i) { return Object.keys(dados)[i] === undefined ? null : Object.keys(dados)[i]; },
      get length() { return Object.keys(dados).length; }
    };
  }

  function funciona(backend) {
    try {
      var teste = PREFIXO + '__teste__';
      backend.setItem(teste, '1');
      backend.removeItem(teste);
      return true;
    } catch (erro) {
      return false;
    }
  }

  /* Carimbo de alteração para a configuração global (SD.core.sincronia), quando presente. */
  function sincronia() {
    try { return root && root.SD && root.SD.core && root.SD.core.sincronia ? root.SD.core.sincronia : null; } catch (e) { return null; }
  }

  /* Memória que já começa com o que a página anterior enviou (navegador sem armazenamento). */
  function memoriaInicial(s) {
    var memoria = criarMemoria();
    var recebidos = s && s.recebidos ? s.recebidos() : {};
    Object.keys(recebidos).forEach(function (k) {
      if (recebidos[k] !== null) { memoria.setItem(PREFIXO + k, recebidos[k]); }
    });
    return memoria;
  }

  /* sinc: opcional, quem recebe o carimbo de cada alteração; por padrão SD.core.sincronia. */
  function create(backend, sinc) {
    var s = sinc === undefined ? sincronia() : sinc;
    var usado = backend && funciona(backend) ? backend : memoriaInicial(s);
    var store = { persistent: usado === backend, PREFIXO: PREFIXO };

    function marcar(chave) {
      if (s && s.marcar) { s.marcar(chave); }
    }

    function irParaMemoria() {
      var memoria = criarMemoria();
      chavesDe(usado).forEach(function (k) {
        try { memoria.setItem(k, usado.getItem(k)); } catch (e) { /* ignora chave ilegível */ }
      });
      usado = memoria;
      store.persistent = false;
      if (typeof console !== 'undefined' && console.info) {
        console.info('SD.store: armazenamento local indisponível; usando memória nesta sessão.');
      }
    }

    function chavesDe(alvo) {
      var lista = [];
      try {
        for (var i = 0; i < alvo.length; i++) {
          var k = alvo.key(i);
          if (k !== null && k.indexOf(PREFIXO) === 0) { lista.push(k); }
        }
      } catch (e) { /* sem acesso: lista vazia */ }
      return lista;
    }

    store.get = function (chave, padrao) {
      var bruto;
      try { bruto = usado.getItem(PREFIXO + chave); } catch (e) { return padrao; }
      if (bruto === null || bruto === undefined) { return padrao; }
      try { return JSON.parse(bruto); } catch (e) { return padrao; }
    };

    store.set = function (chave, valor) {
      var texto = JSON.stringify(valor);
      try {
        usado.setItem(PREFIXO + chave, texto);
      } catch (e) {
        irParaMemoria();
        usado.setItem(PREFIXO + chave, texto);
      }
      marcar(chave);
      return valor;
    };

    store.remove = function (chave) {
      try { usado.removeItem(PREFIXO + chave); } catch (e) { /* nada a remover */ }
      marcar(chave);
    };

    store.keys = function () {
      return chavesDe(usado).map(function (k) { return k.slice(PREFIXO.length); });
    };

    store.clear = function () {
      chavesDe(usado).forEach(function (k) {
        try { usado.removeItem(k); } catch (e) { /* ignora */ }
        marcar(k.slice(PREFIXO.length));
      });
    };

    return store;
  }

  function localPadrao() {
    try { return root && root.localStorage ? root.localStorage : null; } catch (e) { return null; }
  }

  var padrao = create(localPadrao());
  padrao.create = create;
  padrao._localPadrao = localPadrao;
  return padrao;
});
