/* SD.nuvem.auto: liga a sincronização em todas as páginas. Se o aluno está conectado, sincroniza ao abrir e
 * depois de cada avanço; se o acesso venceu, mostra um aviso com o caminho para reconectar. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.nuvem = root.SD.nuvem || {};
    root.SD.nuvem.auto = api;
    root.SD.nuvem.servico = api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ESPERA = 1500;

  function montar(win) {
    var SD = win.SD;
    var config = SD.nuvem.config;
    var conta = SD.nuvem.conta.create({ win: win, config: config });
    var drive = SD.nuvem.drive.create({ fetch: function (u, o) { return win.fetch(u, o); }, acesso: conta.acesso });
    var sinc = SD.nuvem.sincronizar.create({ store: SD.core.store, backup: SD.progresso.backup, mesclar: SD.nuvem.mesclar,
      drive: drive, conta: conta, sincronia: SD.core.sincronia, versao: SD.core.versao,
      certificado: SD.progresso.certificado || null });
    return { config: config, conta: conta, drive: drive, sinc: sinc };
  }

  function retirarAviso(win) {
    var antigo = win.document.getElementById('aviso-nuvem');
    if (antigo && antigo.parentNode) { antigo.parentNode.removeChild(antigo); }
  }

  /* Aviso fixo e discreto, um por vez. acao: {rotulo, href} ou {rotulo, aoClicar}. */
  function avisar(win, texto, acao) {
    var doc = win.document;
    retirarAviso(win);
    var dom = win.SD.core.dom;
    var botao = acao.href ? dom.el('a', { class: 'botao', href: acao.href }, acao.rotulo, doc) :
      dom.el('button', { type: 'button', class: 'botao' }, acao.rotulo, doc);
    if (acao.aoClicar) { botao.addEventListener('click', acao.aoClicar); }
    var no = dom.el('div', { id: 'aviso-nuvem', class: 'aviso-nuvem', role: 'status' }, [dom.el('span', {}, texto, doc), botao], doc);
    doc.body.appendChild(no);
    return no;
  }

  function iniciar(win) {
    var SD = win.SD;
    if (!SD.nuvem.config.disponivel(win.location).ok) { return null; }
    var servico = montar(win);
    var relogio = null;
    var naProgresso = /progresso\.html$/.test(String(win.location.pathname));

    function reconectar() {
      avisar(win, 'Sincronização pausada: a conexão com o Google venceu.',
        naProgresso ? { rotulo: 'Ver abaixo', href: '#nuvem' } : { rotulo: 'Reconectar', href: 'progresso.html#nuvem' });
    }

    function sincronizar() {
      if (!servico.conta.estado().conectado) { return Promise.resolve(null); }
      if (!servico.conta.acesso()) { reconectar(); return Promise.resolve(null); }
      return servico.sinc.agora().then(function (r) {
        if (r.mudou) {
          avisar(win, 'Progresso atualizado da nuvem.', { rotulo: 'Recarregar', aoClicar: function () { win.location.reload(); } });
        }
        return r;
      }, function (erro) {
        if (erro.codigo === 'expirado') { servico.conta.esquecer(); reconectar(); } else {
          avisar(win, erro.message, { rotulo: 'Ver sincronização', href: 'progresso.html#nuvem' });
        }
        return null;
      });
    }

    /* Várias gravações seguidas viram um envio só. */
    function agendar() {
      if (servico.sinc.aplicando() || !servico.conta.estado().conectado) { return; }
      if (relogio !== null) { win.clearTimeout(relogio); }
      relogio = win.setTimeout(function () { relogio = null; sincronizar(); }, ESPERA);
    }

    if (SD.core.sincronia && SD.core.sincronia.observar) { SD.core.sincronia.observar(agendar); }
    servico.sincronizar = sincronizar;
    servico.pronto = sincronizar();
    return servico;
  }

  return { iniciar: iniciar, montar: montar, avisar: avisar, retirarAviso: retirarAviso, ESPERA: ESPERA };
});
