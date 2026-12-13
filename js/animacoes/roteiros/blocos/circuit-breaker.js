/* Nível 4 · circuit breaker: animações dos algoritmos e métricas (Change 18). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'circuit-breaker/';
  var cb = [n('app', 'Aplicação', 14, 50), n('disj', 'Disjuntor', 50, 50), n('dep', 'Serviço de frete', 86, 50)];
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Máquina de três estados', nos: cb,
      passos: [
        { legenda: 'Fechado: as chamadas passam e as falhas são contadas.', ativos: ['disj'], notas: { disj: 'fechado' }, pacotes: [{ de: 'app', para: 'dep' }] },
        { legenda: 'O frete começa a falhar e o limite é atingido: o disjuntor abre.', caidos: ['dep'], notas: { disj: 'aberto' } },
        { legenda: 'Aberto: as chamadas são recusadas na hora e a aplicação usa um fallback (frete padrão).', caidos: ['dep'], ativos: ['app'],
          notas: { disj: 'aberto', app: 'fallback' }, pacotes: [{ de: 'app', para: 'disj' }] },
        { legenda: 'Passado o tempo de espera: meio-aberto. Algumas chamadas de teste passam.', ativos: ['disj'], notas: { disj: 'meio-aberto' },
          pacotes: [{ de: 'disj', para: 'dep' }] },
        { legenda: 'Os testes dão certo e o disjuntor fecha. Se falhassem, abriria de novo.', ativos: ['disj', 'dep'], notas: { disj: 'fechado' },
          pacotes: [{ de: 'app', para: 'dep' }] }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'Janela deslizante de falhas', max: 100, unidade: '%',
      passos: [
        { legenda: 'Regra: abre se mais de 50% das últimas 20 chamadas falharem.', barras: [b('Limite', 50), b('Falhas (20 chamadas)', 15, { destaque: true })] },
        { legenda: 'Só 3 chamadas, e 2 falharam (67%). Abaixo do volume mínimo: não abre por acaso.',
          barras: [b('Limite', 50), b('Falhas (3 chamadas)', 67, { texto: '67%, volume baixo' })] },
        { legenda: 'Nas últimas 20, 12 falharam (60%): passou do limite com volume suficiente, o disjuntor abre.',
          barras: [b('Limite', 50), b('Falhas (20 chamadas)', 60, { alerta: true })] }
      ] },
    { id: P + 'alg-2', tipo: 'grafico', titulo: 'Backoff exponencial com jitter', max: 1000, unidade: 'clientes',
      passos: [
        { legenda: 'O serviço volta depois de uma queda. Sem jitter, mil clientes tentam de novo no mesmo segundo.',
          barras: [b('0–1 s', 0), b('1–2 s', 1000, { alerta: true }), b('2–3 s', 0), b('3–4 s', 0)] },
        { legenda: 'Essa avalanche (thundering herd) derruba o serviço de novo.', barras: [b('0–1 s', 0), b('1–2 s', 1000, { alerta: true, texto: 'caiu de novo' }), b('2–3 s', 0), b('3–4 s', 0)] },
        { legenda: 'Com espera base × 2^tentativa mais um sorteio, as novas tentativas se espalham e o serviço aguenta.',
          barras: [b('0–1 s', 240, { destaque: true }), b('1–2 s', 260, { destaque: true }), b('2–3 s', 250, { destaque: true }), b('3–4 s', 250, { destaque: true })] }
      ] },
    { id: P + 'alg-3', titulo: 'Bulkhead: compartimentos separados', nos: [n('app', 'Aplicação', 14, 50), n('p1', 'Pool do checkout', 52, 22),
      n('p2', 'Pool de recomendações', 52, 78), n('chk', 'Checkout', 88, 22), n('rec', 'Recomendações', 88, 78)],
      passos: [
        { legenda: 'Cada dependência tem seu próprio pool de conexões.', ativos: ['p1', 'p2'], pacotes: [{ de: 'app', para: 'p1' }, { de: 'app', para: 'p2' }] },
        { legenda: 'Recomendações travam e esgotam o pool delas.', caidos: ['rec'], ativos: ['p2'], notas: { p2: 'esgotado' } },
        { legenda: 'O pool do checkout continua livre: as vendas seguem, como num navio com compartimentos estanques.',
          caidos: ['rec'], ativos: ['p1', 'chk'], notas: { p2: 'esgotado' }, pacotes: [{ de: 'p1', para: 'chk' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Estado do disjuntor e transições', max: 20, unidade: 'aberturas/dia',
      passos: [
        { legenda: 'Semana normal: o disjuntor do frete abre 1 vez por dia, por poucos segundos.', barras: [b('Frete', 1, { destaque: true })] },
        { legenda: 'Passa a abrir 15 vezes por dia: a dependência está doente ou o limite está mal calibrado.', barras: [b('Frete', 15, { alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Taxa de fallback', max: 50, unidade: '%',
      passos: [
        { legenda: 'Com o disjuntor fechado, 0,5% das respostas usam fallback.', barras: [b('Fallback', 0.5, { destaque: true })] },
        { legenda: 'Com ele aberto, 40% das telas mostram frete padrão em vez do calculado: é o impacto que o usuário vê.',
          barras: [b('Fallback', 40, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'p99 da dependência define o timeout', max: 1000, unidade: 'ms',
      passos: [
        { legenda: 'O p99 normal do frete é 400 ms.', barras: [b('p99 normal', 400, { destaque: true })] },
        { legenda: 'Timeout de 200 ms cortaria chamadas saudáveis; de 5 s prenderia threads à toa.', barras: [b('p99 normal', 400), b('200 ms', 200, { alerta: true }), b('5 s', 1000, { alerta: true, texto: '5.000 ms' })] },
        { legenda: 'Timeout um pouco acima do p99: 500 ms.', barras: [b('p99 normal', 400), b('Timeout', 500, { destaque: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Amplificação de retries', max: 64, unidade: 'chamadas',
      passos: [
        { legenda: 'Uma chamada original, com 3 retries na primeira camada: até 4 chamadas.', barras: [b('Camada 1', 4)] },
        { legenda: 'Na segunda camada, cada uma dessas também tenta 4 vezes: 16.', barras: [b('Camada 1', 4), b('Camada 2', 16)] },
        { legenda: 'Na terceira: 4 × 4 × 4 = 64 chamadas por causa de uma falha. Por isso retry só numa camada.',
          barras: [b('Camada 1', 4), b('Camada 2', 16), b('Camada 3', 64, { alerta: true })] }
      ] },
    { id: 'circuit-breaker/alg-4', titulo: 'Prazo propagado (deadline)',
      nos: [n('g', 'Gateway', 14, 50), n('p', 'Pedidos', 50, 50), n('e', 'Estoque', 86, 50)],
      passos: [
        { legenda: 'O gateway dá 1.000 ms ao pedido.', ativos: ['p'], notas: { p: 'restam 1.000' }, pacotes: [{ de: 'g', para: 'p' }] },
        { legenda: 'Pedidos gasta 300 e repassa o que sobra.', ativos: ['e'], notas: { e: 'restam 700' }, pacotes: [{ de: 'p', para: 'e' }] },
        { legenda: 'Se restar pouco, o serviço nem começa.', ativos: ['e'], notas: { e: 'restam 0' } },
        { legenda: 'Ninguém trabalha por uma resposta que já não será usada.', ativos: ['p'], notas: { p: 'desiste' }, pacotes: [{ de: 'e', para: 'p' }] }
      ] },
    { id: 'circuit-breaker/alg-5', tipo: 'grafico', titulo: 'Orçamento de retries', max: 4000, unidade: 'req/s',
      passos: [
        { legenda: '1.000 pedidos originais por segundo.',
          barras: [b('Originais', 1000), b('Retries', 0)] },
        { legenda: 'Sem orçamento, 3 tentativas viram 3.000 extras.',
          barras: [b('Originais', 1000), b('Retries', 3000, { alerta: true })] },
        { legenda: 'Com orçamento de 10%, no máximo 100 extras.',
          barras: [b('Originais', 1000), b('Retries', 100, { destaque: true })] }
      ] },
    { id: 'circuit-breaker/met-4', tipo: 'grafico', titulo: 'Pedidos recusados com o disjuntor aberto', max: 1000, unidade: 'req/s',
      passos: [
        { legenda: 'Fechado: nada é recusado.',
          barras: [b('Recusados', 0, { texto: '0' })] },
        { legenda: 'Aberto: os 800 pedidos recebem o substituto na hora.',
          barras: [b('Recusados', 800, { alerta: true })] }
      ] },
    { id: 'circuit-breaker/met-5', tipo: 'grafico', titulo: 'Threads ocupadas esperando', max: 200, unidade: 'threads',
      passos: [
        { legenda: 'Dependência saudável: 10 ocupadas.',
          barras: [b('Ocupadas', 10, { destaque: true })] },
        { legenda: 'Dependência lenta: todas as 200 presas.',
          barras: [b('Ocupadas', 200, { alerta: true })] },
        { legenda: 'Com timeout e disjuntor, voltam a 10.',
          barras: [b('Ocupadas', 10, { destaque: true })] }
      ] }
  ]);
});
