/* SD.nuvem.config: o que liga a sincronização com o Google. O ID de cliente é público (não é segredo) e é o único
 * valor a preencher; vazio, o curso fica sem a opção de login. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.nuvem = root.SD.nuvem || {};
    root.SD.nuvem.config = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CLIENT_ID = '715688086076-hr2j3ua3tb92ouq804fb8ohmnjm4ppbp.apps.googleusercontent.com';
  var ENDERECOS = ['romulosp.github.io', 'localhost', '127.0.0.1'];
  var ESCOPO = 'https://www.googleapis.com/auth/drive.appdata';
  var BIBLIOTECA = 'https://accounts.google.com/gsi/client';

  /* {ok, motivo}: motivo é "sem-id", "arquivo" (aberto do disco) ou "endereco" (outro lugar, como o desktop). */
  function disponivel(local, id) {
    if (!(id === undefined ? CLIENT_ID : id)) { return { ok: false, motivo: 'sem-id' }; }
    var protocolo = local ? String(local.protocol) : '';
    if (protocolo === 'file:') { return { ok: false, motivo: 'arquivo' }; }
    if ((protocolo !== 'http:' && protocolo !== 'https:') || ENDERECOS.indexOf(local.hostname) < 0) {
      return { ok: false, motivo: 'endereco' };
    }
    return { ok: true, motivo: null };
  }

  return { CLIENT_ID: CLIENT_ID, ENDERECOS: ENDERECOS, ESCOPO: ESCOPO, BIBLIOTECA: BIBLIOTECA, disponivel: disponivel };
});
