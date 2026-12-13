/* Nível 5 · eventos e CQRS: animações dos algoritmos e métricas (Change 19). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'eventos-cqrs/';
  var post = [n('autor', 'Autor', 14, 50), n('f1', 'Timeline seguidor 1', 74, 15), n('f2', 'Timeline seguidor 2', 74, 50), n('f3', 'Timeline seguidor 3', 74, 85)];
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Fan-out on write', nos: post,
      passos: [
        { legenda: 'O autor publica um post.', ativos: ['autor'] },
        { legenda: 'Na hora da escrita, o post é copiado para a timeline de cada seguidor.', ativos: ['f1', 'f2', 'f3'],
          pacotes: [{ de: 'autor', para: 'f1' }, { de: 'autor', para: 'f2' }, { de: 'autor', para: 'f3' }] },
        { legenda: 'Ler fica barato: a timeline já está pronta. Escrever custa uma cópia por seguidor; uma celebridade geraria milhões.',
          ativos: ['f1'], notas: { f1: 'pronta' } }
      ] },
    { id: P + 'alg-1', titulo: 'Fan-out on read e o modelo híbrido', nos: [n('leitor', 'Leitor', 14, 50), n('a', 'Posts de quem segue', 60, 22), n('cel', 'Posts da celebridade', 60, 78)],
      passos: [
        { legenda: 'Na leitura, a timeline é montada na hora, juntando os posts de quem a pessoa segue.', ativos: ['a'],
          pacotes: [{ de: 'a', para: 'leitor' }] },
        { legenda: 'Escrever fica barato, ler fica caro.', ativos: ['leitor'], notas: { leitor: 'montando' } },
        { legenda: 'Híbrido: contas comuns vão por escrita; os posts da celebridade entram na hora da leitura.', ativos: ['a', 'cel'],
          pacotes: [{ de: 'a', para: 'leitor' }, { de: 'cel', para: 'leitor' }] }
      ] },
    { id: P + 'alg-2', titulo: 'Projeções', nos: [n('fluxo', 'Fluxo de eventos', 14, 50), n('t', 'Projeção: timeline', 70, 18), n('s', 'Projeção: saldo', 70, 50),
      n('novo', 'Projeção nova: painel', 70, 82)],
      passos: [
        { legenda: 'Consumidores leem o fluxo de eventos e mantêm visões prontas para leitura.', ocultos: ['novo'], ativos: ['t', 's'],
          pacotes: [{ de: 'fluxo', para: 't' }, { de: 'fluxo', para: 's' }] },
        { legenda: 'Uma projeção nova nasce lendo o histórico desde o primeiro evento.', ativos: ['novo'], notas: { novo: 'reprocessando' },
          pacotes: [{ de: 'fluxo', para: 'novo' }] },
        { legenda: 'Quando alcança o fim do fluxo, passa a ser atualizada como as outras.', ativos: ['t', 's', 'novo'], notas: { novo: 'em dia' },
          pacotes: [{ de: 'fluxo', para: 't' }, { de: 'fluxo', para: 's' }, { de: 'fluxo', para: 'novo' }] }
      ] },
    { id: P + 'alg-3', tipo: 'grafico', titulo: 'Snapshots no event sourcing', max: 1000000, unidade: 'eventos',
      passos: [
        { legenda: 'Para saber o saldo, seria preciso reaplicar 1 milhão de eventos.', barras: [b('Sem snapshot', 1000000, { alerta: true, texto: '1.000.000' })] },
        { legenda: 'Com um snapshot gravado periodicamente, aplicam-se só os eventos posteriores a ele.',
          barras: [b('Sem snapshot', 1000000, { texto: '1.000.000' }), b('Com snapshot', 2000, { destaque: true, texto: '2.000' })] }
      ] },
    { id: P + 'alg-4', titulo: 'Versionamento de eventos', nos: [n('prod', 'Produtor', 14, 50), n('reg', 'Registro de esquemas', 50, 18),
      n('cons', 'Consumidor antigo', 86, 50)],
      passos: [
        { legenda: 'O evento "PedidoCriado" ganha um campo novo, "cupom". Adicionar é compatível.', ativos: ['reg'], notas: { reg: 'v1 + cupom ✔' },
          pacotes: [{ de: 'prod', para: 'reg' }] },
        { legenda: 'O consumidor antigo ignora o campo que não conhece e continua funcionando.', ativos: ['cons'], pacotes: [{ de: 'prod', para: 'cons' }] },
        { legenda: 'Renomear ou remover campos quebraria consumidores: vira um novo tipo, "PedidoCriado v2", e o registro valida.',
          ativos: ['reg'], notas: { reg: 'v2 separado' } }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Atraso do consumidor (lag)', max: 60, unidade: 's',
      passos: [
        { legenda: 'A projeção da timeline está 1 s atrás do fluxo: a janela de consistência eventual é de 1 s.', barras: [b('Lag', 1, { destaque: true })] },
        { legenda: 'Num pico, o lag vai a 45 s: um post demora quase um minuto para aparecer.', barras: [b('Lag', 45, { alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Custo de fan-out por post', max: 1000000, unidade: 'escritas',
      passos: [
        { legenda: 'Uma conta comum com 300 seguidores gera 300 escritas por post.', barras: [b('Conta comum', 300, { destaque: true, texto: '300' })] },
        { legenda: 'Uma celebridade com 1 milhão de seguidores geraria 1 milhão de escritas por post.',
          barras: [b('Conta comum', 300, { texto: '300' }), b('Celebridade', 1000000, { alerta: true, texto: '1.000.000' })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Tempo de reconstrução de projeção', max: 12, unidade: 'h',
      passos: [
        { legenda: 'A projeção de saldo corrompeu. Reprocessar todo o histórico leva 10 horas.', barras: [b('Do início', 10, { alerta: true })] },
        { legenda: 'Partindo do último snapshot, leva 20 minutos. É o tempo de recuperação da visão.',
          barras: [b('Do início', 10), b('Do snapshot', 0.33, { destaque: true, texto: '20 min' })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Eventos rejeitados por esquema', max: 200, unidade: 'por hora',
      passos: [
        { legenda: 'Normal: nenhum evento rejeitado.', barras: [b('Rejeitados', 0, { destaque: true, texto: '0' })] },
        { legenda: 'Um produtor publica um campo renomeado: 150 rejeitados por hora, detectados antes de quebrar consumidores.',
          barras: [b('Rejeitados', 150, { alerta: true })] }
      ] },
    { id: 'eventos-cqrs/alg-5', titulo: 'Grupos de consumidores',
      nos: [n('t', 'Tópico', 14, 50), n('a', 'E-mail 1', 60, 18), n('c', 'E-mail 2', 60, 50), n('d', 'Relatório', 84, 82)],
      passos: [
        { legenda: 'Os eventos chegam ao tópico.', ativos: ['t'] },
        { legenda: 'Os dois de e-mail dividem o trabalho.', ativos: ['a', 'c'], pacotes: [{ de: 't', para: 'a' }, { de: 't', para: 'c' }] },
        { legenda: 'O grupo de relatório recebe todos os eventos também.', ativos: ['d'], pacotes: [{ de: 't', para: 'd' }] },
        { legenda: 'Cada grupo avança no seu ritmo.', ativos: ['d'], notas: { d: 'atrasado' } }
      ] },
    { id: 'eventos-cqrs/alg-6', titulo: 'Caixa de entrada contra duplicatas',
      nos: [n('t', 'Tópico', 14, 50), n('c', 'Consumidor', 45, 50), n('d', 'Banco', 84, 50)],
      passos: [
        { legenda: 'O evento "e-91" chega.', ativos: ['c'], pacotes: [{ de: 't', para: 'c' }] },
        { legenda: 'Efeito e ID são gravados juntos.', ativos: ['d'], notas: { d: 'e-91' }, pacotes: [{ de: 'c', para: 'd' }] },
        { legenda: 'O mesmo evento é entregue de novo.', ativos: ['c'], pacotes: [{ de: 't', para: 'c' }] },
        { legenda: 'O ID já existe: nada é feito duas vezes.', ativos: ['d'], notas: { d: 'repetido' } }
      ] },
    { id: 'eventos-cqrs/met-4', tipo: 'grafico', titulo: 'Idade da projeção', max: 60, unidade: 'segundos',
      passos: [
        { legenda: 'Em dia: menos de 1 segundo.',
          barras: [b('Atraso', 1, { texto: 'menos de 1 s', destaque: true })] },
        { legenda: 'O consumidor parou: a tela envelhece.',
          barras: [b('Atraso', 55, { alerta: true })] }
      ] },
    { id: 'eventos-cqrs/met-5', tipo: 'grafico', titulo: 'Eventos na fila de erro', max: 20, unidade: 'eventos',
      passos: [
        { legenda: 'Nenhum: a leitura confere com a escrita.',
          barras: [b('Erros', 0, { texto: '0' })] },
        { legenda: '15 eventos com formato novo: corrigir e reprocessar.',
          barras: [b('Erros', 15, { alerta: true })] }
      ] }
  ]);
});
