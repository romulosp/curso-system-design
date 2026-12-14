/* Cache e CDN, questões 26 a 50. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '02.js', lista); }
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
    q(26, 'multipla', 'facil', 'o-que-e', 'camadas', 'cache-cliente-reaproveitar-na-mesma-maquina', 'cache',
      'Em qual camada uma resposta estática guardada pelo navegador pode ser usada na próxima abertura sem tocar na rede?',
      'O cache do navegador fica no próprio cliente. Uma resposta fresca reutilizada nesse ponto evita tanto a ida à CDN quanto à origem.',
      a(['Na CDN', 'No banco de dados', 'No cliente'], 2,
        ['A CDN ainda exige conexão.', 'O banco está fora do navegador.', 'A reutilização acontece no dispositivo.'])),
    q(27, 'multipla', 'facil', 'o-que-e', 'cache-aside', 'resposta-ausente-origem-preenchimento', 'cache',
      'Quem busca o registro no banco quando falta uma chave no padrão cache-aside descrito no curso?',
      'A aplicação decide consultar o banco quando o cache não tem a chave. Em seguida, pode preencher o cache para atender outra leitura.',
      a(['A aplicação', 'O usuário final', 'O banco de forma espontânea'], 0,
        ['A aplicação faz o fallback.', 'O usuário só aciona a requisição.', 'O banco precisa receber a consulta.'])),
    q(28, 'multipla', 'facil', 'aprofundamento', 'despejo', 'expiracao-versus-despejo-por-pressao', 'distribuido',
      'Que termo descreve a remoção de uma chave antes de seu TTL acabar, para liberar memória para outra entrada?',
      'O despejo pode ocorrer mesmo quando a chave ainda está dentro da validade. A expiração por TTL acontece porque o prazo atribuído à chave terminou.',
      a(['Validação', 'Despejo', 'Replicação'], 1,
        ['Validação consulta a atualidade.', 'Despejo libera espaço.', 'Replicação cria outra cópia.'])),
    q(29, 'multipla', 'facil', 'trade-off', 'idade-do-dado', 'reconhecer-staleness', 'links',
      'Qual termo mede o quanto a cópia servida pode estar atrasada em relação à alteração da origem?',
      'A idade do dado ou staleness caracteriza desatualização. Latência, por sua vez, mede a espera para receber uma resposta.',
      a(['Throughput', 'Terminação TCP', 'Staleness', 'Hot key'], 2,
        ['Throughput mede volume por tempo.', 'Terminar TCP não diz a versão da cópia.', 'Staleness descreve o atraso do dado.', 'Hot key concentra tráfego.'])),
    q(30, 'cenario', 'media', 'situacao-ideal', 'localidade', 'catalogo-de-clipes-com-conteudo-longo-rabo', 'video',
      'Entre dois grupos de clipes, qual deve ser aquecido primeiro se só um cabe na memória?',
      'O aquecimento tem maior retorno onde ocorrem mais releituras pelos clientes do ponto. A primeira falta de objetos que quase nunca voltam não é evitada por escolher armazená-los.',
      Object.assign({ contexto: 'O grupo A reúne 30 clipes vistos repetidamente na região. O grupo B reúne muitos clipes que recebem uma visita cada e depois não são mais pedidos.' },
        a(['Grupo B porque contém mais objetos.', 'Grupo A porque concentra reutilização.', 'Os dois grupos têm o mesmo ganho.'], 1,
          ['Quantidade de chaves não representa releituras.', 'Aquecer protege as próximas consultas às mesmas chaves.', 'Os perfis de acesso são diferentes.']))),
    q(31, 'cenario', 'media', 'exemplos', 'camadas', 'armazenamento-de-arquivo-publico-mesmo-payload', 'arquivos',
      'Qual opção aproxima dos usuários a entrega repetida de um arquivo público que permanece idêntico na semana?',
      'O cache de borda permite reaproveitar a mesma transferência em cada região. Duplicar o processo que calcula permissões não reduz o transporte dos bytes do arquivo público.',
      Object.assign({ contexto: 'Pessoas em várias cidades baixam repetidamente um arquivo grande. O servidor já entrega o mesmo conteúdo para todas.' },
        a(['Guardar a mesma versão em pontos da CDN.', 'Adicionar apenas um processador para log de downloads.', 'Pedir que cada cliente gere o arquivo a partir de sua sessão.'], 0,
          ['A cópia regional reduz tráfego repetido da origem.', 'Log adicional não muda o transporte do arquivo.', 'Conteúdo comum não exige geração individual.']))),
    q(32, 'cenario', 'media', 'caso', 'invalidacao', 'purgar-caminho-de-imagem-com-url-antiga', 'links',
      'Qual operação retira da borda a versão antiga de uma página pública que ainda precisa ficar no mesmo endereço?',
      'Invalidar a entrada força uma próxima leitura a obter a nova resposta. Apenas trocar o registro na origem não elimina uma cópia de borda que ainda é considerada fresca.',
      Object.assign({ contexto: 'A origem está atualizada, mas a CDN manteve a versão anterior com TTL de uma hora. A URL publicada não pode mudar.' },
        a(['Esperar qualquer próxima leitura para a CDN descartar automaticamente.', 'Aumentar o TTL.', 'Invalidar a chave desse endereço na CDN.'], 2,
          ['Uma leitura fresca pode usar a cópia antiga.', 'Um prazo maior prolonga a cópia existente.', 'O descarte força uma atualização na próxima falta.']))),
    q(33, 'varias', 'media', 'pros', 'medicao', 'acerto-reducao-de-carga-com-instrumentacao', 'cache',
      'Quais observações permitem confirmar que um cache está poupando consultas ao banco?',
      'A contagem de acertos mostra o reaproveitamento e a entrada de consultas mostra o efeito no banco. O número de chaves armazenadas sozinho não demonstra que alguém voltou a consultá-las.',
      v(['Contar respostas atendidas pelo cache.', 'Comparar consultas ao banco na mesma demanda.', 'Olhar apenas a quantidade de réplicas da aplicação.', 'Contar somente chaves inseridas.'],
        [0,1], ['Acertos comprovam reutilização.', 'A queda de consultas mede o alívio na origem.',
          'A frota não identifica o volume servido pelo cache.', 'Inserções podem nunca ser relidas.'])),
    q(34, 'varias', 'media', 'contras', 'memoria', 'pressao-memoria-proteger-conjunto-quente', 'distribuido',
      'Quais medidas ajudam um cache cheio quando quase todo o tráfego está em poucos itens e a cauda recebe uma leitura só?',
      'A taxa de acerto depende de preservar itens reutilizados. Aumentar a proporção de objetos que nunca voltam compete com o conjunto quente sem criar um acerto futuro.',
      v(['Limitar a entrada de itens lidos uma única vez.', 'Encurtar o prazo de todos os itens quentes.',
        'Reservar espaço suficiente para os objetos reaproveitados.', 'Carregar todos os resultados da cauda a cada minuto.'], [0,2],
        ['Admissão seletiva reduz ocupação sem retorno.', 'Expiração frequente remove justamente os itens úteis.',
          'O conjunto quente precisa caber para ser reaproveitado.', 'Mais inserções frias disputam espaço com o conjunto quente.'])),
    q(35, 'varias', 'dificil', 'trade-off', 'escrita', 'avaliar-write-behind-com-cota-de-perda', 'cache',
      'Quais condições precisam ser verificadas antes de adotar write-behind para avaliações enviadas por celular?',
      'A confirmação rápida faz sentido se a janela entre aceitar e persistir obedecer ao contrato de perda. Uma fila durável ou outro meio de reprocessar limita os efeitos de uma pane no cache.', {
        contexto: 'A equipe quer reduzir o tempo de retorno ao usuário, mas uma falha depois da confirmação não pode perder notas finais.',
        alternativas: ['Medir a janela até a persistência definitiva.', 'Confiar em RAM volátil até o próximo envio.',
          'Testar recuperação das operações confirmadas após perda do nó.',
          'Tratar reprocessamento para que uma confirmação não seja aplicada duas vezes.'],
        corretas: [0,2,3], porque: ['A janela revela por quanto tempo uma confirmação está exposta.',
          'A pane pode apagar registros que só existem em RAM.', 'O ensaio verifica a garantia de recuperação.',
          'Uma repetição de persistência precisa manter a semântica da operação.']
      }),
    q(36, 'varias', 'dificil', 'casos', 'chaves', 'formatos-compactados-compartilhamento', 'arquivos',
      'Quais ajustes corrigem a entrega de arquivos na representação errada sem abandonar o reaproveitamento na borda?',
      'Se duas representações podem sair do mesmo endereço, a seleção precisa distinguir os pedidos que aceitam os mesmos bytes. A chave deve levar em conta variações relevantes sem incluir parâmetros que praticamente anulem a taxa de acerto.', {
        contexto: 'O arquivo JSON público pode ser entregue comprimido ou sem compressão. Após ligar a borda, clientes antigos recebem bytes que não conseguem interpretar. Um identificador local de diagnóstico varia a cada pedido e não muda o conteúdo.',
        alternativas: ['Distinguir as representações segundo a capacidade aceita pelo cliente.', 'Incluir um identificador único de cada pedido na chave pública.',
          'Validar acertos e faltas para ambos os tipos de cliente.', 'Servir sempre os bytes já guardados, independentemente da representação.'],
        corretas: [0,2], porque: ['Separar variantes entrega bytes compatíveis com o cliente.',
          'Isso cria uma chave nova por pedido sem benefício funcional.', 'Verificar os dois caminhos evita erro que só aparece no cache.',
          'O primeiro preenchimento poderia decidir uma resposta inválida para os demais.']
      }),
    q(37, 'varias', 'dificil', 'pros', 'offload', 'melhorar-carga-originario-e-migracao-regional', 'mpce',
      'Quais sinais ajudam a atribuir a redução de carga à CDN e verificar se uma região menos movimentada também se beneficia?',
      'Compare a origem enquanto os clientes observam a mesma versão dos objetos. Separar as métricas por região evita concluir que uma borda nova beneficiou todos a partir da forte redução de tráfego em outra região.',
      v(['Contar bytes na origem e na borda de cada região.', 'Medir acerto e atraso de falta por região.',
        'Comparar períodos de demanda total e mistura de objetos equivalentes.', 'Usar apenas o hit ratio global depois da ativação.'], [0,1,2],
        ['O volume atribui o alívio ao caminho que serviu os bytes.', 'A agregação regional revela áreas com borda fria.',
          'Os fatores de confusão precisam ser controlados na comparação.', 'A média global pode esconder a região pequena.'])),
    q(38, 'vf', 'dificil', 'casos', 'roteamento-de-borda', 'cache-borda-acerto-com-caminho-lento', 'ifsul',
      'Mesmo com alto acerto em um ponto de presença, redirecionar uma região a esse ponto pode piorar a latência se o caminho dos clientes até ele aumentar substancialmente.',
      'A latência inclui o percurso cliente-borda mesmo quando não se consulta a origem. O compromisso entre um ponto mais quente e um caminho mais rápido precisa ser verificado com medidas das duas alternativas.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 0,
        porque: ['O hit evita a origem, mas o cliente ainda percorre a rede até o ponto.', 'Acerto por si só não determina a latência total.']
      }),
    q(39, 'ordenar', 'dificil', 'caso', 'invalidacao', 'comparar-copia-velha-e-publicacao-em-camadas', 'ifsul',
      'Ordene a investigação de uma página desatualizada para determinar qual camada da entrega ainda devolve a cópia antiga.',
      'Testar a origem estabelece uma referência. Comparar caminhos que incluem gradualmente navegador e borda permite invalidar somente o cache responsável pelo desvio.', {
        contexto: 'Um caso de prova ilustra distribuição por ponto próximo. No portal, a comparação deve começar no valor que já se espera ter publicado na origem.',
        itens: ['Verificar a versão que a origem oferece sem os caches intermediários.',
          'Consultar a CDN com a versão de referência evitando o cache local do navegador.',
          'Comparar a resposta da CDN com a resposta que o navegador reutiliza normalmente.',
          'Limpar ou renovar a camada que demonstrou servir a versão anterior.'],
        porque: ['A origem determina se a publicação ocorreu.', 'Isso isola a camada compartilhada da cópia local.',
          'A comparação localiza uma possível segunda cópia desatualizada.', 'O descarte é aplicado onde a versão de fato diverge.']
      }),
    q(40, 'ordenar', 'dificil', 'erros', 'diagnostico', 'medir-efeito-de-cache-com-controle-rotas', 'mpce',
      'Ordene um experimento para comparar cache desligado e ligado em uma rota cujo uso muda ao longo do dia.',
      'A equivalência do perfil de carga antecede a comparação de origem e latência. A análise deve avaliar a mesma janela, medir os custos da nova camada e separar o volume que ela absorve.', {
        itens: ['Definir uma distribuição de rotas, objetos e horários para os dois ensaios.',
          'Medir a rota usando a referência sem cache.',
          'Medir a mesma rota sob a mesma carga com cache e registrar acertos, faltas e latência.',
          'Separar o efeito atribuído ao cache das diferenças observadas na carga e no percurso.'],
        porque: ['A carga comum evita confundir comportamento da demanda com efeito da mudança.',
          'A referência mostra a condição inicial.', 'A nova camada precisa das mesmas condições observadas.',
          'A conclusão usa o contraste entre as duas medições.']
      }),
    q(41, 'ordenar', 'dificil', 'pratique', 'roteamento-de-borda', 'testar-proximidade-real-com-cobertura-regional', 'ifmg',
      'Ordene a verificação de que uma opção de borda realmente melhora o caminho para as cidades vizinhas à origem.',
      'A distribuição geográfica precisa ser verificada no caminho usado por cada clientela. Medir a entrega das mesmas versões e observar também as faltas evita confundir dados previamente aquecidos com latência de rede.', {
        itens: ['Escolher sondas representativas e os mesmos objetos para cada caminho.',
          'Obter a linha de base das sondas na origem.',
          'Verificar que destino de borda cada sonda alcança e medir hits e misses.',
          'Comparar por cidade antes de decidir se a seleção de destino deve mudar.'],
        porque: ['A comparação depende de experiência e conteúdo comparáveis.',
          'A linha de base fornece a rota original.',
          'Identificar o destino real permite explicar o novo caminho.',
          'Comparar por cidade mantém os ganhos e perdas regionais visíveis.']
      }),
    q(42, 'associar', 'dificil', 'trade-off', 'idade-do-dado', 'custo-fallback-por-tipo-de-conteudo', 'mpce',
      'Associe cada pedido à decisão quando a origem fica temporariamente inacessível.',
      'Servir dado antigo pode elevar disponibilidade, mas só funciona dentro do limite aceito pelo produto. Cada classe precisa de uma política alinhada ao custo de erro e ao tempo de desatualização.', {
        pares: [{ de: 'Imagem de produto com versão conhecida e imutável', para: 'Manter a entrega da versão em cache' },
          { de: 'Preço de vitrine que aceita atraso de até trinta segundos', para: 'Entregar valor recente dentro do limite e indicar atraso conforme contrato' },
          { de: 'Valor final do pagamento exige a condição vigente', para: 'Informar que o valor não pode ser confirmado sem consultar a autoridade' }],
        distratores: ['Confirmar toda compra usando o último valor disponível'],
        porque: ['A versão imutável não muda enquanto a origem está fora.',
          'O limite explícito restringe quanto tempo a cópia vale.', 'A precisão exigida não permite decidir com dado antigo.']
      }),
    q(43, 'associar', 'dificil', 'exemplos', 'offload', 'classes-medidas-cdn-origem-usuario', 'ifsul',
      'Associe cada pergunta da operação à série que deve responder, considerando a posição da CDN na entrega.',
      'A qualidade no cliente, o êxito da cópia regional e o custo da origem se relacionam, mas exigem séries diferentes. Um aumento de acerto pode ter pouco impacto na banda se os itens que faltam forem maiores.', {
        pares: [{ de: 'A nova borda poupou link de saída do servidor?', para: 'Bytes servidos pela origem por unidade de tempo' },
          { de: 'A publicação está sendo reaproveitada na região?', para: 'Acertos por região e por versão publicada' },
          { de: 'Mudou a demora vista pelo público com conexão lenta?', para: 'Distribuição de latência observada por esse grupo de clientes' }],
        distratores: ['Somente quantidade de servidores em todas as regiões'],
        porque: ['A largura de banda depende diretamente do volume de bytes.',
          'A segmentação confirma reutilização onde interessa.', 'Observação pelo público incorpora o caminho completo.']
      }),
    q(44, 'associar', 'dificil', 'aprofundamento', 'despejo', 'separar-origem-causa-de-remocao', 'curso',
      'Associe cada log à causa que melhor explica o desaparecimento da entrada antes da próxima leitura.',
      'Uma chave deixa de ser utilizável por prazo, pressão de memória ou ação explícita. Distinguir as transições é necessário para decidir entre ajustar TTL, capacidade e política de alteração.', {
        pares: [{ de: 'Idade maior que prazo, sem pressão de memória', para: 'Expiração' },
          { de: 'Prazo ainda válido e contador de remoção por memória subiu', para: 'Despejo' },
          { de: 'Evento de atualização registrado e remoção na mesma operação', para: 'Invalidação por evento' }],
        distratores: ['Cópia em outra zona'],
        porque: ['O prazo basta para tornar a entrada velha.',
          'A pressão pode apagar uma entrada ainda válida.', 'A atualização pediu descarte explícito.']
      }),
    q(45, 'lacunas', 'dificil', 'pratique', 'latencia', 'p99-domina-pedidos-miss', 'curso',
      'Complete o diagnóstico quando a taxa de acerto cai, mas o custo de cada caminho fica estável.',
      'Com origens mais lentas, as faltas ocupam o extremo da distribuição. Se elas passam de menos de 1% para mais de 1%, o p99 passa a representar faltas mesmo com o p50 ainda dominado pelos acertos.', {
        contexto: 'Todos os acertos levam 2 ms e todas as faltas levam 90 ms. A proporção de faltas aumentou de 0,5% para 2%. Considere o percentil como limiar empírico.',
        texto: 'Antes, o p99 era {1}. Depois, o p99 foi para {2} e a mediana ficou {3}.',
        respostas: ['2 ms','90 ms','estável'], banco: ['2 ms','90 ms','estável','inválida','mais alta'],
        porque: ['Antes mais de 99% das observações eram acertos.',
          'Depois apenas 98% das observações ficaram em 2 ms.', 'A maioria ainda pertence ao caminho de acerto.']
      }),
    q(46, 'lacunas', 'dificil', 'situacao-ideal', 'admissao', 'classificar-admissao-dados-mudanca-cartelas', 'curso',
      'Complete a política de admissão sob pressão de memória e limite estrito de atualidade.',
      'A admissão deve proteger a memória para consultas reaproveitadas. Uma operação cujo valor não pode atrasar precisa verificar a origem antes de confirmar, mesmo se for frequente.', {
        contexto: 'O catálogo de cartas é público e pouco muda. Uma busca de auditoria quase nunca se repete. A disponibilidade de uma carta no fechamento do pedido precisa ser exata.',
        texto: 'Mantenha em cache compartilhado {1}, evite admitir {2} e confirme na origem {3}.',
        respostas: ['o catálogo público','as buscas de auditoria','o estoque no fechamento'],
        banco: ['o catálogo público','as buscas de auditoria','o estoque no fechamento','a criação de sessão'],
        porque: ['O catálogo tem alto reaproveitamento.', 'A auditoria ocuparia memória sem economia de consultas.',
          'A regra de precisão exclui decisão só com a cópia.']
      }),
    q(47, 'numerica', 'dificil', 'pratique', 'memoria', 'memoria-copias-sobrecarga-e-seguranca', 'curso',
      'Calcule a memória reservada em gigabytes decimais para manter duas cópias e a margem indicada.',
      'A memória por cópia inclui o tamanho médio de cada objeto com seus metadados. Só depois de calcular todas as cópias deve ser acrescentada a reserva definida sobre o volume replicado.', {
        contexto: 'São 400 mil chaves quentes de 5.000 bytes úteis e 500 bytes de metadados cada. O cache guarda duas cópias e quer 25% de sobra sobre os bytes replicados.',
        resposta: 5.5, tolerancia: 0, unidade: 'GB',
        passos: [passo('Some conteúdo e metadados por chave', 'soma', [5000,500]),
          passo('Multiplique pelo número de chaves', 'multiplicacao', [etapa(1),400000]),
          passo('Some as duas cópias completas', 'multiplicacao', [etapa(2),2]),
          passo('Aplique a reserva sobre a memória replicada', 'multiplicacao', [etapa(3),1.25]),
          passo('Converta de bytes em GB decimais', 'divisao', [etapa(4),1000000000])]
      }),
    q(48, 'numerica', 'dificil', 'aprofundamento', 'stampede', 'quantos-preenchimentos-no-cache-frio-coalescido', 'curso',
      'Quantas consultas de preenchimento chegam à origem se apenas uma por chave ausente for admitida no intervalo?',
      'A coalescência reduz repetições para a mesma chave, mas ainda existe uma consulta por objeto ausente distinto. É preciso somar as chaves populares ausentes e as chaves consultadas uma única vez.', {
        contexto: 'Num instante frio, há 3.000 pedidos para 12 chaves populares que faltam e 400 pedidos individuais para 400 chaves ausentes diferentes das 12. Todos chegam antes de qualquer preenchimento terminar.',
        resposta: 412, tolerancia: 0, unidade: 'consultas',
        passos: [passo('Some os preenchimentos distintos das chaves populares e individuais', 'soma', [12,400])]
      }),
    q(49, 'curta', 'dificil', 'erros', 'chaves', 'auditar-chave-de-locale-versao', 'curso',
      'Qual artefato de configuração precisa ser corrigido quando duas versões legítimas diferentes são tratadas como um único objeto?',
      'A chave determina quais pedidos podem compartilhar uma resposta. Se o idioma altera os bytes, sua ausência na chave permite que o primeiro pedido decida a variante que os demais verão.', {
        contexto: 'Uma página tem URLs iguais para português e espanhol, com idioma negociado no pedido. Os logs da CDN registram acertos nos dois idiomas, mas algumas pessoas veem o idioma solicitado pelo visitante anterior.',
        aceitas: ['chave', 'chave do cache', 'chave de cache', 'cache key']
      }),
    q(50, 'curta', 'dificil', 'caso', 'escrita', 'persistir-invalida-retorno-com-autoridade', 'curso',
      'Qual ação no cache precisa acontecer como consequência do commit para garantir que a próxima leitura carregue a nova descrição?',
      'No cache-aside o banco mantém a versão de referência. Descartar a chave após o commit faz a leitura seguinte encontrar uma falta e obter a nova descrição sem recarregar as demais chaves.', {
        contexto: 'Uma edição de catálogo foi persistida corretamente. O produto aceita buscar de novo o registro, mas precisa retirar a descrição anterior do cache e evitar que o restante do catálogo fique frio.',
        aceitas: ['invalidar', 'invalidação da chave', 'invalidar a chave', 'invalidar a entrada', 'invalidar o cache da chave']
      })
  ];
})());
