/* Load Balancer, questões 151–175. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('load-balancer', '07.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var entrevista = { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — Load balancer e escala horizontal' };
  var sebrae = { tipo: 'concurso', referencia: 'Cebraspe 2024, Sebrae Nacional, Analista Técnico II — Infraestrutura e Sistemas Operacionais, questão 48' };
  var banrisul = { tipo: 'concurso', referencia: 'Cebraspe 2025, Banrisul, Analista de Tecnologia da Informação — Suporte à Infraestrutura, questão 65' };
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design — Load Balancer, decisões operacionais' };

  function q(n, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'load-balancer-q' + n, modulo: 'load-balancer', tipo: tipo, secao: secao,
      tema: 'load-balancer-' + tema, grupo: 'load-balancer-' + grupo,
      dificuldade: n <= 153 ? 'facil' : n <= 157 ? 'media' : 'dificil', fonte: fonte,
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }

  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }

  return [
    q(151, 'multipla', 'o-que-e', 'camadas', 'camada-identifica-header-de-canario', entrevista,
      'Uma borda interpreta o cabeçalho HTTP de teste para escolher a versão do serviço. Em qual camada ela toma a decisão?',
      'O cabeçalho faz parte da mensagem HTTP. A seleção pela mensagem acontece na camada de aplicação.', {
        alternativas: ['Enlace', 'Física', 'Aplicação', 'Rede'], correta: 2,
        porque: ['O quadro não define cabeçalhos HTTP.', 'O meio físico transmite sinais.', 'HTTP é um protocolo de aplicação.', 'O endereçamento IP não representa o cabeçalho HTTP.']
      }),
    q(152, 'multipla', 'pros', 'disponibilidade', 'beneficio-ignorar-alvo-degradado', sebrae,
      'O proxy detecta que um destino parou de responder. Qual ação preserva o atendimento de novos pedidos usando os destinos que sobraram?',
      'A lista de candidatos determina o encaminhamento de pedidos novos. Excluir o destino indisponível permite continuar selecionando os demais.', {
        alternativas: ['Retirar o destino com falha da lista elegível', 'Desativar todos os destinos saudáveis', 'Bloquear apenas o painel administrativo', 'Aumentar a validade dos registros DNS'], correta: 0,
        porque: ['A lista passa a conter somente os alvos capazes de atender.', 'Isso removeria capacidade válida.', 'O painel não governa a lista de destinos.', 'Validade de DNS não corrige o pool interno.']
      }),
    q(153, 'multipla', 'contras', 'dependencias', 'reservar-limite-do-db-ao-escalar', curso,
      'Cada nova réplica de uma aplicação abre mais dez conexões ao mesmo banco. Que recurso compartilhado precisa ter sua capacidade reavaliada ao crescer o número de réplicas?',
      'Todas as réplicas contribuem para a concorrência no banco. O total de conexões precisa caber no limite da camada de dados.', {
        alternativas: ['A variedade de nomes de arquivo', 'O tamanho do certificado público', 'A versão de HTTP dos navegadores', 'A capacidade de conexões do banco'], correta: 3,
        porque: ['Os nomes dos arquivos não governam a concorrência no banco.', 'O certificado não define o pool de dados.', 'Os navegadores não abrem essas conexões ao banco.', 'Esse limite é consumido por cada réplica nova.']
      }),
    q(154, 'cenario', 'trade-off', 'camadas', 'enderecamento-sem-tls-na-borda', entrevista,
      'Uma clínica exige que TLS termine apenas na aplicação. Dois serviços chegam a portas TCP diferentes e já podem ser separados por esse dado. Qual escolha respeita a exigência e ainda distribui as conexões?',
      'A porta está disponível ao balanceador de transporte. A sessão cifrada pode seguir intacta até o serviço de destino, onde o TLS é terminado conforme a exigência.', {
        alternativas: ['Terminar TLS na borda para ler a URL', 'Selecionar o grupo por porta na camada de transporte', 'Roteá-los por cookie de sessão na borda', 'Remover TLS da aplicação'], correta: 1,
        porque: ['Essa escolha contraria o requisito de terminar TLS no serviço.', 'A porta distingue os serviços sem interpretar HTTP.', 'Usar cookie exigiria acesso à mensagem HTTP.', 'O requisito exige TLS até a aplicação.']
      }),
    q(155, 'cenario', 'aprofundamento', 'algoritmos', 'rodizio-sem-pesos-em-frota-desigual', banrisul,
      'A suporta 80 req/s e B suporta 160 req/s. Um rodízio simples envia a ambos o mesmo volume. Com entrada de 200 req/s e ambos saudáveis, que efeito o ciclo produz?',
      'Cada alvo recebe metade da entrada, ou 100 req/s. A passa de 80 req/s, enquanto B fica abaixo do limite de 160 req/s.', {
        alternativas: ['B fica saturado e A mantém folga', 'Cada um recebe 200 req/s', 'A ultrapassa a capacidade e B mantém folga', 'A recebe um terço por causa da capacidade menor'], correta: 2,
        porque: ['Uma divisão igual satura primeiro a capacidade menor.', 'Cada solicitação foi encaminhada a um alvo.', 'O mesmo volume produz utilizações diferentes.', 'O rodízio simples não usa pesos de capacidade.']
      }),
    q(156, 'cenario', 'o-que-e', 'roteamento', 'aplicar-tier-intermediario-sem-dns-publico', sebrae,
      'A web acessa uma API interna que passou de uma para três réplicas. Os clientes externos precisam manter a URL atual. Onde criar o ponto de seleção que distribui apenas as chamadas à API?',
      'A chamada que precisa de distribuição parte da camada web. Um ponto de seleção entre a web e a API troca os destinos internos sem mudar o endereço externo.', {
        alternativas: ['Na saída da web para o grupo interno de API', 'Entre o navegador e seu cache privado', 'Depois que a resposta já voltou à web', 'Somente no DNS usado pelo visitante'], correta: 0,
        porque: ['Essa fronteira recebe as chamadas que precisam encontrar uma réplica interna.', 'O cache privado não seleciona instâncias de uma API interna.', 'A chamada já teria escolhido seu destino.', 'A URL externa é compartilhada e não identifica a réplica interna.']
      }),
    q(157, 'cenario', 'pros', 'elasticidade', 'preservar-frota-em-janela-de-ociosidade', curso,
      'A loja prepara capacidade extra para a venda e a carga volta a cair algumas horas depois. Qual ação tende a diminuir custo sem encerrar pedidos ativos?',
      'Retirar parte da frota quando sobra capacidade diminui o tempo de uso de instâncias extras. Drenar antes de desligar deixa os pedidos já admitidos terminarem.', {
        alternativas: ['Manter a frota no pico durante todos os dias', 'Desligar de uma vez todas as máquinas ativas', 'Reduzir a frota após a queda e drenar os destinos selecionados', 'Replicar todos os pedidos para duas máquinas'], correta: 2,
        porque: ['A frota ociosa continua gerando custo.', 'O desligamento simultâneo corta o atendimento.', 'O ajuste reduz custo sem abortar o trabalho existente.', 'Replicar pedidos consome capacidade adicional.']
      }),
    q(158, 'cenario', 'contras', 'afinidade', 'resolver-concentracao-por-ip-de-nat', entrevista,
      'Muitos alunos compartilham um IP de saída da universidade. A afinidade por IP concentra todas as sessões em um destino, e a aplicação precisa manter o mesmo alvo para cada sessão individual durante o exercício. Qual mudança satisfaz os dois objetivos?',
      'O IP de saída compartilhado tem granularidade insuficiente. Uma chave distinta por sessão preserva a continuidade individual e redistribui sessões diferentes pela frota.', {
        alternativas: ['Trocar afinidade por IP de origem por afinidade por identificador de sessão', 'Usar o mesmo identificador de sessão para toda a universidade', 'Repetir o mesmo hash de IP e aumentar seu tempo de vida', 'Aplicar round robin sem afinidade a cada pedido'], correta: 0,
        porque: ['Sessões independentes recebem chaves independentes.', 'O identificador comum ainda concentraria as sessões.', 'A mesma chave continuaria apontando para um destino.', 'A troca a cada pedido não preserva a afinidade exigida.']
      }),
    q(159, 'varias', 'trade-off', 'disponibilidade', 'separar-regiao-falha-da-politica-de-dados', entrevista,
      'A região alternativa suporta leituras eventuais, mas não pode confirmar gravações durante a perda da região principal. Que decisões mantêm um caminho útil e respeitam o contrato de dados?',
      'As rotas devem respeitar a capacidade funcional da contingência. Expor leituras com sua atualidade declarada e recusar gravações claramente preserva o contrato de confirmação.', {
        alternativas: ['Marcar as leituras conforme a atualidade que a contingência garante', 'Confirmar qualquer gravação recebida em memória', 'Encaminhar leituras elegíveis à região alternativa', 'Bloquear com mensagem explícita as gravações sem destino autorizado'], corretas: [0, 2, 3],
        porque: ['O cliente pode entender o nível de atualização da resposta.', 'A memória não oferece a confirmação exigida.', 'O caminho de leitura continua disponível.', 'A rota sinaliza a indisponibilidade em vez de simular confirmação.']
      }),
    q(160, 'varias', 'aprofundamento', 'metricas', 'isolar-peso-e-trabalho-em-p99', banrisul,
      'O p99 piora durante a adoção de pesos novos, e a frota tem hardware desigual. Que medições ajudam a distinguir uma distribuição incompatível da lentidão isolada de um destino?',
      'Pesos configuram a participação nominal de cada alvo. Medir volume e tempo por instância e compará-los ao limite testado da máquina mostra se a sua capacidade foi respeitada.', {
        alternativas: ['Ver apenas a soma de rotas públicas', 'Comparar participação real por destino com os pesos', 'Comparar carga e p99 por destino com seu limite medido', 'Comparar apenas o nome das famílias de instância'], corretas: [1, 2],
        porque: ['Contar rotas não mostra o volume que cada destino recebeu.', 'A relação confirma como os pesos foram aplicados em tráfego real.', 'O limite individual ajuda a identificar saturação local.', 'Nomes de família não medem desempenho sob a carga em questão.']
      }),
    q(161, 'varias', 'o-que-e', 'camadas', 'informacao-disponivel-em-proxy-de-transporte', entrevista,
      'Um proxy de transporte tem acesso a IPs e portas, mas a mensagem HTTPS segue cifrada até a aplicação. Quais critérios de roteamento o proxy pode usar com os dados declarados?',
      'Os endereços e portas ficam disponíveis no caminho de transporte. O corpo, o cookie e o caminho HTTP estão dentro da sessão cifrada.', {
        alternativas: ['Porta de destino', 'Cookie de preferência do usuário', 'IP observado da origem', 'Campo de um JSON no corpo', 'Caminho HTTP do relatório'], corretas: [0, 2],
        porque: ['A porta está disponível sem terminar TLS.', 'O cookie pertence à mensagem cifrada.', 'O IP é um dado observado no encaminhamento.', 'O conteúdo do corpo não está disponível ao proxy.', 'O caminho HTTP depende de acesso à mensagem.']
      }),
    q(162, 'varias', 'pros', 'disponibilidade', 'destino-alternativo-para-rotas-de-seguro', sebrae,
      'Um portal de sinistros mantém réplicas em dois grupos. Durante uma falha no grupo principal, que ações sustentam o atendimento da rota sem tornar elegível uma réplica incapaz de registrar sinistros?',
      'A contingência tem de implementar a rota e estar saudável para aquele trabalho. A regra precisa selecionar somente esse conjunto após identificar a falha no principal.', {
        alternativas: ['Validar a prontidão da contingência para registro', 'Aceitar o primeiro host que responder a ping', 'Retirar destinos reprovados no grupo principal', 'Confirmar a regra aplicando tráfego de teste à rota real'], corretas: [0, 2, 3],
        porque: ['A verificação cobre a operação que será encaminhada.', 'Ping não demonstra que o host conhece a rota.', 'A exclusão impede seleção de alvos avariados.', 'O teste verifica aplicação da regra e atendimento em conjunto.']
      }),
    q(163, 'vf', 'contras', 'dependencias', 'replicas-web-dobram-conexoes-sem-mudar-db', curso,
      'Se cada uma das seis réplicas novas abre 20 conexões e nenhuma antiga encerra conexões, a pressão potencial sobre o limite total do banco cresce em 120 conexões, mesmo com a mesma taxa externa de pedidos.',
      'O número potencial de conexões é consequência dos limites por processo. Seis pools capazes de abrir 20 conexões adicionam 120 vagas de conexão à demanda potencial.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 0,
        porque: ['A soma dos seis pools dá as 120 conexões adicionais.', 'O mesmo volume de pedidos não impede abertura de pools adicionais.']
      }),
    q(164, 'ordenar', 'trade-off', 'afinidade', 'migrar-sessao-da-ram-com-dupla-escrita', entrevista,
      'Um time precisa remover afinidade sem desconectar usuários ativos. Adotou gravação paralela em armazenamento compartilhado e exigiu confirmar cobertura das sessões antes de trocar as leituras. Ordene a migração.',
      'As duas gravações mantêm compatibilidade durante o preparo. Depois de garantir que todas as sessões elegíveis existem na camada nova, trocar a leitura permite distribuir requisições sem a regra antiga.', {
        itens: ['Passar a escrever sessões novas e alteradas em ambos os caminhos', 'Migrar as sessões antigas elegíveis e verificar a cobertura', 'Trocar a leitura para a camada compartilhada', 'Remover a exigência de afinidade'],
        porque: ['A fase de transição precisa preservar os estados gerados durante a migração.', 'A conferência evita perder sessões ativas anteriores.', 'Qualquer alvo passa a consultar a mesma fonte.', 'A dependência da instância original já foi eliminada.']
      }),
    q(165, 'ordenar', 'aprofundamento', 'observabilidade', 'comparar-metricas-com-testes-da-frota', curso,
      'Para validar uma mudança de pesos, a equipe precisa comparar limites de cada servidor, escolher a distribuição nova, exercê-la com carga reproduzível e tomar a decisão de publicar. Ordene.',
      'Os limites por destino determinam os pesos a testar. Resultados de vazão, erros e cauda sob o mesmo perfil de tráfego sustentam a decisão final.', {
        itens: ['Medir a capacidade segura de cada tipo de destino', 'Configurar os novos pesos em teste', 'Aplicar o perfil de carga reproduzível e conferir os resultados por destino', 'Publicar os pesos se as metas forem atendidas'],
        porque: ['As medições dão os parâmetros da política.', 'O cenário precisa usar a distribuição que se pretende verificar.', 'O teste estabelece se os pesos respeitam limites e latência.', 'A publicação depende dos resultados.']
      }),
    q(166, 'associar', 'o-que-e', 'roteamento', 'associar-selecao-de-grupo-e-selecao-de-alvo', sebrae,
      'Um proxy HTTP seleciona primeiro um grupo por caminho e depois um destino apto dentro dele. Associe cada mudança à etapa que ela afeta diretamente.',
      'A seleção de grupo resolve qual serviço deve receber a operação. A escolha de alvo e a exclusão por saúde governam quais réplicas do serviço atendem o pedido.', {
        pares: [{ de: 'Mover a URL de relatórios de um serviço para outro', para: 'Regra de seleção de grupo' },
          { de: 'Aumentar a fração de uma réplica mais potente do mesmo grupo', para: 'Peso da réplica dentro do grupo' },
          { de: 'Retirar temporariamente uma réplica que falha nas sondas', para: 'Elegibilidade no grupo' }],
        distratores: ['Política de resolução de nomes do navegador'],
        porque: ['A rota precisa apontar ao serviço novo.', 'O peso afeta a distribuição dentro do grupo já selecionado.', 'A falha muda a lista de membros candidatos.']
      }),
    q(167, 'associar', 'pros', 'elasticidade', 'associar-tipo-de-folga-com-tempo-de-reacao', curso,
      'Associe cada benefício operacional ao controle que o torna possível na situação descrita.',
      'Recuperação imediata, redução de custo e preparo antecipado dependem de controles distintos. A política adotada precisa acompanhar o tempo da mudança de carga ou falha.', {
        pares: [{ de: 'Absorver agora uma pane de instância', para: 'Folga existente nos outros alvos' },
          { de: 'Pagar por frota extra apenas enquanto a demanda sustenta', para: 'Redução gradual após o pico' },
          { de: 'Receber uma rajada maior que a frota padrão em uma hora marcada', para: 'Preparação antecipada de novas instâncias' }],
        distratores: ['Ampliar a validade do cookie de sessão'],
        porque: ['A capacidade pronta atende antes de qualquer criação.', 'Drenar e retirar reduz o uso fora da janela de pico.', 'A frota precisa passar na prontidão antes do evento.']
      }),
    q(168, 'lacunas', 'contras', 'dependencias', 'proteger-origem-sob-acumulacao', entrevista,
      'Preencha a política para um banco que tem limite total de conexões e para um proxy que começa a acumular pedidos quando o limite é atingido.',
      'A soma de conexões dos processos deve refletir a capacidade do banco. A fila de admissão precisa ter limite para que pedidos com prazo vencido não consumam todo o proxy.', {
        texto: 'Dimensione a {1} de todos os pools e aplique um limite à {2} na borda.',
        respostas: ['soma das conexões', 'fila de admissão'], banco: ['soma das conexões', 'validade dos certificados', 'fila de admissão', 'quantidade de cookies'],
        porque: ['O banco recebe concorrência de toda a frota.', 'O limite controla a espera e o uso de recursos.']
      }),
    q(169, 'lacunas', 'trade-off', 'camadas', 'separar-requisito-por-informacao-necessaria', sebrae,
      'Um gateway preserva cifragem até o destino para o serviço TCP e termina TLS antes de selecionar a rota do serviço web. Complete os critérios que ficam visíveis em cada ponto.',
      'A porta pertence ao transporte e pode ser usada enquanto a mensagem permanece cifrada. O gateway web recupera o caminho depois que termina a conexão TLS.', {
        texto: 'Na passagem TCP use {1} para distinguir os serviços definidos por transporte. Na rota web, use {2} para selecionar o grupo HTTP.',
        respostas: ['a porta de destino', 'o caminho da requisição'], banco: ['a porta de destino', 'a preferência no cookie cifrado', 'o caminho da requisição', 'a cor do certificado'],
        porque: ['A porta está disponível antes de interpretar a aplicação.', 'O caminho passa a estar acessível na borda HTTP.']
      }),
    q(170, 'numerica', 'aprofundamento', 'capacidade', 'calcular-reserva-por-fila-prazos', curso,
      'Chegam 2.400 req/s, das quais 25% são relatórios. A frota atende 2.040 req/s. Os demais pedidos têm prioridade e precisam passar integralmente. Que porcentagem dos relatórios precisa ser adiada para respeitar o teto?',
      'Há 600 relatórios por segundo e a frota precisa adiar 360 pedidos por segundo. Como as outras classes são prioritárias, os 360 correspondem a 60% dos relatórios.', {
        resposta: 60, unidade: '%', tolerancia: 0,
        passos: [passo('Calcular a taxa de relatórios', 'multiplicacao', [2400, 0.25]),
          passo('Obter o volume que excede o teto', 'subtracao', [2400, 2040]),
          passo('Calcular a fração de relatórios que precisa esperar', 'divisao', [{ etapa: 2 }, { etapa: 1 }]),
          passo('Converter em porcentagem', 'multiplicacao', [{ etapa: 3 }, 100])]
      }),
    q(171, 'numerica', 'o-que-e', 'capacidade', 'capacidade-sobra-rota-privada-e-publica', entrevista,
      'Entre a web e a API há dois alvos de 320 req/s cada. Antes de encaminhar, a web atende do cache 30% dos 800 req/s externos. Além disso chegam 160 req/s internos que sempre usam API. Qual taxa excede o teto da API?',
      'A web encaminha 560 req/s externos à API e os clientes internos adicionam 160 req/s. O total de 720 supera em 80 req/s a capacidade conjunta de 640.', {
        resposta: 80, unidade: 'req/s', tolerancia: 0,
        passos: [passo('Calcular os pedidos que não ficam no cache', 'multiplicacao', [800, 0.7]),
          passo('Somar o tráfego interno', 'soma', [{ etapa: 1 }, 160]),
          passo('Calcular a capacidade do grupo', 'multiplicacao', [2, 320]),
          passo('Medir o excesso', 'subtracao', [{ etapa: 2 }, { etapa: 3 }])]
      }),
    q(172, 'numerica', 'pros', 'disponibilidade', 'recuperar-janela-apos-falha-limitada', sebrae,
      'Durante a detecção de uma falha por 12 segundos, 240 req/s ainda se dividem igualmente entre três destinos, um deles indisponível. Depois da exclusão, os dois alvos restantes atendem todo o tráfego. Quantos pedidos deixaram de ser enviados ao destino indisponível nos 30 segundos seguintes, comparando com manter o rodízio original?',
      'Manter o grupo original enviaria um terço dos 240 pedidos por segundo ao alvo indisponível. A remoção redireciona esses 80 req/s e evita 2.400 encaminhamentos equivocados na janela de comparação.', {
        resposta: 2400, unidade: 'pedidos', tolerancia: 0,
        passos: [passo('Calcular a taxa que o rodízio original atribuía ao alvo', 'divisao', [240, 3]),
          passo('Projetar os encaminhamentos evitados na janela posterior', 'multiplicacao', [{ etapa: 1 }, 30])]
      }),
    q(173, 'curta', 'contras', 'disponibilidade', 'nome-do-gargalo-de-falha-comum-da-borda', entrevista,
      'A aplicação tolera falha de qualquer réplica, mas cada entrada depende de um único processo de balanceamento. Quando esse processo cai, todos os clientes perdem acesso. Como se chama esse papel arquitetural do processo?',
      'A fronteira não tem outro caminho disponível para continuar servindo pedidos. A sua indisponibilidade derruba o serviço mesmo que as outras partes permaneçam saudáveis.', {
        aceitas: ['ponto único de falha', 'single point of failure', 'spof']
      }),
    q(174, 'curta', 'trade-off', 'roteamento', 'nome-da-politica-ropor-cabecalho', entrevista,
      'A borda consegue ver dois usuários usando a mesma porta e a mesma URL. Um cabeçalho HTTP atribui os pedidos de um deles ao grupo experimental. Qual é o critério específico de roteamento?',
      'Porta e caminho coincidem para ambos os usuários. A seleção distingue as mensagens pelo valor que o cliente envia no cabeçalho.', {
        aceitas: ['roteamento por cabeçalho', 'roteamento por cabeçalho HTTP', 'header-based routing']
      }),
    q(175, 'curta', 'pros', 'elasticidade', 'nome-da-reducao-da-frota-no-declinio', curso,
      'Um painel informa que o sistema removerá réplicas ociosas depois de uma janela abaixo da meta de uso, preservando as demais máquinas. Como se chama essa redução da frota horizontal?',
      'A política reduz a quantidade de instâncias para ajustar custo à carga sustentada. A capacidade de cada instância que permanece não precisa mudar.', {
        aceitas: ['scale in', 'redução horizontal', 'redução da frota', 'escalonamento horizontal para dentro']
      })
  ];
});
