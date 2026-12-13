/* Definição do laboratório Cache. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica.cache));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  var pct = function (x) { return (100 * x).toFixed(1).replace('.', ',') + '%'; };

  return {
    id: 'cache', titulo: 'Laboratório: Cache',
    objetivo: 'Ajustar TTL e tamanho, comparar LRU e LFU e provocar um cache stampede.',
    passos: [
      'Execute com os valores padrão e compare a taxa de acerto de LRU e LFU.',
      'Dobre a capacidade do cache: a taxa de acerto sobe, mas com ganho menor a cada dobra.',
      'Reduza o TTL para 20: os itens expiram antes de serem reutilizados e a taxa cai.',
      'Em "Requisições simultâneas", aumente o número e compare com e sem proteção contra stampede.'
    ],
    controles: [
      { id: 'capacidade', rotulo: 'Capacidade do cache (itens)', tipo: 'numero', min: 1, max: 5000, padrao: 100 },
      { id: 'ttl', rotulo: 'TTL (em requisições)', tipo: 'numero', min: 1, max: 100000, padrao: 1000 },
      { id: 'chaves', rotulo: 'Quantidade de chaves diferentes', tipo: 'numero', min: 10, max: 10000, padrao: 1000 },
      { id: 'skew', rotulo: 'Concentração nas chaves populares (0 a 2)', tipo: 'numero', min: 0, max: 2, passo: 0.1, padrao: 1 },
      { id: 'requisicoes', rotulo: 'Requisições', tipo: 'numero', min: 100, max: 50000, padrao: 10000 },
      { id: 'concorrentes', rotulo: 'Requisições simultâneas quando a chave quente expira', tipo: 'numero', min: 1, max: 10000, padrao: 500 },
      { id: 'protecao', rotulo: 'Proteção contra stampede (uma só carga)', tipo: 'opcoes', padrao: 'nao', opcoes: [{ valor: 'nao', rotulo: 'Desligada' }, { valor: 'sim', rotulo: 'Ligada' }] },
      { id: 'semente', rotulo: 'Semente', tipo: 'numero', min: 0, max: 99999, padrao: 2026 }
    ],
    executar: function (v) {
      var base = { capacidade: v.capacidade, ttl: v.ttl, chaves: v.chaves, skew: v.skew, requisicoes: v.requisicoes, semente: v.semente };
      var lru = logica.simular(Object.assign({ politica: 'lru' }, base));
      var lfu = logica.simular(Object.assign({ politica: 'lfu' }, base));
      var st = logica.stampede({ concorrentes: v.concorrentes, protecao: v.protecao === 'sim' });
      return { colunas: ['Política', 'Taxa de acerto', 'Acertos', 'Erros', 'Evicções', 'Expirados'],
        linhas: [['LRU', pct(lru.taxaAcerto), lru.acertos, lru.erros, lru.evicoes, lru.expirados],
          ['LFU', pct(lfu.taxaAcerto), lfu.acertos, lfu.erros, lfu.evicoes, lfu.expirados],
          ['Stampede: cargas no banco', '–', st.cargasNoBanco, 'esperaram: ' + st.esperaram, '–', '–']],
        resumo: (lru.taxaAcerto >= lfu.taxaAcerto ? 'LRU' : 'LFU') + ' acertou mais neste padrão de acesso. No stampede, ' + v.concorrentes +
          ' requisições simultâneas geraram ' + st.cargasNoBanco + (st.cargasNoBanco === 1 ? ' carga' : ' cargas') + ' no banco.' };
    },
    pergunta: {
      enunciado: 'O que a proteção contra stampede faz quando uma chave quente expira?',
      alternativas: ['Só uma requisição recarrega o valor; as outras esperam esse resultado.', 'Aumenta o TTL de todas as chaves.', 'Desliga o cache por alguns segundos.'],
      correta: 0,
      explicacao: 'Com single-flight, uma requisição busca no banco e as demais aguardam e reutilizam o resultado, evitando milhares de cargas iguais ao mesmo tempo.'
    }
  };
});
