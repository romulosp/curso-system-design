/* Load Balancer, questões 126–150. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('load-balancer', '06.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var entrevista = { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — Load balancer e escala horizontal' };
  var sebrae = { tipo: 'concurso', referencia: 'Cebraspe 2024, Sebrae Nacional, Analista Técnico II — Infraestrutura e Sistemas Operacionais, questão 48' };
  var banrisul = { tipo: 'concurso', referencia: 'Cebraspe 2025, Banrisul, Analista de Tecnologia da Informação — Suporte à Infraestrutura, questão 65' };
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design — Load Balancer, animação e casos práticos' };
  var maglev = { tipo: 'original', referencia: 'Treinamento de System Design, exemplo Maglev; Google Research, Maglev: A Fast and Reliable Software Network Load Balancer, NSDI 2016' };

  function q(n, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'load-balancer-q' + n, modulo: 'load-balancer', tipo: tipo, secao: secao,
      tema: 'load-balancer-' + tema, grupo: 'load-balancer-' + grupo,
      dificuldade: n <= 128 ? 'facil' : n <= 132 ? 'media' : 'dificil', fonte: fonte,
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }

  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }

  return [
    q(126, 'multipla', 'animacao', 'roteamento', 'seguir-caminho-do-pedido-na-animacao', curso,
      'Na animação, o pedido sai do cliente e chega ao componente que escolhe a instância de destino. Que componente recebe o pedido nesse ponto?',
      'O desenho coloca o balanceador entre cliente e frota. A escolha da instância acontece antes de a aplicação receber o pedido.', {
        alternativas: ['O banco de dados', 'O balanceador', 'O cache local de cada instância', 'O painel de métricas'], correta: 1,
        porque: ['O banco é uma dependência da aplicação.', 'O balanceador decide a qual instância encaminhar.', 'Cada cache local pertence a um alvo após a decisão.', 'O painel observa o serviço sem selecionar destinos.']
      }),
    q(127, 'multipla', 'exemplos', 'capacidade', 'escala-vertical-memoria-no-mesmo-alvo', entrevista,
      'Uma equipe troca uma única máquina por outra com mais memória e mantém a quantidade de instâncias em um. Qual estratégia de escala foi usada?',
      'A alteração fortalece a instância que já ocupa uma posição na frota. Aumentar os recursos de uma unidade caracteriza escala vertical.', {
        alternativas: ['Escala horizontal', 'Rodízio ponderado', 'Distribuição por afinidade', 'Escala vertical'], correta: 3,
        porque: ['A quantidade de instâncias não aumentou.', 'Não existe regra de distribuição descrita.', 'O estado da sessão não foi usado na mudança.', 'A unidade recebeu mais capacidade individual.']
      }),
    q(128, 'multipla', 'situacao-ideal', 'estado', 'carrinho-duravel-em-frota-efemera', entrevista,
      'Onde guardar carrinhos confirmados se qualquer instância da aplicação precisa poder responder à próxima consulta do cliente?',
      'O carrinho precisa estar acessível quando o destino muda. Uma camada de dados compartilhada preserva o estado confirmado além da vida da instância.', {
        alternativas: ['Em armazenamento persistente compartilhado', 'Na memória exclusiva do primeiro servidor', 'No nome da instância', 'Em um contador de roteamento do proxy'], correta: 0,
        porque: ['A instância seguinte poderá acessar esse estado.', 'A memória local acaba restrita ao destino original.', 'O nome não contém os itens do carrinho.', 'Um contador de roteamento não representa os dados do usuário.']
      }),
    q(129, 'cenario', 'pratique', 'capacidade', 'combinar-contribuicoes-de-pools-desiguais', curso,
      'Duas réplicas menores atendem 150 req/s cada e a réplica maior atende 350 req/s. Não há gargalos comuns no teste. Qual pico pode ser atendido se os pesos acompanham as capacidades?',
      'Os dois alvos menores contribuem com 300 req/s. Somando os 350 req/s do maior, o teto da frota chega a 650 req/s.', {
        alternativas: ['350 req/s', '500 req/s', '650 req/s', '950 req/s'], correta: 2,
        porque: ['Esse é apenas o teto da maior réplica.', 'Esse total omite uma réplica menor.', 'As três contribuições somam 650 req/s.', 'O valor inclui capacidade que não foi informada.']
      }),
    q(130, 'cenario', 'casos', 'roteamento', 'preservar-clientes-entre-rotas-distintas', sebrae,
      'O portal tem instâncias independentes para cadastro e consulta. Faltam alvos em apenas uma rota durante uma manutenção. Onde adicionar réplicas para reduzir a indisponibilidade do cadastro?',
      'O encaminhamento depende da associação da rota ao grupo correto. A nova capacidade precisa implementar o cadastro e estar inscrita na frota que já recebe esse tipo de pedido.', {
        alternativas: ['No grupo de cadastro', 'No grupo de consulta', 'No resolvedor dos clientes', 'No painel que lista as rotas'], correta: 0,
        porque: ['O grupo será consultado pelas regras de cadastro.', 'A regra de cadastro não usa esse grupo.', 'O resolvedor não executa a operação de cadastro.', 'O painel não processa pedidos.']
      }),
    q(131, 'cenario', 'animacao', 'disponibilidade', 'passo-de-retirada-com-capacidade-restante', sebrae,
      'A animação mostra três servidores idênticos atrás de um balanceador. Um sai da seleção por falha, e os outros dois ficam disponíveis. Com rodízio simples entre eles, quantos dos próximos 40 pedidos cada sobrevivente recebe?',
      'O ciclo é recomposto para os dois membros restantes. Quarenta pedidos completam vinte ciclos de dois destinos.', {
        alternativas: ['13', '40', '30', '20'], correta: 3,
        porque: ['A divisão pressupõe os três destinos originais.', 'Só seria possível com um destino elegível.', 'Um peso igual não gera divisão de 30 e 10 nesse ciclo.', 'O rodízio divide os quarenta igualmente entre os dois.']
      }),
    q(132, 'cenario', 'exemplos', 'camadas', 'maglev-rede-antes-gateway-http', maglev,
      'Um balanceador de rede entrega conexões TLS aos gateways. Os gateways precisam encaminhar as operações de faturamento pela URL. Em qual ponto a URL pode orientar a escolha do grupo?',
      'Enquanto a conexão segue cifrada, o encaminhador de rede usa dados de transporte. O gateway que termina TLS consegue interpretar o caminho HTTP e escolher o grupo.', {
        alternativas: ['Na seleção feita pelo roteador IP de entrada', 'No gateway HTTP que termina TLS', 'Na escolha de enlace pela interface de rede', 'No anúncio DNS que precede cada conexão'], correta: 1,
        porque: ['O roteador seleciona o próximo salto.', 'Esse ponto dispõe da mensagem HTTP interpretada.', 'A interface não decide usando o caminho da requisição.', 'O nome resolvido não inclui o caminho HTTP.']
      }),
    q(133, 'cenario', 'situacao-ideal', 'dependencias', 'promo-catalogo-e-consulta-de-preco', entrevista,
      'Uma promoção multiplica por seis as consultas a imagens e por dois os pedidos de preço. A frota web pode crescer, mas o banco não suporta imagens buscadas a cada visita. Qual distribuição lida com os dois perfis?',
      'Imagens públicas versionadas podem ser atendidas perto do cliente sem repetir consulta à origem. Pedidos de preço seguem para uma frota que aplica o requisito de atualidade definido para essa operação.', {
        alternativas: ['Enviar toda leitura de imagem diretamente ao banco', 'Compartilhar um único pool com a mesma prioridade de recursos', 'Separar rotas e atender imagens versionadas com cache de borda', 'Fixar os visitantes do evento em uma única máquina'], correta: 2,
        porque: ['Essa rota concentraria o problema no banco.', 'A política comum deixa imagens brigarem pela capacidade crítica.', 'O cache absorve acessos repetidos e a regra preserva o caminho de preço.', 'Uma única máquina concentra demanda do evento.']
      }),
    q(134, 'varias', 'pratique', 'metricas', 'medir-custo-da-frota-apos-remocao', curso,
      'Um teste retira duas réplicas e redistribui as sessões ativas conforme os clientes reconectam. Quais três medidas distinguem preservação do serviço de um simples deslocamento de trabalho para a fila do proxy?',
      'A contagem de conexões abertas não basta para saber se o serviço concluiu pedidos. Vazão efetiva, tempo de fila e erros dos clientes observam o que entrou, esperou e terminou.', {
        alternativas: ['Vazão de respostas concluídas', 'Tempo na fila de admissão do proxy', 'Erros ou timeouts observados pelos clientes', 'Número de administradores logados', 'Quantidade de rotas cadastradas'], corretas: [0, 1, 2],
        porque: ['Ela confirma que o trabalho realmente foi atendido.', 'A medida revela espera escondida na borda.', 'Esses desfechos mostram perdas durante a redistribuição.', 'A presença de operadores não mede o experimento.', 'A contagem de regras não mede atendimento.']
      }),
    q(135, 'varias', 'casos', 'camadas', 'separar-policy-websocket-e-download', entrevista,
      'O proxy HTTP atende WebSockets de atendimento e downloads de catálogos. Ambos chegam na mesma porta pública, mas precisam de destinos e prazos distintos. Que decisões permitem dividir as frotas sem expor novas portas aos usuários?',
      'A borda pode usar características da mensagem HTTP para selecionar frotas diferentes. Aplicar prazos por rota evita que o comportamento de uma operação seja imposto à outra.', {
        alternativas: ['Usar regras distintas por caminho ou tipo de solicitação na borda HTTP', 'Selecionar uma única frota pela porta pública', 'Configurar políticas de timeout específicas para cada rota', 'Identificar todos os clientes apenas pelo IP do resolvedor DNS'], corretas: [0, 2],
        porque: ['A regra distingue as duas operações na mesma porta.', 'A porta comum não separa os grupos.', 'Cada grupo pode ter um contrato distinto de duração.', 'O resolvedor não representa a operação HTTP.']
      }),
    q(136, 'varias', 'animacao', 'roteamento', 'distinguir-trafego-retirado-e-em-andamento', sebrae,
      'Em uma versão da animação, uma instância tem uma conexão já aberta quando sai do rodízio. O proxy foi configurado para drenar. Que duas representações separam corretamente os estados?',
      'A exclusão repercute na seleção para novas admissões. A conexão anterior pode permanecer visível até concluir, pois a drenagem permite o trabalho já aceito.', {
        alternativas: ['Contar a conexão anterior como se tivesse começado em outro servidor', 'Desviar as novas requisições que abrem conexão para alvos elegíveis', 'Mostrar a conexão anterior no alvo original enquanto ela drena', 'Eliminar a distinção entre conexões novas e existentes'], corretas: [1, 2],
        porque: ['O fluxo anterior continua associado ao destino inicial.', 'O conjunto elegível exclui o alvo em retirada.', 'A marcação mostra o efeito temporal da drenagem.', 'Misturar os fluxos esconderia a regra do exercício.']
      }),
    q(137, 'varias', 'exemplos', 'disponibilidade', 'ecmp-e-instancias-do-balanceador', maglev,
      'Um desenho inspirado no Maglev usa múltiplos balanceadores de rede que recebem tráfego dos roteadores. A equipe precisa verificar a perda de um balanceador sem confundir esse evento com a perda de um destino da aplicação. Quais observações distinguem os efeitos?',
      'O roteador distribui pacotes aos balanceadores, e cada balanceador escolhe endpoints da aplicação. Observar os dois conjuntos separadamente permite identificar onde a capacidade foi retirada.', {
        alternativas: ['Verificar se o roteador retirou o balanceador indisponível do conjunto de próximos saltos', 'Apagar o banco de endpoints antes de medir', 'Verificar se os endpoints saudáveis permanecem aptos nos balanceadores sobreviventes', 'Medir somente a taxa de compactação das respostas'], corretas: [0, 2],
        porque: ['O próximo salto revela a mudança na entrada da rede.', 'Essa ação introduziria outra falha independente.', 'A observação confirma a continuidade da frota de serviço.', 'Compactação não identifica em qual conjunto ocorreu a perda.']
      }),
    q(138, 'varias', 'situacao-ideal', 'estado', 'troca-sem-persistencia-de-anexos-locais', entrevista,
      'Uma plataforma de formulários mantém anexos em disco local até a confirmação. Cada etapa HTTP pode chegar a uma réplica diferente. Que mudanças permitem distribuir as etapas mantendo a confirmação correta?',
      'A confirmação precisa referenciar um anexo que qualquer réplica autorizada consiga recuperar. Os objetos persistidos e um identificador comum permitem que as etapas avancem mesmo quando muda o alvo HTTP.', {
        alternativas: ['Usar armazenamento compartilhado para anexos que já podem ser confirmados', 'Mudar apenas o peso da primeira réplica', 'Persistir uma referência consistente ao anexo no registro do formulário', 'Confirmar assim que a gravação local começar', 'Vincular a deduplicação de confirmações à mesma identidade do formulário'], corretas: [0, 2, 4],
        porque: ['O próximo alvo poderá acessar o conteúdo confirmado.', 'O peso não torna o conteúdo acessível às outras réplicas.', 'As etapas precisam apontar para o mesmo objeto.', 'A confirmação ficaria adiantada em relação à persistência.', 'Uma reconexão pode repetir a confirmação e deve usar a mesma identidade.']
      }),
    q(139, 'vf', 'pratique', 'algoritmos', 'rodizio-contagens-e-ocupacao', banrisul,
      'Em dois servidores com rodízio simples, 10 pedidos novos para cada um garantem a mesma quantidade de conexões simultâneas durante todo o teste, mesmo que a duração dos pedidos varie.',
      'O rodízio equaliza a atribuição de novos pedidos em ciclos completos. Ocupação também depende de por quanto tempo cada conexão permanece ativa.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 1,
        porque: ['A igualdade de admissões não força tempos de conclusão iguais.', 'Pedidos mais longos podem deixar um dos destinos mais ocupado.']
      }),
    q(140, 'ordenar', 'casos', 'observabilidade', 'isolar-trecho-lento-na-operacao', entrevista,
      'Os pedidos de uma rota apresentam espera nova. O runbook exige começar por um identificador comum, separar as durações e só alterar configuração após um teste com o mesmo perfil de tráfego. Ordene.',
      'O identificador permite combinar os eventos do mesmo pedido. A separação das durações orienta o teste da hipótese antes de modificar o caminho de produção.', {
        itens: ['Correlacionar eventos da mesma requisição', 'Decompor os tempos de borda, fila e destino', 'Testar a hipótese no perfil de tráfego observado', 'Aplicar a mudança confirmada'],
        porque: ['A correlação fixa quais registros descrevem o mesmo evento.', 'Separar tempos localiza o estágio da espera.', 'A hipótese precisa explicar os dados antes da publicação.', 'A configuração entra em vigor após teste.']
      }),
    q(141, 'ordenar', 'animacao', 'elasticidade', 'animacao-espera-caminho-de-instancia-fria', curso,
      'Na simulação, uma rajada dispara o autoscaler. A nova instância primeiro abre a porta, depois fica pronta ao carregar dados; o proxy só pode enviar novos trabalhos após prontidão. Ordene os estados que a animação deve mostrar.',
      'Abrir a porta e ficar apta são eventos distintos na simulação. Representar a espera até a prontidão evita desenhar como disponível uma instância ainda fria.', {
        itens: ['Cruzar o gatilho de autoscaling', 'Abrir a porta do novo processo', 'Concluir o preparo e passar na prontidão', 'Distribuir pedidos novos para o destino'],
        porque: ['O gatilho inicia a criação.', 'A porta é aberta antes da carga inicial no exercício.', 'O preparo permite admitir trabalho com os dados necessários.', 'A frota passa a usar o alvo validado.']
      }),
    q(142, 'associar', 'exemplos', 'camadas', 'posicao-do-lb-por-demanda-independente', sebrae,
      'Associe cada problema ao ponto de balanceamento mais próximo que tem os dados e os destinos necessários para tratá-lo.',
      'Um proxy público distribui os pedidos que chegam da internet. Um balanceador interno na fronteira pertinente distribui chamadas feitas pela aplicação sem exigir decisão do cliente externo.', {
        pares: [{ de: 'Separar pedidos externos entre frontend de busca e compra', para: 'Borda HTTP entre clientes e frontends' },
          { de: 'Distribuir chamadas de consulta feitas pelo backend entre réplicas de um serviço interno', para: 'Proxy interno antes das réplicas de consulta' },
          { de: 'Distribuir conexões TCP externas por porta entre grupos de gateway', para: 'Balanceador de transporte na entrada' }],
        distratores: ['Cache em memória dentro de um único cliente'],
        porque: ['A borda pode distinguir as rotas da aplicação.', 'A fronteira interna recebe as chamadas do backend.', 'A porta está disponível antes da interpretação da aplicação.']
      }),
    q(143, 'associar', 'situacao-ideal', 'capacidade', 'reserva-conforme-sinal-pico-unico-ou-crescente', entrevista,
      'Associe a condição de capacidade à resposta operacional mais adequada, mantendo uma margem para todo instante em que instâncias novas ainda não podem atender.',
      'Um pico com horário conhecido permite acionar capacidade antes da mudança. Crescimento gradual e perda de zona exigem outras respostas para cobrir a demanda enquanto a frota se recompõe.', {
        pares: [{ de: 'A abertura da venda muda a demanda em segundos e a instância leva minutos para subir', para: 'Pré-escalonamento antes da abertura' },
          { de: 'A carga aumenta ao longo da tarde, mais lentamente que a prontidão dos novos alvos', para: 'Autoscaling com gatilhos antecipados' },
          { de: 'Uma zona inteira pode cair sem aviso no pico', para: 'Capacidade já disponível nas zonas sobreviventes' }],
        distratores: ['Reordenar alvos pela data do certificado'],
        porque: ['O tempo de reação após abrir é insuficiente.', 'A tendência gradual permite adicionar capacidade a tempo.', 'A perda exige capacidade imediata em outro lugar.']
      }),
    q(144, 'lacunas', 'pratique', 'observabilidade', 'auditar-dados-de-selecao-e-resultado', banrisul,
      'Complete a coleta para auditar least connections quando a telemetria do painel demora dois minutos e pode divergir da informação disponível no instante da escolha.',
      'A contagem atual do painel não prova o valor que o proxy usou antes. Registrar as entradas da decisão com o resultado permite confrontar sinal e roteamento no momento correto.', {
        texto: 'Para cada amostra, registre as {1} vistas pelo proxy e o {2} escolhido para a nova conexão.',
        respostas: ['contagens por destino', 'destino elegível'], banco: ['contagens por destino', 'cores do painel', 'destino elegível', 'identificador do certificado externo'],
        porque: ['São os dados usados na regra naquele instante.', 'É o resultado da decisão a ser confrontado com a regra.']
      }),
    q(145, 'lacunas', 'casos', 'drenagem', 'separar-idle-derrame-de-servico', entrevista,
      'Um servidor mantém conexões reutilizáveis ociosas e também streams de exportação ativos. Ao retirá-lo, o proxy suporta sinalizar que o cliente deve abrir outra conexão para novas operações. Complete a política.',
      'A retirada precisa limitar trabalho futuro sem interromper o stream que já está ativo. A sinalização permite que novas operações usem os destinos remanescentes.', {
        texto: 'Bloqueie {1} no alvo em retirada e preserve {2} até o limite de drenagem.',
        respostas: ['novas operações', 'streams em andamento'], banco: ['novas operações', 'segredos de aplicação', 'streams em andamento', 'entrada no inventário de hardware'],
        porque: ['O trabalho novo deve escolher um destino elegível.', 'Os streams admitidos antes da retirada podem concluir.']
      }),
    q(146, 'numerica', 'animacao', 'capacidade', 'vazao-visivel-antes-e-depois-da-remocao', curso,
      'No exercício, cinco servidores têm limite seguro de 180 req/s cada. Um sai de serviço, e o balanceador pode redistribuir somente até o limite dos sobreviventes. Se mantiverem a entrada original de 800 req/s, quanto deve ser enfileirado ou recusado por segundo?',
      'A capacidade após a retirada é 720 req/s. A diferença entre a demanda de 800 req/s e o atendimento seguro é de 80 req/s.', {
        resposta: 80, unidade: 'req/s', tolerancia: 0,
        passos: [passo('Determinar os servidores restantes', 'subtracao', [5, 1]),
          passo('Calcular a capacidade dos sobreviventes', 'multiplicacao', [{ etapa: 1 }, 180]),
          passo('Medir o excedente sobre a capacidade segura', 'subtracao', [800, { etapa: 2 }])]
      }),
    q(147, 'numerica', 'exemplos', 'algoritmos', 'mudancas-de-peso-em-rampa-programada', banrisul,
      'Um novo destino usa peso 1 enquanto A usa 4 e B usa 5. No primeiro minuto chegam 900 pedidos. No segundo minuto o peso do novo destino sobe para 3, A e B mantêm seus pesos, e chegam 1.200 pedidos. O rodízio completa todos os ciclos. Quantos pedidos o novo destino recebe somando os dois minutos?',
      'No primeiro minuto, um décimo dos pedidos produz 90. No segundo, três de doze posições produzem 300, totalizando 390.', {
        resposta: 390, unidade: 'pedidos', tolerancia: 0,
        passos: [passo('Dividir os pedidos iniciais pelas dez posições', 'divisao', [900, 10]),
          passo('Calcular os pedidos por posição no segundo minuto', 'divisao', [1200, 12]),
          passo('Aplicar as três posições do novo destino', 'multiplicacao', [{ etapa: 2 }, 3]),
          passo('Somar os dois minutos', 'soma', [{ etapa: 1 }, { etapa: 3 }])]
      }),
    q(148, 'curta', 'situacao-ideal', 'elasticidade', 'nome-da-ativacao-previa-por-evento', entrevista,
      'Uma transmissão tem início marcado para 20h. O serviço liga e prepara servidores extras antes das 20h, evitando depender do primeiro alarme de carga. Qual prática descreve essa ativação antecipada?',
      'O horário conhecido permite preparar capacidade antes da entrada dos clientes. A frota adicional já fica elegível quando a demanda sobe.', {
        aceitas: ['pré-escalonamento', 'pré-escala', 'pre-scaling', 'escalonamento antecipado']
      }),
    q(149, 'curta', 'pratique', 'metricas', 'nome-da-razao-por-alvo', curso,
      'O relatório integra, a cada minuto, os pedidos aceitos por um destino e divide essa quantidade por 60. Qual taxa o relatório calcula para aquele destino?',
      'O numerador contém uma contagem de pedidos e o denominador representa tempo em segundos. A divisão produz a taxa média de pedidos por segundo naquele minuto.', {
        aceitas: ['requisições por segundo', 'pedidos por segundo', 'req/s', 'rps']
      }),
    q(150, 'curta', 'casos', 'afinidade', 'nome-do-recurso-cache-de-sessao-distribuido', entrevista,
      'Várias instâncias web podem atender o mesmo navegador sem fixar destino. O produto mantém apenas dados efêmeros de sessão com expiração, e todas as instâncias consultam o mesmo serviço de cache pela ID da sessão. Qual papel esse serviço desempenha?',
      'O serviço conserva os dados de sessão fora de cada processo web. A próxima instância consulta a mesma chave, preservando a continuidade enquanto os dados estiverem válidos.', {
        aceitas: ['cache compartilhado de sessões', 'cache de sessão distribuído', 'armazenamento compartilhado de sessões', 'session store']
      })
  ];
});
