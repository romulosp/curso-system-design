/* Definição do laboratório Circuit breaker. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica['circuit-breaker']));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  return {
    id: 'circuit-breaker', titulo: 'Laboratório: Circuit breaker',
    objetivo: 'Ver os estados fechado, aberto e meio-aberto durante uma queda e ajustar limiar, tempo aberto e retry com backoff.',
    passos: [
      'Execute com os valores padrão e leia a linha do tempo: fechado, aberto, meio-aberto e fechado de novo.',
      'Aumente o limiar: o breaker demora mais a abrir e mais chamadas reais falham.',
      'Aumente o tempo aberto: menos chamadas à dependência quebrada, mas a recuperação é percebida mais tarde.',
      'Veja a lista de esperas do retry: cresce de forma exponencial, com teto e jitter.'
    ],
    controles: [
      { id: 'limiar', rotulo: 'Limiar (falhas seguidas para abrir)', tipo: 'numero', min: 1, max: 50, padrao: 5 },
      { id: 'tempoAberto', rotulo: 'Tempo aberto antes de testar (ticks)', tipo: 'numero', min: 1, max: 200, padrao: 20 },
      { id: 'passos', rotulo: 'Duração do teste (ticks)', tipo: 'numero', min: 20, max: 1000, padrao: 200 },
      { id: 'quedaDe', rotulo: 'A dependência cai no tick', tipo: 'numero', min: 0, max: 1000, padrao: 50 },
      { id: 'quedaAte', rotulo: 'e volta no tick', tipo: 'numero', min: 0, max: 1000, padrao: 120 },
      { id: 'tentativas', rotulo: 'Tentativas do retry', tipo: 'numero', min: 1, max: 12, padrao: 6 },
      { id: 'base', rotulo: 'Espera inicial do retry (ms)', tipo: 'numero', min: 1, max: 5000, padrao: 100 },
      { id: 'teto', rotulo: 'Teto da espera (ms)', tipo: 'numero', min: 1, max: 60000, padrao: 5000 },
      { id: 'jitter', rotulo: 'Jitter (0 a 1)', tipo: 'numero', min: 0, max: 1, passo: 0.1, padrao: 0.2 },
      { id: 'semente', rotulo: 'Semente', tipo: 'numero', min: 0, max: 99999, padrao: 2026 }
    ],
    executar: function (v) {
      var r = logica.simular(v);
      var e = logica.esperas({ tentativas: v.tentativas, base: v.base, fator: 2, teto: v.teto, jitter: v.jitter, semente: v.semente });
      var linhas = [['Chamadas com sucesso', r.sucessos], ['Falhas reais (chamaram a dependência)', r.falhasReais], ['Rejeitadas rápido (breaker aberto)', r.rejeitadas]];
      r.transicoes.forEach(function (x) { linhas.push(['Tick ' + x.t, 'estado ' + x.estado]); });
      linhas.push(['Esperas do retry (ms)', e.join(', ')]);
      return { colunas: ['Medida', 'Valor'], linhas: linhas,
        resumo: 'Sem o breaker, as ' + (r.rejeitadas + r.falhasReais) + ' chamadas durante a queda e a recuperação bateriam na dependência quebrada; com ele, só ' +
          r.falhasReais + ' tentaram e ' + r.rejeitadas + ' falharam rápido.' };
    },
    pergunta: {
      enunciado: 'O que acontece no estado meio-aberto?',
      alternativas: ['Uma chamada de teste passa: se der certo o breaker fecha; se falhar, reabre.', 'Todas as chamadas passam sem controle.', 'Todas as chamadas são rejeitadas para sempre.'],
      correta: 0,
      explicacao: 'O meio-aberto sonda a dependência com poucas chamadas. Sucesso volta ao normal (fechado); falha reabre e espera de novo.'
    }
  };
});
