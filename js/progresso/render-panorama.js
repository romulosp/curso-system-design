/* SD.progresso.renderPanorama: mostra o panorama de uma avaliação e liga os botões de compartilhar.
 * Nada é enviado sem clique. Só SD.core.dom; estado em texto e ícone (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.renderPanorama = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  function lista(titulo, itens, doc) {
    if (!itens.length) { return null; }
    return dom.el('div', {}, [dom.el('h4', {}, titulo, doc), dom.el('ul', {}, itens, doc)], doc);
  }

  function pontos(valor) { return Number(valor.toFixed(2)).toLocaleString('pt-BR'); }

  function tabela(p, parcial, doc) {
    var cab = dom.el('tr', {}, ['Módulo', parcial ? 'Pontos' : 'Acertos', 'Aproveitamento'].map(function (c) {
      return dom.el('th', { scope: 'col' }, c, doc);
    }), doc);
    var linhas = p.cobriu.map(function (c) {
      return dom.el('tr', {}, [c.titulo, pontos(c.acertos) + ' de ' + c.total, c.percentual + '%'].map(function (v) {
        return dom.el('td', {}, v, doc);
      }), doc);
    });
    return dom.el('table', { class: 'tabela-panorama' }, [dom.el('thead', {}, [cab], doc), dom.el('tbody', {}, linhas, doc)], doc);
  }

  /* deps: {win, doc, nome, compartilhar, imagem}. Devolve {no, estado} (estado: texto do último aviso). */
  function compartilhamento(p, deps, doc) {
    var C = deps.compartilhar;
    var estado = dom.el('p', { class: 'estado-compartilhar', role: 'status', 'aria-live': 'polite' }, '', doc);
    function aviso(t) { estado.textContent = t; }
    function botao(rotulo, aoClicar, id) {
      var b = dom.el('button', { type: 'button', class: 'botao', id: id }, rotulo, doc);
      b.addEventListener('click', aoClicar);
      return b;
    }
    function copiar() {
      return C.copiar(deps.win, p.texto, doc).then(function (r) {
        aviso(r === 'copiado' ? '✔ Texto copiado. Cole na rede que você escolher.' : 'Selecione o texto acima e copie com Ctrl+C.');
        return r;
      });
    }
    function baixar() {
      var url = deps.imagem.png(doc, p, { nome: deps.nome });
      if (!url) { aviso('✖ Este navegador não conseguiu gerar a imagem.'); return; }
      C.baixar(doc, url, C.nomeArquivo(p));
      aviso('✔ Imagem baixada: ' + C.nomeArquivo(p) + '. Anexe na rede que você escolher.');
    }
    var acoes = [botao('Baixar imagem (PNG)', baixar, 'btn-baixar'), botao('Copiar texto', copiar, 'btn-copiar')];
    if (deps.win.navigator && typeof deps.win.navigator.share === 'function') {
      acoes.push(botao('Compartilhar pelo navegador', function () {
        C.compartilharNativo(deps.win, p.texto).then(function (ok) { aviso(ok ? '✔ Compartilhado.' : 'Compartilhamento cancelado.'); });
      }, 'btn-nativo'));
    }
    var redes = C.links(p.texto).map(function (l) {
      if (l.tipo === 'texto') {
        return dom.el('li', {}, dom.el('a', { class: 'botao', href: l.url, target: '_blank', rel: 'noopener noreferrer',
          'aria-label': 'Compartilhar no ' + l.nome + ' (abre em nova aba)' }, l.nome, doc), doc);
      }
      return dom.el('li', {}, botao(l.nome + ': copiar texto e abrir', function () {
        copiar().then(function () { C.abrirNovaAba(deps.win, l.url); aviso('Texto copiado. No ' + l.nome + ', cole o texto e anexe a imagem baixada.'); });
      }, 'btn-' + l.id), doc);
    });
    var no = dom.el('div', { class: 'compartilhar' }, [
      dom.el('h4', {}, 'Compartilhar', doc),
      dom.el('p', { class: 'texto-compartilhar' }, p.texto, doc),
      dom.el('div', { class: 'acoes' }, acoes, doc),
      dom.el('ul', { class: 'redes' }, redes, doc),
      dom.el('p', { class: 'dica' }, 'Nada é enviado sozinho: cada rede só abre quando você clica. Instagram e Facebook não aceitam texto pelo link: baixe a imagem e cole o texto copiado.', doc),
      estado], doc);
    return { no: no, estado: estado, copiar: copiar, baixar: baixar };
  }

  function montar(p, deps, doc) {
    var parcial = Array.isArray(p.respostas) && p.respostas.some(function (r) { return r.pontuacao > 0 && r.pontuacao < 1; });
    var filhos = [
      dom.el('h3', {}, 'Panorama de desempenho: ' + p.titulo, doc),
      dom.el('p', { class: 'nota-panorama' }, 'Nota ' + p.nota + '% · ' + pontos(p.acertos) + ' de ' + p.total +
        (parcial ? ' pontos · ' : ' questões · ') +
        (p.aprovado ? '✔ Aprovado' : '✖ Abaixo da nota mínima'), doc),
      dom.el('h4', {}, 'O que foi cobrado', doc), tabela(p, parcial, doc),
      lista('Pontos fortes', p.fortes.map(function (t) { return dom.el('li', {}, '✔ ' + t, doc); }), doc),
      lista('O que melhorar', p.melhorar.map(function (m) { return dom.el('li', {}, '✖ ' + m.titulo + ' (' + m.percentual + '%)', doc); }), doc),
      lista('O que estudar', p.estudar.map(function (e) { return dom.el('li', {}, dom.el('a', { href: e.link }, e.titulo, doc), doc); }), doc)
    ];
    var comp = null;
    if (p.aprovado && p.texto) {
      comp = compartilhamento(p, deps, doc);
      filhos.push(comp.no);
    } else {
      filhos.push(dom.el('p', { class: 'dica' }, 'O compartilhamento fica disponível quando você for aprovado nesta avaliação.', doc));
    }
    return { no: dom.el('section', { class: 'panorama', 'aria-label': 'Panorama de desempenho' }, filhos, doc), comp: comp };
  }

  return { montar: montar };
});
