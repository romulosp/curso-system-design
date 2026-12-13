/* SD.tour.pagina: liga o tour em cada tela. No primeiro acesso ele abre sozinho, bloqueia o resto da página e
 * continua de onde parou, até o aluno concluir ou escolher "Ver depois". Depois, só abre pelo botão.
 * O tour só aponta: quem entra, exporta ou apaga é sempre o aluno. */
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
    /* Sem armazenamento não dá para lembrar que foi feito: aí o tour não é forçado. */
    var primeiro = !motor.visto(store) && store.persistent !== false;

    function comNuvem() {
      return !!(SD.nuvem && SD.nuvem.config && SD.nuvem.config.disponivel(win.location).ok);
    }

    /* Guarda o passo no endereço sem recarregar, para F5 continuar do mesmo ponto. */
    function anotar(consulta) {
      try { win.history.replaceState(null, '', win.location.pathname + consulta + (win.location.hash || '')); } catch (e) { /* segue */ }
    }

    function encerrar() {
      primeiro = false;
      motor.marcarVisto(store);
      render.fechar(doc);
      anotar(motor.semTour(win.location.search));
    }

    /* Botão na mesma tela; link quando o passo mora em outra. */
    function ir(destino, salvar, rotulo, id, principal) {
      var outra = SD.tour.passos.LISTA[destino - 1].pagina !== pagina;
      return { rotulo: rotulo, id: id, principal: principal, href: outra ? motor.endereco(destino, salvar) : null,
        aoClicar: function () {
          if (primeiro) { motor.guardarPasso(store, destino); }
          if (!outra) { mostrar(destino, salvar); }
        } };
    }

    function depois() { return { rotulo: 'Ver depois', id: 'tour-pular', aoClicar: encerrar }; }

    function mostrar(n, salvar) {
      var p = motor.passo(n, salvar, comNuvem());
      var acoes = [];
      if (primeiro) { motor.guardarPasso(store, n); }
      if (p.anterior !== null) { acoes.push(ir(p.anterior, salvar, 'Voltar', 'tour-voltar')); }
      if (p.proximo !== null) {
        acoes.push(ir(p.proximo, salvar, 'Próximo', 'tour-proximo', true));
      } else {
        acoes.push({ rotulo: 'Concluir', id: 'tour-concluir', principal: true, aoClicar: encerrar });
      }
      if (primeiro) {
        if (p.proximo !== null) { acoes.push(depois()); }
      } else {
        if (n === 1) { acoes.push(ir(SD.tour.passos.SALVAR.primeiro, true, 'Só como salvar', 'tour-salvar')); }
        if (p.proximo !== null) { acoes.push({ rotulo: 'Sair do tour', id: 'tour-pular', aoClicar: encerrar }); }
      }
      var resto = motor.semTour(win.location.search);
      anotar(resto + (resto ? '&' : '?') + 'tour=' + n + (salvar ? '&so=salvar' : ''));
      render.cartao(doc, { titulo: p.titulo, texto: p.texto, acoes: acoes, travado: primeiro,
        contador: 'Passo ' + p.posicao + ' de ' + p.total + (primeiro ? ' · primeiro acesso' : '') });
      render.destacar(doc, p.alvo, p.secao);
    }

    /* Primeiro acesso fora da tela do passo atual: só resta continuar. */
    function chamar(n) {
      render.cartao(doc, { titulo: 'Continue o tour', travado: true,
        texto: 'Continue de onde parou, ou veja depois pelo botão "Fazer o tour".',
        acoes: [ir(n, false, 'Continuar', 'tour-continuar', true), depois()] });
    }

    if (doc.addEventListener) {
      doc.addEventListener('keydown', function (e) {
        var c = doc.getElementById(render.ID);
        if (e.key === 'Escape' && c && c.parentNode) { encerrar(); }
      });
    }

    var pedido = motor.ler(win.location.search);
    var noLugar = !!pedido && SD.tour.passos.LISTA[pedido.n - 1].pagina === pagina;
    if (primeiro) {
      var n = noLugar && !pedido.salvar ? pedido.n : motor.passoSalvo(store);
      if (SD.tour.passos.LISTA[n - 1].pagina === pagina) { mostrar(n, false); } else { chamar(n); }
    } else if (noLugar) {
      mostrar(pedido.n, pedido.salvar);
    }
    return { mostrar: mostrar, encerrar: encerrar };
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
