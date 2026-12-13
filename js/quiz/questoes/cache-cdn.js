/* Questões do módulo "cache-cdn" (ids cache-cdn-q1 a cache-cdn-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'cache-cdn-q' + n, modulo: 'cache-cdn', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['cache-cdn/met-0', ['Cache pode estar desatualizado; é o preço que se paga.', 'A leitura vem da memória, rápida, e o banco é poupado.', 'O cache acelera leituras; a escrita ainda vai ao banco.', 'Pode até ajudar, mas o benefício principal é na leitura e no banco.']],
    2: ['quiz/cache-cdn-q2', ['O cache é uma cópia: se o banco muda e a cópia não expirou nem foi apagada, ela fica velha.', 'Só seria falso se o cache fosse atualizado no mesmo instante de toda escrita, o que não é garantido.']],
    3: ['cache-cdn/alg-2', ['TTL idêntico é justamente o que faz tudo expirar junto.', 'O jitter espalha as expirações e a coalescência deixa um só pedido ir ao banco.', 'Sem cache, o banco recebe todas as leituras o tempo todo.', 'Um ano de TTL deixa os dados velhos e não resolve a enxurrada quando expirar.']],
    4: ['cache-cdn/alg-1', ['No LRU a varredura vira o mais recente e expulsa os populares.', 'LFU tira o menos usado; item lido uma vez sai antes do popular.', 'Aleatória pode tirar os populares.', 'Sem política, o cache cheio não tem como decidir o que sai.']],
    5: ['cache-cdn/met-3', ['Um milhão de consultas derruba o banco por um dado que quase não muda.', 'Muda pouco e é muito lido: perfeito para cache e CDN, com TTL curto ou invalidação.', 'O navegador ainda precisa buscar os dados em algum lugar.', 'Bloquear usuários perde vendas sem necessidade.']],
    6: ['cache-cdn/alg-4', ['Espera o banco.', 'É a troca dessa estratégia.', 'A escrita vai ao banco.', 'É validade, não forma de escrita.']],
    7: ['cache-cdn/alg-5', ['Demoraria até um dia.', 'Atualiza quando muda.', 'Não faz sentido.', 'Não muda a validade.']],
    8: ['cache-cdn/met-4', ['Ignora as faltas.', 'É a média ponderada.', 'Seria com 50% de acerto.', 'Seria sem acerto nenhum.']],
    9: ['cache-cdn/met-5', ['É o despejo constante.', 'Só seria falso se tudo coubesse.']],
    10: ['cache-cdn/alg-4', ['Sem releitura não há ganho.', 'Gasta memória sem retorno.', 'O tempo não cria leituras.', 'Cache é cópia, não substituto.']]
  };
  return [
    q(1, 'multipla', 'Qual é o principal benefício do cache?', ['Dados sempre atualizados', 'Respostas em milissegundos e menos carga no banco', 'Escritas mais rápidas', 'Menos servidores de aplicação'], 1, 'pros',
      'O cache guarda cópias das respostas mais pedidas, evitando consultas repetidas ao banco.'),
    q(2, 'vf', 'Um item em cache pode estar diferente do valor atual no banco.', V, 0, 'contras',
      'Verdadeiro. Preço ou estoque em cache pode estar desatualizado. É o trade-off: velocidade em troca de dados um pouco velhos.'),
    q(3, 'cenario', 'Milhares de chaves criadas juntas expiram no mesmo segundo e o banco recebe uma enxurrada de consultas. O que reduz o risco?', ['TTL idêntico para tudo', 'TTL com variação aleatória (jitter) e coalescência de requisições', 'Remover o cache', 'Aumentar o TTL para 1 ano'], 1, 'aprofundamento',
      'O jitter espalha as expirações e a coalescência (single flight) deixa só uma requisição ir ao banco por chave. Isso combate o cache stampede.'),
    q(4, 'multipla', 'Uma varredura de itens que serão lidos uma única vez expulsa os itens populares do cache. Que política protege melhor?', ['LRU', 'LFU', 'Aleatória', 'Nenhuma'], 1, 'aprofundamento',
      'LFU descarta o item lido menos vezes, protegendo os sempre populares. No LRU a varredura expulsaria tudo.'),
    q(5, 'cenario', 'A página de um produto em promoção é vista por 1 milhão de pessoas e muda poucas vezes por hora. Qual é a melhor abordagem?', ['Consultar o banco a cada visita', 'Servir do cache e da CDN', 'Gerar a página só no navegador', 'Bloquear novos acessos'], 1, 'situacao-ideal',
      'Conteúdo muito lido e pouco alterado é o caso ideal do cache: evita 1 milhão de consultas iguais.'),
    q(6, 'multipla', 'Qual estratégia responde mais rápido à escrita, com risco de perder dados se o cache cair?', ['Write-through', 'Write-behind', 'Cache-aside', 'TTL'], 1, 'aprofundamento',
      'O write-behind confirma antes de o banco gravar.'),
    q(7, 'cenario', 'O preço precisa refletir a mudança em segundos. O que fazer?', ['TTL de um dia', 'Invalidar a chave por evento quando o preço muda', 'Desligar o banco', 'Aumentar a memória'], 1, 'aprofundamento',
      'O evento remove o dado velho na hora.'),
    q(8, 'multipla', 'Com 2 ms no acerto, 80 ms na falta e 90% de acerto, a latência média fica perto de:', ['2 ms', '10 ms', '41 ms', '80 ms'], 1, 'aprofundamento',
      '0,9 × 2 + 0,1 × 80 = 9,8 ms.'),
    q(9, 'vf', 'Quando o conjunto de itens mais usados não cabe na memória, a taxa de acerto cai.', V, 0, 'aprofundamento',
      'Verdadeiro. Os itens são despejados antes de serem reusados.'),
    q(10, 'cenario', 'Para um dado que quase nunca é relido, o cache ajuda?', ['Sempre ajuda', 'Pouco: ocupa memória e quase não há acerto', 'Ajuda se o TTL for enorme', 'Substitui o banco'], 1, 'trade-off',
      'Cache vale quando há releitura.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
