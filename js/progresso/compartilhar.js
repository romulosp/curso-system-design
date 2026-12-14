/* SD.progresso.compartilhar: links, cópia, download e Web Share. Nada roda sozinho: cada função é chamada por um clique. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./destinos.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.compartilhar = factory(root.SD.progresso.destinos);
  }
})(typeof self !== 'undefined' ? self : this, function (destinos) {
  'use strict';

  /* [{id, nome, tipo, url}]: "texto" leva o texto codificado na URL; "manual" abre só a rede.
   * Destinos com "curto" (X) usam textoCurto quando houver. */
  function links(texto, textoCurto) {
    return destinos.LISTA.map(function (d) {
      var t = d.curto && textoCurto ? textoCurto : texto;
      return { id: d.id, nome: d.nome, tipo: d.tipo, url: d.tipo === 'texto' ? d.url.replace('{texto}', encodeURIComponent(t)) : d.url };
    });
  }

  /* panorama-<etapa>.png no formato post (nome antigo); -retrato e -stories nos outros. */
  function nomeArquivo(panorama, formato) {
    var base = String(panorama.etapaId).replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
    var sufixo = formato === 'retrato' || formato === 'stories' ? '-' + formato : '';
    return 'panorama-' + base + sufixo + '.png';
  }

  function abrirNovaAba(win, url) {
    var w = win.open(url, '_blank', 'noopener');
    return !!w || w === null;
  }

  /* Copia com a API moderna; se não houver, seleciona num campo para a pessoa copiar (Ctrl+C). */
  function copiar(win, texto, doc) {
    var nav = win.navigator;
    if (nav && nav.clipboard && nav.clipboard.writeText) {
      return nav.clipboard.writeText(texto).then(function () { return 'copiado'; }, function () { return selecionar(doc, texto); });
    }
    return Promise.resolve(selecionar(doc, texto));
  }

  function selecionar(doc, texto) {
    var campo = doc.createElement('textarea');
    campo.value = texto;
    campo.setAttribute('readonly', '');
    campo.setAttribute('aria-label', 'Texto para copiar');
    doc.body.appendChild(campo);
    if (campo.select) { campo.select(); }
    var ok = false;
    try { ok = !!(doc.execCommand && doc.execCommand('copy')); } catch (e) { ok = false; }
    if (ok) { doc.body.removeChild(campo); return 'copiado'; }
    return 'selecionado';
  }

  function baixar(doc, dataUrl, nome) {
    var a = doc.createElement('a');
    a.setAttribute('href', dataUrl);
    a.setAttribute('download', nome);
    doc.body.appendChild(a);
    a.click();
    doc.body.removeChild(a);
    return nome;
  }

  /* Atalho opcional do navegador; devolve false quando não há suporte. */
  function compartilharNativo(win, texto) {
    var nav = win.navigator;
    if (!nav || typeof nav.share !== 'function') { return Promise.resolve(false); }
    return nav.share({ title: 'Treinamento de System Design', text: texto }).then(function () { return true; }, function () { return false; });
  }

  return { links: links, nomeArquivo: nomeArquivo, abrirNovaAba: abrirNovaAba, copiar: copiar, baixar: baixar,
    compartilharNativo: compartilharNativo };
});
