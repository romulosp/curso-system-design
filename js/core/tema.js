/* SD.core.tema: temas do curso com persistência em "sd.v1.tema" e evento "tema:alterado".
 * Dependências (store, events, raiz do documento) chegam por parâmetro: nada de referência global. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.tema = api;
    api.inicializar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var OPCOES = [
    { id: 'escuro', rotulo: 'Dark SaaS Moderno' },
    { id: 'claro', rotulo: 'Light Mode Suave' },
    { id: 'vidro', rotulo: 'Dark Glassmorphism' },
    { id: 'blueprint', rotulo: 'Dark Blueprint Técnico' },
    { id: 'futurista', rotulo: 'Futurista Neon' }
  ];
  var VALIDOS = OPCOES.map(function (opcao) { Object.freeze(opcao); return opcao.id; });
  var CHAVE = 'tema';

  function valido(valor) {
    return VALIDOS.indexOf(valor) >= 0;
  }

  function resolver(salvo, preferenciaEscura) {
    return valido(salvo) ? salvo : (preferenciaEscura ? 'escuro' : 'claro');
  }

  /* Antes da primeira pintura: tema salvo; sem armazenamento, o que SD.core.sincronia recebeu da página anterior. */
  function inicializar(win) {
    var salvo = null;
    var escuro = false;
    try { salvo = JSON.parse(win.localStorage.getItem('sd.v1.' + CHAVE)); } catch (e) { /* fallback */ }
    if (!valido(salvo)) {
      try { salvo = JSON.parse(win.SD.core.sincronia.valor(CHAVE)); } catch (e) { /* fallback */ }
    }
    try { escuro = win.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { /* fallback */ }
    win.document.documentElement.setAttribute('data-tema', resolver(salvo, escuro));
  }

  function create(opcoes) {
    var o = opcoes || {};
    var store = o.store;
    var events = o.events;
    var raiz = o.raiz || null;
    var salvo = store ? store.get(CHAVE, null) : null;
    /* sem valor salvo, vale o que a inicialização já aplicou (inclusive o que veio de outra página) */
    var aplicado = raiz && raiz.getAttribute ? raiz.getAttribute('data-tema') : null;
    var atual = valido(salvo) ? salvo : (valido(aplicado) ? aplicado : resolver(null, o.preferenciaEscura));

    function aplicar() {
      if (raiz && raiz.setAttribute) { raiz.setAttribute('data-tema', atual); }
    }

    function definir(novo) {
      if (!valido(novo)) { throw new RangeError('tema: opção desconhecida'); }
      atual = novo;
      if (store) { store.set(CHAVE, novo); }
      aplicar();
      if (events) { events.emit(events.NOMES.TEMA_ALTERADO, { tema: novo }); }
      return atual;
    }

    aplicar();
    return {
      atual: function () { return atual; },
      salvo: function () { return valido(salvo); },
      definir: definir,
      observar: function (fn) {
        if (events) { return events.on(events.NOMES.TEMA_ALTERADO, function (d) { fn(d.tema); }); }
      },
      alternar: function () { return definir(atual === 'claro' ? 'escuro' : 'claro'); }
    };
  }

  return { create: create, inicializar: inicializar, OPCOES: Object.freeze(OPCOES), VALIDOS: VALIDOS.slice(), CHAVE: CHAVE, valido: valido };
});
