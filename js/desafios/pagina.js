/* SD.desafios.pagina: ponto de entrada do desafio.html (painel e um desafio por ?id=). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.pagina = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function prefereEscuro(win) {
    try {
      return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var dom = SD.core.dom;
    var D = SD.desafios;
    var tema = SD.core.tema.create({
      store: SD.core.store, events: SD.core.events, raiz: doc.documentElement, preferenciaEscura: prefereEscuro(win)
    });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc),
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'desafio.html'), tema, doc);
    var alvo = dom.byId('desafio', doc);
    if (SD.progresso) { SD.progresso.contexto.ligar(SD); }
    var melhores = D.melhores.create({ store: SD.core.store });
    var id = SD.core.router.param('id', win.location ? win.location.search : '');
    var estado = { id: id, desafio: null, ui: null, tentativas: 0, ultimo: null };
    if (!id) {
      D.render.painel(alvo, D.cenarios.lista(), melhores.todos(), doc);
      return estado;
    }
    try {
      estado.desafio = D.cenarios.porId(id);
    } catch (e) {
      D.render.naoEncontrado(alvo, doc);
      return estado;
    }
    var d = estado.desafio;
    estado.ui = D.render.desafio(alvo, d, SD.simulador.padroes.PADROES, {
      aoRodar: function (escolha) {
        var anterior = melhores.melhor(d.id);
        var resultado = D.executor.executar(d, escolha);
        var pontos = D.avaliador.pontuar(resultado, d);
        var recorde = melhores.registrar(d.id, pontos.pontuacao, escolha);
        estado.tentativas += 1;
        estado.ultimo = { pontos: pontos, resultado: resultado, escolha: escolha, novoRecorde: recorde };
        D.render.resultado(estado.ui.saida, { pontos: pontos, resultado: resultado, comparacao: D.comparacao.comparar(d, escolha),
          melhor: anterior, novoRecorde: recorde, desafio: d }, doc);
        if (pontos.aprovado && recorde) {
          SD.core.events.emit('desafio:concluido', { id: d.id, pontuacao: pontos.pontuacao });
        }
      }
    }, doc);
    return estado;
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro };
});
