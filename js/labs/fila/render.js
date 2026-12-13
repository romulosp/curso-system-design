/* Definição do laboratório Fila. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica.fila));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  return {
    id: 'fila', titulo: 'Laboratório: Fila de mensagens',
    objetivo: 'Mexer em produtores, consumidores, falhas, tentativas e entrega duplicada, e ver a DLQ e a idempotência em ação.',
    passos: [
      'Execute com 1 consumidor e depois com 4: o tempo total (ticks) cai.',
      'Suba a taxa de falha para 40% e veja as tentativas extras; com poucas tentativas, mensagens vão para a DLQ.',
      'Defina falha de 100%: toda mensagem acaba na DLQ depois de esgotar as tentativas.',
      'Suba a entrega duplicada e compare idempotência desligada e ligada: os efeitos duplicados somem.'
    ],
    controles: [
      { id: 'mensagens', rotulo: 'Mensagens a processar', tipo: 'numero', min: 1, max: 5000, padrao: 500 },
      { id: 'produtores', rotulo: 'Produtores (mensagens por tick)', tipo: 'numero', min: 1, max: 100, padrao: 5 },
      { id: 'consumidores', rotulo: 'Consumidores', tipo: 'numero', min: 1, max: 100, padrao: 2 },
      { id: 'taxaFalha', rotulo: 'Taxa de falha ao processar (0 a 1)', tipo: 'numero', min: 0, max: 1, passo: 0.05, padrao: 0.2 },
      { id: 'maxTentativas', rotulo: 'Máximo de tentativas antes da DLQ', tipo: 'numero', min: 1, max: 10, padrao: 3 },
      { id: 'taxaDuplicada', rotulo: 'Entrega duplicada (0 a 1)', tipo: 'numero', min: 0, max: 1, passo: 0.05, padrao: 0.2 },
      { id: 'idempotente', rotulo: 'Consumidor idempotente', tipo: 'opcoes', padrao: 'nao', opcoes: [{ valor: 'nao', rotulo: 'Desligado' }, { valor: 'sim', rotulo: 'Ligado' }] },
      { id: 'semente', rotulo: 'Semente', tipo: 'numero', min: 0, max: 99999, padrao: 2026 }
    ],
    executar: function (v) {
      var r = logica.simular({ mensagens: v.mensagens, produtores: v.produtores, consumidores: v.consumidores, taxaFalha: v.taxaFalha,
        maxTentativas: v.maxTentativas, taxaDuplicada: v.taxaDuplicada, idempotente: v.idempotente === 'sim', semente: v.semente });
      return { colunas: ['Medida', 'Valor'], linhas: [
        ['Mensagens', r.mensagens], ['Concluídas', r.concluidas], ['Na DLQ (mensagens mortas)', r.dlq], ['Tentativas de processamento', r.tentativas],
        ['Entregas duplicadas', r.entregasDuplicadas], ['Efeitos duplicados (ex.: cobrança em dobro)', r.efeitosDuplicados], ['Tempo total (ticks)', r.ticks]],
        resumo: r.concluidas + ' concluídas e ' + r.dlq + ' na DLQ de ' + r.mensagens + ' mensagens, em ' + r.ticks + ' ticks. ' +
          (r.efeitosDuplicados ? r.efeitosDuplicados + ' efeitos duplicados: ligue a idempotência.' : 'Nenhum efeito duplicado.') };
    },
    pergunta: {
      enunciado: 'Por que o consumidor precisa ser idempotente quando a fila entrega "pelo menos uma vez"?',
      alternativas: ['Porque a mesma mensagem pode chegar duas vezes e o efeito não pode se repetir.', 'Porque a fila apaga as mensagens sozinha.', 'Porque o produtor envia mensagens fora de ordem.'],
      correta: 0,
      explicacao: 'Com entrega at-least-once, duplicatas acontecem. Guardar o ID já processado (chave de idempotência) faz a segunda entrega não repetir o efeito.'
    }
  };
});
