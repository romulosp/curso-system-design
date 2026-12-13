/* Definição do laboratório Rate limiter. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica['rate-limiter']));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  var NOMES = { 'token-bucket': 'Token bucket', 'janela-fixa': 'Janela fixa', 'janela-deslizante': 'Janela deslizante' };

  return {
    id: 'rate-limiter', titulo: 'Laboratório: Rate limiter',
    objetivo: 'Comparar token bucket, janela fixa e janela deslizante com o mesmo tráfego, incluindo a rajada na fronteira da janela.',
    passos: [
      'Execute com chegadas uniformes: os três algoritmos aceitam quase o mesmo.',
      'Troque para "Rajada": o token bucket aceita até a capacidade de uma vez, depois só a reposição.',
      'Troque para "Fronteira da janela": a janela fixa deixa passar o dobro do limite em instantes seguidos; a deslizante não.',
      'Aumente a capacidade do bucket e veja a rajada permitida crescer.'
    ],
    controles: [
      { id: 'padrao', rotulo: 'Padrão de chegada', tipo: 'opcoes', padrao: 'uniforme', opcoes: [
        { valor: 'uniforme', rotulo: 'Uniforme' }, { valor: 'rajada', rotulo: 'Rajada' }, { valor: 'fronteira', rotulo: 'Fronteira da janela' }] },
      { id: 'limite', rotulo: 'Limite por janela (requisições)', tipo: 'numero', min: 1, max: 1000, padrao: 100 },
      { id: 'janela', rotulo: 'Tamanho da janela (s)', tipo: 'numero', min: 1, max: 60, padrao: 10 },
      { id: 'capacidade', rotulo: 'Capacidade do bucket (rajada)', tipo: 'numero', min: 1, max: 1000, padrao: 100 },
      { id: 'total', rotulo: 'Requisições recebidas', tipo: 'numero', min: 10, max: 5000, padrao: 400 },
      { id: 'semente', rotulo: 'Semente', tipo: 'numero', min: 0, max: 99999, padrao: 2026 }
    ],
    executar: function (v) {
      var instantes = logica.chegadas({ padrao: v.padrao, total: v.total, janela: v.janela, duracao: v.janela * 3, semente: v.semente });
      var taxa = v.limite / v.janela;
      var cfgs = { 'token-bucket': { capacidade: v.capacidade, taxa: taxa, janela: v.janela }, 'janela-fixa': { limite: v.limite, janela: v.janela },
        'janela-deslizante': { limite: v.limite, janela: v.janela } };
      var linhas = logica.ALGORITMOS.map(function (a) {
        var r = logica.simular(a, cfgs[a], instantes);
        return [NOMES[a], r.permitidas.length, r.negadas, r.maxNaJanela];
      });
      var fixa = linhas[1][3];
      return { colunas: ['Algoritmo', 'Permitidas', 'Negadas', 'Máximo aceito em qualquer janela'], linhas: linhas,
        resumo: fixa > v.limite ? 'A janela fixa aceitou ' + fixa + ' requisições em uma única janela deslizante, acima do limite de ' + v.limite + ': é a rajada na fronteira.' :
          'Nenhum algoritmo passou do limite de ' + v.limite + ' por janela neste tráfego (o bucket pode chegar a ' + v.capacidade + ' de uma vez).' };
    },
    pergunta: {
      enunciado: 'Qual problema a janela fixa tem que a janela deslizante não tem?',
      alternativas: ['Aceitar até o dobro do limite perto da virada de janela.', 'Nunca aceitar requisições.', 'Guardar o estado de cada usuário em disco.'],
      correta: 0,
      explicacao: 'Na janela fixa o contador zera na virada: o limite inteiro pode ser usado no fim de uma janela e de novo no começo da próxima. A deslizante conta os últimos N segundos.'
    }
  };
});
