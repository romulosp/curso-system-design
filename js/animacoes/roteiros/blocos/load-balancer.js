/* Nível 1 · load balancer: animações dos algoritmos e métricas (Change 15). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'load-balancer/';
  var lb = [n('lb', 'Balanceador', 14, 50), n('a', 'Servidor A', 70, 18), n('b2', 'Servidor B', 70, 50), n('c', 'Servidor C', 70, 82)];
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Round robin e round robin com pesos', nos: lb,
      passos: [
        { legenda: 'Round robin: o primeiro pedido vai para A.', ativos: ['a'], pacotes: [{ de: 'lb', para: 'a' }] },
        { legenda: 'O segundo vai para B.', ativos: ['b2'], pacotes: [{ de: 'lb', para: 'b2' }] },
        { legenda: 'O terceiro vai para C, e a volta recomeça em A.', ativos: ['c'], pacotes: [{ de: 'lb', para: 'c' }] },
        { legenda: 'Com pesos: A tem o dobro de CPU (peso 2) e recebe dois pedidos a cada um de B e de C.', ativos: ['a'],
          notas: { a: 'peso 2' }, pacotes: [{ de: 'lb', para: 'a' }, { de: 'lb', para: 'a' }] }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'Least connections', max: 10, unidade: 'conexões',
      passos: [
        { legenda: 'Conexões abertas agora: A tem 6 (um upload longo), B tem 2, C tem 4.', barras: [b('A', 6), b('B', 2), b('C', 4)] },
        { legenda: 'O próximo pedido vai para B, o servidor com menos conexões.', barras: [b('A', 6), b('B', 3, { destaque: true }), b('C', 4)] },
        { legenda: 'Com round robin ele poderia cair em A, que já está ocupado. Least connections evita empilhar trabalho.',
          barras: [b('A', 7, { alerta: true, texto: '7 se fosse round robin' }), b('B', 3), b('C', 4)] }
      ] },
    { id: P + 'alg-2', titulo: 'Power of two choices', nos: lb.concat([n('d', 'Servidor D', 40, 88)]),
      passos: [
        { legenda: 'Há muitos servidores. Olhar a carga de todos a cada pedido custaria caro.', notas: { a: '5', b2: '2', c: '7', d: '4' } },
        { legenda: 'O balanceador sorteia só dois: B e C.', ativos: ['b2', 'c'], notas: { a: '5', b2: '2', c: '7', d: '4' } },
        { legenda: 'E manda para o menos ocupado dos dois: B. Quase tão bom quanto olhar todos, sem estado global.',
          ativos: ['b2'], notas: { a: '5', b2: '3', c: '7', d: '4' }, pacotes: [{ de: 'lb', para: 'b2' }] }
      ] },
    { id: P + 'alg-3', titulo: 'Hash consistente (afinidade)', nos: lb.concat([n('novo', 'Servidor D', 40, 88)]),
      passos: [
        { legenda: 'O hash da chave decide o servidor: o cliente "Ana" cai sempre em B.', ocultos: ['novo'], ativos: ['b2'],
          notas: { b2: 'Ana' }, pacotes: [{ de: 'lb', para: 'b2' }] },
        { legenda: 'Na próxima visita, "Ana" volta a B, onde o cache local já tem os dados dela.', ocultos: ['novo'], ativos: ['b2'],
          notas: { b2: 'Ana' }, pacotes: [{ de: 'lb', para: 'b2' }] },
        { legenda: 'Entra o servidor D. Só uma fração das chaves muda de lugar; "Ana" continua em B.', ativos: ['novo', 'b2'],
          notas: { b2: 'Ana', novo: 'algumas chaves' } }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'CPU e req/s como gatilho de autoscaling', max: 100, unidade: '%',
      passos: [
        { legenda: 'Gatilho configurado: CPU média acima de 65%.', barras: [b('Gatilho', 65), b('CPU média', 40, { destaque: true })] },
        { legenda: 'O tráfego sobe e a CPU média chega a 72%: passou do gatilho.', barras: [b('Gatilho', 65), b('CPU média', 72, { alerta: true })] },
        { legenda: 'O autoscaling liga mais instâncias e a CPU média volta para 50%.', barras: [b('Gatilho', 65), b('CPU média', 50, { destaque: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Latência p99 por instância', max: 900, unidade: 'ms',
      passos: [
        { legenda: 'Quatro instâncias iguais deveriam ter p99 parecido.', barras: [b('A', 180), b('B', 190), b('C', 175), b('D', 185)] },
        { legenda: 'C passa a ter p99 de 800 ms: máquina doente ou recebendo mais do que devia.',
          barras: [b('A', 180), b('B', 190), b('C', 800, { alerta: true }), b('D', 185)] },
        { legenda: 'Tirar C do grupo e investigar devolve o p99 do serviço ao normal.',
          barras: [b('A', 200), b('B', 205), b('C', 0, { texto: 'fora' }), b('D', 198)] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Tempo de subida de uma instância', max: 5, unidade: 'min',
      passos: [
        { legenda: 'Uma instância nova leva 4 minutos para ficar pronta.', barras: [b('Subida', 4, { destaque: true })] },
        { legenda: 'O pico das 00h00 cresce em 1 minuto. Quando as máquinas novas ficam prontas, o pico já passou por cima.',
          barras: [b('Subida', 4, { alerta: true }), b('Pico cresce', 1)] },
        { legenda: 'Solução: pré-escalar antes do horário. As máquinas já estão prontas quando o pico chega.',
          barras: [b('Subida', 0, { texto: 'antes do pico' }), b('Pico cresce', 1, { destaque: true })] }
      ] },
    { id: P + 'met-3', titulo: 'Taxa de erro do health check', nos: lb,
      passos: [
        { legenda: 'Três instâncias saudáveis dividem a carga: cerca de 33% cada.', ativos: ['a', 'b2', 'c'], notas: { a: '33%', b2: '33%', c: '33%' } },
        { legenda: 'A falha no health check e sai do grupo. B e C passam a 50% cada.', caidos: ['a'], notas: { b2: '50%', c: '50%' } },
        { legenda: 'Se B também sai, C fica com 100% da carga e tende a cair em seguida. Observe quantas saem ao mesmo tempo.',
          caidos: ['a', 'b2'], ativos: ['c'], notas: { c: '100%' }, pacotes: [{ de: 'lb', para: 'c' }] }
      ] },
    { id: 'load-balancer/alg-4', titulo: 'Health check com histerese',
      nos: [n('lb', 'Balanceador', 14, 50), n('a', 'Servidor A', 80, 18), n('c', 'Servidor B', 80, 82)],
      passos: [
        { legenda: 'O balanceador testa os dois a cada 5 segundos.', ativos: ['lb'], pacotes: [{ de: 'lb', para: 'a' }, { de: 'lb', para: 'c' }] },
        { legenda: 'B falha uma vez: ainda continua recebendo.', ativos: ['c'], notas: { c: '1 falha' }, pacotes: [{ de: 'lb', para: 'c' }] },
        { legenda: 'Depois de 3 falhas seguidas, B sai da lista.', ativos: ['lb', 'a'], caidos: ['c'], notas: { c: 'fora' }, pacotes: [{ de: 'lb', para: 'a' }] },
        { legenda: 'B só volta depois de 2 respostas boas.', ativos: ['c'], notas: { c: '2 sucessos' }, pacotes: [{ de: 'lb', para: 'c' }] }
      ] },
    { id: 'load-balancer/alg-5', titulo: 'Drenagem de conexões',
      nos: [n('lb', 'Balanceador', 14, 50), n('a', 'Versão nova', 80, 18), n('v', 'Versão antiga', 80, 82)],
      passos: [
        { legenda: 'A versão antiga tem pedidos em andamento.', ativos: ['v'], notas: { v: '40 pedidos' }, pacotes: [{ de: 'lb', para: 'v' }] },
        { legenda: 'Novos pedidos vão só para a nova.', ativos: ['a'], notas: { v: 'drenando' }, pacotes: [{ de: 'lb', para: 'a' }] },
        { legenda: 'A antiga termina o que já recebeu.', ativos: ['v'], notas: { v: '0 pedidos' }, pacotes: [{ de: 'v', para: 'lb' }] },
        { legenda: 'Só então é desligada, sem erro para ninguém.', ativos: ['a'], caidos: ['v'], pacotes: [{ de: 'lb', para: 'a' }] }
      ] },
    { id: 'load-balancer/met-4', tipo: 'grafico', titulo: 'Distribuição de carga entre instâncias', max: 100, unidade: '% de CPU',
      passos: [
        { legenda: 'Carga equilibrada: todas perto de 50%.',
          barras: [b('A', 50), b('B', 52), b('C', 49)] },
        { legenda: 'Com afinidade de sessão, um cliente grande prende carga numa só.',
          barras: [b('A', 95, { alerta: true }), b('B', 30), b('C', 28)] }
      ] },
    { id: 'load-balancer/met-5', tipo: 'grafico', titulo: 'Conexões ativas', max: 1000, unidade: 'conexões',
      passos: [
        { legenda: 'Pedidos curtos: poucas conexões em cada uma.',
          barras: [b('A', 50), b('B', 55)] },
        { legenda: 'Pedidos longos se acumulam: o menos conexões desvia para quem está livre.',
          barras: [b('A', 800, { alerta: true }), b('B', 120, { destaque: true })] }
      ] }
  ]);
});
