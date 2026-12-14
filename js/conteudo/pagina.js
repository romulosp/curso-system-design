/* SD.conteudo.pagina: ponto de entrada do nivel.html. Lê ?n=0..8, monta cabeçalho, sumário, itens,
 * navegação anterior/próximo e o botão "Concluí a leitura" (emite nivel:concluido; não grava nada).
 * Com SD.progresso.acesso carregado, um nível ainda bloqueado na trilha mostra a tela de bloqueio, mesmo que
 * o número tenha sido digitado no endereço, e o link "próximo" só aparece se o próximo nível estiver liberado. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.conteudo = root.SD.conteudo || {};
    root.SD.conteudo.pagina = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MIN = 0;
  var MAX = 8;

  function prefereEscuro(win) {
    try {
      return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }

  function linkNivel(dom, n, texto, rel, doc) {
    return dom.el('a', { class: 'nav-nivel nav-' + rel, rel: rel, href: 'nivel.html?n=' + n }, texto, doc);
  }

  /* ultimo: o maior nível com conteúdo, para não oferecer uma página vazia.
   * proximoBloqueado: motivo (texto) quando o próximo nível ainda está bloqueado; aí não há link, só o aviso. */
  function navegacao(dom, n, doc, ultimo, proximoBloqueado) {
    var filhos = [];
    if (n > MIN) { filhos.push(linkNivel(dom, n - 1, '← Nível ' + (n - 1), 'prev', doc)); }
    filhos.push(dom.el('a', { class: 'nav-nivel nav-trilha', href: 'index.html' }, 'Voltar à trilha', doc));
    if (n < (ultimo === undefined ? MAX : ultimo)) {
      filhos.push(proximoBloqueado ? dom.el('span', { class: 'nav-nivel nav-bloqueado', title: proximoBloqueado },
        '🔒 Nível ' + (n + 1), doc) : linkNivel(dom, n + 1, 'Nível ' + (n + 1) + ' →', 'next', doc));
    }
    return dom.el('nav', { class: 'navegacao-niveis', 'aria-label': 'Navegação entre níveis' }, filhos, doc);
  }

  function botaoConcluir(SD, n, doc) {
    var dom = SD.core.dom;
    if (SD.progresso) { SD.progresso.contexto.ligar(SD); }
    var botao = dom.el('button', { type: 'button', class: 'botao botao-concluir', 'aria-pressed': 'false' },
      'Concluí a leitura', doc);
    var feito = false;
    botao.addEventListener('click', function () {
      if (feito) { return; }
      feito = true;
      botao.setAttribute('aria-pressed', 'true');
      botao.textContent = '✔ Leitura concluída';
      SD.core.events.emit(SD.core.events.NOMES.NIVEL_CONCLUIDO, { nivel: n });
    });
    return botao;
  }

  function naoEncontrado(SD, alvo, doc, acesso) {
    var dom = SD.core.dom;
    var disponiveis = SD.conteudo.registro.niveis().filter(function (d) { return !acesso || acesso.nivel(d).liberado; });
    alvo.appendChild(dom.el('h1', {}, 'Nível não encontrado', doc));
    alvo.appendChild(dom.el('p', {}, 'O endereço não aponta para um nível com conteúdo.', doc));
    if (disponiveis.length) {
      alvo.appendChild(dom.el('ul', { class: 'niveis-disponiveis' }, disponiveis.map(function (d) {
        return dom.el('li', {}, dom.el('a', { href: 'nivel.html?n=' + d }, 'Nível ' + d, doc), doc);
      }), doc));
    }
    alvo.appendChild(dom.el('p', {}, dom.el('a', { href: 'index.html' }, 'Voltar à trilha', doc), doc));
    return { encontrado: false };
  }

  /* Tela de bloqueio: o nível existe, mas o aluno ainda não chegou nele. Não monta o conteúdo nem o botão. */
  function bloqueado(SD, alvo, n, info, acesso, doc) {
    var dom = SD.core.dom;
    var agora = acesso.atual();
    alvo.appendChild(dom.el('h1', {}, '🔒 Nível ' + n + ' bloqueado', doc));
    alvo.appendChild(dom.el('p', { class: 'nivel-motivo' }, info.motivo || 'Conclua os níveis anteriores para liberar.', doc));
    alvo.appendChild(dom.el('p', {}, 'Os níveis abrem em ordem, conforme você é aprovado nos testes de módulo. ' +
      'Mudar o número no endereço não libera o conteúdo.', doc));
    alvo.appendChild(dom.el('p', { class: 'acoes-bloqueio' }, [
      dom.el('a', { class: 'botao', href: 'nivel.html?n=' + agora }, 'Continuar no nível ' + agora, doc), ' ',
      dom.el('a', { class: 'botao', href: 'quiz.html' }, 'Ver as avaliações', doc), ' ',
      dom.el('a', { href: 'index.html' }, 'Voltar à trilha', doc)], doc));
    if (doc.title !== undefined) { doc.title = 'Nível ' + n + ' bloqueado · System Design do zero ao expert'; }
    return { encontrado: true, bloqueado: true, nivel: n };
  }

  function montarNivel(SD, alvo, n, itens, doc, acesso) {
    var dom = SD.core.dom;
    var render = SD.conteudo.render;
    alvo.appendChild(dom.el('h1', {}, 'Nível ' + n, doc));
    alvo.appendChild(dom.el('p', { class: 'introducao' },
      itens.map(function (i) { return i.titulo; }).join(' · ') +
      (SD.conteudo.tempo ? ' · ⏱ ' + SD.conteudo.tempo.rotulo(SD.conteudo.tempo.doNivel(itens)) + ' no total' : ''), doc));
    var botao = botaoConcluir(SD, n, doc);
    var artigos = itens.map(function (i) { return render.item(i, doc); });
    var proximo = acesso && n < MAX ? acesso.nivel(n + 1) : null;
    artigos.push(dom.el('div', { class: 'concluir' }, botao, doc), navegacao(dom, n, doc, Math.max.apply(null, SD.conteudo.registro.niveis()),
      proximo && !proximo.liberado ? (proximo.motivo || 'Bloqueado') : null));
    alvo.appendChild(dom.el('div', { class: 'corpo-leitura' }, [render.sumario(itens, doc), dom.el('div', {}, artigos, doc)], doc));
    if (doc.title !== undefined) { doc.title = 'Nível ' + n + ' · System Design do zero ao expert'; }
    return { encontrado: true, nivel: n, botao: botao };
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var tema = SD.core.tema.create({
      store: SD.core.store, events: SD.core.events, raiz: doc.documentElement, preferenciaEscura: prefereEscuro(win)
    });
    var search = win.location ? win.location.search : '';
    var pagina = win.location ? win.location.pathname : 'nivel.html';
    SD.app.renderCabecalho.montar(SD.core.dom.byId('cabecalho', doc), SD.app.navegacao.itens(pagina), tema, doc);
    var alvo = SD.core.dom.clear(SD.core.dom.byId('nivel', doc));
    var n = SD.core.router.intParam('n', MIN, MAX, search);
    var itens = n === null ? [] : SD.conteudo.registro.porNivel(n);
    var acesso = SD.progresso && SD.progresso.acesso ? SD.progresso.acesso.create(SD) : null;
    var info = acesso && itens.length ? acesso.nivel(n) : null;
    var r = !itens.length ? naoEncontrado(SD, alvo, doc, acesso) :
      info && !info.liberado ? bloqueado(SD, alvo, n, info, acesso, doc) : montarNivel(SD, alvo, n, itens, doc, acesso);
    r.tema = tema;
    return r;
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro, navegacao: navegacao, MIN: MIN, MAX: MAX };
});
