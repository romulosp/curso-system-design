/* Nível 3 · sharding: animações dos algoritmos e métricas (Change 17). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'sharding/';
  var shards = [n('r', 'Roteador', 14, 50), n('a', 'Shard A', 70, 18), n('b2', 'Shard B', 70, 50), n('c', 'Shard C', 70, 82)];
  return m.registrarTodos([
    { id: P + 'alg-0', tipo: 'grafico', titulo: 'Sharding por faixa', max: 100, unidade: '% da carga',
      passos: [
        { legenda: 'Usuários 1 a 1M no shard A, 1M a 2M no B, 2M em diante no C.', barras: [b('A (1–1M)', 33), b('B (1M–2M)', 33), b('C (2M+)', 33)] },
        { legenda: 'Consultas por intervalo ficam fáceis: "usuários 500 mil a 600 mil" estão todos no A.', barras: [b('A (1–1M)', 33, { destaque: true }), b('B (1M–2M)', 33), b('C (2M+)', 33)] },
        { legenda: 'Mas os usuários novos, os mais ativos, caem todos no último shard.', barras: [b('A (1–1M)', 15), b('B (1M–2M)', 20), b('C (2M+)', 65, { alerta: true })] }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'Hash simples (chave mod N)', max: 100, unidade: '% das chaves',
      passos: [
        { legenda: 'Com 3 shards, chave mod 3 espalha bem: cerca de um terço em cada.', barras: [b('A', 33), b('B', 33), b('C', 33)] },
        { legenda: 'Ao passar para 4 shards, a conta muda para chave mod 4.', barras: [b('A', 25), b('B', 25), b('C', 25), b('D', 25, { destaque: true })] },
        { legenda: 'Quase todas as chaves mudam de lugar: cerca de 3 em cada 4, ou 75% (N ÷ (N + 1), com N = 3).', barras: [b('Ficam', 25), b('Mudam', 75, { alerta: true })] }
      ] },
    { id: P + 'alg-2', titulo: 'Hash consistente: o anel', nos: [n('a', 'Shard A', 50, 12), n('b2', 'Shard B', 86, 50), n('c', 'Shard C', 50, 88),
      n('d', 'Shard D (novo)', 14, 50), n('k', 'Chave', 72, 22)],
      passos: [
        { legenda: 'Shards e chaves ficam num anel. Cada chave vai para o próximo shard no sentido horário.', ocultos: ['d'], ativos: ['k', 'b2'],
          pacotes: [{ de: 'k', para: 'b2' }] },
        { legenda: 'Entra o shard D. Ele assume só as chaves do trecho entre C e ele.', ativos: ['d'], notas: { d: '≈ 1/4 das chaves' } },
        { legenda: 'As demais não mudam: adicionar o N-ésimo shard move cerca de 1/N das chaves. Nós virtuais deixam a divisão equilibrada.',
          ativos: ['k', 'b2'], notas: { d: '≈ 1/4 das chaves' }, pacotes: [{ de: 'k', para: 'b2' }] }
      ] },
    { id: P + 'alg-3', titulo: 'Shards lógicos', nos: [n('s1', 'Servidor 1', 20, 50), n('s2', 'Servidor 2', 50, 50), n('s3', 'Servidor 3 (novo)', 82, 50)],
      passos: [
        { legenda: 'Desde o início existem 4.096 shards lógicos, distribuídos em dois servidores físicos.', ocultos: ['s3'],
          notas: { s1: '2.048 lógicos', s2: '2.048 lógicos' } },
        { legenda: 'Para crescer, entra um terceiro servidor.', ativos: ['s3'], notas: { s1: '2.048 lógicos', s2: '2.048 lógicos', s3: 'vazio' } },
        { legenda: 'Shards lógicos inteiros mudam de servidor, sem recalcular nenhuma chave (abordagem do Instagram).', ativos: ['s3'],
          notas: { s1: '1.366', s2: '1.365', s3: '1.365' }, pacotes: [{ de: 's1', para: 's3' }, { de: 's2', para: 's3' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Desbalanceamento entre shards', max: 3000, unidade: 'req/s',
      passos: [
        { legenda: 'Média de 1.000 req/s por shard; o mais carregado tem 1.200. Razão 1,2: tudo bem.', barras: [b('A', 1200), b('B', 900), b('C', 900)] },
        { legenda: 'Um famoso posta e o shard dele vai a 2.700 req/s: razão 2,7, acima de 1,5. É uma hot key.',
          barras: [b('A', 2700, { alerta: true }), b('B', 900), b('C', 900)] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Consultas que cruzam shards', max: 40, unidade: '%',
      passos: [
        { legenda: 'Com a chave "usuário", 3% das consultas precisam de mais de um shard. Bom.', barras: [b('Limite', 10), b('Entre shards', 3, { destaque: true })] },
        { legenda: 'A busca por cidade passa a ser comum: 30% das consultas cruzam shards. A chave não combina com o acesso.',
          barras: [b('Limite', 10), b('Entre shards', 30, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Ocupação por shard', max: 100, unidade: '%',
      passos: [
        { legenda: 'Disco dos shards entre 40% e 55%.', barras: [b('A', 50), b('B', 40), b('C', 55)] },
        { legenda: 'O shard C passa de 70%: é hora de planejar a divisão, antes de lotar.', barras: [b('A', 58), b('B', 48), b('C', 72, { alerta: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Chaves movidas ao rebalancear', max: 100, unidade: '%',
      passos: [
        { legenda: 'Passando de 4 para 5 shards com chave mod N: cerca de 80% das chaves migram.', barras: [b('mod N', 80, { alerta: true })] },
        { legenda: 'Com hash consistente: cerca de 20%.', barras: [b('mod N', 80), b('Hash consistente', 20, { destaque: true })] },
        { legenda: 'Com shards lógicos: move-se só os lógicos escolhidos, sem recalcular nada.', barras: [b('mod N', 80), b('Hash consistente', 20),
          b('Shards lógicos', 20, { destaque: true, texto: 'só os escolhidos' })] }
      ] },
    { id: 'sharding/alg-4', titulo: 'Tabela de diretório',
      nos: [n('a', 'Aplicação', 14, 50), n('t', 'Diretório', 50, 18), n('s1', 'Shard 1', 86, 18), n('s2', 'Shard 2', 86, 82)],
      passos: [
        { legenda: 'A aplicação pergunta onde está o cliente 42.', ativos: ['t'], pacotes: [{ de: 'a', para: 't' }] },
        { legenda: 'O diretório responde: shard 1.', ativos: ['s1'], pacotes: [{ de: 't', para: 'a' }, { de: 'a', para: 's1' }] },
        { legenda: 'O cliente cresce e é copiado para o shard 2.', ativos: ['s2'], pacotes: [{ de: 's1', para: 's2' }] },
        { legenda: 'O diretório é atualizado e os pedidos passam a ir ao novo.', ativos: ['s2'], notas: { t: '42 no shard 2' }, pacotes: [{ de: 'a', para: 's2' }] }
      ] },
    { id: 'sharding/alg-5', titulo: 'Migração com escrita dupla',
      nos: [n('a', 'Aplicação', 14, 50), n('v', 'Shard antigo', 80, 18), n('n2', 'Shard novo', 80, 82)],
      passos: [
        { legenda: 'As escritas passam a ir para os dois.', ativos: ['v', 'n2'], pacotes: [{ de: 'a', para: 'v' }, { de: 'a', para: 'n2' }] },
        { legenda: 'O histórico é copiado em segundo plano.', ativos: ['n2'], pacotes: [{ de: 'v', para: 'n2' }] },
        { legenda: 'Os dois lados são conferidos.', ativos: ['v', 'n2'], notas: { n2: 'igual' } },
        { legenda: 'A leitura passa para o novo e o antigo é desligado.', ativos: ['n2'], caidos: ['v'], pacotes: [{ de: 'a', para: 'n2' }] }
      ] },
    { id: 'sharding/met-4', tipo: 'grafico', titulo: 'Operações por shard', max: 8000, unidade: 'escritas/s',
      passos: [
        { legenda: 'Distribuição boa: todos parecidos.',
          barras: [b('S1', 3000), b('S2', 3100), b('S3', 2900)] },
        { legenda: 'Uma chave famosa concentra tudo num shard.',
          barras: [b('S1', 7500, { alerta: true }), b('S2', 1200), b('S3', 1100)] }
      ] },
    { id: 'sharding/met-5', tipo: 'grafico', titulo: 'Progresso da migração', max: 100, unidade: '% copiado',
      passos: [
        { legenda: 'A cópia está em andamento.',
          barras: [b('Copiado', 40)] },
        { legenda: 'Terminou e as diferenças são zero: pode trocar.',
          barras: [b('Copiado', 100, { destaque: true })] }
      ] }
  ]);
});
