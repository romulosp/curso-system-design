/* SD.labs.pagina: ponto de entrada do lab.html (painel dos laboratórios e um laboratório por ?id=).
 * Com SD.progresso.acesso carregado, o laboratório de um nível ainda bloqueado aparece com cadeado no painel
 * e, aberto pelo endereço, mostra a tela de bloqueio. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.labs = root.SD.labs || {};
    root.SD.labs.pagina = api;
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

  function painel(alvo, lista, fontes, doc, dom, acesso) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h1', {}, 'Laboratórios', doc));
    alvo.appendChild(dom.el('p', {}, 'Pratique cada padrão isoladamente: mude os parâmetros, execute e veja o efeito.', doc));
    alvo.appendChild(dom.el('ul', { class: 'lista-labs' }, lista.map(function (d) {
      var info = acesso ? acesso.lab(d.id) : { liberado: true };
      return dom.el('li', { class: 'cartao-lab' }, [
        dom.el('h2', {}, d.titulo.replace('Laboratório: ', ''), doc),
        dom.el('p', {}, d.objetivo, doc),
        dom.el('p', { class: 'estado-lab' }, !info.liberado ? '🔒 Bloqueado' : fontes['lab-' + d.id] ? '✔ Concluído' : 'Disponível', doc),
        info.liberado ? dom.el('a', { class: 'botao', href: 'lab.html?id=' + d.id }, 'Abrir o laboratório', doc) :
          dom.el('p', { class: 'nivel-motivo' }, info.motivo, doc)
      ], doc);
    }), doc));
  }

  function naoEncontrado(alvo, doc, dom) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h2', {}, 'Laboratório não encontrado', doc));
    alvo.appendChild(dom.el('p', {}, 'Confira o endereço ou escolha um laboratório da lista.', doc));
    alvo.appendChild(dom.el('a', { class: 'botao', href: 'lab.html' }, 'Ver todos os laboratórios', doc));
  }

  function bloqueado(alvo, info, doc, dom) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h1', {}, '🔒 Laboratório bloqueado', doc));
    alvo.appendChild(dom.el('p', { class: 'nivel-motivo' }, info.motivo, doc));
    alvo.appendChild(dom.el('p', {}, 'Mudar o endereço não libera o laboratório: ele abre junto com o nível dele.', doc));
    alvo.appendChild(dom.el('a', { class: 'botao', href: 'lab.html' }, 'Ver todos os laboratórios', doc));
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var dom = SD.core.dom;
    var tema = SD.core.tema.create({
      store: SD.core.store, events: SD.core.events, raiz: doc.documentElement, preferenciaEscura: prefereEscuro(win)
    });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc),
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'lab.html'), tema, doc);
    var alvo = dom.byId('lab', doc);
    var xp = SD.progresso ? SD.progresso.contexto.ligar(SD) : null;
    var id = SD.core.router.param('id', win.location ? win.location.search : '');
    var def = id ? SD.labs.registro.porId(id) : null;
    var tela = null;
    var acesso = SD.progresso && SD.progresso.acesso ? SD.progresso.acesso.create(SD) : null;
    var info = def && acesso ? acesso.lab(def.id) : null;
    if (!id) {
      painel(alvo, SD.labs.registro.lista(), xp ? xp.fontes() : {}, doc, dom, acesso);
    } else if (!def) {
      naoEncontrado(alvo, doc, dom);
    } else if (info && !info.liberado) {
      bloqueado(alvo, info, doc, dom);
    } else {
      tela = SD.labs.comum.montar(alvo, def, { doc: doc, emitir: SD.core.events.emit });
    }
    return { tema: tema, id: id, def: def, tela: tela, bloqueado: !!(info && !info.liberado) };
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro };
});
