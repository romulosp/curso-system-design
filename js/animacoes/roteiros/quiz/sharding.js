/* Quiz · sharding: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/sharding-q1', tipo: 'grafico', titulo: 'Quando um banco não dá mais conta', max: 60000, unidade: 'escritas/s',
      passos: [
        { legenda: 'Um banco aguenta cerca de 5.000 escritas por segundo, neste exemplo.', barras: [b('1 banco', 5000), b('Necessário', 3000, { destaque: true })] },
        { legenda: 'As escritas passam para 20.000: cache e réplicas não ajudam a gravar.', barras: [b('1 banco', 5000), b('Necessário', 20000, { alerta: true })] },
        { legenda: 'Dividindo os dados em 4 shards, cada um grava a sua parte.', barras: [b('4 shards', 20000, { destaque: true }), b('Necessário', 20000)] }
      ] },
    { id: 'quiz/sharding-q2', titulo: 'Uma consulta, vários shards', nos: [n('app', 'Aplicação', 14, 50), n('a', 'Shard A', 70, 15), n('b2', 'Shard B', 70, 50), n('c', 'Shard C', 70, 85)],
      passos: [
        { legenda: 'Pela chave do shard, a consulta vai a um só lugar: rápida.', ativos: ['b2'], pacotes: [{ de: 'app', para: 'b2' }] },
        { legenda: 'Sem a chave, é preciso perguntar a todos os shards.', ativos: ['a', 'b2', 'c'], pacotes: [{ de: 'app', para: 'a' }, { de: 'app', para: 'b2' }, { de: 'app', para: 'c' }] },
        { legenda: 'Depois juntar as respostas na aplicação, esperando o shard mais lento.', ativos: ['app'], notas: { app: 'juntando', c: 'lento' }, pacotes: [{ de: 'a', para: 'app' }, { de: 'b2', para: 'app' }, { de: 'c', para: 'app' }] }
      ] },
    { id: 'quiz/sharding-q3', tipo: 'grafico', titulo: 'De mod 10 para mod 11', max: 100, unidade: '% das chaves',
      passos: [
        { legenda: 'Com 10 shards, a chave 25 fica no shard 25 mod 10 = 5.', barras: [b('Chaves no lugar', 100)] },
        { legenda: 'Com 11 shards, a conta muda: 25 mod 11 = 3. A chave muda de shard.', barras: [b('Ficam', 9), b('Mudam', 91, { alerta: true })] },
        { legenda: 'Cerca de 10 em cada 11 chaves (91%) mudam. Hash consistente moveria perto de 9%.', barras: [b('mod N', 91, { alerta: true }), b('Hash consistente', 9, { destaque: true })] }
      ] },
    { id: 'quiz/sharding-q5', tipo: 'grafico', titulo: 'Vale o maior: escritas ou dados', max: 100, unidade: 'shards',
      passos: [
        { legenda: 'Pelas escritas: 60.000 ÷ 5.000 = 12 shards.', barras: [b('Escritas', 12, { destaque: true })] },
        { legenda: 'Pelos dados: 400 TB ÷ 4 TB = 100 shards.', barras: [b('Escritas', 12), b('Dados', 100, { destaque: true })] },
        { legenda: 'É preciso atender os dois limites: fica o maior, 100.', barras: [b('Escritas', 12), b('Dados', 100), b('Resposta', 100, { destaque: true })] }
      ] }
  ]);
});
