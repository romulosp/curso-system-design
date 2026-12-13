/* SD.desafios.avaliador: pontua disponibilidade, latência p95 e custo, com pesos por desafio. Lógica pura. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.avaliador = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TETO_ESTOURO = 89;
  var APROVACAO = 70;
  var PISO_DISPONIBILIDADE = 0.5;

  function limitar(x) { return Math.min(1, Math.max(0, x)); }

  function notaDisponibilidade(disp, meta) { return limitar((disp - PISO_DISPONIBILIDADE) / (meta - PISO_DISPONIBILIDADE)); }

  function notaLatencia(p95, meta) {
    if (p95 <= meta) { return 1; }
    return limitar(1 - (p95 - meta) / (3 * meta));
  }

  function notaCusto(custo, orcamento) {
    if (custo <= orcamento) { return 1; }
    return limitar(1 - 2 * (custo / orcamento - 1));
  }

  /* resultado: {disponibilidade, p95, custo}. */
  function pontuar(resultado, desafio) {
    var itens = [
      { id: 'disponibilidade', rotulo: 'Disponibilidade', valor: resultado.disponibilidade, meta: desafio.metas.disponibilidade,
        nota: notaDisponibilidade(resultado.disponibilidade, desafio.metas.disponibilidade), peso: desafio.pesos.disponibilidade },
      { id: 'latencia', rotulo: 'Latência p95', valor: resultado.p95, meta: desafio.metas.p95,
        nota: notaLatencia(resultado.p95, desafio.metas.p95), peso: desafio.pesos.latencia },
      { id: 'custo', rotulo: 'Custo médio por hora', valor: resultado.custo, meta: desafio.orcamento,
        nota: notaCusto(resultado.custo, desafio.orcamento), peso: desafio.pesos.custo }
    ];
    var soma = itens.reduce(function (n, i) { return n + i.peso * i.nota; }, 0);
    var estourou = resultado.custo > desafio.orcamento;
    var pontuacao = Math.round(100 * soma);
    if (estourou) { pontuacao = Math.min(pontuacao, TETO_ESTOURO); }
    return { pontuacao: pontuacao, itens: itens, estourou: estourou, teto: estourou ? TETO_ESTOURO : 100, aprovado: pontuacao >= APROVACAO };
  }

  return { pontuar: pontuar, TETO_ESTOURO: TETO_ESTOURO, APROVACAO: APROVACAO, notaDisponibilidade: notaDisponibilidade,
    notaLatencia: notaLatencia, notaCusto: notaCusto };
});
