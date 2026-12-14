/* SD.core.sincronia: configuração global entre as páginas do curso.
 * Alguns navegadores (Firefox por file://) guardam um armazenamento separado para cada arquivo. Para que uma
 * escolha feita em uma página valha em todas, cada chave sd.v1.* ganha um carimbo de alteração (em "sd.sinc") e,
 * a cada clique em um link interno, o endereço leva um pacote com os valores e carimbos. A página que abre fica com
 * o valor mais recente de cada chave, grava no próprio armazenamento e limpa o endereço. Nada sai do computador.
 * Só vale fora da web (file:// e o aplicativo): em http(s) o armazenamento já é um só para o site, e um pacote no
 * endereço é ignorado e removido, para que ninguém libere níveis colando um progresso forjado na URL.
 * Carregado no <head>, logo depois de namespace.js e antes de tema.js. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    var s = api.create(root);
    s.receber();
    s.ligarLinks();
    root.SD.core.sincronia = s;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PREFIXO = 'sd.v1.';
  var META = 'sd.sinc';
  var PARAM = 'sd';
  var VERSAO = 1;
  var MAX_TEXTO = 1500000;
  var CHAVE_VALIDA = /^[a-z0-9][a-z0-9._-]{0,99}$/i;

  function objeto(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }

  function codificar(pacote) { return encodeURIComponent(JSON.stringify(pacote)); }

  /* Devolve {v, d, t} válido ou null. d: chave -> texto JSON ou null (removida); t: chave -> carimbo. */
  function decodificar(texto) {
    if (typeof texto !== 'string' || !texto || texto.length > MAX_TEXTO) { return null; }
    var p;
    try { p = JSON.parse(decodeURIComponent(texto)); } catch (e) { return null; }
    if (!objeto(p) || p.v !== VERSAO || !objeto(p.d) || !objeto(p.t)) { return null; }
    var limpo = { v: VERSAO, d: {}, t: {} };
    var ok = Object.keys(p.t).every(function (k) {
      var valor = p.d[k] === undefined ? null : p.d[k];
      if (!CHAVE_VALIDA.test(k) || typeof p.t[k] !== 'number' || p.t[k] < 0 || (valor !== null && typeof valor !== 'string')) { return false; }
      if (valor !== null) { try { JSON.parse(valor); } catch (e) { return false; } }
      limpo.d[k] = valor;
      limpo.t[k] = p.t[k];
      return true;
    });
    return ok ? limpo : null;
  }

  /* local: {d, t}. Devolve as alterações [{chave, valor, carimbo}] a aplicar: vence o carimbo mais recente;
   * chave que a página não tem (nem valor nem carimbo) é preenchida mesmo sem carimbo. */
  function juntar(local, remoto) {
    return Object.keys(remoto.t).filter(function (k) {
      var temLocal = local.d[k] !== undefined && local.d[k] !== null;
      if (local.t[k] === undefined && !temLocal) { return remoto.d[k] !== null; }
      return remoto.t[k] > (local.t[k] || 0);
    }).map(function (k) { return { chave: k, valor: remoto.d[k], carimbo: remoto.t[k] }; });
  }

  /* Acrescenta (ou troca) sd=<pacote> em um endereço relativo de página .html; outros endereços ficam iguais. */
  function comPacote(href, texto) {
    var h = String(href || '');
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(h) || !/^[^?#]*\.html([?#]|$)/i.test(h)) { return h; }
    var corte = h.indexOf('#');
    var ancora = corte < 0 ? '' : h.slice(corte);
    var base = (corte < 0 ? h : h.slice(0, corte)).replace(/([?&])sd=[^&]*&?/, '$1').replace(/[?&]$/, '');
    return base + (base.indexOf('?') < 0 ? '?' : '&') + PARAM + '=' + texto + ancora;
  }

  function semPacote(busca) {
    var resto = String(busca || '').replace(/^\?/, '').split('&').filter(function (p) { return p && p.indexOf(PARAM + '=') !== 0; });
    return resto.length ? '?' + resto.join('&') : '';
  }

  function doEndereco(busca) {
    var m = /[?&]sd=([^&#]*)/.exec(String(busca || ''));
    return m ? m[1] : null;
  }

  /* Em http(s) o pacote não é necessário nem aceito. */
  function naWeb(win) {
    try { return !!(win.location && /^https?:$/i.test(win.location.protocol || '')); } catch (e) { return false; }
  }

  function create(win) {
    var ls = null;
    try { ls = win.localStorage || null; } catch (e) { ls = null; }
    var memoriaMeta = {};
    var recebidos = {};
    var ultimo = 0;
    var observadores = [];

    function lerMeta() {
      try {
        var m = JSON.parse(ls.getItem(META));
        return objeto(m) ? m : memoriaMeta;
      } catch (e) { return memoriaMeta; }
    }

    function gravarMeta(m) {
      memoriaMeta = m;
      try { ls.setItem(META, JSON.stringify(m)); return true; } catch (e) { return false; }
    }

    function agora() {
      var t = Date.now();
      ultimo = t > ultimo ? t : ultimo + 1;
      return ultimo;
    }

    /* Chamado por SD.core.store a cada gravação ou remoção. */
    function marcar(chave) {
      var m = lerMeta();
      m[chave] = agora();
      gravarMeta(m);
      observadores.forEach(function (fn) { fn(chave); });
    }

    /* Para a sincronização com a nuvem (SD.nuvem): ouvir gravações, ler e ajustar carimbos. */
    function observar(fn) { observadores.push(fn); }
    function carimbos() { return Object.assign({}, lerMeta()); }
    function carimbar(chave, t) {
      var m = lerMeta();
      m[chave] = t;
      gravarMeta(m);
    }

    function localAtual() {
      var d = {};
      try {
        for (var i = 0; i < ls.length; i++) {
          var k = ls.key(i);
          if (k && k.indexOf(PREFIXO) === 0) { d[k.slice(PREFIXO.length)] = ls.getItem(k); }
        }
      } catch (e) { /* sem acesso */ }
      Object.keys(recebidos).forEach(function (k) { if (d[k] === undefined) { d[k] = recebidos[k]; } });
      return { d: d, t: lerMeta() };
    }

    /* Aplica o pacote do endereço; devolve quantas chaves mudaram. */
    function receber() {
      var busca = win.location ? win.location.search : '';
      var texto = doEndereco(busca);
      if (texto === null) { return 0; }
      var pacote = naWeb(win) ? null : decodificar(texto);
      var mudancas = pacote ? juntar(localAtual(), pacote) : [];
      var meta = lerMeta();
      var gravou = true;
      mudancas.forEach(function (m) {
        recebidos[m.chave] = m.valor;
        meta[m.chave] = m.carimbo;
        try {
          if (m.valor === null) { ls.removeItem(PREFIXO + m.chave); } else { ls.setItem(PREFIXO + m.chave, m.valor); }
        } catch (e) { gravou = false; }
      });
      if (mudancas.length) { gravou = gravarMeta(meta) && gravou; }
      if (gravou || !pacote) {
        try { win.history.replaceState(win.history.state, '', win.location.pathname + semPacote(busca) + (win.location.hash || '')); } catch (e) { /* mantém */ }
      }
      return mudancas.length;
    }

    /* Pacote com tudo o que a página sabe: o armazenamento (ou a memória de SD.core.store) e os carimbos. */
    function capturar() {
      var store = win.SD && win.SD.core && win.SD.core.store;
      var local = localAtual();
      var d = {};
      if (store && store.keys) {
        store.keys().forEach(function (k) { d[k] = JSON.stringify(store.get(k, null)); });
      } else {
        d = local.d;
      }
      var t = {};
      Object.keys(d).forEach(function (k) { t[k] = local.t[k] || 0; });
      Object.keys(local.t).forEach(function (k) {
        if (CHAVE_VALIDA.test(k) && d[k] === undefined) { d[k] = null; t[k] = local.t[k]; }
      });
      return { v: VERSAO, d: d, t: t };
    }

    function ligarLinks() {
      var doc = win.document;
      if (!doc || !doc.addEventListener || naWeb(win)) { return; }
      function decorar(evento) {
        var no = evento.target;
        while (no && String(no.tagName).toLowerCase() !== 'a') { no = no.parentNode; }
        if (!no || !no.getAttribute || no.getAttribute('href') === null || no.getAttribute('download') !== null) { return; }
        var texto = codificar(capturar());
        if (texto.length <= MAX_TEXTO) { no.setAttribute('href', comPacote(no.getAttribute('href'), texto)); }
      }
      doc.addEventListener('click', decorar, true);
      doc.addEventListener('auxclick', decorar, true);
    }

    return {
      receber: receber, marcar: marcar, observar: observar, carimbos: carimbos, carimbar: carimbar, capturar: capturar, ligarLinks: ligarLinks,
      /* Valor recebido nesta página (texto JSON), para quem não consegue ler o armazenamento. */
      valor: function (chave) { return Object.prototype.hasOwnProperty.call(recebidos, chave) ? recebidos[chave] : undefined; },
      recebidos: function () { var c = {}; Object.keys(recebidos).forEach(function (k) { c[k] = recebidos[k]; }); return c; }
    };
  }

  return { create: create, codificar: codificar, decodificar: decodificar, juntar: juntar, comPacote: comPacote,
    semPacote: semPacote, naWeb: naWeb, META: META, PARAM: PARAM, VERSAO: VERSAO, MAX_TEXTO: MAX_TEXTO };
});
