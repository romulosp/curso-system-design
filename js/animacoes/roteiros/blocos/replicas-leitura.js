/* Nível 2 · réplicas de leitura: animações dos algoritmos e métricas (Change 16). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'replicas-leitura/';
  var base = [n('u', 'Usuário', 14, 50), n('pri', 'Principal', 55, 18), n('r1', 'Réplica 1', 55, 82), n('r2', 'Réplica 2', 88, 82)];
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Ler o que escreveu (read-your-writes)', nos: base,
      passos: [
        { legenda: 'O usuário troca a foto do perfil: a escrita vai ao principal.', ativos: ['pri'], pacotes: [{ de: 'u', para: 'pri' }] },
        { legenda: 'Se a leitura seguinte for a uma réplica atrasada, ele veria a foto antiga.', caidos: [], ativos: ['r1'], notas: { r1: 'foto antiga' } },
        { legenda: 'Por alguns segundos, as leituras desse usuário vão ao principal e ele vê a foto nova.',
          ativos: ['pri', 'u'], notas: { pri: 'foto nova' }, pacotes: [{ de: 'pri', para: 'u' }] },
        { legenda: 'Depois que as réplicas alcançam a escrita, as leituras voltam a elas.', ativos: ['r1'], notas: { r1: 'foto nova' },
          pacotes: [{ de: 'r1', para: 'u' }] }
      ] },
    { id: P + 'alg-1', titulo: 'Replicação por log', nos: base,
      passos: [
        { legenda: 'O principal grava cada mudança num log sequencial: 101, 102, 103...', ativos: ['pri'], notas: { pri: 'log até 103' } },
        { legenda: 'As réplicas leem o log e aplicam as mudanças na mesma ordem.', ativos: ['r1', 'r2'], notas: { pri: 'log até 103', r1: 'aplicou 103', r2: 'aplicou 101' },
          pacotes: [{ de: 'pri', para: 'r1' }, { de: 'pri', para: 'r2' }] },
        { legenda: 'O atraso é a distância entre o fim do log e o ponto aplicado: a réplica 2 está 2 mudanças atrás.',
          ativos: ['r2'], notas: { pri: 'log até 103', r1: 'em dia', r2: '2 atrás' } }
      ] },
    { id: P + 'alg-2', titulo: 'Failover com quórum', nos: [n('pri', 'Principal', 50, 18), n('o1', 'Observador 1', 14, 82), n('o2', 'Observador 2', 50, 82),
      n('o3', 'Observador 3', 86, 82), n('r', 'Réplica', 86, 18)],
      passos: [
        { legenda: 'Três observadores vigiam o principal.', ativos: ['o1', 'o2', 'o3'] },
        { legenda: 'O principal para de responder. O observador 1 acha que caiu; sozinho, ele não decide.', caidos: ['pri'], ativos: ['o1'], notas: { o1: 'caiu' } },
        { legenda: 'O observador 2 concorda: 2 de 3 é maioria, o quórum.', caidos: ['pri'], ativos: ['o1', 'o2'], notas: { o1: 'caiu', o2: 'caiu' } },
        { legenda: 'Só então a réplica vira principal. Sem maioria, não se promove ninguém, evitando dois principais (split brain).',
          caidos: ['pri'], ativos: ['r'], notas: { r: 'novo principal' } }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Atraso de replicação', max: 10, unidade: 's',
      passos: [
        { legenda: 'Alerta: réplica com mais de 3 s de atraso sai do balanceamento.', barras: [b('Limite', 3), b('Réplica 1', 0.4, { destaque: true }), b('Réplica 2', 0.6, { destaque: true })] },
        { legenda: 'Um relatório pesado atrasa a réplica 2 em 8 s.', barras: [b('Limite', 3), b('Réplica 1', 0.5), b('Réplica 2', 8, { alerta: true })] },
        { legenda: 'Ela é retirada até alcançar o principal; as leituras ficam só com a réplica 1.',
          barras: [b('Limite', 3), b('Réplica 1', 0.5, { destaque: true }), b('Réplica 2', 0, { texto: 'fora' })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Proporção leitura e escrita', max: 100, unidade: '%',
      passos: [
        { legenda: 'Com 90% de leituras, réplicas resolvem: elas tiram quase toda a carga do principal.',
          barras: [b('Leitura', 90, { destaque: true }), b('Escrita', 10)] },
        { legenda: 'Com 50% de escritas, o principal continua sendo o gargalo. O caminho é fila ou sharding.',
          barras: [b('Leitura', 50), b('Escrita', 50, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'RPO e RTO num failover', max: 60, unidade: 's',
      passos: [
        { legenda: 'O principal cai. A replicação era assíncrona: os últimos 2 s de escrita não chegaram à réplica (RPO = 2 s).',
          barras: [b('RPO (dado perdido)', 2, { alerta: true })] },
        { legenda: 'O failover leva 30 s para voltar a aceitar escritas (RTO = 30 s).', barras: [b('RPO (dado perdido)', 2), b('RTO (fora do ar)', 30, { alerta: true })] },
        { legenda: 'Cada sistema define quanto aceita perder e quanto tempo pode ficar fora. Um banco aceita RPO zero, a qualquer custo.',
          barras: [b('RPO', 2), b('RTO', 30), b('RPO de um banco', 0, { destaque: true, texto: '0 s' })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'CPU e I/O por réplica', max: 100, unidade: '%',
      passos: [
        { legenda: 'Duas réplicas a 85% de CPU: o volume de leitura cresceu mais que elas.', barras: [b('Réplica 1', 85, { alerta: true }), b('Réplica 2', 85, { alerta: true })] },
        { legenda: 'Com uma terceira réplica, cada uma volta a cerca de 57%.',
          barras: [b('Réplica 1', 57, { destaque: true }), b('Réplica 2', 57, { destaque: true }), b('Réplica 3', 57, { destaque: true })] }
      ] },
    { id: 'replicas-leitura/alg-3', titulo: 'Replicação síncrona e assíncrona',
      nos: [n('c', 'Cliente', 14, 50), n('l', 'Líder', 50, 50), n('r', 'Réplica', 86, 50)],
      passos: [
        { legenda: 'A escrita chega ao líder.', ativos: ['l'], pacotes: [{ de: 'c', para: 'l' }] },
        { legenda: 'Síncrona: o líder espera a réplica antes de responder.', ativos: ['l', 'r'], pacotes: [{ de: 'l', para: 'r' }, { de: 'r', para: 'l' }] },
        { legenda: 'Só então o cliente recebe o "ok": nada se perde na queda do líder.', ativos: ['c'], notas: { c: 'ok' }, pacotes: [{ de: 'l', para: 'c' }] },
        { legenda: 'Assíncrona: responde antes, e o que não foi copiado pode se perder.', ativos: ['l'], notas: { r: 'atrasada' }, pacotes: [{ de: 'l', para: 'c' }] }
      ] },
    { id: 'replicas-leitura/alg-4', titulo: 'Roteamento de leituras por atraso',
      nos: [n('p', 'Roteador', 14, 50), n('a', 'Réplica 1', 80, 18), n('c', 'Réplica 2', 80, 82)],
      passos: [
        { legenda: 'Cada réplica informa o seu atraso.', ativos: ['p'], notas: { a: '50 ms', c: '8 s' } },
        { legenda: 'O limite é 1 segundo.', ativos: ['p'] },
        { legenda: 'As leituras vão para a réplica 1.', ativos: ['a'], pacotes: [{ de: 'p', para: 'a' }] },
        { legenda: 'A réplica 2 volta quando alcançar.', ativos: ['c'], notas: { c: '80 ms' }, pacotes: [{ de: 'p', para: 'c' }] }
      ] },
    { id: 'replicas-leitura/met-4', tipo: 'grafico', titulo: 'Leituras por réplica', max: 8000, unidade: 'leituras/s',
      passos: [
        { legenda: '6.000 leituras em uma réplica só: perto do limite.',
          barras: [b('Réplica 1', 6000, { alerta: true })] },
        { legenda: 'Com três, cada uma fica com 2.000.',
          barras: [b('Réplica 1', 2000, { destaque: true }), b('Réplica 2', 2000, { destaque: true }), b('Réplica 3', 2000, { destaque: true })] }
      ] },
    { id: 'replicas-leitura/met-5', tipo: 'grafico', titulo: 'Tempo de failover', max: 300, unidade: 'segundos',
      passos: [
        { legenda: 'Manual: alguém é acordado e promove a réplica.',
          barras: [b('Manual', 300, { alerta: true })] },
        { legenda: 'Automático com quórum: poucas dezenas de segundos.',
          barras: [b('Manual', 300), b('Automático', 30, { destaque: true })] }
      ] }
  ]);
});
