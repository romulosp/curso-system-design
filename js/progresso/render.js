/* SD.progresso.render: painel de progresso e certificado. Só SD.core.dom; estado em texto e ícone (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.render = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  var ICONES = { bloqueado: '🔒 Bloqueado', liberado: '▶ Liberado', concluido: '✔ Concluído' };

  function secao(titulo, filhos, doc, id) {
    return dom.el('section', { class: 'bloco-progresso', 'aria-labelledby': id }, [dom.el('h2', { id: id }, titulo, doc)].concat(filhos), doc);
  }

  function resumo(d, doc) {
    var n = d.xp.nivel;
    return secao('Seu XP', [
      dom.el('p', { class: 'xp-total' }, d.xp.total + ' XP · ' + n.nome, doc),
      dom.el('p', {}, n.proximo === null ? 'Você chegou ao nível máximo.' : 'Faltam ' + n.faltam + ' XP para o próximo nível.', doc),
      dom.el('progress', { max: n.proximo === null ? 1 : n.proximo - n.minimo, value: n.proximo === null ? 1 : d.xp.total - n.minimo,
        'aria-label': 'Progresso até o próximo nível' }, [], doc)
    ], doc, 'sec-xp');
  }

  function trilha(d, doc) {
    return secao('Trilha', [dom.el('ul', { class: 'niveis-progresso' }, d.niveis.map(function (n) {
      return dom.el('li', {}, ['Nível ' + n.numero + ' · ' + n.titulo + ': ' + ICONES[n.estado], n.motivo ? ' (' + n.motivo + ')' : ''], doc);
    }), doc)], doc, 'sec-trilha');
  }

  function conquistas(d, doc) {
    return secao('Conquistas', [dom.el('ul', { class: 'conquistas' }, d.conquistas.map(function (c) {
      return dom.el('li', { class: c.desbloqueada ? 'conquista-ok' : 'conquista-bloqueada' }, [
        (c.desbloqueada ? '✔ ' : '🔒 ') + c.titulo + ' · ', dom.el('span', { class: 'dica' }, c.descricao, doc)], doc);
    }), doc)], doc, 'sec-conquistas');
  }

  function nomeEcertificado(d, acoes, doc) {
    var campo = dom.el('input', { type: 'text', id: 'campo-nome', maxlength: 60, value: d.nome, autocomplete: 'name' }, [], doc);
    var salvar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-nome' }, 'Salvar nome', doc);
    salvar.addEventListener('click', function () { acoes.aoSalvarNome(campo.value); });
    var cert = d.certificado ? dom.el('a', { class: 'botao', href: 'certificado.html', id: 'link-certificado' }, 'Abrir o certificado', doc) :
      dom.el('p', { class: 'dica', id: 'cert-bloqueado' }, '🔒 O certificado é liberado ao concluir o nível 5.', doc);
    return secao('Seu nome e certificado', [dom.el('label', { for: 'campo-nome' }, 'Nome (aparece no certificado e na imagem do panorama)', doc), campo, salvar, cert], doc, 'sec-cert');
  }

  function backup(acoes, doc) {
    var exportar = dom.el('button', { type: 'button', class: 'botao', id: 'btn-exportar' }, 'Exportar progresso (arquivo JSON)', doc);
    exportar.addEventListener('click', function () { acoes.aoExportar(); });
    var arquivo = dom.el('input', { type: 'file', id: 'arquivo-backup', accept: '.json,application/json' }, [], doc);
    arquivo.addEventListener('change', function () { acoes.aoImportar(arquivo); });
    var estado = dom.el('p', { id: 'estado-backup', role: 'status', 'aria-live': 'polite' }, '', doc);
    return { no: secao('Backup do progresso', [exportar, dom.el('label', { for: 'arquivo-backup' }, 'Importar progresso de um arquivo', doc), arquivo, estado], doc, 'sec-backup'), estado: estado };
  }

  /* d: {xp: {total, nivel}, niveis, conquistas, nome, certificado}; acoes: aoSalvarNome, aoExportar, aoImportar. */
  function painel(alvo, d, acoes, doc) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h1', {}, 'Seu progresso', doc));
    [resumo(d, doc), trilha(d, doc), conquistas(d, doc), nomeEcertificado(d, acoes, doc)].forEach(function (n) { alvo.appendChild(n); });
    var b = backup(acoes, doc);
    alvo.appendChild(b.no);
    var saida = dom.el('div', { id: 'panoramas' }, [], doc);
    alvo.appendChild(saida);
    return { estadoBackup: b.estado, panoramas: saida };
  }

  /* c: dados do certificado (nome, data, niveis, texto). */
  function certificado(alvo, c, acoes, doc) {
    dom.clear(alvo);
    var imprimir = dom.el('button', { type: 'button', class: 'botao nao-imprimir', id: 'btn-imprimir' }, 'Imprimir ou salvar em PDF', doc);
    imprimir.addEventListener('click', function () { acoes.aoImprimir(); });
    alvo.appendChild(dom.el('article', { class: 'certificado', 'aria-label': 'Certificado' }, [
      dom.el('p', { class: 'cert-marca' }, 'Treinamento de System Design', doc),
      dom.el('h1', {}, 'Certificado de conclusão', doc),
      dom.el('p', { class: 'cert-nome' }, c.nome || 'Digite seu nome na página de progresso', doc),
      dom.el('p', {}, c.texto, doc),
      dom.el('h2', {}, 'Níveis concluídos', doc),
      dom.el('ul', {}, c.niveis.map(function (n) { return dom.el('li', {}, '✔ Nível ' + n.numero + ' · ' + n.titulo, doc); }), doc),
      dom.el('p', { class: 'cert-data' }, 'Concluído em ' + c.data, doc)
    ], doc));
    alvo.appendChild(imprimir);
    alvo.appendChild(dom.el('p', { class: 'nao-imprimir' }, dom.el('a', { href: 'progresso.html' }, 'Voltar ao progresso', doc), doc));
  }

  function bloqueado(alvo, doc) {
    dom.clear(alvo);
    alvo.appendChild(dom.el('h1', {}, 'Certificado bloqueado', doc));
    alvo.appendChild(dom.el('p', {}, '🔒 O certificado é liberado ao concluir o nível 5 (todos os testes de módulo aprovados).', doc));
    alvo.appendChild(dom.el('a', { class: 'botao', href: 'progresso.html' }, 'Ver o progresso', doc));
  }

  return { painel: painel, certificado: certificado, bloqueado: bloqueado, ICONES: ICONES };
});
