/* Definição do laboratório Réplicas de leitura. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica.replicas));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  var pct = function (x) { return (100 * x).toFixed(1).replace('.', ',') + '%'; };

  return {
    id: 'replicas', titulo: 'Laboratório: Réplicas de leitura',
    objetivo: 'Aumentar o atraso de replicação e ver leituras desatualizadas; depois corrigir para o autor com leitura no primário.',
    passos: [
      'Execute com atraso de 0 ms: nenhuma leitura vem desatualizada.',
      'Suba o atraso para 500 ms e depois 2000 ms: a taxa de leituras antigas cresce.',
      'Mantenha o atraso alto e ligue "ler do primário por 2000 ms após escrever": o autor volta a ver o próprio dado.',
      'Note que outras pessoas continuam podendo ver o dado antigo: é consistência eventual.'
    ],
    controles: [
      { id: 'atrasoMs', rotulo: 'Atraso de replicação (ms)', tipo: 'numero', min: 0, max: 10000, passo: 50, padrao: 0 },
      { id: 'primarioMs', rotulo: 'Ler do primário após escrever (ms, 0 = desligado)', tipo: 'numero', min: 0, max: 10000, passo: 50, padrao: 0 },
      { id: 'usuarios', rotulo: 'Usuários', tipo: 'numero', min: 1, max: 1000, padrao: 20 },
      { id: 'escritas', rotulo: 'Escritas', tipo: 'numero', min: 0, max: 20000, padrao: 600 },
      { id: 'leituras', rotulo: 'Leituras', tipo: 'numero', min: 1, max: 50000, padrao: 6000 },
      { id: 'duracaoSeg', rotulo: 'Duração (s)', tipo: 'numero', min: 1, max: 3600, padrao: 60 },
      { id: 'semente', rotulo: 'Semente', tipo: 'numero', min: 0, max: 99999, padrao: 2026 }
    ],
    executar: function (v) {
      var r = logica.simular(v);
      return { colunas: ['Medida', 'Valor'], linhas: [
        ['Leituras', r.leituras], ['Leituras desatualizadas', r.desatualizadas], ['Taxa de leitura desatualizada', pct(r.taxa)],
        ['Leituras do próprio autor', r.doAutor], ['Do autor, desatualizadas', r.doAutorDesatualizadas], ['Lidas do primário', r.lidasDoPrimario]],
        resumo: 'Com atraso de ' + v.atrasoMs + ' ms, ' + pct(r.taxa) + ' das leituras vieram desatualizadas. O autor viu dado antigo em ' + r.doAutorDesatualizadas + ' leituras.' };
    },
    pergunta: {
      enunciado: 'Como evitar que a pessoa não veja o que acabou de escrever, sem abrir mão das réplicas?',
      alternativas: ['Ler do primário por um tempo depois da escrita (read-your-writes).', 'Escrever também nas réplicas de leitura em paralelo.', 'Desligar todas as réplicas.'],
      correta: 0,
      explicacao: 'Depois de escrever, o autor lê do primário por uma janela maior que o atraso de replicação; as demais leituras seguem nas réplicas.'
    }
  };
});
