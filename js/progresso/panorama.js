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
    return 'Concluí ' + rotuloEtapa + ' do Treinamento de System Design com ' + nota + '% de aproveitamento.';
  }

  /* Pontuações são opcionais para manter chamadas com gabaritos legados por índice. */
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
      var pontuacao = entrada.pontuacoes ? entrada.pontuacoes[i] : Number(entrada.respostas[i] === q.correta);
      m.acertos += pontuacao;
      acertos += pontuacao;
      if (pontuacao < 1) { faltou[q.modulo + '#' + q.secao] = { modulo: q.modulo, secao: q.secao }; }
    });
    var cobriu = entrada.etapa.modulos.filter(function (m) { return porModulo[m]; }).map(function (m) {
      var d = porModulo[m];
      return { modulo: m, titulo: entrada.tituloDe(m), acertos: d.acertos, total: d.total, percentual: Math.round(100 * d.acertos / d.total) };
    });
    var aprovado = entrada.nota >= entrada.minimo;
    var r = rotulo(entrada.etapa, entrada.tituloDe);
    var mods = entrada.etapa.modulos || [];
    /* nivel e nomeEtapa alimentam a arte e as frases do certificado. */
    var nivel = mods.length ? Number(entrada.nivelDe(mods[0])) : null;
    if (nivel !== null && isNaN(nivel)) { nivel = null; }
    var nomeEtapa = entrada.etapa.tipo === 'modulo' ? entrada.tituloDe(mods[0]) : entrada.etapa.titulo;
    var panorama = {
      etapaId: entrada.etapa.id, tipo: entrada.etapa.tipo,
      titulo: entrada.etapa.tipo === 'modulo' ? entrada.etapa.titulo + ': ' + entrada.tituloDe(entrada.etapa.modulos[0]) : entrada.etapa.titulo,
      nomeEtapa: nomeEtapa, nivel: nivel,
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
    if (entrada.pontuacoes) {
      panorama.respostas = prova.map(function (q, i) {
        return { id: q.id, tipo: q.tipo, resposta: entrada.respostas[i], pontuacao: entrada.pontuacoes[i] };
      });
    }
    return panorama;
  }

  return { gerar: gerar, rotulo: rotulo, texto: texto, AUTOR: AUTOR, FORTE: FORTE, FRACO: FRACO, SECOES: SECOES };
});
