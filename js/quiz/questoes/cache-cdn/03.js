/* Cache e CDN, questões 51 a 75. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '03.js', lista); }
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

  function a(alternativas, correta, porque) {
    return { alternativas: alternativas, correta: correta, porque: porque };
  }

  function v(alternativas, corretas, porque) {
    return { alternativas: alternativas, corretas: corretas, porque: porque };
  }

  return [
    q(51, 'multipla', 'facil', 'o-que-e', 'validade', 'significado-ttl-cache', 'distribuido',
      'Em uma entrada recém-carregada, qual informação o TTL representa?',
      'O TTL indica por quanto tempo a entrada permanece válida sob a regra de expiração. A memória pode ficar cheia ou receber invalidação e remover a entrada antes do prazo.',
      a(['Prazo de validade da entrada', 'Contagem de leitores', 'Quantidade de bytes'], 0,
        ['O valor indica tempo.', 'Leitores aparecem em métricas de frequência.', 'Bytes indicam tamanho.'])),
    q(52, 'multipla', 'facil', 'o-que-e', 'escrita', 'confirmacao-write-through-definicao', 'cache',
      'Qual estratégia grava no cache e no banco como parte do mesmo caminho de escrita antes de confirmar?',
      'No write-through, o dado é enviado ao cache e à persistência no caminho de escrita. O tempo de confirmação inclui o trabalho no banco.',
      a(['Write-behind', 'Write-through', 'Expiração com jitter'], 1,
        ['Write-behind adia o banco.', 'A escrita passa pelas duas camadas.', 'Jitter altera o momento da expiração.'])),
    q(53, 'multipla', 'facil', 'pros', 'medicao', 'hit-significa-resposta-use-cache', 'links',
      'Que evento é registrado quando o redirecionamento é servido a partir do valor válido que já estava no cache?',
      'Esse evento é um acerto, pois a entrada já atendia ao pedido sem preenchimento. Um valor ausente ou impróprio para resposta exigiria seguir outro caminho.',
      a(['Miss', 'Purge', 'Hit'], 2,
        ['Uma falta indica que o cache não pôde servir.', 'Purge descarta ou invalida.', 'O valor válido foi reaproveitado.'])),
    q(54, 'multipla', 'facil', 'exemplos', 'topologia-cdn', 'origem-conteudo-de-video-autoridade', 'video',
      'Qual componente fornece o vídeo quando ele ainda não existe no ponto de entrega e a CDN faz o preenchimento descrito?',
      'A origem guarda ou fornece a versão de referência do conteúdo. O ponto de entrega reutiliza a cópia em solicitações posteriores.',
      a(['Origem', 'Memória do usuário anterior', 'Painel de métricas'], 0,
        ['O preenchimento consulta a autoridade do conteúdo.', 'Outro usuário não é a origem do arquivo.', 'O painel observa o serviço.'])),
    q(55, 'cenario', 'media', 'exemplos', 'localidade', 'sequencia-de-segmentos-nunca-repetida', 'video',
      'Qual conjunto de segmentos deve receber prioridade de espaço na borda durante a estreia?',
      'Os segmentos mais vistos repetidamente geram mais ganhos por byte ocupado quando têm tamanhos semelhantes. Cópias que o público não volta a pedir gastam espaço sem evitar transferências.', {
        contexto: 'Clipes têm tamanhos semelhantes. Os primeiros minutos da estreia presente são repetidos várias vezes, enquanto o material bruto da edição é baixado apenas uma vez por editor.',
        alternativas: ['Priorizar o material bruto baixado uma vez.', 'Priorizar os segmentos repetidos da estreia.', 'Priorizar todo material mais antigo.'],
        correta: 1, porque: ['A única transferência não volta para se beneficiar.',
          'Segmentos com muitos pedidos voltam a ser servidos do mesmo cache.', 'A idade isolada não revela o padrão de repetição.']
      }),
    q(56, 'cenario', 'media', 'contras', 'cache-frio', 'reinicio-de-copia-local-perde-memoria', 'cache',
      'O que explica as primeiras leituras lentas depois de reiniciar todos os processos sem conservar suas cópias locais?',
      'Os processos recém-iniciados ainda não preencheram suas entradas. Enquanto o reaproveitamento não aumenta, o conjunto depende mais do banco ou do cache compartilhado.',
      a(['O cache local inicia vazio e precisa ser aquecido.', 'O TTL de todo dado aumenta para sempre.', 'Os clientes passam a armazenar menos bytes na origem.'], 0,
        ['O reinício remove a cópia em memória do processo.', 'O prazo não cresce por reiniciar.', 'O impacto imediato é a falta local.'])),
    q(57, 'cenario', 'media', 'aprofundamento', 'despejo', 'simular-lru-tres-itens-ao-longo-do-tempo', 'distribuido',
      'Que entrada é despejada quando D chega e as três entradas existentes ocupam toda a memória?',
      'O LRU escolhe a entrada que ficou há mais tempo sem ser usada. A frequência histórica não desempata quando as datas de último acesso são distintas.', {
        contexto: 'O cache contém A, B e C. A foi usada pela última vez às 9h07, B às 9h03 e C às 9h05. B já teve mais acessos totais.',
        alternativas: ['C', 'A', 'B'], correta: 2,
        porque: ['C foi usada depois de B.', 'A é a mais recente.', 'B ficou o maior tempo sem acesso.']
      }),
    q(58, 'varias', 'media', 'situacao-ideal', 'localidade', 'reuso-objeto-e-compatibilidade-de-validade', 'arquivos',
      'Quais propriedades favorecem distribuir uma cópia do arquivo para descarga regional?',
      'A CDN aproveita a repetição de objetos que podem ser compartilhados e continuam válidos entre downloads. Arquivos únicos ou alterados a cada requisição oferecem menos reaproveitamento.',
      v(['O mesmo arquivo é pedido diversas vezes numa região.', 'O arquivo é público e tem versão estável.',
        'Cada requisição lê um objeto exclusivo e inédito.', 'A representação tem de ser criada sob medida no dispositivo de cada pessoa.'], [0,1],
        ['Releituras podem usar a mesma cópia regional.', 'A estabilidade e o escopo público permitem compartilhá-la.',
          'Não há reutilização do mesmo objeto.', 'A personalização reduz o conjunto de respostas intercambiáveis.'])),
    q(59, 'varias', 'media', 'o-que-e', 'camadas', 'reconhecer-cache-aplicacao-nao-cdn', 'cache',
      'Quais exemplos descrevem uso do cache na aplicação?',
      'O cache de aplicação pode guardar resultados intermediários atrás da API. A CDN e o navegador atuam em outros pontos do caminho, geralmente sobre respostas entregáveis.',
      v(['O serviço guarda em Redis a consulta de estoque indicativo.', 'O worker mantém em memória um cálculo repetido.',
        'A borda atende um vídeo estático com cópia próxima.', 'O navegador reaproveita sua folha de estilo.'], [0,1],
        ['O serviço decide quando reaproveitar a consulta.', 'A cópia está no processo da aplicação.',
          'Esse é o papel da CDN.', 'A folha é guardada no cliente, não na aplicação servidora.'])),
    q(60, 'varias', 'dificil', 'trade-off', 'negativo', 'ausencia-temporaria-cache-negativo', 'links',
      'Quais condições ajudam a armazenar respostas de ausência sem bloquear indevidamente chaves que acabam de ser criadas?',
      'Uma ausência pode ser guardada para evitar busca repetida em chaves inexistentes. Ela precisa expirar ou ser invalidada quando a criação torna a conclusão antiga, e erros transitórios não devem virar uma ausência definitiva.',
      v(['Prazo curto compatível com a visibilidade da criação.', 'Guardar falta de comunicação com o banco como se o objeto não existisse.',
        'Invalidar a ausência quando uma criação confirma a mesma chave.', 'Separar motivo de ausência de falha transitória na telemetria.'], [0,2,3],
        ['A duração limita quanto tempo uma chave nova pode se esconder.', 'Uma falha não confirma ausência real.',
          'A criação torna inválida a resposta anterior.', 'O diagnóstico evita que um incidente vire milhares de falsos ausentes.'])),
    q(61, 'varias', 'dificil', 'pros', 'memoria', 'detectar-pouco-reuso-apesar-de-cache-grande', 'distribuido',
      'Quais medições permitem distinguir um cache pequeno de uma carga que raramente reutiliza resultados?',
      'Adicionar memória só ajuda se pedidos posteriores puderem encontrar objetos que hoje são despejados cedo. Medir reutilização e despejos em conjunto mostra se há espaço insuficiente ou falta de repetição.',
      v(['Medir distância de reutilização entre pedidos da mesma chave.', 'Observar despejos por classe e ocupação.',
        'Usar apenas a quantidade bruta de gravações.', 'Comparar demanda repetida com o conjunto que cabe simultaneamente.'], [0,1,3],
        ['A distância revela se objetos voltam antes ou depois do descarte.', 'Despejos ajudam a medir a pressão de memória.',
          'Inserções não dizem se haverá acerto.', 'O contraste indica se capacidade adicional poderia capturar reutilização.'])),
    q(62, 'varias', 'dificil', 'erros', 'diagnostico', 'investigar-saturacao-ativos-estaticos', 'mpce',
      'O banco está livre e a aplicação responde rápido, mas o carregamento de tela aumentou. Quais observações focam no caminho provável dos arquivos estáticos?',
      'O tempo que a pessoa observa pode vir de arquivos diferentes e rotas diferentes. Inspecionar o tempo dos bytes estáticos e a concentração de faltas da borda testa a hipótese sem transferir custo a um banco já folgado.', {
        contexto: 'Uma versão nova trocou o nome de todos os arquivos de imagem. A piora apareceu só em áreas cujo ponto de presença ainda não possui a versão nova.',
        alternativas: ['Medir bytes de imagens que passaram pela origem.', 'Comparar tempos dos objetos por versão e ponto de presença.',
          'Medir taxa de preenchimento da borda durante a migração.', 'Aumentar réplica de banco antes da investigação.'],
        corretas: [0,1,2], porque: ['Pico de origem indica faltas relevantes.',
          'A versão nova e a região podem explicar a borda fria.', 'O preenchimento mostra se o problema cede depois do aquecimento.',
          'A réplica não reduz o transporte das imagens.']
      }),
    q(63, 'vf', 'dificil', 'trade-off', 'topologia-cdn', 'alternativa-regional-precisa-folga', 'ifsul',
      'Uma segunda borda pode manter a entrega de conteúdo após a falha da primeira, mas só se o caminho de roteamento e a capacidade residual também suportarem o tráfego transferido.',
      'Uma cópia redundante ajuda a recuperar a função. Ainda é necessário alcançar a cópia saudável e confirmar que ela não satura com a chegada simultânea de clientes da borda anterior.',
      a(['Verdadeiro','Falso'], 0, ['A recuperação depende do caminho e da capacidade da cópia.',
        'A mera duplicação de conteúdo não garante atender o volume transferido.'])),
    q(64, 'ordenar', 'dificil', 'casos', 'roteamento-de-borda', 'balancear-bordas-melhor-rota-meia-carga', 'ifmg',
      'Ordene a mudança de distribuição de pedidos de uma borda para duas quando a configuração precisa ser verificada antes de dividir toda a carga.',
      'Ter um segundo destino à disposição é condição para alterar o roteamento com segurança. Medir aquele destino com pouco tráfego torna reversível a decisão antes de dividir a carga completa.',
      { itens: ['Provisionar e verificar a capacidade do segundo ponto.',
          'Copiar conteúdo prioritário para que a nova borda possa responder.',
          'Redirecionar uma parcela, medir erros e comparar com a primeira borda.',
          'Aumentar a parcela se o novo ponto continuar saudável.'],
        porque: ['O destino deve estar disponível antes de ser preenchido.', 'Cópia evita pressão inicial desnecessária na origem.',
          'A parcela pequena testa a configuração sem movimentar todo o tráfego.', 'A expansão usa a evidência medida.'] }),
    q(65, 'ordenar', 'dificil', 'aprofundamento', 'diagnostico', 'priorizar-gargalo-da-migracao-nao-local', 'mpce',
      'Ordene a investigação antes de decidir se o banco, a nova camada de cache ou a rede causou um aumento de latência no miss.',
      'Um miss percorre a tentativa no cache remoto, a consulta da origem e a volta ao cliente. Comparações válidas devem manter a classe de requisição e localizar o salto entre etapas antes de mudar capacidade.',
      { itens: ['Selecionar pedidos da mesma classe e reproduzir os mesmos tamanhos.',
          'Separar os casos com hit dos casos com miss usando traços da mesma requisição.',
          'Comparar o tempo de cada trecho dos misses entre versões.',
          'Atacar o trecho que explica a piora mantendo os demais sob observação.'],
        porque: ['Classes diferentes têm custos de base diferentes.',
          'O contraste depende de saber o caminho tomado.', 'A decomposição aponta o contribuinte para a piora.',
          'A ação deve acompanhar a etapa observada.'] }),
    q(66, 'associar', 'dificil', 'casos', 'roteamento-de-borda', 'cdn-rota-versus-particao-cache-frescor', 'ifsul',
      'Associe cada diferença entre clientes ao primeiro controle que pode corrigi-la.',
      'A borda escolhe um destino e decide como reutiliza respostas naquele destino. Corrigir apenas a seleção pode manter um problema de atualização, e purgar o conteúdo pode não reduzir a distância da rota.',
      { pares: [{ de: 'Cliente chega a um ponto saudável, porém remoto', para: 'Reavaliar seleção geográfica e latência real' },
          { de: 'Ponto correto responde uma edição anterior de uma página', para: 'Verificar validade e invalidação daquela representação' },
          { de: 'Dois pontos locais estão saudáveis, mas um concentra todos os clientes', para: 'Repartir carga entre os destinos elegíveis' }],
        distratores: ['Mover somente as gravações do banco para uma fila'],
        porque: ['O desvio aparece antes de consultar o objeto.',
          'O caminho está correto, mas a cópia não está atualizada.', 'A concentração decorre de seleção dentro do grupo.'] }),
    q(67, 'associar', 'dificil', 'erros', 'medicao', 'atribuir-monitoramento-mudanca-trafego-distribuido', 'mpce',
      'Associe cada meta de uma otimização distribuída à medição de aceite correspondente.',
      'Uma mudança pode reduzir a carga de banco sem melhorar a alteração mais lenta vista pelos clientes. Metas operacionais precisam ser verificadas no recurso que realmente se quer proteger ou na experiência que se pretende manter.',
      { pares: [{ de: 'Banco precisa se manter abaixo de 2 mil consultas por segundo', para: 'Série de consultas efetivas no banco durante o pico' },
          { de: 'Preço anterior deve sumir em menos de vinte segundos', para: 'Tempo entre confirmação da edição e última resposta com versão antiga' },
          { de: 'A minoria mais lenta de uma região deve ser investigada', para: 'Percentil de cauda por região em contexto semelhante' }],
        distratores: ['Medida única de capacidade nominal da máquina'],
        porque: ['A série mede o volume no recurso protegido.', 'O intervalo mede a permanência da cópia antiga.',
          'O recorte evita que a região menor desapareça na agregação.'] }),
    q(68, 'lacunas', 'dificil', 'caso', 'idade-do-dado', 'propagacao-de-atualizacao-cache-cliente', 'ifsul',
      'Complete os limites quando a borda descarta a cópia, mas o navegador mantém o próprio prazo.',
      'Purgar o ponto de entrega não remove a cópia armazenada no cliente. O prazo efetivo que o usuário tolera também precisa ser configurado na camada privada.', {
        contexto: 'A origem atualiza ao meio-dia. A borda é invalidada às 12h01. Às 11h59 o navegador guardou a versão antiga por dez minutos, sem revalidação no período.',
        texto: 'Uma leitura que alcance a borda depois de 12h01 obtém {1}. Sem atualização forçada, o navegador ainda pode usar {2} até 12h09.',
        respostas: ['a nova versão','a versão antiga'], banco: ['a versão antiga','a nova versão','uma consulta ao DNS'],
        porque: ['A borda invalidada busca a versão vigente.', 'A validade local não foi removida pelo descarte compartilhado.']
      }),
    q(69, 'lacunas', 'dificil', 'aprofundamento', 'validade', 'idade-revisao-expiracao-definicoes', 'curso',
      'Complete a análise para separar há quanto tempo o cache contém a cópia e há quanto tempo ela perdeu validade de negócio.',
      'Tempo desde inserção e atraso do valor medem coisas diferentes. Se o dado já chegou atrasado, limitar só o TTL não garante a faixa de atualidade exigida pelo negócio.', {
        contexto: 'Uma cópia foi inserida aos 25 s, a nova versão já existia aos 20 s e o leitor obteve a cópia aos 32 s.',
        texto: 'A entrada ficou no cache por {1} e o usuário viu uma versão anterior por {2} desde que surgiu a nova.',
        respostas: ['7 s','12 s'], banco: ['5 s','7 s','12 s','32 s'],
        porque: ['O intervalo da inserção até a consulta é 32 menos 25.',
          'A nova versão já existia quando a cópia foi inserida.']
      }),
    q(70, 'numerica', 'dificil', 'pratique', 'latencia', 'media-latencia-dois-caches-caminhos-cumulativos', 'curso',
      'Qual a latência média para o pedido completo, contando que os caminhos descritos acumulam os tempos de tentativa?',
      'Toda consulta primeiro paga o custo local. As faltas locais pagam o acesso ao cache remoto, e somente a parcela que falta novamente chega a pagar consulta no banco.', {
        contexto: 'O cache local leva 1 ms por tentativa e acerta em 50%. O cache remoto leva mais 3 ms por tentativa e acerta 80% das faltas locais. Ir ao banco acrescenta 60 ms.',
        resposta: 8.5, tolerancia: 0, unidade: 'ms',
        passos: [passo('Calcule as tentativas remotas ponderadas pela metade de faltas locais', 'multiplicacao', [0.5,3]),
          passo('Ache a parcela que falta nas duas camadas', 'multiplicacao', [0.5,0.2]),
          passo('Pondere o tempo de banco por essa parcela', 'multiplicacao', [etapa(2),60]),
          passo('Some o custo local inevitável ao custo remoto esperado', 'soma', [1,etapa(1)]),
          passo('Acrescente o custo de banco esperado', 'soma', [etapa(4),etapa(3)])]
      }),
    q(71, 'numerica', 'dificil', 'pratique', 'stampede', 'dimensionar-jitter-de-janela-de-renovacao', 'curso',
      'Qual largura mínima em segundos espalha as renovações sem exceder a cota de origem em um agendamento uniforme?',
      'O máximo reservado à renovação é a diferença entre o teto e o trabalho de base. Dividir o lote por essa taxa produz a duração mínima no agendamento uniforme definido.', {
        contexto: 'Há 9.600 objetos a renovar uma vez. A origem pode sustentar 600 consultas/s e já gasta 440 em outras rotas. O agendador reparte exatamente o mesmo número de renovações em cada segundo.',
        resposta: 60, tolerancia: 0, unidade: 's',
        passos: [passo('Calcule a parcela disponível para renovar', 'subtracao', [600,440]),
          passo('Divida o lote pela taxa segura', 'divisao', [9600,etapa(1)])]
      }),
    q(72, 'numerica', 'dificil', 'pratique', 'custo', 'economia-liquida-banda-cdn', 'curso',
      'Quantos reais por dia a mudança economiza no cenário completo?',
      'Parte dos bytes deixa de ser cobrada na origem, mas o cache de borda também tem custo variável. A economia líquida compara a cobrança anterior com as duas parcelas novas, incluindo o custo fixo.', {
        contexto: 'Eram 1.000 GB por dia a R$ 0,30/GB na origem. Depois, 800 GB passam a custar R$ 0,10/GB na borda e 200 GB continuam na origem. A borda ainda tem tarifa fixa de R$ 20 por dia.',
        resposta: 140, tolerancia: 0, unidade: 'R$ por dia',
        passos: [passo('Calcule o custo todo na origem', 'multiplicacao', [1000,0.3]),
          passo('Calcule a parte variável da borda', 'multiplicacao', [800,0.1]),
          passo('Calcule a parte que permanece na origem', 'multiplicacao', [200,0.3]),
          passo('Some as duas parcelas variáveis', 'soma', [etapa(2),etapa(3)]),
          passo('Acrescente a tarifa fixa', 'soma', [etapa(4),20]),
          passo('Subtraia o novo custo do anterior', 'subtracao', [etapa(1),etapa(5)])]
      }),
    q(73, 'curta', 'dificil', 'erros', 'despejo', 'politica-varredura-popularidade-aplicada', 'curso',
      'Qual política baseada em frequência protege os objetos visitados durante todo o dia nessa arquitetura?',
      'A varredura torna os objetos frios recentes sem torná-los frequentes, razão pela qual o LRU pode expulsar os quentes. Uma política baseada em frequência favorece os objetos revisitados e evita esse efeito.', {
        contexto: 'Há pouca memória, um catálogo de produtos estáveis é consultado o dia todo e um auditor lê milhares de outras chaves em sequência. Seus objetos nunca voltam a ser consultados após a auditoria.',
        aceitas: ['LFU','least frequently used','menos usado em frequência','menos usado frequentemente']
      }),
    q(74, 'curta', 'dificil', 'o-que-e', 'escrita', 'aplicar-write-through-reduzir-perda', 'curso',
      'Qual estratégia de escrita do módulo atende o contrato descrito para a confirmação ao operador?',
      'O write-through atualiza banco e cache no caminho da escrita. O atraso adicional é aceito em troca de a confirmação depender da gravação persistente, em lugar de contar com um envio posterior a partir da RAM.', {
        contexto: 'O operador precisa ver a versão atual logo depois de gravar. É aceitável esperar a persistência, mas não se pode confirmar antes dela nem aguardar uma leitura posterior para preencher o cache.',
        aceitas: ['write-through','escrita através do cache']
      }),
    q(75, 'curta', 'dificil', 'contras', 'cache-frio', 'aquecer-cache-partes-prioridade-origem', 'curso',
      'Qual procedimento reduz faltas previsíveis antes de redirecionar o tráfego para o cluster substituto?',
      'Um aquecimento controlado busca os itens que mais retornarão e mantém o volume de preenchimento dentro da capacidade da origem. Jogar o tráfego real sobre um cache vazio transferiria os primeiros pedidos e os custos de preparação à hora do pico.', {
        contexto: 'A manutenção terá um novo cluster vazio. O banco não suporta toda a demanda sem cache, mas tem folga antes da troca e existe histórico dos objetos mais acessados.',
        aceitas: ['aquecimento','aquecimento do cache','pré-aquecimento','cache warming','warm up']
      })
  ];
})());
