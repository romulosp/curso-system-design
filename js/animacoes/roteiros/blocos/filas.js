/* Nível 3 · filas: animações dos algoritmos e métricas (Change 17). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'filas/';
  var fila = [n('prod', 'Produtor', 14, 50), n('fila', 'Fila', 50, 50), n('cons', 'Consumidor', 86, 50)];
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Idempotência por chave', nos: fila,
      passos: [
        { legenda: 'O pagamento "P-42" entra na fila com uma chave única.', ativos: ['prod'], pacotes: [{ de: 'prod', para: 'fila' }] },
        { legenda: 'O consumidor processa e grava "P-42 já processado".', ativos: ['cons'], notas: { cons: 'P-42 ✔' }, pacotes: [{ de: 'fila', para: 'cons' }] },
        { legenda: 'A fila entrega "P-42" de novo (entrega pelo menos uma vez).', ativos: ['fila'], notas: { cons: 'P-42 ✔' }, pacotes: [{ de: 'fila', para: 'cons' }] },
        { legenda: 'O consumidor vê a chave já gravada e ignora a repetição. Ninguém é cobrado duas vezes.', ativos: ['cons'],
          notas: { cons: 'repetido, ignorado' } }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'Retry com backoff e fila de mensagens mortas', max: 10, unidade: 's',
      passos: [
        { legenda: 'A mensagem falha. Primeira nova tentativa depois de 1 s.', barras: [b('1ª', 1, { destaque: true })] },
        { legenda: 'Falha de novo: espera 2 s, depois 4 s. O intervalo dobra para não martelar o serviço.',
          barras: [b('1ª', 1), b('2ª', 2), b('3ª', 4, { destaque: true })] },
        { legenda: 'Depois de N tentativas, a mensagem vai para a DLQ para análise, e a fila principal segue andando.',
          barras: [b('1ª', 1), b('2ª', 2), b('3ª', 4), b('DLQ', 8, { alerta: true, texto: 'para a DLQ' })] }
      ] },
    { id: P + 'alg-2', titulo: 'Outbox transacional', nos: [n('app', 'Aplicação', 14, 50), n('banco', 'Banco: pedido + outbox', 50, 50),
      n('pub', 'Publicador', 86, 18), n('fila', 'Fila', 86, 82)],
      passos: [
        { legenda: 'Na mesma transação, a aplicação grava o pedido e a mensagem a publicar (a outbox).', ativos: ['banco'], pacotes: [{ de: 'app', para: 'banco' }] },
        { legenda: 'Ou as duas gravações acontecem, ou nenhuma. Não existe pedido salvo com evento perdido.', ativos: ['banco'], notas: { banco: 'tudo ou nada' } },
        { legenda: 'Um processo separado lê a outbox e publica na fila.', ativos: ['pub', 'fila'], pacotes: [{ de: 'banco', para: 'pub' }, { de: 'pub', para: 'fila' }] }
      ] },
    { id: P + 'alg-3', titulo: 'Partições e ordem', nos: [n('prod', 'Produtor', 14, 50), n('p0', 'Partição 0', 60, 22), n('p1', 'Partição 1', 60, 78)],
      passos: [
        { legenda: 'O pedido 7 gera três eventos: criado, pago, enviado.', ativos: ['prod'] },
        { legenda: 'Com a chave "pedido 7", todos vão para a mesma partição e chegam em ordem.', ativos: ['p0'], notas: { p0: 'criado, pago, enviado' },
          pacotes: [{ de: 'prod', para: 'p0' }] },
        { legenda: 'Se fossem para partições diferentes, "enviado" poderia ser lido antes de "pago". A ordem só vale dentro da partição.',
          ativos: ['p0', 'p1'], notas: { p0: 'criado, enviado', p1: 'pago ⚠' }, pacotes: [{ de: 'prod', para: 'p0' }, { de: 'prod', para: 'p1' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Profundidade da fila e idade da mensagem', max: 60000, unidade: 'mensagens',
      passos: [
        { legenda: 'Chegam 1.000 por segundo e saem 1.000: a fila fica estável.', barras: [b('Profundidade', 2000, { destaque: true }), b('Idade (s × 1000)', 2000, { texto: '2 s' })] },
        { legenda: 'O consumo cai para 800 por segundo. A fila cresce 200 por segundo.', barras: [b('Profundidade', 25000, { alerta: true }), b('Idade (s × 1000)', 30000, { texto: '30 s', alerta: true })] },
        { legenda: 'Em 5 minutos, 60 mil mensagens e a mais antiga com 1 minuto: é o atraso que o usuário sente.',
          barras: [b('Profundidade', 60000, { alerta: true }), b('Idade (s × 1000)', 60000, { texto: '60 s', alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Taxa de consumo por trabalhador', max: 1200, unidade: 'msg/s',
      passos: [
        { legenda: 'Chegam 1.000 mensagens por segundo. Cada trabalhador processa 250.', barras: [b('Chegada', 1000), b('1 trabalhador', 250, { destaque: true })] },
        { legenda: 'Logo, são necessários 1.000 ÷ 250 = 4 trabalhadores, mais folga: 5.',
          barras: [b('Chegada', 1000), b('5 trabalhadores', 1200, { destaque: true, texto: '1.250 msg/s' })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Taxa de DLQ', max: 20, unidade: 'msg/h',
      passos: [
        { legenda: 'Normal: zero mensagens na DLQ.', barras: [b('DLQ', 0, { destaque: true, texto: '0' })] },
        { legenda: 'Uma mudança de formato faz 12 mensagens por hora falharem de vez. Qualquer valor acima de zero dispara alerta.',
          barras: [b('DLQ', 12, { alerta: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Duplicatas detectadas', max: 1000, unidade: 'por hora',
      passos: [
        { legenda: 'A idempotência barra cerca de 20 repetições por hora: reentrega normal.', barras: [b('Duplicatas', 20, { destaque: true })] },
        { legenda: 'Sobe para 900 por hora: um produtor ou consumidor está reentregando demais. Hora de investigar.',
          barras: [b('Duplicatas', 900, { alerta: true })] }
      ] },
    { id: 'filas/alg-4', titulo: 'Filas por prioridade',
      nos: [n('p', 'Produtor', 14, 50), n('u', 'Fila urgente', 50, 18), n('c', 'Fila comum', 50, 82), n('t', 'Trabalhadores', 86, 50)],
      passos: [
        { legenda: 'Chega um relatório grande e vai para a fila comum.', ativos: ['c'], pacotes: [{ de: 'p', para: 'c' }] },
        { legenda: 'Chega um código de verificação e vai para a urgente.', ativos: ['u'], pacotes: [{ de: 'p', para: 'u' }] },
        { legenda: 'Há consumidores reservados para a urgente.', ativos: ['t'], pacotes: [{ de: 'u', para: 't' }] },
        { legenda: 'O relatório segue no seu ritmo sem atrasar o código.', ativos: ['t'], pacotes: [{ de: 'c', para: 't' }] }
      ] },
    { id: 'filas/alg-5', tipo: 'grafico', titulo: 'Contrapressão', max: 100, unidade: '% da fila',
      passos: [
        { legenda: 'A fila está tranquila.',
          barras: [b('Fila', 20, { destaque: true })] },
        { legenda: 'Os consumidores não acompanham e a fila enche.',
          barras: [b('Fila', 85, { alerta: true })] },
        { legenda: 'O produtor passa a recusar ou atrasar pedidos novos.',
          barras: [b('Fila', 70)] }
      ] },
    { id: 'filas/met-4', tipo: 'grafico', titulo: 'Tempo de ponta a ponta', max: 60, unidade: 'segundos',
      passos: [
        { legenda: 'Fila vazia: quase só o processamento.',
          barras: [b('Espera', 0.5), b('Processamento', 2)] },
        { legenda: 'Com acúmulo, a espera domina.',
          barras: [b('Espera', 45, { alerta: true }), b('Processamento', 2)] }
      ] },
    { id: 'filas/met-5', tipo: 'grafico', titulo: 'Consumidores ativos', max: 20, unidade: 'consumidores',
      passos: [
        { legenda: '10 consumidores ativos acompanham a chegada.',
          barras: [b('Ativos', 10, { destaque: true })] },
        { legenda: 'Metade caiu: o que falta vai se acumular.',
          barras: [b('Ativos', 5, { alerta: true })] }
      ] }
  ]);
});
