/* Definição do laboratório Sharding. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica.sharding));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  var pct = function (x) { return (100 * x).toFixed(1).replace('.', ',') + '%'; };

  return {
    id: 'sharding', titulo: 'Laboratório: Sharding',
    objetivo: 'Comparar hash simples e consistent hashing ao adicionar um shard e observar o efeito de uma hot key.',
    passos: [
      'Execute com 4 shards: veja a fração de chaves que muda de lugar ao ir para 5 shards em cada estratégia.',
      'Aumente os nós virtuais: o consistent hashing equilibra melhor a carga entre os shards.',
      'Suba o percentual da hot key para 30%: um shard recebe muito mais que os outros.',
      'Ligue o salting da hot key e veja a carga se espalhar.'
    ],
    controles: [
      { id: 'shards', rotulo: 'Shards atuais', tipo: 'numero', min: 2, max: 32, padrao: 4 },
      { id: 'virtuais', rotulo: 'Nós virtuais por shard (consistent hashing)', tipo: 'numero', min: 1, max: 500, padrao: 100 },
      { id: 'chaves', rotulo: 'Chaves armazenadas', tipo: 'numero', min: 1000, max: 50000, padrao: 20000 },
      { id: 'requisicoes', rotulo: 'Requisições para medir a carga', tipo: 'numero', min: 1000, max: 100000, padrao: 20000 },
      { id: 'hotPct', rotulo: 'Parte do tráfego em uma só chave (hot key, %)', tipo: 'numero', min: 0, max: 100, padrao: 0 },
      { id: 'salting', rotulo: 'Salting da hot key', tipo: 'opcoes', padrao: 'nao', opcoes: [{ valor: 'nao', rotulo: 'Desligado' }, { valor: 'sim', rotulo: 'Ligado' }] },
      { id: 'semente', rotulo: 'Semente', tipo: 'numero', min: 0, max: 99999, padrao: 2026 }
    ],
    executar: function (v) {
      var linhas = [['simples', 'Hash simples (chave mod N)'], ['consistente', 'Consistent hashing']].map(function (e) {
        var movida = logica.fracaoMovida(e[0], v.shards, v.chaves, v.virtuais);
        var c = logica.cargaPorShard({ estrategia: e[0], shards: v.shards, virtuais: v.virtuais, requisicoes: v.requisicoes,
          hotPct: v.hotPct, salting: v.salting === 'sim', semente: v.semente });
        return [e[1], pct(movida), pct(c.parteMaxima), c.contagem.join(' / ')];
      });
      return { colunas: ['Estratégia', 'Chaves que mudam ao adicionar 1 shard', 'Maior parte da carga em um shard', 'Requisições por shard'], linhas: linhas,
        resumo: 'Ao ir de ' + v.shards + ' para ' + (v.shards + 1) + ' shards, o ideal é mover cerca de ' + pct(1 / (v.shards + 1)) +
          ' das chaves. O hash simples move ' + linhas[0][1] + '; o consistent hashing, ' + linhas[1][1] + '.' };
    },
    pergunta: {
      enunciado: 'Por que o consistent hashing é melhor que "chave mod N" ao adicionar um shard?',
      alternativas: ['Só uma fração pequena das chaves muda de lugar.', 'Ele elimina a hot key.', 'Ele dispensa o banco de dados.'],
      correta: 0,
      explicacao: 'Com chave mod N, mudar N reembaralha quase tudo. No anel, o novo shard assume só os intervalos vizinhos, cerca de 1/N das chaves.'
    }
  };
});
