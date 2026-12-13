/* SD.tour.pagina: liga o tour em cada tela. Mostra o convite na primeira visita à trilha e o passo pedido no
 * endereço. O tour só aponta: quem entra, exporta ou apaga é sempre o aluno. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.tour = root.SD.tour || {};
    root.SD.tour.pagina = api;
    api.agendar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    if (!doc.body || !SD.core.store) { return null; }
    var motor = SD.tour.motor;
    var render = SD.tour.render;
    var store = SD.core.store;
    var pagina = SD.app.navegacao.paginaDe(win.location.pathname);

    function comNuvem() {
      return !!(SD.nuvem && SD.nuvem.config && SD.nuvem.config.disponivel(win.location).ok);
    }

    /* Guarda o passo no endereço sem recarregar, para F5 continuar do mesmo ponto. */
    function anotar(consulta) {
      try { win.history.replaceState(null, '', win.location.pathname + consulta + (win.location.hash || '')); } catch (e) { /* segue */ }
    }

    function encerrar() {
      motor.marcarVisto(store);
      render.fechar(doc);
      anotar(motor.semTour(win.location.search));
    }

    /* Botão na mesma tela; link quando o passo mora em outra. */
    function ir(destino, salvar, rotulo, id, principal) {
      var outra = SD.tour.passos.LISTA[destino - 1].pagina !== pagina;
      return { rotulo: rotulo, id: id, principal: principal, href: outra ? motor.endereco(destino, salvar) : null,
        aoClicar: function () {
          motor.marcarVisto(store);
          if (!outra) { mostrar(destino, salvar); }
        } };
    }

    function mostrar(n, salvar) {
      var p = motor.passo(n, salvar, comNuvem());
      var acoes = [];
      if (p.anterior !== null) { acoes.push(ir(p.anterior, salvar, 'Voltar', 'tour-voltar')); }
      if (p.proximo !== null) {
        acoes.push(ir(p.proximo, salvar, 'Próximo', 'tour-proximo', true));
        acoes.push({ rotulo: 'Pular o tour', id: 'tour-pular', aoClicar: encerrar });
      } else {
        acoes.push({ rotulo: 'Concluir', id: 'tour-concluir', principal: true, aoClicar: encerrar });
      }
      var resto = motor.semTour(win.location.search);
      anotar(resto + (resto ? '&' : '?') + 'tour=' + n + (salvar ? '&so=salvar' : ''));
      render.cartao(doc, { titulo: p.titulo, texto: p.texto, contador: 'Passo ' + p.posicao + ' de ' + p.total, acoes: acoes });
      render.destacar(doc, p.alvo, p.secao);
    }

    function convidar() {
      var atalho = SD.tour.passos.SALVAR.primeiro;
      render.cartao(doc, { titulo: 'Quer conhecer o curso em 3 minutos?',
        texto: 'O tour mostra cada tela e como salvar seu progresso no Google ou em um arquivo.',
        acoes: [ir(1, false, 'Começar', 'tour-comecar', true), ir(atalho, true, 'Só quero saber como salvar', 'tour-salvar'),
          { rotulo: 'Agora não', id: 'tour-nao', aoClicar: encerrar }] });
    }

    if (doc.addEventListener) {
      doc.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && doc.getElementById(render.ID) && doc.getElementById(render.ID).parentNode) { encerrar(); }
      });
    }

    var pedido = motor.ler(win.location.search);
    if (pedido && SD.tour.passos.LISTA[pedido.n - 1].pagina === pagina) {
      motor.marcarVisto(store);
      mostrar(pedido.n, pedido.salvar);
    } else if (pagina === 'index.html' && !motor.visto(store)) {
      convidar();
    }
    return { mostrar: mostrar, convidar: convidar, encerrar: encerrar };
  }

  /* Espera os scripts da página montarem a tela antes de destacar qualquer item. */
  function agendar(win) {
    var doc = win.document;
    if (doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', function () { iniciar(win); });
      return null;
    }
    return iniciar(win);
  }

  return { iniciar: iniciar, agendar: agendar };
});
