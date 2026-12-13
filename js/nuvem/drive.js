/* SD.nuvem.drive: o arquivo progresso.json na pasta oculta do aplicativo no Google Drive (appDataFolder).
 * Recebe fetch e a função que devolve o acesso atual; erros levam "codigo": "expirado", "negado" ou "rede". */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.nuvem = root.SD.nuvem || {};
    root.SD.nuvem.drive = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var API = 'https://www.googleapis.com/drive/v3/';
  var ENVIO = 'https://www.googleapis.com/upload/drive/v3/files';
  var NOME = 'progresso.json';
  var FRONTEIRA = 'sd-progresso-fronteira';

  function falha(codigo, mensagem) {
    var erro = new Error(mensagem);
    erro.codigo = codigo;
    return erro;
  }

  function create(opcoes) {
    var buscar = opcoes.fetch;
    var acesso = opcoes.acesso;

    function pedir(url, config) {
      var atual = acesso();
      if (!atual) { return Promise.reject(falha('expirado', 'Sua conexão com o Google expirou.')); }
      var pedido = config || {};
      pedido.headers = Object.assign({ Authorization: 'Bearer ' + atual }, pedido.headers || {});
      return buscar(url, pedido).then(function (r) {
        if (r.ok) { return r; }
        if (r.status === 401) { throw falha('expirado', 'Sua conexão com o Google expirou.'); }
        if (r.status === 403) { throw falha('negado', 'O Google recusou o acesso à pasta do curso no seu Drive.'); }
        throw falha('rede', 'O Google Drive respondeu com o erro ' + r.status + '.');
      }, function () { throw falha('rede', 'Sem conexão com o Google Drive.'); });
    }

    function listar() {
      var url = API + 'files?spaces=appDataFolder&orderBy=modifiedTime%20desc&pageSize=10&fields=files(id)&q=' +
        encodeURIComponent('name = \'' + NOME + '\'');
      return pedir(url).then(function (r) { return r.json(); }).then(function (j) { return j.files || []; });
    }

    /* {id, texto} do arquivo mais recente, ou null quando ainda não há. */
    function ler() {
      return listar().then(function (arquivos) {
        if (!arquivos.length) { return null; }
        var id = arquivos[0].id;
        return pedir(API + 'files/' + encodeURIComponent(id) + '?alt=media')
          .then(function (r) { return r.text(); })
          .then(function (texto) { return { id: id, texto: texto }; });
      });
    }

    function gravar(texto, id) {
      if (id) {
        return pedir(ENVIO + '/' + encodeURIComponent(id) + '?uploadType=media',
          { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: texto });
      }
      var corpo = '--' + FRONTEIRA + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' +
        JSON.stringify({ name: NOME, parents: ['appDataFolder'] }) +
        '\r\n--' + FRONTEIRA + '\r\nContent-Type: application/json\r\n\r\n' + texto + '\r\n--' + FRONTEIRA + '--';
      return pedir(ENVIO + '?uploadType=multipart',
        { method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + FRONTEIRA }, body: corpo });
    }

    function apagar() {
      return listar().then(function (arquivos) {
        return Promise.all(arquivos.map(function (a) { return pedir(API + 'files/' + encodeURIComponent(a.id), { method: 'DELETE' }); }))
          .then(function () { return arquivos.length; });
      });
    }

    /* {id, nome} da conta conectada, para avisar quando ela muda. */
    function conta() {
      return pedir(API + 'about?fields=user(permissionId,displayName)').then(function (r) { return r.json(); }).then(function (j) {
        var u = j.user || {};
        return { id: String(u.permissionId || ''), nome: String(u.displayName || '') };
      });
    }

    return { ler: ler, gravar: gravar, apagar: apagar, conta: conta };
  }

  return { create: create, NOME: NOME };
});
