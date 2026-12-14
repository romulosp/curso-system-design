/* SD.progresso.pagina: ponto de entrada do progresso.html (XP, trilha, conquistas, nome, backup e panoramas). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.pagina = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ARQUIVO = 'progresso-system-design.json';

  function prefereEscuro(win) {
    try {
      return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }

  function desafio100(store) {
    var m = store.get('desafios.melhores', {});
    return !!m && typeof m === 'object' && Object.keys(m).some(function (k) { return m[k] && m[k].pontuacao === 100; });
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var dom = SD.core.dom;
    var P = SD.progresso;
    var store = SD.core.store;
    var tema = SD.core.tema.create({ store: store, events: SD.core.events, raiz: doc.documentElement, preferenciaEscura: prefereEscuro(win) });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc), SD.app.navegacao.itens(win.location ? win.location.pathname : 'progresso.html'), tema, doc);
    var alvo = dom.byId('progresso', doc);
    var estado = { ui: null, ctx: null };

    function desenhar() {
      var ctx = P.contexto.montar(SD);
      estado.ctx = ctx;
      var niveis = SD.app.trilha.niveis(function (n) { return ctx.niveis[n].estado; })
        .map(function (n) { return { numero: n.numero, titulo: n.titulo, estado: n.estado, motivo: ctx.niveis[n.numero].motivo }; });
      var fontes = ctx.xp.fontes();
      var total = ctx.xp.total();
      estado.ui = P.render.painel(alvo, {
        xp: { total: total, nivel: P.xp.nivelDe(total) }, niveis: niveis, nome: P.certificado.nome(store),
        conquistas: P.conquistas.avaliar({ fontes: fontes, aprovados: ctx.aprovados, desafio100: desafio100(store) }),
        certificado: P.certificado.disponivel(ctx.niveis)
      }, {
        aoSalvarNome: function (v) { P.certificado.salvarNome(store, v); desenhar(); },
        aoExportar: function () {
          var texto = P.backup.exportar(store, new Date().toISOString());
          P.compartilhar.baixar(doc, 'data:application/json;charset=utf-8,' + encodeURIComponent(texto), ARQUIVO);
          estado.ui.estadoBackup.textContent = '✔ Arquivo ' + ARQUIVO + ' baixado. Guarde-o para restaurar o progresso depois.';
        },
        aoImportar: function (input) { importar(input); }
      }, doc);
      panoramas(ctx);
    }

    function importar(input) {
      var arquivo = input.files && input.files[0];
      if (!arquivo) { return; }
      var leitor = new win.FileReader();
      leitor.onload = function () {
        var r = P.backup.importar(store, String(leitor.result));
        if (r.ok) {
          var preferencia = store.get(SD.core.tema.CHAVE);
          if (SD.core.tema.valido(preferencia) && preferencia !== tema.atual()) { tema.definir(preferencia); }
          desenhar();
          estado.ui.estadoBackup.textContent = '✔ Progresso importado (' + r.importadas + ' itens).';
        } else {
          estado.ui.estadoBackup.textContent = '✖ ' + r.erro + ' Seu progresso atual não foi alterado.';
        }
      };
      leitor.onerror = function () { estado.ui.estadoBackup.textContent = '✖ Não foi possível ler o arquivo. Seu progresso atual não foi alterado.'; };
      leitor.readAsText(arquivo);
    }

    function panoramas(ctx) {
      var salvos = P.historico.todos(store);
      var ordem = ctx.plano.map(function (e) { return e.id; }).filter(function (id) { return salvos[id]; });
      if (!ordem.length) { return; }
      estado.ui.panoramas.appendChild(dom.el('h2', {}, 'Seus panoramas', doc));
      ordem.forEach(function (id) {
        var m = P.renderPanorama.montar(salvos[id], { win: win, nome: P.certificado.nome(store), compartilhar: P.compartilhar, imagem: P.imagem,
          frases: P.frases, salvarNome: function (v) { return P.certificado.salvarNome(store, v); } }, doc);
        estado.ui.panoramas.appendChild(dom.el('details', { class: 'panorama-salvo' }, [dom.el('summary', {}, salvos[id].titulo + ' · ' + salvos[id].nota + '%', doc), m.no], doc));
      });
    }

    desenhar();
    estado.desenhar = desenhar;
    estado.tema = tema;
    return estado;
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro, desafio100: desafio100, ARQUIVO: ARQUIVO };
});
