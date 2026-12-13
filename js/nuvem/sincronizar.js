/* SD.nuvem.sincronizar: lê o arquivo da nuvem, junta com o progresso local, grava dos dois lados.
 * O arquivo usa o formato do backup (dá para importá-lo à mão), acrescido dos carimbos de cada chave. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.nuvem = root.SD.nuvem || {};
    root.SD.nuvem.sincronizar = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function create(opcoes) {
    var store = opcoes.store;
    var backup = opcoes.backup;
    var mesclar = opcoes.mesclar;
    var drive = opcoes.drive;
    var conta = opcoes.conta;
    var sincronia = opcoes.sincronia;
    var versao = opcoes.versao;
    var fila = Promise.resolve();
    var aplicando = false;

    function carimbos() { return sincronia && sincronia.carimbos ? sincronia.carimbos() : {}; }

    /* Só entram chaves que passam na validação do backup: dado local estragado não vai para a nuvem. */
    function locais() {
      var dados = {};
      store.keys().forEach(function (k) {
        var um = {};
        um[k] = store.get(k, null);
        if (backup.validar(JSON.stringify({ app: backup.APP, versao: backup.VERSAO, dados: um })).ok) { dados[k] = um[k]; }
      });
      return { dados: dados, carimbos: carimbos() };
    }

    function doArquivo(arquivo) {
      if (!arquivo) { return { dados: {}, carimbos: {} }; }
      var v = backup.validar(arquivo.texto);
      if (!v.ok) {
        throw new Error('O arquivo da nuvem não pôde ser lido (' + v.erro + ') Use "Apagar da nuvem" para recomeçar.');
      }
      var t = JSON.parse(arquivo.texto).carimbos;
      return { dados: v.dados, carimbos: t && typeof t === 'object' ? t : {} };
    }

    function aplicar(r) {
      aplicando = true;
      try {
        r.mudouLocal.forEach(function (k) {
          store.set(k, r.dados[k]);
          if (sincronia && sincronia.carimbar) { sincronia.carimbar(k, r.carimbos[k]); }
        });
      } finally {
        aplicando = false;
      }
    }

    function umaVez() {
      return drive.ler().then(function (arquivo) {
        var remoto = doArquivo(arquivo);
        var r = mesclar.juntar(locais(), remoto, conta.estado().base);
        aplicar(r);
        var caderno = r.dados.caderno && r.dados.caderno.itens ? Object.keys(r.dados.caderno.itens) : [];
        var fim = function () {
          conta.salvar({ ultima: new Date().toISOString(), base: { caderno: caderno } });
          return { mudou: r.mudouLocal.length };
        };
        if (!r.mudouRemoto) { return fim(); }
        var texto = JSON.stringify({ app: backup.APP, versao: backup.VERSAO, versaoCurso: versao ? versao.NUMERO : null,
          exportadoEm: new Date().toISOString(), dados: r.dados, carimbos: r.carimbos });
        return drive.gravar(texto, arquivo ? arquivo.id : null).then(fim);
      });
    }

    /* Uma sincronização por vez. Devolve {mudou: quantas chaves mudaram neste navegador}. */
    function agora() {
      var proxima = fila.then(umaVez);
      fila = proxima.then(function () {}, function () {});
      return proxima;
    }

    return { agora: agora, aplicando: function () { return aplicando; } };
  }

  return { create: create };
});
