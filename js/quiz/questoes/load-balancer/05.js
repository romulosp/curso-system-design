/* Load Balancer, questões 101–125. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('load-balancer', '05.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var entrevista = { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — Load balancer e escala horizontal' };
  var sebrae = { tipo: 'concurso', referencia: 'Cebraspe 2024, Sebrae Nacional, Analista Técnico II — Infraestrutura e Sistemas Operacionais, questão 48' };
  var banrisul = { tipo: 'concurso', referencia: 'Cebraspe 2025, Banrisul, Analista de Tecnologia da Informação — Suporte à Infraestrutura, questão 65' };
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design — Load Balancer, aprofundamento e exercícios' };

  function q(n, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'load-balancer-q' + n, modulo: 'load-balancer', tipo: tipo, secao: secao,
      tema: 'load-balancer-' + tema, grupo: 'load-balancer-' + grupo,
      dificuldade: n <= 104 ? 'facil' : n <= 109 ? 'media' : 'dificil', fonte: fonte,
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }

  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }

  return [
    q(101, 'multipla', 'aprofundamento', 'algoritmos', 'prioridade-de-instancia-menos-conectada', banrisul,
      'O que o algoritmo least connections compara para escolher um destino saudável?',
      'O critério é a quantidade de conexões ativas em cada destino. Quando os alvos têm capacidade comparável, ele favorece aquele com a menor contagem observada.', {
        alternativas: ['Quantidade de conexões ativas', 'Ordem de criação do certificado', 'Tamanho total do volume em disco', 'Número de letras no nome DNS'], correta: 0,
        porque: ['É a medida de carga usada pela regra.', 'O certificado não descreve ocupação.', 'O algoritmo não consulta o volume.', 'O nome não participa da comparação.']
      }),
    q(102, 'multipla', 'pratique', 'metricas', 'reconhecer-medida-de-tempo-ate-aptidao', curso,
      'Qual unidade é adequada para registrar o tempo entre solicitar uma instância e ela ficar apta a receber pedidos?',
      'O intervalo mede uma duração entre dois eventos. Segundos são uma unidade direta para registrar essa espera.', {
        alternativas: ['Pedidos', 'Conexões por segundo', 'Segundos', 'Bytes por resposta'], correta: 2,
        porque: ['Pedidos medem volume.', 'A razão mede uma taxa de conexões.', 'Segundos medem a duração solicitada.', 'Essa razão mede o tamanho médio de um resultado.']
      }),
    q(103, 'multipla', 'erros', 'estado', 'instancia-local-sessao-falha', entrevista,
      'A sessão de um formulário está apenas na RAM do único servidor que a processou. Qual evento faz a aplicação perder essa sessão?',
      'A sessão existe na memória de um processo específico. Quando o processo é encerrado sem persistir seu estado, o próximo destino não tem uma cópia para recuperar.', {
        alternativas: ['A inclusão de um endereço no inventário', 'Encerramento do processo que guardava a sessão', 'Aumento da validade do DNS', 'Ativação de uma rota sem relação com o formulário'], correta: 1,
        porque: ['O inventário não muda a memória do processo.', 'O processo encerra e sua memória deixa de estar disponível.', 'O tempo de resolução não grava sessões.', 'A outra rota não interfere no estado informado.']
      }),
    q(104, 'multipla', 'contras', 'disponibilidade', 'borda-atraves-de-unico-proxy', entrevista,
      'Vinte instâncias ficam atrás de um único proxy público, e todo cliente precisa passar por esse proxy. Qual falha isolada torna as vinte inacessíveis mesmo que continuem saudáveis?',
      'A frota depende de um ponto comum para receber clientes. A perda desse ponto interrompe o acesso à frota mesmo quando seus servidores continuem operando.', {
        alternativas: ['A perda de um cache local de uma instância', 'A parada de um único servidor da frota', 'A rotação dos logs de uma instância', 'A queda do único proxy público'], correta: 3,
        porque: ['O efeito se limita ao cache daquele alvo.', 'Os outros destinos continuam acessíveis pelo proxy.', 'A rotação não retira o caminho público.', 'Todos os clientes dependem do proxy indicado.']
      }),
    q(105, 'cenario', 'aprofundamento', 'algoritmos', 'excluir-alvo-antes-de-tirar-minimo', banrisul,
      'A tem três conexões e foi retirado por falha. B tem dez e C tem sete; ambos estão saudáveis e têm capacidade igual. Com least connections, a próxima conexão vai para qual destino?',
      'A escolha compara apenas os membros saudáveis. Entre as contagens elegíveis de dez e sete, C está menos ocupado.', {
        alternativas: ['C', 'B', 'A', 'A e C em paralelo'], correta: 0,
        porque: ['Sete é a menor contagem entre os alvos elegíveis.', 'Dez supera as conexões ativas de C.', 'O destino foi excluído antes da comparação.', 'A regra escolhe um único destino.']
      }),
    q(106, 'cenario', 'pratique', 'capacidade', 'fracao-aplicada-antes-de-admitir', curso,
      'O proxy admite 480 conexões e dedica um quarto delas a um serviço interativo. Esse serviço já usa 103. Quantas novas conexões cabem na cota interativa?',
      'A cota do serviço é 120 conexões. Depois de descontar as 103 existentes, ficam dezessete vagas.', {
        alternativas: ['377', '120', '17', '25'], correta: 2,
        porque: ['Esse número subtrai a ocupação do limite total.', 'Esse é o teto sem descontar o uso.', 'A diferença entre 120 e 103 fornece a sobra.', 'Vinte e cinco é a porcentagem reservada.']
      }),
    q(107, 'cenario', 'erros', 'saude', 'sonda-aprova-aplicacao-fora-do-ar', sebrae,
      'O proxy sonda o endpoint local de status. Ele retorna sucesso durante uma migração que ainda impede qualquer registro de usuário. Que teste evita admissão precoce para a rota de registro?',
      'A sonda atual confirma que o processo responde, mas não que a rota está pronta. A verificação de prontidão deve representar a dependência que impede o registro.', {
        alternativas: ['Duplicar a frequência da mesma sonda', 'Usar o tempo médio de resolução DNS', 'Esperar a CPU passar de 50%', 'Verificar a prontidão da rota e a disponibilidade do esquema requerido'], correta: 3,
        porque: ['Repetir o teste atual não inclui a condição ausente.', 'DNS não verifica a migração.', 'A utilização de CPU não comprova a operação.', 'O teste cobre a condição que bloqueia a rota.']
      }),
    q(108, 'varias', 'contras', 'dependencias', 'mais-web-mesmo-limite-de-banco', entrevista,
      'Depois de duplicar a frota web, as CPUs web aliviaram, mas a latência mantém o mesmo pico. Que duas evidências apoiam a hipótese de gargalo no banco compartilhado?',
      'O aumento da frota web não amplia a infraestrutura de dados. Espera de conexão e consultas enfileiradas são sinais diretos do caminho que continuou compartilhado.', {
        alternativas: ['Subiu o tempo de espera para adquirir conexão do banco', 'As consultas no banco continuam enfileiradas', 'Caiu a quantidade de certificados', 'Existem dois nomes de domínio para o curso'], corretas: [0, 1],
        porque: ['A espera aponta contenção de conexão.', 'O acúmulo mostra demanda acima do atendimento naquele estágio.', 'A quantidade de certificados não mede o banco.', 'A lista de nomes não evidencia saturação.']
      }),
    q(109, 'varias', 'aprofundamento', 'algoritmos', 'duas-fontes-para-ver-estouro-de-ocupacao', banrisul,
      'Em uma frota homogênea, uma instância ficou com cinco vezes mais conexões que suas pares. A equipe investiga se o balanceador deixou de aplicar a regra least connections aos pedidos novos. Quais dados deve comparar em primeiro lugar?',
      'A decisão do algoritmo usa contagens disponíveis no momento da seleção, que podem estar defasadas. Compará-las com os destinos atribuídos permite distinguir uma escolha incompatível de uma carga herdada.', {
        alternativas: ['Ordem alfabética atual dos destinos', 'Contagens observadas pelo proxy antes da seleção', 'Destinos selecionados para as conexões novas', 'Data de validade do domínio público'], corretas: [1, 2],
        porque: ['O método não se baseia na lista alfabética.', 'A decisão precisa ser avaliada com a informação disponível naquele instante.', 'O destino escolhido é o resultado a confrontar.', 'A validade do domínio não mostra qualquer seleção.']
      }),
    q(110, 'varias', 'pratique', 'metricas', 'comparacao-canarinho-com-estratos', entrevista,
      'Uma equipe testa uma nova política de seleção. A rota de consulta recebe noventa por cento do tráfego e é rápida; a de exportação é lenta e gera a maioria dos incidentes. Quais resultados reduzem o risco de aprovar a política por causa de uma média favorável?',
      'A distribuição agregada é dominada por consultas. Comparar separadamente a latência por rota, a aderência ao volume de teste e a taxa de abandono da exportação torna visível o comportamento que importa.', {
        alternativas: ['Comparar p99 de cada rota entre controle e teste', 'Aprovar pela mediana global apenas', 'Verificar que as duas versões receberam proporções comparáveis do tráfego', 'Separar a taxa de cancelamento ou timeout de exportação', 'Excluir as exportações incompletas dos indicadores'], corretas: [0, 2, 3],
        porque: ['A divisão torna visível a cauda da rota lenta.', 'A mediana global pode ser dominada pela rota rápida.', 'Uma mistura comparável evita confundir composição e efeito da política.', 'O desfecho da rota problemática precisa aparecer na decisão.', 'Excluir falhas criaria uma amostra enviesada.']
      }),
    q(111, 'varias', 'pratique', 'disponibilidade', 'simulacao-verificar-queda-de-uma-zona', curso,
      'O contrato admite a perda de uma zona no pico. Quais verificações em conjunto provam que o roteamento suporta essa falha em simulação?',
      'A remoção da zona afeta tanto a seleção de destinos quanto a capacidade disponível. O experimento precisa comparar a trajetória dos pedidos e verificar as metas de atendimento sob a carga prevista.', {
        alternativas: ['Só inspecionar o mapa físico de zonas', 'Confirmar que novos pedidos evitam a zona excluída', 'Repetir no pico previsto e medir p99 e erros', 'Verificar que a demanda do teste foi atendida pelas zonas sobreviventes', 'Medir apenas a criação de novas máquinas no dia seguinte'], corretas: [1, 2, 3],
        porque: ['O mapa não executa o cenário de falha.', 'A seleção precisa desviar do domínio de falha.', 'As metas só são observáveis sob a carga pertinente.', 'A verificação evita contar pedidos desaparecidos como tráfego atendido.', 'Uma medida tardia não prova a sobrevivência no pico.']
      }),
    q(112, 'vf', 'contras', 'estado', 'afinidade-de-navegador-apos-reinicio', entrevista,
      'Um cookie de afinidade que contém apenas o ID de um servidor consegue restaurar os dados de sessão da RAM desse servidor depois que ele reinicia.',
      'O identificador informa um destino de roteamento. Recuperar o conteúdo da sessão após a perda da RAM exige que os dados tenham sido preservados por outro meio.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 1,
        porque: ['Apontar para o servidor não repõe o conteúdo que existia no processo.', 'O ID de destino não contém os dados da sessão.']
      }),
    q(113, 'ordenar', 'pratique', 'capacidade', 'dimensionar-folga-antes-da-falha', curso,
      'A empresa fixa a taxa segura por instância a partir de um teste com limite de p99. Ela divide toda a demanda somente pelas zonas que sobrevivem e arredonda para o inteiro acima por zona. Ordene o cálculo.',
      'A capacidade segura é a referência de divisão. Dimensionar por zona sobrevivente antes do arredondamento garante que a frota possa ser distribuída em unidades inteiras.', {
        itens: ['Obter a taxa segura de uma instância', 'Calcular a demanda por zona sobrevivente', 'Dividir essa demanda pela taxa segura e arredondar para cima', 'Multiplicar pelas zonas inicialmente ativas'],
        porque: ['O denominador depende da meta de latência.', 'A falha reduz a quantidade de zonas que dividirão o pico.', 'O resultado fixa a frota inteira por zona.', 'A implantação repete esse tamanho por zona ativa.']
      }),
    q(114, 'ordenar', 'erros', 'saude', 'verificacao-falsa-com-rota-autenticada', sebrae,
      'Uma mudança no endpoint de prontidão passou a responder 401 às sondas, que retiraram todos os destinos embora a aplicação estivesse saudável. Em ambiente de teste, a equipe precisa demonstrar a causa e o reparo antes de liberar a regra. Ordene.',
      'A mesma requisição que o proxy executa precisa evidenciar o falso negativo. Ajustar a autenticação e verificar a recuperação em teste dá evidência antes de publicar a correção.', {
        itens: ['Repetir a sonda com os parâmetros reais e confirmar o 401', 'Corrigir a autenticação da sonda no ambiente de teste', 'Verificar sucesso da sonda e readmissão dos destinos', 'Publicar a configuração conferida'],
        porque: ['O teste inicial confirma a divergência.', 'O ajuste responde ao defeito diagnosticado.', 'As duas observações validam a prontidão e seu efeito.', 'A configuração vai a produção após a prova.']
      }),
    q(115, 'ordenar', 'aprofundamento', 'elasticidade', 'pre-escalar-aquecendo-por-lotes', entrevista,
      'Antes de uma estreia, existe uma janela para preparar réplicas extras. O banco limita o aquecimento, e a nova frota só pode receber o peso normal após verificação do p99 sob uma fração inicial. Ordene.',
      'O preparo precisa começar antes da chegada da demanda. Depois de aquecer sem ultrapassar o orçamento do banco, a fração inicial testa se a frota se comporta bem com clientes.', {
        itens: ['Solicitar a frota extra na janela antecipada', 'Aquecer em lotes dentro do orçamento do banco', 'Liberar a fração inicial e conferir p99', 'Elevar ao peso normal'],
        porque: ['É necessário ter as máquinas disponíveis para aquecimento.', 'O banco tem um teto compartilhado no preparo.', 'A observação verifica o comportamento sob tráfego real limitado.', 'O peso normal vem depois da verificação.']
      }),
    q(116, 'associar', 'pratique', 'algoritmos', 'escolher-algoritmo-por-restricao-mensuravel', banrisul,
      'Associe a estratégia mais direta a cada objetivo, assumindo que a borda pode executar qualquer uma das políticas listadas.',
      'Cada algoritmo otimiza uma entrada diferente, como ocupação, proporção configurada ou estabilidade por chave. A estratégia precisa representar o objetivo expresso na restrição.', {
        pares: [{ de: 'Dar dois terços dos pedidos a A e um terço a B em regime estável', para: 'Rodízio ponderado 2 para 1' },
          { de: 'Desviar conexões longas do destino com mais sessões abertas', para: 'Menor número de conexões' },
          { de: 'Reduzir chaves de cache remapeadas ao crescer a frota', para: 'Hash consistente' }],
        distratores: ['Drenagem de conexões existentes'],
        porque: ['O ciclo programado reproduz as duas proporções.', 'A contagem captura a duração que já ocupou o alvo.', 'A estratégia busca estabilidade para as chaves dos demais destinos.']
      }),
    q(117, 'associar', 'erros', 'metricas', 'diagnostico-por-cauda-e-volume', curso,
      'Associe cada achado da borda à primeira medida que ajudaria a separar o incidente de uma falsa impressão produzida pelos gráficos agregados.',
      'Os agregados juntam sinais de instâncias e fases que podem ter comportamentos diferentes. Medir por destino, por unidade de trabalho e por caminho ajuda a confirmar a hipótese relevante.', {
        pares: [{ de: 'O serviço parece rápido, mas um único alvo recebe reclamações', para: 'Latência de cauda por destino' },
          { de: 'Cada zona tem o mesmo req/s, mas uma serve arquivos maiores', para: 'Tráfego em bytes por zona' },
          { de: 'Um erro agregado subiu sem mudança no log das aplicações', para: 'Erros do proxy separados de respostas da aplicação' }],
        distratores: ['Tempo desde que o domínio foi registrado'],
        porque: ['O percentil por alvo isola o servidor discrepante.', 'Bytes mostram uma diferença ocultada pela contagem de pedidos.', 'A origem do erro ajuda a localizar a falha anterior ao destino.']
      }),
    q(118, 'associar', 'aprofundamento', 'saude', 'comparar-camadas-de-saude-em-falha', sebrae,
      'Um serviço pode aceitar TCP, estar vivo e ainda não conseguir atender um pedido. Associe cada fato que se deseja verificar ao tipo de sonda que o mede diretamente.',
      'Conectividade, atividade do processo e prontidão têm significados distintos. A sonda escolhida precisa exercer o pré-requisito que corresponde ao resultado observado.', {
        pares: [{ de: 'A porta consegue completar uma nova conexão', para: 'Sonda TCP' },
          { de: 'O processo responde a uma verificação interna de vida', para: 'Sonda de vivacidade' },
          { de: 'As dependências mínimas respondem e a rota pode admitir trabalho', para: 'Sonda de prontidão da rota' }],
        distratores: ['Consulta de existência de registro DNS'],
        porque: ['Conectar testa o caminho até a porta.', 'A vivacidade informa se o processo continua ativo.', 'Prontidão verifica condições para receber tráfego.']
      }),
    q(119, 'lacunas', 'pratique', 'capacidade', 'arredondar-capacidade-por-zona', curso,
      'Preencha as operações que dão o menor número inteiro de instâncias por zona após calcular a demanda por zona sobrevivente.',
      'Demanda e capacidade devem estar na mesma unidade de taxa. O arredondamento para cima preserva a capacidade necessária quando a divisão dá um valor fracionário.', {
        texto: 'Primeiro {1} a demanda da zona pela taxa segura de uma instância. Se o resultado não for inteiro, {2}.',
        respostas: ['divida', 'arredonde para cima'], banco: ['divida', 'some', 'arredonde para cima', 'arredonde para baixo'],
        porque: ['A divisão converte requisições por segundo em quantidade de instâncias.', 'Uma fração abaixo do inteiro necessário deixaria demanda sem capacidade.']
      }),
    q(120, 'lacunas', 'contras', 'dependencias', 'limites-entre-web-e-origem', entrevista,
      'Complete a estratégia para adicionar frontends quando o banco já opera perto da capacidade e cada nova instância cria seu próprio pool de conexões.',
      'Limitar conexão por frontend controla a pressão de cada instância. Um teto conjunto protege o banco também quando o autoscaler adiciona mais frontends.', {
        texto: 'Controle {1} em cada frontend e imponha {2} de conexões em conformidade com a capacidade do banco.',
        respostas: ['o tamanho do pool', 'um teto agregado'], banco: ['o tamanho do pool', 'a cor do painel', 'um teto agregado', 'um mínimo ilimitado'],
        porque: ['Cada frontend define parte da concorrência do banco.', 'Restringir a soma mantém a pressão total compatível com a origem.']
      }),
    q(121, 'numerica', 'pratique', 'capacidade', 'frota-heterogenea-com-teto-da-origem', entrevista,
      'Após uma falha, sobram quatro alvos de 150 req/s e dois de 300 req/s. Cada pedido usa duas consultas, e o banco aceita no máximo 1.640 consultas/s. O teste limita a entrada ao menor dos tetos. Qual taxa segura de entrada foi obtida?',
      'Os alvos sustentam juntos 1.200 req/s. O banco tem capacidade para 820 pedidos por segundo, o que determina o teto no cenário.', {
        resposta: 820, unidade: 'req/s', tolerancia: 0,
        passos: [passo('Converter a taxa do banco, o recurso limitante, em pedidos de entrada', 'divisao', [1640, 2])]
      }),
    q(122, 'numerica', 'pratique', 'algoritmos', 'contar-turnos-com-pesos-e-interrupcao', banrisul,
      'Um proxy usa o ciclo A, A, A, B, C. Nas primeiras 500 sessões do teste todos estão aptos. Em seguida C é retirado, o cursor é reiniciado e chegam mais 200 sessões. Quantas sessões vão a A ao longo do teste?',
      'Na primeira etapa A recebe três quintos, ou 300 sessões. Sem C, A recebe três quartos das 200 seguintes e termina com 450 sessões.', {
        resposta: 450, unidade: 'sessões', tolerancia: 0,
        passos: [passo('Obter a fração de A antes da falha', 'divisao', [3, 5]),
          passo('Calcular as sessões de A na primeira etapa', 'multiplicacao', [500, { etapa: 1 }]),
          passo('Obter a fração de A após a falha', 'divisao', [3, 4]),
          passo('Calcular as sessões de A na segunda etapa', 'multiplicacao', [200, { etapa: 3 }]),
          passo('Somar as sessões de A', 'soma', [{ etapa: 2 }, { etapa: 4 }])]
      }),
    q(123, 'numerica', 'aprofundamento', 'elasticidade', 'rampa-limitada-pelo-lote-percentual', curso,
      'Uma nova zona recebe tráfego em degraus definidos como 10%, 20% e 40% dos 2.500 req/s da rota. Na nova zona, cada requisição usa três operações de cache. O cache lá tem teto de 1.900 operações/s e já usa 250 em outros serviços. Quanto sobra após o maior degrau inteiro da política que cabe nesse orçamento?',
      'A sobra inicial é 1.650 operações por segundo, insuficiente para as 3.000 exigidas no degrau de 40%. O degrau de 20% usa 1.500 operações por segundo e deixa margem de 150.', {
        resposta: 150, unidade: 'operações/s', tolerancia: 0,
        passos: [passo('Descontar operações de outros serviços', 'subtracao', [1900, 250]),
          passo('Calcular pedidos por segundo no degrau de 20%', 'multiplicacao', [2500, 0.2]),
          passo('Converter os pedidos do degrau em operações', 'multiplicacao', [{ etapa: 2 }, 3]),
          passo('Calcular a margem final', 'subtracao', [{ etapa: 1 }, { etapa: 3 }])]
      }),
    q(124, 'curta', 'erros', 'drenagem', 'nome-do-procedimento-para-cortar-admissao-sem-perda', entrevista,
      'Na retirada de um servidor, o proxy primeiro impede novas atribuições ao destino. Em seguida mantém os fluxos existentes até terminar a última transferência ou expirar o prazo definido. Que procedimento atende ambas as exigências?',
      'A admissão é interrompida enquanto os fluxos aceitos são mantidos. A separação dessas etapas preserva o trabalho em execução durante a retirada.', {
        aceitas: ['drenagem de conexões', 'connection draining', 'drenagem']
      }),
    q(125, 'curta', 'aprofundamento', 'afinidade', 'nome-da-remarcacao-limitada-do-cache', entrevista,
      'Uma busca usa cache local por chave. Substituir o divisor de um hash simples quando um servidor entra move muitas chaves de uma só vez. Qual família de mapeamento busca restringir os movimentos à fração necessária para acomodar a mudança do conjunto?',
      'O remapeamento indiscriminado faz os novos destinos precisarem reconstruir muitos dados. O hash consistente é usado para reduzir a mudança de destino da maioria das chaves durante a recomposição.', {
        aceitas: ['hash consistente', 'hashing consistente', 'consistent hashing']
      })
  ];
});
