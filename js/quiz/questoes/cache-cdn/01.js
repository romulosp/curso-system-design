/* Cache e CDN, questões 1 a 25. Inclui as dez questões publicadas anteriormente. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '01.js', lista); }
})(typeof self !== 'undefined' ? self : this, (function () {
  'use strict';

  var fontes = {
    curso: ['original', 'Treinamento de System Design, Cache e CDN'],
    ifmg: ['concurso', 'IFMG, Analista de TI, Infraestrutura e Redes, questão 22'],
    ifsul: ['concurso', 'IFSul, edital 133/2024, Área 21, questões 18 e 19'],
    mpce: ['concurso', 'CEBRASPE, MPCE 2025, caderno 055_MPCE_005_01, item 107'],
    cache: ['entrevista', 'Hello Interview, Caching for System Design Interviews'],
    distribuido: ['entrevista', 'Hello Interview, Design a Distributed Cache'],
    video: ['entrevista', 'Hello Interview, Design YouTube'],
    links: ['entrevista', 'Hello Interview, Design Bitly'],
    arquivos: ['entrevista', 'Hello Interview, Design Dropbox']
  };

  function q(n, tipo, dificuldade, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'cache-cdn-q' + n, modulo: 'cache-cdn', tipo: tipo, secao: secao, dificuldade: dificuldade,
      tema: 'cache-cdn-' + tema, grupo: 'cache-cdn-' + grupo,
      fonte: { tipo: fontes[fonte][0], referencia: fontes[fonte][1] },
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }

  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }

  function etapa(n) { return { etapa: n }; }

  return [
    q(1, "multipla", "facil", "pros", "carga-origem", "proposito-do-cache", "curso", "Qual é o principal benefício do cache?",
      "Buscar na memória leva cerca de 1 ou 2 ms; consultar o banco costuma levar dezenas de ms. Guardando em memória as respostas mais pedidas, a maioria dos usuários é atendida rápido e o banco deixa de repetir a mesma consulta. Com 95% de acerto, o banco recebe só 5 de cada 100 leituras.", {
        alternativas: ["Dados sempre atualizados", "Respostas em milissegundos e menos carga no banco", "Escritas mais rápidas", "Menos servidores de aplicação"], correta: 1, animacao: "cache-cdn/met-0",
        porque: ["Cache pode estar desatualizado; é o preço que se paga.", "Certo: a leitura vem da memória e o banco é poupado.", "O cache acelera leituras; a escrita ainda vai ao banco.", "Pode ajudar, mas o benefício principal é na leitura e no banco."]
      }),
    q(2, "vf", "facil", "contras", "idade-do-dado", "copia-desatualizada", "curso", "Um item em cache pode estar diferente do valor atual no banco.",
      "Verdadeiro. O cache é uma cópia tirada num momento. Se o banco muda depois e a cópia não expirou (TTL) nem foi apagada, quem lê o cache vê o valor antigo. É o trade-off: velocidade em troca de dados que podem estar um pouco velhos.", {
        alternativas: ["Verdadeiro", "Falso"], correta: 0, animacao: "quiz/cache-cdn-q2",
        porque: ["Certo: a cópia fica velha até expirar ou ser apagada.", "Só seria falso se o cache fosse atualizado no mesmo instante de toda escrita, o que não é garantido."]
      }),
    q(3, "cenario", "dificil", "aprofundamento", "stampede", "expiracao-agrupada-e-por-chave", "curso", "Milhares de chaves criadas juntas expiram no mesmo segundo e o banco recebe uma enxurrada de consultas. O que reduz o risco?",
      "Se muitas chaves foram criadas juntas com o mesmo TTL (tempo de validade), todas vencem no mesmo segundo e todas as leituras vão ao banco juntas (cache stampede). Somar um sorteio ao TTL (jitter; por exemplo 300 s ± 10%, entre 270 e 330 s) espalha os vencimentos. E com coalescência, para cada chave que falta, só um pedido vai ao banco e os outros esperam o resultado.", {
        alternativas: ["TTL idêntico para tudo", "TTL com variação aleatória (jitter) e coalescência de requisições", "Remover o cache", "Aumentar o TTL para 1 ano"], correta: 1, animacao: "cache-cdn/alg-2",
        porque: ["TTL idêntico é justamente o que faz tudo vencer junto.", "Certo: o sorteio espalha os vencimentos e a coalescência deixa um só pedido ir ao banco.", "Sem cache, o banco recebe todas as leituras o tempo todo.", "Um ano de TTL deixa os dados velhos e não resolve quando vencer."]
      }),
    q(4, "multipla", "media", "aprofundamento", "despejo", "lfu-contra-varredura", "curso", "Uma varredura de itens que serão lidos uma única vez expulsa os itens populares do cache. Que política protege melhor?",
      "Quando a memória enche, a política decide o que sai. LRU tira o que há mais tempo não é lido; numa varredura, os itens lidos uma única vez são os mais recentes e expulsam os populares. LFU tira o que foi lido menos vezes: o item lido 1 vez sai antes do item lido 10.000 vezes.", {
        alternativas: ["LRU", "LFU", "Aleatória", "Nenhuma"], correta: 1, animacao: "cache-cdn/alg-1",
        porque: ["No LRU os itens da varredura viram os mais recentes e expulsam os populares.", "Certo: o item lido uma vez sai antes do popular.", "Sorteio pode tirar justamente os populares.", "Sem política, o cache cheio não tem como decidir."]
      }),
    q(5, "cenario", "media", "situacao-ideal", "localidade", "popular-e-estavel", "curso", "A página de um produto em promoção é vista por 1 milhão de pessoas e muda poucas vezes por hora. Qual é a melhor abordagem?",
      "A página é lida 1 milhão de vezes e muda poucas vezes por hora: quase todas as leituras dão a mesma resposta. Guardar essa resposta no cache e na CDN (cópias perto do usuário) faz o banco trabalhar só quando algo muda. O TTL curto ou a invalidação na mudança cuidam da atualização.", {
        alternativas: ["Consultar o banco a cada visita", "Servir do cache e da CDN", "Gerar a página só no navegador", "Bloquear novos acessos"], correta: 1, animacao: "cache-cdn/met-3",
        porque: ["Um milhão de consultas ao banco para um dado que quase não muda.", "Certo: muito lido e pouco alterado é o caso ideal de cache e CDN.", "O navegador ainda precisaria buscar os dados em algum lugar.", "Bloquear usuários perde vendas sem necessidade."]
      }),
    q(6, "multipla", "facil", "aprofundamento", "escrita", "reconhecer-write-behind", "curso", "Qual estratégia responde mais rápido à escrita, com risco de perder dados se o cache cair?",
      "Write-behind grava primeiro no cache (memória, rápido) e confirma; o banco é atualizado depois. A resposta é rápida porque não espera o banco. O risco: se o cache cair antes de repassar, essas escritas se perdem.", {
        alternativas: ["Write-through", "Write-behind", "Cache-aside", "TTL"], correta: 1, animacao: "cache-cdn/alg-4",
        porque: ["Write-through espera gravar no cache e no banco: mais lento e mais seguro.", "Certo: responde antes de o banco gravar, e pode perder o que não foi repassado.", "No cache-aside a escrita vai direto ao banco.", "TTL é prazo de validade, não um jeito de escrever."]
      }),
    q(7, "cenario", "media", "aprofundamento", "invalidacao", "evento-de-alteracao-de-preco", "curso", "O preço precisa refletir a mudança em segundos. O que fazer?",
      "Com TTL, o dado velho pode durar até o fim do prazo. Para refletir em segundos, quem muda o preço publica um evento que apaga (invalida) a chave; a próxima leitura busca o valor novo no banco. O TTL curto fica como segurança caso o evento se perca.", {
        alternativas: ["TTL de um dia", "Invalidar a chave por evento quando o preço muda", "Desligar o banco", "Aumentar a memória"], correta: 1, animacao: "cache-cdn/alg-5",
        porque: ["O preço antigo poderia ficar até um dia inteiro.", "Certo: a chave é apagada no momento da mudança.", "Desligar o banco não faz sentido.", "Memória maior não muda a validade do dado."]
      }),
    q(8, "multipla", "media", "aprofundamento", "latencia", "media-ponderada-por-acerto", "curso", "Com 2 ms no acerto, 80 ms na falta e 90% de acerto, a latência média fica perto de:",
      "A latência média é a média ponderada: cada caso conta pela frequência. 90% das leituras acertam e levam 2 ms; os outros 10% faltam e levam 80 ms. Conta: 0,9 × 2 = 1,8 ms; 0,1 × 80 = 8 ms; soma 9,8 ms, perto de 10. Note que os 10% de faltas pesam mais que os 90% de acertos.", {
        alternativas: ["2 ms", "10 ms", "41 ms", "80 ms"], correta: 1, animacao: "cache-cdn/met-4",
        porque: ["2 ms ignora os 10% que demoram 80 ms.", "Certo: 0,9 × 2 + 0,1 × 80 = 9,8 ms.", "41 ms seria com 50% de acerto: (2 + 80) ÷ 2.", "80 ms seria sem nenhum acerto."]
      }),
    q(9, "vf", "media", "aprofundamento", "memoria", "conjunto-quente-maior-que-capacidade", "curso", "Quando o conjunto de itens mais usados não cabe na memória, a taxa de acerto cai.",
      "Verdadeiro. O \"conjunto quente\" são os itens pedidos o tempo todo. Se ele ocupa 10 GB e o cache tem 4 GB, para entrar um item outro precisa sair, muitas vezes antes de ser lido de novo. Resultado: mais faltas e mais carga no banco.", {
        alternativas: ["Verdadeiro", "Falso"], correta: 0, animacao: "cache-cdn/met-5",
        porque: ["Certo: os itens são despejados antes de serem reaproveitados.", "Só seria falso se todo o conjunto quente coubesse na memória."]
      }),
    q(10, "cenario", "media", "trade-off", "admissao", "item-quase-nunca-relido", "curso", "Para um dado que quase nunca é relido, o cache ajuda?",
      "O cache só ganha quando o mesmo item é lido várias vezes: a primeira busca no banco, as próximas na memória. Se o dado quase nunca é relido, ele ocupa espaço que poderia servir a um item popular e quase não gera acerto.", {
        alternativas: ["Sempre ajuda", "Pouco: ocupa memória e quase não há acerto", "Ajuda se o TTL for enorme", "Substitui o banco"], correta: 1, animacao: "cache-cdn/alg-4",
        porque: ["Sem releitura não há ganho.", "Certo: gasta memória sem retorno.", "Tempo de validade longo não cria novas leituras.", "Cache é cópia, não substitui o banco."]
      }),
    q(11, 'multipla', 'facil', 'o-que-e', 'topologia-cdn', 'distinguir-cdn-de-vpn', 'ifmg',
      'Que nome recebe a rede que atende arquivos públicos por pontos de entrega mais próximos dos usuários?',
      'Uma CDN distribui respostas de conteúdo entre pontos de presença. Cada ponto pode servir uma cópia sem consultar a origem para todos os pedidos repetidos.', {
        alternativas: ['Rede privada virtual', 'CDN', 'Banco principal', 'Fila de gravação'], correta: 1,
        porque: ['A VPN conecta redes ou usuários em um túnel.', 'Uma CDN entrega conteúdo a partir de locais distribuídos.',
          'Um banco principal é a autoridade de dados, não a rede de entrega.', 'Uma fila organiza trabalho pendente.']
      }),
    q(12, 'multipla', 'media', 'casos', 'roteamento-de-borda', 'falha-de-borda-com-alternativa-regional', 'ifsul',
      'Num ensaio de entrega regional, o ponto de presença inicialmente escolhido falha. Qual mudança deve ocorrer para que a CDN continue atendendo?',
      'O ponto de presença precisa estar de pé para entregar conteúdo. O sistema de roteamento pode usar outro nó disponível, mesmo que temporariamente mais distante ou com menor taxa de acerto.', {
        contexto: 'Dois pontos podem servir a mesma região. Um terceiro pertence a uma região mais distante. O mais próximo está fora e o segundo ainda tem conteúdo e folga.',
        alternativas: ['Continuar indicando o ponto que falhou até seus objetos expirarem.', 'Aguardar gravação de um novo objeto em todos os nós.',
          'Encaminhar novas solicitações ao ponto regional saudável.', 'Trocar o nome dos arquivos do catálogo.'],
        correta: 2, porque: ['Validade do conteúdo não restaura um nó indisponível.', 'O ponto saudável já pode receber solicitações.',
          'O roteamento muda o destino sem depender da volta do nó com falha.', 'O nome dos arquivos não corrige o alvo da rede.']
      }),
    q(13, 'cenario', 'dificil', 'pros', 'medicao', 'cache-local-versus-tempo-do-banco', 'mpce',
      'O banco ficou menos ocupado, porém o p95 da página piorou. Qual teste esclarece se parte do benefício foi consumida pela nova camada de cache?',
      'Um cache pode aliviar o banco e ao mesmo tempo acrescentar uma viagem a cada tentativa de leitura. Separar hit e miss com tempos por etapa revela se os acertos ainda compensam e se as faltas ficaram mais caras.', {
        contexto: 'A equipe substituiu um cache local por um cluster remoto para compartilhar resultados. A taxa de acerto subiu, mas clientes de filiais mais distantes reclamam da página.',
        alternativas: ['Comparar p95 da página por filial, separando acertos, faltas e tempo de consulta ao cluster.',
          'Usar apenas CPU média do banco como medida da experiência.',
          'Aumentar o TTL para todos os objetos antes de acompanhar latência.',
          'Concluir que a rede não interfere porque a taxa de acerto aumentou.'],
        correta: 0, porque: ['A medição discrimina custo de rede, vantagem do hit e penalidade do miss.',
          'CPU do banco mede a infraestrutura e não a espera do cliente.', 'Uma mudança de TTL não identifica a etapa que piorou.',
          'Um acerto remoto pode levar mais tempo que uma decisão local.']
      }),
    q(14, 'varias', 'dificil', 'trade-off', 'chaves', 'variantes-publicas-sem-vazamento', 'cache',
      'Quais decisões permitem reutilizar a parte pública de uma página sem misturar experiências de usuários distintos?',
      'Uma chave reúne somente solicitações que podem receber os mesmos bytes. Tratar o bloco autenticado separadamente evita compartilhar dados pessoais ao mesmo tempo que preserva o ganho no conteúdo público.', {
        contexto: 'Um portal oferece a mesma descrição para pessoas com o mesmo idioma. A página também mostra o nome da pessoa logada e recomendações quando sua sessão está ativa.',
        alternativas: ['Servir a descrição pública por chave que distingue o idioma.', 'Salvar a página inteira para todos pela mesma chave.',
          'Buscar o bloco autenticado por caminho que não compartilha respostas entre usuários.',
          'Uma mesma chave de idioma basta para o nome pessoal se os textos forem curtos.'],
        corretas: [0, 2], porque: ['Variações públicas devem fazer parte da chave.',
          'A mesma chave compartilharia o nome e as recomendações.',
          'Separar a parte privada conserva a autorização e o cache útil.', 'Tamanho não altera o caráter pessoal da resposta.']
      }),
    q(15, 'varias', 'dificil', 'casos', 'hot-key', 'chave-quente-leitura-com-atraso-aceito', 'distribuido',
      'Quais medidas aliviam o nó que guarda uma chave muito popular sem retirar a garantia de idade máxima?',
      'Uma cópia local por pouco tempo pode diluir a leitura repetida, desde que o limite de atualização seja preservado. Réplicas habilitadas para a mesma chave também podem dividir carga, mas sua idade precisa entrar no cálculo da resposta.', {
        contexto: 'O placar de um torneio domina 40% das leituras em uma única chave. O nó dono está saturado e outros nós têm folga. O produto aceita dois segundos de atraso.',
        alternativas: ['Manter uma cópia local com prazo curto e controlar a idade total.',
          'Adicionar shards sem replicar nem mudar a distribuição daquela chave.',
          'Distribuir leituras da chave entre réplicas com atraso monitorado.',
          'Aceitar um TTL de cinco minutos para reduzir a frequência de atualização.'],
        corretas: [0, 2], porque: ['Cópias locais retiram consultas repetidas do proprietário e o prazo controla atraso.',
          'A chave continua pertencendo a um único shard.', 'Réplicas podem dividir a carga se a idade continuar dentro do limite.',
          'Cinco minutos ultrapassam o compromisso de dois segundos.']
      }),
    q(16, 'varias', 'dificil', 'contras', 'stampede', 'protecao-origem-campanha-cache-frio', 'mpce',
      'Quais mudanças tornam a estreia do novo cache mais segura para a origem durante a primeira campanha?',
      'O banco sofre com o volume somado de chaves desconhecidas e consultas simultâneas pela mesma chave. Aquecer itens mais procurados, combinar cargas repetidas e controlar a liberação do tráfego atacam mecanismos distintos.', {
        contexto: 'O lançamento começa com cluster vazio e há um conjunto de páginas populares conhecido. A origem suporta o tráfego normal com cache, mas não consegue sustentar todos os misses de uma estreia.',
        alternativas: ['Aquecer primeiro somente as páginas mais procuradas dentro de uma cota de leitura.',
          'Liberar todo o tráfego antes de decidir como carregar as faltas.', 'Agrupar preenchimentos concorrentes para uma mesma chave.',
          'Liberar os usuários por etapas enquanto acompanha capacidade do banco.'],
        corretas: [0, 2, 3], porque: ['O aquecimento antecipado usa capacidade controlada.',
          'O cluster frio deixa a maior parte das solicitações cair na origem.',
          'A combinação evita repetir a consulta por cada visitante da mesma página.',
          'A liberação gradual mantém a pressão dentro do limite observado.']
      }),
    q(17, 'ordenar', 'dificil', 'caso', 'invalidacao', 'validar-versao-antes-de-preencher', 'links',
      'Ordene o tratamento de uma alteração de link quando uma leitura anterior ainda pode terminar depois da mudança.',
      'Invalidar uma chave não cancela uma leitura antiga em trânsito. Uma versão conhecida permite impedir que essa leitura preencha a chave com dados anteriores ao commit.', {
        contexto: 'Uma leitura da versão anterior já consultou o banco e aguarda para preencher o cache. O serviço publicou a mudança somente depois do commit e aplica um piso de versão junto da invalidação.',
        itens: ['Confirmar no banco a mudança para uma versão maior.', 'Distribuir a invalidação com o piso da nova versão.',
          'Ao concluir uma leitura em trânsito, comparar sua versão com o piso de atualização.',
          'Ignorar o preenchimento se a leitura trouxer versão menor que o piso.'],
        porque: ['O commit determina a nova versão autoritativa.', 'A invalidação informa qual versão mínima será aceita.',
          'A leitura original pode ter capturado um valor anterior ao commit.', 'O valor antigo não pode restaurar a entrada invalidada.']
      }),
    q(18, 'ordenar', 'dificil', 'exemplos', 'topologia-cdn', 'popularidade-regional-com-limite-de-origem', 'ifsul',
      'Ordene a canarização de um novo ponto de entrega de vídeos, sem enviar tráfego antes de aquecer o conjunto da sua região.',
      'Conteúdo popular muda conforme o público atendido por cada ponto. O aquecimento gradual e a inspeção da taxa de faltas evitam que a expansão de borda seja um pico involuntário na origem.', {
        contexto: 'A origem aceita aquecimento desde que esteja sob limite de banda. A equipe deve medir estabilidade com uma pequena parcela do tráfego antes de ampliar.',
        itens: ['Identificar os vídeos mais buscados pelos clientes da região que vai migrar.',
          'Preencher o ponto com os vídeos escolhidos respeitando a banda da origem.',
          'Encaminhar uma parcela dos clientes ao novo ponto e medir o tráfego de falta.',
          'Ampliar a migração se a entrega e a banda da origem permanecerem estáveis.'],
        porque: ['O histórico da região determina o conjunto prioritário.',
          'O novo ponto precisa estar aquecido antes da migração.',
          'O primeiro tráfego limitado verifica o efeito no ambiente real.',
          'A expansão depende de uma evidência de estabilidade.']
      }),
    q(19, 'associar', 'dificil', 'erros', 'diagnostico', 'despejo-idade-vazao-metricas', 'mpce',
      'Associe cada sinal observado durante a adoção de cache ao dado que separa a hipótese principal de gargalos parecidos.',
      'Despejo, desatualização e pico de carga aparecem em métricas diferentes. Observar o sinal certo e desagregado evita aumentar o cache quando o defeito está no caminho de atualização ou em um único nó.', {
        pares: [{ de: 'Produtos populares saem quando começa uma grande varredura', para: 'Contagem de despejos por classe de objeto' },
          { de: 'Preço antigo persiste mesmo com a chave presente', para: 'Diferença entre versão servida e versão registrada' },
          { de: 'A vazão deteriora enquanto apenas um nó está saturado', para: 'Taxa de solicitação por chave e posição no cluster' }],
        distratores: ['Contagem global de máquinas disponíveis'],
        porque: ['A afinidade com a varredura aponta para competição por memória.',
          'Identificar a versão mostra que o hit está devolvendo valor antigo.',
          'A distribuição mostra se poucas chaves concentram a carga.']
      }),
    q(20, 'associar', 'dificil', 'casos', 'camadas', 'camadas-classes-midias-conta-consistencia', 'video',
      'Associe cada operação de uma plataforma de vídeo ao caminho de cache que atende sua garantia primária.',
      'Segmentos estáveis podem ser copiados entre pontos de entrega e metadados públicos suportam atualização controlada. Decisões de conta sem atraso exigem confirmação autoritativa e não podem compartilhar uma entrada pública.', {
        pares: [{ de: 'Muitos usuários assistem ao mesmo segmento imutável', para: 'Cache de borda compartilhado por versão do segmento' },
          { de: 'Listagem pública aceita atraso de trinta segundos', para: 'Cache de aplicação com validade compatível e atualização controlada' },
          { de: 'Acesso cancela imediatamente após exclusão de conta', para: 'Verificar autorização vigente antes de entregar' }],
        distratores: ['Guardar todos os resultados privados sob a chave comum do vídeo'],
        porque: ['Os mesmos bytes reutilizados na borda poupam a origem.',
          'A lista pode ser reaproveitada dentro do limite de idade.',
          'Um resultado compartilhado não confirma a situação atual da conta.']
      }),
    q(21, 'lacunas', 'dificil', 'exemplos', 'offload', 'offload-camada-entre-provedor-e-origem', 'ifsul',
      'Complete a leitura dos indicadores quando as faltas são poucas, mas pesadas.',
      'Cada hit conta uma vez na taxa de acerto, mas o offload pondera o tamanho dos objetos. Uma falta de arquivo grande pode preservar a taxa de acerto e ainda ser o principal custo da origem.', {
        contexto: 'Para um pedido de vídeo que falta ocupando 95 MB, a borda atende 19 pedidos de miniaturas de 1 MB cada. Cada pedido é por um objeto inteiro.',
        texto: 'A taxa de acerto por requisições é {1}. A fração de bytes poupada da origem é aproximadamente {2}.',
        respostas: ['95%', '16,7%'], banco: ['19%', '95%', '16,7%', '83,3%'],
        porque: ['Dezenove de vinte pedidos foram atendidos na borda.',
          'A borda entregou 19 MB de um total de 114 MB.']
      }),
    q(22, 'numerica', 'dificil', 'pratique', 'offload', 'medir-banda-apos-duas-camadas', 'arquivos',
      'Quantos megabytes por segundo chegam do servidor de armazenamento depois das duas camadas?',
      'A segunda camada recebe apenas as faltas da primeira. Se as porcentagens são medidas em bytes, pode-se aplicar a segunda fração de faltas ao volume residual sem pressupor que todos os arquivos têm o mesmo tamanho.', {
        contexto: 'Os downloads somam 900 MB/s. A CDN serve 80% dos bytes da demanda. A camada regional serve 75% dos bytes que recebe das faltas de borda. O restante vem do armazenamento.',
        resposta: 45, tolerancia: 0, unidade: 'MB/s',
        passos: [passo('Calcule a fração de faltas na CDN', 'subtracao', [1, 0.8]),
          passo('Determine o volume de entrada da camada regional', 'multiplicacao', [900, etapa(1)]),
          passo('Calcule a fração de faltas regional', 'subtracao', [1, 0.75]),
          passo('Multiplique a entrada regional pela fração que passa ao armazenamento', 'multiplicacao', [etapa(2), etapa(3)])]
      }),
    q(23, 'numerica', 'dificil', 'pratique', 'carga-origem', 'faltas-mais-consultas-base-novo-cache', 'mpce',
      'Quantos por cento de acertos são necessários para respeitar a capacidade de operação do banco?',
      'As consultas de outras rotas consomem parte da capacidade planejada. Dividir o restante pelo volume cacheável dá a parcela de faltas tolerável, e seu complemento dá a taxa mínima de acerto.', {
        contexto: 'O banco suporta 10.000 consultas/s e deve operar até 80% do máximo. Rotas sem cache enviam 2.000 consultas/s. O catálogo recebe 30.000 leituras/s, cada falta gerando uma consulta.',
        resposta: 80, tolerancia: 0, unidade: '%',
        passos: [passo('Calcule o orçamento planejado do banco', 'multiplicacao', [10000, 0.8]),
          passo('Reserve as consultas das rotas que não usam cache', 'subtracao', [etapa(1), 2000]),
          passo('Divida o orçamento restante pelas leituras do catálogo', 'divisao', [etapa(2), 30000]),
          passo('Calcule o complemento para a taxa de acertos', 'subtracao', [1, etapa(3)]),
          passo('Converta a fração em percentual', 'multiplicacao', [etapa(4), 100])]
      }),
    q(24, 'curta', 'dificil', 'situacao-ideal', 'localidade', 'camada-por-banda-de-midia', 'ifsul',
      'Qual camada deve absorver a parte dominante do tráfego se a alteração do banco não pode eliminar a viagem longa dos arquivos?',
      'A saturação medida está na transferência das mesmas imagens de uma origem central para redes distantes. Uma CDN conserva cópias próximas aos consumidores e retira a maioria dessas transferências da origem.', {
        contexto: 'O catálogo abre rápido e o banco está com folga. As imagens públicas e estáveis são baixadas muitas vezes por visitantes de vários estados, e a saída do datacenter central está saturada.',
        aceitas: ['CDN', 'rede de distribuição de conteúdo', 'rede de entrega de conteúdo', 'cache de borda']
      }),
    q(25, 'curta', 'dificil', 'contras', 'stampede', 'duas-falhas-separar-jitter-de-uma-chave', 'cache',
      'Qual técnica impede que dezenas de faltas simultâneas da mesma chave disparem consultas idênticas?',
      'O jitter distribui vencimentos de chaves diferentes, mas não separa os clientes que pedem a mesma chave em falta. A coalescência concentra o preenchimento em uma busca e oferece sua resposta aos demais pedidos.', {
        contexto: 'Os vencimentos do catálogo já foram espalhados. Mesmo assim, toda vez que uma única chave popular falha, a origem recebe centenas de consultas com o mesmo identificador. O preenchimento de cada uma retorna o mesmo resultado.',
        aceitas: ['single flight', 'coalescência', 'coalescência de requisições', 'agrupamento de requisições']
      })
  ];
})());
