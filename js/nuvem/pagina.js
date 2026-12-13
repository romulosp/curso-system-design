/* SD.nuvem.pagina: painel "Sincronizar com o Google" da página Progresso. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.nuvem = root.SD.nuvem || {};
    root.SD.nuvem.pagina = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHAVE_COPIA = 'sd.nuvem.copia';
  var CHAVE_RECADO = 'sd.nuvem.recado';
  var ARQUIVO_COPIA = 'progresso-antes-do-login.json';

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var dom = SD.core.dom;
    var alvo = doc.getElementById('nuvem');
    if (!alvo) { return null; }
    var servico = SD.nuvem.servico;
    var situacao = SD.nuvem.config.disponivel(win.location);
    var recado = dom.el('p', { id: 'estado-nuvem', role: 'status', 'aria-live': 'polite' }, '', doc);
    if (!situacao.ok && situacao.motivo === 'arquivo') {
      secao([dom.el('p', {}, 'O login com o Google funciona na versão publicada na internet. ' +
        'Aberto direto do computador, use o backup acima para levar o progresso.', doc)]);
      return null;
    }
    if (!situacao.ok || !servico) { return null; }
    var conta = servico.conta;

    function secao(filhos) {
      dom.clear(alvo);
      alvo.appendChild(dom.el('section', { class: 'bloco-progresso', 'aria-labelledby': 'sec-nuvem' },
        [dom.el('h2', { id: 'sec-nuvem' }, 'Sincronizar com o Google', doc)].concat(filhos), doc));
    }

    function botao(id, rotulo, acao) {
      var b = dom.el('button', { type: 'button', class: 'botao', id: id }, rotulo, doc);
      b.addEventListener('click', acao);
      return b;
    }

    function dizer(texto) { recado.textContent = texto; }
    function falhou(erro) {
      if (erro.codigo === 'expirado') { conta.esquecer(); desenhar(); }
      dizer('✖ ' + erro.message);
    }

    /* Recarrega para a página mostrar o progresso que chegou. */
    function concluir(r) {
      var texto = '✔ Progresso sincronizado.';
      var aviso = doc.getElementById('aviso-nuvem');
      if (aviso && aviso.parentNode) { aviso.parentNode.removeChild(aviso); }
      if (r && r.mudou) {
        try { win.sessionStorage.setItem(CHAVE_RECADO, texto); } catch (e) { /* segue sem o recado */ }
        win.location.reload();
        return;
      }
      desenhar();
      dizer(texto);
    }

    function guardarCopia() {
      try { win.localStorage.setItem(CHAVE_COPIA, SD.progresso.backup.exportar(SD.core.store, new Date().toISOString())); } catch (e) { /* sem cópia */ }
    }

    function copia() {
      try { return win.localStorage.getItem(CHAVE_COPIA); } catch (e) { return null; }
    }

    function entrar() {
      var antes = conta.estado();
      dizer('Abrindo o Google…');
      return conta.entrar(!antes.conectado).then(function () {
        return servico.drive.conta().then(function (quem) {
          var outra = antes.conta && antes.conta !== quem.id;
          if (outra && !win.confirm('Esta conta do Google é diferente da usada antes neste navegador. ' +
            'Juntar o progresso deste navegador com o dela?')) {
            conta.esquecer();
            dizer('Login cancelado. Nada foi alterado.');
            return null;
          }
          if (antes.conta !== quem.id) {
            guardarCopia();
            conta.salvar({ base: null, ultima: null });
          }
          conta.salvar({ conectado: true, conta: quem.id, nome: quem.nome });
          return servico.sinc.agora().then(concluir);
        });
      }).catch(falhou);
    }

    function agora() {
      dizer('Sincronizando…');
      return servico.sinc.agora().then(concluir).catch(falhou);
    }

    function sair(texto) {
      conta.esquecer();
      conta.salvar({ conectado: false });
      desenhar();
      dizer(texto);
    }

    function desconectarEApagar() {
      if (!win.confirm('Apagar o progresso deste navegador? O que está no seu Google Drive continua lá.')) { return; }
      SD.core.store.clear();
      conta.esquecer();
      conta.limpar();
      try { win.localStorage.removeItem(CHAVE_COPIA); win.sessionStorage.setItem(CHAVE_RECADO, '✔ Desconectado e progresso apagado deste navegador.'); } catch (e) { /* nada */ }
      win.location.reload();
    }

    function apagarNuvem() {
      if (!win.confirm('Apagar o arquivo de progresso do seu Google Drive e desconectar? O progresso deste navegador continua.')) { return null; }
      dizer('Apagando…');
      return servico.drive.apagar().then(function () {
        conta.salvar({ base: null, ultima: null });
        sair('✔ Arquivo apagado do Google Drive. Este navegador foi desconectado.');
      }).catch(falhou);
    }

    function baixarCopia() {
      SD.progresso.compartilhar.baixar(doc, 'data:application/json;charset=utf-8,' + encodeURIComponent(copia()), ARQUIVO_COPIA);
    }

    function desenhar() {
      var e = conta.estado();
      var filhos = [];
      var privacidade = dom.el('p', { class: 'dica' }, [dom.el('a', { href: 'privacidade.html' }, 'O que é guardado e como apagar', doc)], doc);
      if (!e.conectado) {
        filhos.push(dom.el('p', {}, 'Opcional. O progresso é guardado numa pasta oculta do seu Google Drive, ' +
          'que só este curso usa, para continuar em outro computador.', doc), botao('btn-nuvem-entrar', 'Entrar com Google', entrar));
      } else {
        filhos.push(dom.el('p', {}, 'Conectado como ' + (e.nome || 'sua conta Google') + '.', doc));
        if (e.ultima) { filhos.push(dom.el('p', { class: 'dica' }, 'Última sincronização: ' + new Date(e.ultima).toLocaleString('pt-BR'), doc)); }
        if (conta.acesso()) {
          filhos.push(botao('btn-nuvem-agora', 'Sincronizar agora', agora), botao('btn-nuvem-apagar', 'Apagar da nuvem', apagarNuvem));
        } else {
          filhos.push(botao('btn-nuvem-entrar', 'Reconectar', entrar));
        }
        filhos.push(botao('btn-nuvem-sair', 'Desconectar', function () { sair('✔ Desconectado. O progresso continua neste navegador.'); }),
          botao('btn-nuvem-limpar', 'Desconectar e apagar deste navegador', desconectarEApagar));
      }
      if (copia()) { filhos.push(botao('btn-nuvem-copia', 'Baixar o progresso de antes do login', baixarCopia)); }
      filhos.push(privacidade, recado);
      secao(filhos);
    }

    desenhar();
    try {
      var guardado = win.sessionStorage.getItem(CHAVE_RECADO);
      if (guardado) { dizer(guardado); win.sessionStorage.removeItem(CHAVE_RECADO); }
    } catch (e) { /* sem recado */ }
    /* A biblioteca carregada antes do clique evita que o navegador bloqueie a janela de login. */
    if (conta.estado().conectado && !conta.acesso()) { conta.carregarBiblioteca().catch(falhou); }
    if (servico.pronto) { servico.pronto.then(function (r) { if (r) { desenhar(); } }); }
    return { desenhar: desenhar, entrar: entrar, agora: agora, apagarNuvem: apagarNuvem, desconectarEApagar: desconectarEApagar };
  }

  return { iniciar: iniciar, CHAVE_COPIA: CHAVE_COPIA, CHAVE_RECADO: CHAVE_RECADO };
});
