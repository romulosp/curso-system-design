/* Padrão 2 · Cache e CDN (fonte: Guia dos 10 padrões, nível 1). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'cache-cdn', nivel: 1, ordem: 2, numero: 2,
    titulo: 'Cache e CDN',
    resumo: 'Guardar respostas caras em memória e copiar conteúdo pesado para perto do usuário.',
    oQueE: [
      'Cache guarda o resultado de uma consulta cara em memória (Redis, Memcached) para que a próxima pessoa receba a resposta sem tocar no banco.',
      'A CDN faz o mesmo com imagens, vídeos e páginas, copiando o conteúdo para servidores perto do usuário.',
      'Estratégias de escrita: cache-aside (a aplicação lê do cache e, se faltar, busca no banco e grava no cache), write-through (grava no cache e no banco juntos) e write-behind (grava no cache e o banco depois).'
    ],
    situacaoIdeal: 'A página de um produto em promoção é vista por 1 milhão de pessoas e muda poucas vezes por hora. Servir do cache evita 1 milhão de consultas iguais ao banco.',
    pros: [
      'Respostas em milissegundos e muito menos carga no banco',
      'A CDN absorve a maior parte do tráfego de imagens e vídeos antes de chegar ao seu servidor',
      'Barato perto do custo de escalar o banco'
    ],
    contras: [
      'Dado desatualizado: preço ou estoque no cache pode estar diferente do banco',
      'Invalidar o cache na hora certa é difícil e fonte clássica de bugs',
      'Se o cache cai ou expira tudo de uma vez, milhares de requisições batem no banco ao mesmo tempo (cache stampede)'
    ],
    tradeOff: 'Velocidade e economia em troca de aceitar dados um pouco velhos.',
    exemplos: [
      'O Facebook publicou como usa milhares de servidores Memcached para servir o feed sem sobrecarregar o MySQL.',
      'A Netflix instala servidores próprios da sua CDN (Open Connect) dentro dos provedores de internet, inclusive no Brasil.',
      'Globoplay e YouTube dependem de CDN para transmitir jogos e lives com milhões de pessoas ao mesmo tempo.'
    ],
    estudoDeCaso: {
      titulo: 'O preço velho na vitrine',
      situacao: 'Uma loja mudava o preço, mas a página mostrava o antigo por até uma hora.',
      decisao: 'Apagar a chave do produto por evento na mudança de preço e manter o TTL curto como segurança.',
      resultado: 'O preço novo passou a aparecer em segundos, sem perder a taxa de acerto do restante do catálogo.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'LRU (menos usado recentemente)', explicacao: 'Quando o cache enche, descarta o item que ficou mais tempo sem ser lido. Bom para tráfego com "moda" que muda com o tempo.' },
        { nome: 'LFU (menos usado em frequência)', explicacao: 'Descarta o item lido menos vezes. Protege itens sempre populares contra uma varredura de itens únicos que expulsaria tudo no LRU.' },
        { nome: 'TTL com variação aleatória (jitter)', explicacao: 'Cada item expira em, por exemplo, 300 s ± 10%. Evita que milhares de chaves criadas juntas expirem no mesmo segundo.' },
        { nome: 'Coalescência de requisições (single flight)', explicacao: 'Quando uma chave falta, só uma requisição vai ao banco e as demais esperam o mesmo resultado. É a principal defesa contra cache stampede.' },
        { nome: 'Cache-aside, write-through e write-behind', explicacao: 'No cache-aside a aplicação lê o banco quando falta no cache. No write-through grava nos dois juntos. No write-behind grava no cache e depois no banco, com risco de perda.' },
        { nome: 'Invalidação por evento', explicacao: 'Quando o dado muda, um evento apaga ou atualiza a chave, sem esperar o TTL.' }
      ],
      metricas: [
        { nome: 'Taxa de acerto (hit ratio)', explicacao: 'Acertos ÷ leituras. Com 95% de acerto, o banco recebe só 5% das leituras; caindo para 90%, a carga no banco dobra.' },
        { nome: 'Taxa de despejo (evictions)', explicacao: 'Despejos altos indicam cache pequeno para o conjunto de dados quente.' },
        { nome: 'Idade dos dados (staleness)', explicacao: 'Quanto tempo, no pior caso, o usuário vê um dado velho. Define o TTL aceitável por tipo de dado: preço, 30 s; foto de perfil, horas.' },
        { nome: 'Offload da CDN', explicacao: 'Percentual de bytes servidos pela CDN sem chegar à origem. Em sites de mídia passa de 90%.' },
        { nome: 'Latência de acerto e de falta', explicacao: 'Quanto demora quando está no cache e quando precisa ir à origem. A média depende das duas e da taxa de acerto.' },
        { nome: 'Memória usada pelo cache', explicacao: 'Quando a memória enche, itens são despejados. Se o conjunto quente não cabe, a taxa de acerto despenca.' }
      ],
      modosDeFalha: [
        { falha: 'Cache stampede: uma chave popular expira e milhares de requisições vão ao banco juntas.', mitigacao: 'Single flight, renovação antecipada antes do TTL e TTL com jitter.' },
        { falha: 'Cache frio após reinício: o banco recebe 100% das leituras de uma vez.', mitigacao: 'Aquecimento antes de liberar tráfego e réplicas do cache em mais de uma zona.' },
        { falha: 'Dado errado servido depois de uma escrita (preço antigo).', mitigacao: 'Invalidar ou atualizar a chave na escrita e usar TTL curto para dados sensíveis; nunca cachear saldo ou estoque crítico sem confirmação.' },
        { falha: 'Hot key: uma única chave recebe tráfego demais para um nó do Redis.', mitigacao: 'Cache local em memória por alguns segundos e réplicas de leitura da chave.' }
      ],
      capacidade: {
        enunciado: 'O site faz 50.000 leituras/s de páginas de produto. O banco aguenta 4.000 consultas/s. Qual taxa de acerto mínima do cache?',
        passos: [
          'Leituras que podem chegar ao banco: no máximo 4.000/s; trabalhando a 70% de folga, 2.800/s.',
          'Fração permitida de faltas: 2.800 ÷ 50.000 = 5,6%.',
          'Taxa de acerto mínima: 100% − 5,6% = 94,4%.',
          'Memória: 200.000 produtos quentes × 20 KB por página = 4 GB; com 2 réplicas e folga, cerca de 12 GB de cache.'
        ],
        resultado: 'Cache com pelo menos 95% de acerto e cerca de 12 GB; abaixo disso o banco satura no pico.'
      }
    },
    errosEntrevista: [
      'Colocar cache sem dizer como e quando invalidar.',
      'Ignorar o cache stampede na expiração de chaves populares.',
      'Cachear dados que precisam ser exatos, como saldo ou estoque no momento da compra.',
      'Não diferenciar cache de aplicação (Redis) de CDN (conteúdo estático perto do usuário).'
    ],
    laboratorio: 'cache',
    questoes: ['cache-cdn-q1', 'cache-cdn-q2', 'cache-cdn-q3', 'cache-cdn-q4', 'cache-cdn-q5', 'cache-cdn-q6', 'cache-cdn-q7', 'cache-cdn-q8', 'cache-cdn-q9', 'cache-cdn-q10']
  };
});
