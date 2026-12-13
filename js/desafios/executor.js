/* SD.desafios.executor: roda um desafio no motor do simulador com os padrões escolhidos. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../simulador/engine.js'), require('../simulador/padroes.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.executor = factory(root.SD.simulador.engine, root.SD.simulador.padroes);
  }
})(typeof self !== 'undefined' ? self : this, function (engine, padroes) {
  'use strict';

  var SEMENTE_PADRAO = 2026;

  function validar(desafio, escolha) {
    var conhecidos = padroes.PADROES.map(function (p) { return p.id; });
    escolha.forEach(function (id) {
      if (conhecidos.indexOf(id) < 0) { throw new RangeError('desafios: padrão desconhecido "' + id + '"'); }
      if (desafio.proibidos.indexOf(id) >= 0) { throw new RangeError('desafios: padrão proibido neste desafio "' + id + '"'); }
    });
  }

  function executar(desafio, escolha, semente) {
    validar(desafio, escolha);
    var motor = engine.criar({ cenario: desafio.motor, padroes: escolha, fracaoLeitura: desafio.fracaoLeitura,
      semente: semente === undefined ? SEMENTE_PADRAO : semente });
    motor.avancar(motor.cenario.duracao);
    var resumo = motor.resumo();
    return { resumo: resumo, disponibilidade: resumo.chegadas > 0 ? resumo.atendidas / resumo.chegadas : 1,
      custo: resumo.custoMedio, p95: resumo.p95, padroes: motor.config.ids };
  }

  return { executar: executar, SEMENTE_PADRAO: SEMENTE_PADRAO };
});
