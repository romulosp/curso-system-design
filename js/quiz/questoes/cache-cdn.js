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
    1: ['cache-cdn/met-0', ['Cache pode estar desatualizado; é o preço que se paga.', 'Certo: a leitura vem da memória e o banco é poupado.', 'O cache acelera leituras; a escrita ainda vai ao banco.', 'Pode ajudar, mas o benefício principal é na leitura e no banco.']],
    2: ['quiz/cache-cdn-q2', ['Certo: a cópia fica velha até expirar ou ser apagada.', 'Só seria falso se o cache fosse atualizado no mesmo instante de toda escrita, o que não é garantido.']],
    3: ['cache-cdn/alg-2', ['TTL idêntico é justamente o que faz tudo vencer junto.', 'Certo: o sorteio espalha os vencimentos e a coalescência deixa um só pedido ir ao banco.', 'Sem cache, o banco recebe todas as leituras o tempo todo.', 'Um ano de TTL deixa os dados velhos e não resolve quando vencer.']],
    4: ['cache-cdn/alg-1', ['No LRU os itens da varredura viram os mais recentes e expulsam os populares.', 'Certo: o item lido uma vez sai antes do popular.', 'Sorteio pode tirar justamente os populares.', 'Sem política, o cache cheio não tem como decidir.']],
    5: ['cache-cdn/met-3', ['Um milhão de consultas ao banco para um dado que quase não muda.', 'Certo: muito lido e pouco alterado é o caso ideal de cache e CDN.', 'O navegador ainda precisaria buscar os dados em algum lugar.', 'Bloquear usuários perde vendas sem necessidade.']],
    6: ['cache-cdn/alg-4', ['Write-through espera gravar no cache e no banco: mais lento e mais seguro.', 'Certo: responde antes de o banco gravar, e pode perder o que não foi repassado.', 'No cache-aside a escrita vai direto ao banco.', 'TTL é prazo de validade, não um jeito de escrever.']],
    7: ['cache-cdn/alg-5', ['O preço antigo poderia ficar até um dia inteiro.', 'Certo: a chave é apagada no momento da mudança.', 'Desligar o banco não faz sentido.', 'Memória maior não muda a validade do dado.']],
    8: ['cache-cdn/met-4', ['2 ms ignora os 10% que demoram 80 ms.', 'Certo: 0,9 × 2 + 0,1 × 80 = 9,8 ms.', '41 ms seria com 50% de acerto: (2 + 80) ÷ 2.', '80 ms seria sem nenhum acerto.']],
    9: ['cache-cdn/met-5', ['Certo: os itens são despejados antes de serem reaproveitados.', 'Só seria falso se todo o conjunto quente coubesse na memória.']],
    10: ['cache-cdn/alg-4', ['Sem releitura não há ganho.', 'Certo: gasta memória sem retorno.', 'Tempo de validade longo não cria novas leituras.', 'Cache é cópia, não substitui o banco.']]
  };
  return [
    q(1, 'multipla', 'Qual é o principal benefício do cache?', ['Dados sempre atualizados', 'Respostas em milissegundos e menos carga no banco', 'Escritas mais rápidas', 'Menos servidores de aplicação'], 1, 'pros',
      'Buscar na memória leva cerca de 1 ou 2 ms; consultar o banco costuma levar dezenas de ms. Guardando em memória as respostas mais pedidas, a maioria dos usuários é atendida rápido e o banco deixa de repetir a mesma consulta. Com 95% de acerto, o banco recebe só 5 de cada 100 leituras.'),
    q(2, 'vf', 'Um item em cache pode estar diferente do valor atual no banco.', V, 0, 'contras',
      'Verdadeiro. O cache é uma cópia tirada num momento. Se o banco muda depois e a cópia não expirou (TTL) nem foi apagada, quem lê o cache vê o valor antigo. É o trade-off: velocidade em troca de dados que podem estar um pouco velhos.'),
    q(3, 'cenario', 'Milhares de chaves criadas juntas expiram no mesmo segundo e o banco recebe uma enxurrada de consultas. O que reduz o risco?', ['TTL idêntico para tudo', 'TTL com variação aleatória (jitter) e coalescência de requisições', 'Remover o cache', 'Aumentar o TTL para 1 ano'], 1, 'aprofundamento',
      'Se muitas chaves foram criadas juntas com o mesmo TTL (tempo de validade), todas vencem no mesmo segundo e todas as leituras vão ao banco juntas (cache stampede). Somar um sorteio ao TTL (jitter; por exemplo 300 s ± 10%, entre 270 e 330 s) espalha os vencimentos. E com coalescência, para cada chave que falta, só um pedido vai ao banco e os outros esperam o resultado.'),
    q(4, 'multipla', 'Uma varredura de itens que serão lidos uma única vez expulsa os itens populares do cache. Que política protege melhor?', ['LRU', 'LFU', 'Aleatória', 'Nenhuma'], 1, 'aprofundamento',
      'Quando a memória enche, a política decide o que sai. LRU tira o que há mais tempo não é lido; numa varredura, os itens lidos uma única vez são os mais recentes e expulsam os populares. LFU tira o que foi lido menos vezes: o item lido 1 vez sai antes do item lido 10.000 vezes.'),
    q(5, 'cenario', 'A página de um produto em promoção é vista por 1 milhão de pessoas e muda poucas vezes por hora. Qual é a melhor abordagem?', ['Consultar o banco a cada visita', 'Servir do cache e da CDN', 'Gerar a página só no navegador', 'Bloquear novos acessos'], 1, 'situacao-ideal',
      'A página é lida 1 milhão de vezes e muda poucas vezes por hora: quase todas as leituras dão a mesma resposta. Guardar essa resposta no cache e na CDN (cópias perto do usuário) faz o banco trabalhar só quando algo muda. O TTL curto ou a invalidação na mudança cuidam da atualização.'),
    q(6, 'multipla', 'Qual estratégia responde mais rápido à escrita, com risco de perder dados se o cache cair?', ['Write-through', 'Write-behind', 'Cache-aside', 'TTL'], 1, 'aprofundamento',
      'Write-behind grava primeiro no cache (memória, rápido) e confirma; o banco é atualizado depois. A resposta é rápida porque não espera o banco. O risco: se o cache cair antes de repassar, essas escritas se perdem.'),
    q(7, 'cenario', 'O preço precisa refletir a mudança em segundos. O que fazer?', ['TTL de um dia', 'Invalidar a chave por evento quando o preço muda', 'Desligar o banco', 'Aumentar a memória'], 1, 'aprofundamento',
      'Com TTL, o dado velho pode durar até o fim do prazo. Para refletir em segundos, quem muda o preço publica um evento que apaga (invalida) a chave; a próxima leitura busca o valor novo no banco. O TTL curto fica como segurança caso o evento se perca.'),
    q(8, 'multipla', 'Com 2 ms no acerto, 80 ms na falta e 90% de acerto, a latência média fica perto de:', ['2 ms', '10 ms', '41 ms', '80 ms'], 1, 'aprofundamento',
      'A latência média é a média ponderada: cada caso conta pela frequência. 90% das leituras acertam e levam 2 ms; os outros 10% faltam e levam 80 ms. Conta: 0,9 × 2 = 1,8 ms; 0,1 × 80 = 8 ms; soma 9,8 ms, perto de 10. Note que os 10% de faltas pesam mais que os 90% de acertos.'),
    q(9, 'vf', 'Quando o conjunto de itens mais usados não cabe na memória, a taxa de acerto cai.', V, 0, 'aprofundamento',
      'Verdadeiro. O "conjunto quente" são os itens pedidos o tempo todo. Se ele ocupa 10 GB e o cache tem 4 GB, para entrar um item outro precisa sair, muitas vezes antes de ser lido de novo. Resultado: mais faltas e mais carga no banco.'),
    q(10, 'cenario', 'Para um dado que quase nunca é relido, o cache ajuda?', ['Sempre ajuda', 'Pouco: ocupa memória e quase não há acerto', 'Ajuda se o TTL for enorme', 'Substitui o banco'], 1, 'trade-off',
      'O cache só ganha quando o mesmo item é lido várias vezes: a primeira busca no banco, as próximas na memória. Se o dado quase nunca é relido, ele ocupa espaço que poderia servir a um item popular e quase não gera acerto.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
