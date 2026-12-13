/* SD.simulador.pagina: ponto de entrada do simulador.html. Laço de animação, controles e reinício. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.simulador = root.SD.simulador || {};
    root.SD.simulador.pagina = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MAX_PASSOS_QUADRO = 2000;
  var SEMENTE_PADRAO = 2026;

  function prefereEscuro(win) {
    try {
      return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var dom = SD.core.dom;
    var S = SD.simulador;
    var tema = SD.core.tema.create({
      store: SD.core.store, events: SD.core.events, raiz: doc.documentElement, preferenciaEscura: prefereEscuro(win)
    });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc),
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'simulador.html'), tema, doc);

    var estado = { cenario: 'black-friday', padroes: [], velocidade: 10, semente: SEMENTE_PADRAO, pausado: false };
    var motor = null;
    var ultimo = null;
    var sobra = 0;
    var ui = null;

    function novoMotor() {
      motor = S.engine.criar({ cenario: estado.cenario, padroes: estado.padroes, semente: estado.semente });
      ultimo = null;
      sobra = 0;
    }

    function mostrar() {
      ui.atualizar(motor.resumo(), motor.serie);
      ui.pausado(estado.pausado, motor.terminou);
      if (motor.terminou) {
        ui.aviso('Cenário concluído: ' + S.render.pct(motor.resumo().taxaErro) + ' de erro e ' +
          S.render.pct(motor.resumo().taxaRecusa) + ' de recusa no total. Mude os padrões e reinicie para comparar.');
      }
    }

    function reiniciar() {
      novoMotor();
      ui.aviso('');
      mostrar();
    }

    var acoes = {
      aoMudarCenario: function (id) { estado.cenario = id; reiniciar(); },
      aoMudarPadroes: function (ids) { estado.padroes = ids; reiniciar(); },
      aoVelocidade: function (v) { estado.velocidade = v; ui.velocidade(v); },
      aoPausar: function () { estado.pausado = !estado.pausado; ui.pausado(estado.pausado, motor.terminou); },
      aoReiniciar: function () { reiniciar(); },
      aoSemente: function (texto) {
        var n = Number(texto);
        if (texto === '' || !Number.isInteger(n) || n < 0) {
          ui.aviso('Semente inválida: use um número inteiro de 0 para cima. Mantida a semente ' + estado.semente + '.');
          return;
        }
        estado.semente = n;
        reiniciar();
      }
    };

    ui = S.render.montar(dom.clear(dom.byId('simulador', doc)), {
      cenarios: S.cenarios.lista(), padroes: S.padroes.PADROES, estado: estado
    }, acoes, doc);
    novoMotor();
    mostrar();
    tema.observar(function () {
      ui.atualizarPaleta();
      ui.atualizar(motor.resumo(), motor.serie);
    });

    function quadro(agora) {
      if (!estado.pausado && !motor.terminou) {
        if (ultimo !== null) {
          sobra += estado.velocidade * ((agora - ultimo) / 1000) * S.engine.PASSOS_POR_SEGUNDO;
          var passos = Math.min(MAX_PASSOS_QUADRO, Math.floor(sobra));
          sobra -= Math.floor(sobra);
          for (var i = 0; i < passos && motor.passo(); i++) { /* avança */ }
          mostrar();
        }
        ultimo = agora;
      } else {
        ultimo = null;
      }
      if (win.requestAnimationFrame) { win.requestAnimationFrame(quadro); }
    }
    if (win.requestAnimationFrame) { win.requestAnimationFrame(quadro); }

    return { tema: tema, estado: estado, quadro: quadro, motor: function () { return motor; }, ui: ui, acoes: acoes };
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro, MAX_PASSOS_QUADRO: MAX_PASSOS_QUADRO };
});
