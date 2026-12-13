/* SD.app.renderCabecalho: monta o menu e o seletor de tema dentro do <header>. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'), require('../core/tema.js'), require('../core/versao.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.app = root.SD.app || {};
    root.SD.app.renderCabecalho = factory(root.SD.core.dom, root.SD.core.tema, root.SD.core.versao);
  }
})(typeof self !== 'undefined' ? self : this, function (dom, temas, versao) {
  'use strict';

  function menu(itens, doc) {
    var lista = dom.el('ul', { class: 'menu' }, [], doc);
    itens.forEach(function (item) {
      var conteudo;
      if (item.href) {
        conteudo = dom.el('a', { href: item.href, 'aria-current': item.atual ? 'page' : null }, item.rotulo, doc);
      } else {
        conteudo = dom.el('span', { class: 'menu-em-breve', 'aria-disabled': 'true' },
          [item.rotulo, dom.el('span', { class: 'selo' }, 'em breve', doc)], doc);
      }
      lista.appendChild(dom.el('li', {}, conteudo, doc));
    });
    return dom.el('nav', { 'aria-label': 'Navegação principal' }, lista, doc);
  }

  function seletorTema(tema, doc) {
    var select = dom.el('select', { id: 'seletor-tema' }, temas.OPCOES.map(function (opcao) {
      return dom.el('option', { value: opcao.id }, opcao.rotulo, doc);
    }), doc);
    select.value = tema.atual();
    select.addEventListener('change', function () { tema.definir(select.value); });
    tema.observar(function (id) { select.value = id; });
    return dom.el('div', { class: 'controle-tema' }, [dom.el('label', { for: 'seletor-tema' }, 'Tema', doc), select], doc);
  }

  /* Rodapé único por página: autoria e versão, com o link para as novidades. */
  function rodape(doc) {
    if (!doc.body || !versao || doc.getElementById('rodape')) { return null; }
    var no = dom.el('footer', { id: 'rodape', class: 'rodape' }, [
      dom.el('p', {}, [versao.CREDITO + ' · ', dom.el('a', { href: 'novidades.html' }, 'Versão ' + versao.NUMERO, doc), ' · ', dom.el('a', { href: 'privacidade.html' }, 'Privacidade', doc)], doc),
      dom.el('p', {}, 'Ajude a manter este projeto vivo.', doc),
      dom.el('p', {}, 'Contribua via Pix:', doc),
      dom.el('p', {}, dom.el('strong', {}, '035.395.061.01', doc), doc),
      dom.el('p', {}, ['Software livre e de código aberto, sob a ',
        dom.el('a', { href: 'LICENSE.txt' }, 'Licença MIT', doc), '.'], doc)
    ], doc);
    doc.body.appendChild(no);
    return no;
  }

  function montar(container, itens, tema, doc) {
    dom.clear(container);
    container.appendChild(dom.el('a', { class: 'marca', href: 'index.html' }, 'System Design · do zero ao expert', doc));
    container.appendChild(menu(itens, doc));
    var controles = seletorTema(tema, doc);
    controles.appendChild(dom.el('a', { class: 'link-tour', href: 'index.html?tour=1' }, 'Fazer o tour', doc));
    container.appendChild(controles);
    rodape(doc);
    return container;
  }

  return { montar: montar, menu: menu, seletorTema: seletorTema };
});
