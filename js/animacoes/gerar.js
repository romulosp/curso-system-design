/* SD.animacoes.gerar: roteiros feitos a partir do próprio conteúdo, sem escrita à mão.
 * capacidade(item): o "Cálculo de capacidade" linha a linha; falhas(item): cada falha seguida da sua mitigação. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.SD.animacoes.gerar = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function capacidade(item) {
    var cap = item.aprofundamento.capacidade;
    var linhas = ['Problema: ' + cap.enunciado].concat(
      cap.passos.map(function (p) { return p.objetivo + ': ' + p.conta; }), ['Resultado: ' + cap.resultado]);
    return {
      id: item.id + '/capacidade', tipo: 'calculo', titulo: 'A conta, passo a passo', linhas: linhas,
      passos: linhas.map(function (t, i) { return { legenda: t, ate: i }; })
    };
  }

  function falhas(item) {
    var pares = item.aprofundamento.modosDeFalha;
    var passos = [];
    pares.forEach(function (m, i) {
      passos.push({ legenda: 'Falha: ' + m.falha, par: i, estado: 'falha' });
      passos.push({ legenda: 'Mitigação: ' + m.mitigacao, par: i, estado: 'mitigacao' });
    });
    return { id: item.id + '/falhas', tipo: 'falhas', titulo: 'Cada falha e como evitá-la', pares: pares, passos: passos };
  }

  return { capacidade: capacidade, falhas: falhas };
});
