/* SD.progresso.panorama: panorama de desempenho de uma avaliação (o que foi cobrado, nota, o que melhorar e estudar).
 * Lógica pura: sem DOM, sem armazenamento. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.panorama = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var FORTE = 80;
  var FRACO = 70;
  var AUTOR = 'Rômulo Penha';
  var SECOES = { 'o-que-e': 'O que é', 'situacao-ideal': 'Quando usar', pros: 'Vantagens', contras: 'Desvantagens',
    'trade-off': 'Trade-off', exemplos: 'Exemplos', aprofundamento: 'Aprofundamento', erros: 'Erros comuns',
    analogia: 'Analogia', conceitos: 'Conceitos', ideias: 'Ideias-chave', caso: 'Estudo de caso' };

  function minuscula(t) { return t.charAt(0).toLowerCase() + t.slice(1); }

  /* "o teste do módulo X", "a prova dos 3 módulos", "o curso completo": cabe depois de "Concluí". */
  function rotulo(etapa, tituloDe) {
    if (etapa.tipo === 'modulo') { return 'o teste do módulo ' + tituloDe(etapa.modulos[0]); }
    if (etapa.tipo === 'final') { return 'o curso completo (prova final)'; }
    return 'a ' + minuscula(etapa.titulo);
  }

  function texto(rotuloEtapa, nota) {
    return 'Concluí ' + rotuloEtapa + ' do Treinamento de System Design com nota ' + nota + '%. Desenvolvido por: ' + AUTOR + '.';
  }

  /* entrada: {etapa, prova (itens com modulo/secao/correta), respostas, nota, minimo, tituloDe, nivelDe}. */
  function gerar(entrada) {
    var prova = entrada.prova;
    var porModulo = {};
    var ordem = [];
    var faltou = {};
    var acertos = 0;
    prova.forEach(function (q, i) {
      if (!porModulo[q.modulo]) { porModulo[q.modulo] = { acertos: 0, total: 0 }; ordem.push(q.modulo); }
      var m = porModulo[q.modulo];
      m.total += 1;
      if (entrada.respostas[i] === q.correta) { m.acertos += 1; acertos += 1; return; }
      faltou[q.modulo + '#' + q.secao] = { modulo: q.modulo, secao: q.secao };
    });
    var cobriu = entrada.etapa.modulos.filter(function (m) { return porModulo[m]; }).map(function (m) {
      var d = porModulo[m];
      return { modulo: m, titulo: entrada.tituloDe(m), acertos: d.acertos, total: d.total, percentual: Math.round(100 * d.acertos / d.total) };
    });
    var aprovado = entrada.nota >= entrada.minimo;
    var r = rotulo(entrada.etapa, entrada.tituloDe);
    return {
      etapaId: entrada.etapa.id, tipo: entrada.etapa.tipo,
      titulo: entrada.etapa.tipo === 'modulo' ? entrada.etapa.titulo + ': ' + entrada.tituloDe(entrada.etapa.modulos[0]) : entrada.etapa.titulo,
      rotulo: r, nota: entrada.nota, aprovado: aprovado, acertos: acertos, total: prova.length, cobriu: cobriu,
      fortes: cobriu.filter(function (c) { return c.percentual >= FORTE; }).map(function (c) { return c.titulo; }),
      melhorar: cobriu.filter(function (c) { return c.percentual < FRACO; }).map(function (c) { return { modulo: c.modulo, titulo: c.titulo, percentual: c.percentual }; }),
      estudar: Object.keys(faltou).map(function (k) {
        var f = faltou[k];
        return { titulo: entrada.tituloDe(f.modulo) + ' · ' + (SECOES[f.secao] || f.secao),
          link: 'nivel.html?n=' + entrada.nivelDe(f.modulo) + '#' + f.modulo + '-' + f.secao };
      }),
      texto: aprovado ? texto(r, entrada.nota) : null
    };
  }

  return { gerar: gerar, rotulo: rotulo, texto: texto, AUTOR: AUTOR, FORTE: FORTE, FRACO: FRACO, SECOES: SECOES };
});
