/* SD.nuvem.conta: login com o Google (Google Identity Services) e o estado da sincronização.
 * O acesso, que vale cerca de uma hora, fica só na aba (sessionStorage). "sd.nuvem" (localStorage) guarda se está
 * conectado, qual conta e quando sincronizou. Nenhum dos dois entra no backup. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.nuvem = root.SD.nuvem || {};
    root.SD.nuvem.conta = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHAVE_ACESSO = 'sd.nuvem.acesso';
  var CHAVE_ESTADO = 'sd.nuvem';

  function create(opcoes) {
    var win = opcoes.win;
    var config = opcoes.config;
    var agora = opcoes.agora || Date.now;
    var carregando = null;

    function guarda(nome) {
      try { return win[nome] || null; } catch (e) { return null; }
    }

    function lerJson(armazem, chave) {
      try {
        var v = JSON.parse(guarda(armazem).getItem(chave));
        return v && typeof v === 'object' ? v : {};
      } catch (e) { return {}; }
    }

    function gravarJson(armazem, chave, valor) {
      try {
        if (valor === null) { guarda(armazem).removeItem(chave); } else { guarda(armazem).setItem(chave, JSON.stringify(valor)); }
      } catch (e) { /* sem armazenamento: a sincronização vale só nesta página */ }
    }

    function estado() { return lerJson('localStorage', CHAVE_ESTADO); }
    function salvar(mudancas) { gravarJson('localStorage', CHAVE_ESTADO, Object.assign(estado(), mudancas)); }
    function limpar() { gravarJson('localStorage', CHAVE_ESTADO, null); }

    function acesso() {
      var a = lerJson('sessionStorage', CHAVE_ACESSO);
      return a.valor && a.expira > agora() ? a.valor : null;
    }

    function esquecer() { gravarJson('sessionStorage', CHAVE_ACESSO, null); }

    function oauth() {
      return win.google && win.google.accounts && win.google.accounts.oauth2 ? win.google.accounts.oauth2 : null;
    }

    /* Carrega a biblioteca do Google uma única vez. */
    function carregarBiblioteca() {
      if (oauth()) { return Promise.resolve(); }
      if (carregando) { return carregando; }
      carregando = new Promise(function (resolver, rejeitar) {
        function falhar() {
          carregando = null;
          rejeitar(new Error('Não foi possível carregar o login do Google. Verifique a conexão e os bloqueadores.'));
        }
        var no = win.document.createElement('script');
        no.setAttribute('src', config.BIBLIOTECA);
        no.addEventListener('load', function () { if (oauth()) { resolver(); } else { falhar(); } });
        no.addEventListener('error', falhar);
        win.document.body.appendChild(no);
      });
      return carregando;
    }

    /* escolher: true mostra a escolha de conta (computador compartilhado). Chame a partir de um clique. */
    function entrar(escolher) {
      function pedir() {
        return new Promise(function (resolver, rejeitar) {
          var cliente = oauth().initTokenClient({
            client_id: config.CLIENT_ID,
            scope: config.ESCOPO,
            callback: function (r) {
              if (!r || r.error || !r.access_token || String(r.scope || '').indexOf(config.ESCOPO) < 0) {
                rejeitar(new Error('O Google não liberou a pasta do curso. Entre de novo e marque a permissão pedida.'));
                return;
              }
              var segundos = Number(r.expires_in) || 3600;
              gravarJson('sessionStorage', CHAVE_ACESSO, { valor: r.access_token, expira: agora() + (segundos - 60) * 1000 });
              resolver();
            },
            error_callback: function (e) {
              rejeitar(new Error(e && e.type === 'popup_failed_to_open' ?
                'O navegador bloqueou a janela do Google. Clique de novo.' : 'O login não foi concluído.'));
            }
          });
          cliente.requestAccessToken({ prompt: escolher ? 'select_account' : '' });
        });
      }
      return oauth() ? pedir() : carregarBiblioteca().then(pedir);
    }

    return { estado: estado, salvar: salvar, limpar: limpar, acesso: acesso, esquecer: esquecer,
      carregarBiblioteca: carregarBiblioteca, entrar: entrar };
  }

  return { create: create, CHAVE_ACESSO: CHAVE_ACESSO, CHAVE_ESTADO: CHAVE_ESTADO };
});
