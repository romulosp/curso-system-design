/* Nível 4 · microsserviços e API Gateway: animações dos algoritmos e métricas (Change 18). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'microsservicos/';
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Saga com compensação', nos: [n('ped', 'Pedido', 14, 50), n('est', 'Estoque', 50, 18), n('pag', 'Pagamento', 50, 82),
      n('fim', 'Pedido confirmado', 86, 50)],
      passos: [
        { legenda: 'Passo 1: o serviço de estoque reserva o produto.', ativos: ['est'], notas: { est: 'reservado' }, pacotes: [{ de: 'ped', para: 'est' }] },
        { legenda: 'Passo 2: o pagamento falha.', caidos: ['pag'], notas: { est: 'reservado' }, pacotes: [{ de: 'ped', para: 'pag' }] },
        { legenda: 'Compensação: um passo que desfaz o anterior libera o estoque. Não existe transação única entre serviços.',
          caidos: ['pag'], ativos: ['est'], notas: { est: 'liberado' }, pacotes: [{ de: 'ped', para: 'est' }] },
        { legenda: 'Quando tudo dá certo, os passos locais em sequência confirmam o pedido.', ativos: ['est', 'pag', 'fim'],
          pacotes: [{ de: 'pag', para: 'fim' }] }
      ] },
    { id: P + 'alg-1', titulo: 'Service discovery', nos: [n('gw', 'Gateway', 14, 50), n('cat', 'Catálogo', 50, 18), n('s1', 'Pedidos (instância 1)', 82, 50),
      n('s2', 'Pedidos (instância 2)', 82, 85)],
      passos: [
        { legenda: 'Cada instância se registra no catálogo ao subir.', ativos: ['cat'], ocultos: ['s2'], pacotes: [{ de: 's1', para: 'cat' }] },
        { legenda: 'O gateway pergunta ao catálogo quais endereços de "pedidos" estão vivos.', ativos: ['gw', 'cat'], ocultos: ['s2'],
          pacotes: [{ de: 'gw', para: 'cat' }] },
        { legenda: 'Uma instância nova sobe e se registra; o gateway já passa a usá-la, sem IP fixo configurado.', ativos: ['s2'],
          pacotes: [{ de: 's2', para: 'cat' }, { de: 'gw', para: 's2' }] }
      ] },
    { id: P + 'alg-2', titulo: 'Backend for Frontend (BFF)', nos: [n('app', 'App no celular', 14, 50), n('bff', 'BFF do app', 46, 50),
      n('perfil', 'Perfil', 84, 15), n('ped', 'Pedidos', 84, 50), n('rec', 'Recomendações', 84, 85)],
      passos: [
        { legenda: 'Sem BFF, o app faria três chamadas pela rede móvel, lenta.', ativos: ['app'] },
        { legenda: 'Com o BFF, o app faz uma chamada só.', ativos: ['bff'], pacotes: [{ de: 'app', para: 'bff' }] },
        { legenda: 'O BFF chama os três serviços pela rede interna, rápida.', ativos: ['perfil', 'ped', 'rec'],
          pacotes: [{ de: 'bff', para: 'perfil' }, { de: 'bff', para: 'ped' }, { de: 'bff', para: 'rec' }] },
        { legenda: 'E devolve tudo numa resposta só, no formato que a tela do app precisa.', ativos: ['app'], pacotes: [{ de: 'bff', para: 'app' }] }
      ] },
    { id: P + 'alg-3', tipo: 'grafico', titulo: 'Tracing distribuído: onde o tempo foi gasto', max: 400, unidade: 'ms',
      passos: [
        { legenda: 'A requisição recebe o trace ID abc123, levado por todos os serviços.', barras: [b('Gateway', 10), b('Pedidos', 0), b('Estoque', 0), b('Frete', 0)] },
        { legenda: 'Cada salto registra quanto demorou, com o mesmo trace ID.', barras: [b('Gateway', 10), b('Pedidos', 40), b('Estoque', 30), b('Frete', 0)] },
        { legenda: 'O frete gastou 350 ms: o trace mostra o culpado sem adivinhar.', barras: [b('Gateway', 10), b('Pedidos', 40), b('Estoque', 30), b('Frete', 350, { alerta: true })] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Latência por salto e no total', max: 200, unidade: 'ms',
      passos: [
        { legenda: 'Uma tela faz 6 chamadas em série, de 30 ms cada.', barras: [b('1', 30), b('2', 30), b('3', 30), b('4', 30), b('5', 30), b('6', 30)] },
        { legenda: 'Somadas, já são 180 ms só de rede, antes de qualquer processamento.', barras: [b('Total', 180, { alerta: true })] },
        { legenda: 'Fazendo as independentes em paralelo, cai para cerca de 60 ms.', barras: [b('Em série', 180), b('Em paralelo', 60, { destaque: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Taxa de erro por serviço', max: 5, unidade: '%',
      passos: [
        { legenda: 'Erro geral da operação: 2%. De onde vem?', barras: [b('Operação', 2, { alerta: true })] },
        { legenda: 'Quebrando por serviço, o estoque responde 1,8% com erro; os outros quase nada.',
          barras: [b('Pedidos', 0.1), b('Estoque', 1.8, { alerta: true }), b('Pagamento', 0.1)] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Disponibilidade composta', max: 100, unidade: '%',
      passos: [
        { legenda: 'Cada serviço tem 99,9% de disponibilidade.', barras: [b('Um serviço', 99.9, { destaque: true })] },
        { legenda: 'Cinco em série: 0,999^5 ≈ 99,5% para a operação inteira.', barras: [b('Um serviço', 99.9), b('5 em série', 99.5, { alerta: true })] },
        { legenda: '99,5% quer dizer 0,5% fora: 0,005 × 8.760 horas = cerca de 44 horas por ano, contra 8,8 horas de um serviço só.', barras: [b('1 serviço (h/ano)', 8.8, { texto: '8,8 h' }),
          b('5 em série (h/ano)', 44, { alerta: true, texto: '44 h' })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Frequência e independência de deploy', max: 30, unidade: 'deploys/semana',
      passos: [
        { legenda: 'Cada time publica seu serviço quando quer: 25 deploys por semana, independentes.', barras: [b('Independentes', 25, { destaque: true })] },
        { legenda: 'Se todos precisam subir juntos, vira 1 deploy combinado por semana: um monolito distribuído.',
          barras: [b('Independentes', 25), b('Todos juntos', 1, { alerta: true })] }
      ] },
    { id: 'microsservicos/alg-4', titulo: 'Estrangulamento do monolito',
      nos: [n('u', 'Usuários', 14, 50), n('g', 'Roteador', 45, 50), n('m', 'Monolito', 84, 18), n('s', 'Serviço novo', 84, 82)],
      passos: [
        { legenda: 'No início, tudo vai ao monolito.', ativos: ['m'], pacotes: [{ de: 'u', para: 'g' }, { de: 'g', para: 'm' }] },
        { legenda: 'O catálogo é reescrito como serviço.', ativos: ['s'] },
        { legenda: 'O roteador desvia só o catálogo.', ativos: ['s'], pacotes: [{ de: 'u', para: 'g' }, { de: 'g', para: 's' }] },
        { legenda: 'O resto segue no monolito até chegar a sua vez.', ativos: ['m'], pacotes: [{ de: 'g', para: 'm' }] }
      ] },
    { id: 'microsservicos/alg-5', titulo: 'Contratos testados entre serviços',
      nos: [n('c', 'Consumidor', 14, 50), n('t', 'Contrato', 50, 50), n('f', 'Fornecedor', 86, 50)],
      passos: [
        { legenda: 'O consumidor declara os campos que usa.', ativos: ['t'], pacotes: [{ de: 'c', para: 't' }] },
        { legenda: 'O fornecedor roda o teste do contrato.', ativos: ['f'], pacotes: [{ de: 't', para: 'f' }] },
        { legenda: 'Remover um campo usado faz o teste falhar.', ativos: ['f'], notas: { f: 'falhou' } },
        { legenda: 'A quebra é vista antes de chegar à produção.', ativos: ['t'], notas: { t: 'bloqueado' }, pacotes: [{ de: 'f', para: 't' }] }
      ] },
    { id: 'microsservicos/met-4', tipo: 'grafico', titulo: 'Chamadas entre serviços por pedido', max: 50, unidade: 'chamadas',
      passos: [
        { legenda: '3 chamadas por tela: aceitável.',
          barras: [b('Chamadas', 3, { destaque: true })] },
        { legenda: '40 chamadas em série: a tela fica lenta e frágil.',
          barras: [b('Chamadas', 40, { alerta: true })] }
      ] },
    { id: 'microsservicos/met-5', tipo: 'grafico', titulo: 'Tempo para entregar uma mudança', max: 14, unidade: 'dias',
      passos: [
        { legenda: 'Monolito com fila de publicação: 10 dias.',
          barras: [b('Antes', 10, { alerta: true })] },
        { legenda: 'Serviços independentes: 1 dia.',
          barras: [b('Antes', 10), b('Depois', 1, { destaque: true })] }
      ] }
  ]);
});
