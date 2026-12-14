/* Circuit breaker, parte de autoria 01. Metadados dos dez itens publicados e quinze itens novos. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('circuit-breaker', '01.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var modulo = 'circuit-breaker';
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design, nível 4, Circuit breaker e resiliência' };
  var concurso = { tipo: 'concurso', referencia: 'Cebraspe, Concurso Público Nacional Unificado da Justiça Eleitoral 2024, caderno 017, item 72' };
  var entrevista = { tipo: 'entrevista', referencia: 'SpaceComplexity, Circuit Breaker Pattern: The System Design Interview Guide' };
  var V = ['Verdadeiro', 'Falso'];

  function base(n, tipo, dificuldade, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: modulo + '-q' + n, modulo: modulo, tipo: tipo, secao: secao, dificuldade: dificuldade,
      tema: modulo + '-' + tema, grupo: modulo + '-' + grupo,
      enunciado: enunciado, explicacao: explicacao, fonte: fonte
    }, dados);
  }
  function legado(n, tipo, dificuldade, secao, tema, enunciado, alternativas, correta, explicacao, animacao, porque) {
    return base(n, tipo, dificuldade, secao, tema, 'legado-' + n, curso, enunciado, explicacao, {
      alternativas: alternativas, correta: correta, animacao: animacao, porque: porque
    });
  }
  function passo(rotulo, operacao, operandos) { return { rotulo: rotulo, operacao: operacao, operandos: operandos }; }

  return [
    legado(1, 'multipla', 'facil', 'aprofundamento', 'estados', 'Quais são os três estados do circuit breaker?',
      ['Ligado, desligado e reiniciando', 'Fechado, aberto e meio-aberto', 'Lento, médio e rápido', 'Leitura, escrita e réplica'], 1,
      'Fechado é o normal: as chamadas passam e as falhas são contadas. Passou do limite, abre: responde na hora com o plano B, sem chamar. Depois de um tempo fica meio-aberto: deixa algumas chamadas de teste; se derem certo, fecha; se falharem, abre de novo. O nome vem do disjuntor elétrico, em que "fechado" deixa a corrente passar.',
      'circuit-breaker/alg-0', ['Não são os estados do padrão.', 'Certo: passa, recusa e testa.', 'O disjuntor não classifica velocidade.', 'São operações de banco.']),
    legado(2, 'vf', 'facil', 'contras', 'fallback', 'Todo serviço pode ter um fallback razoável, inclusive o pagamento.', V, 1,
      'Falso. Fallback é uma resposta substituta aceitável. Para recomendações, "mais vendidos" serve. Para pagamento não existe substituto: fingir que cobrou dá prejuízo. O certo é avisar o erro ou tentar depois com segurança.',
      'quiz/circuit-breaker-q2', ['Um pagamento não pode ser inventado.', 'Certo: o plano B é pensado caso a caso.']),
    legado(3, 'cenario', 'media', 'situacao-ideal', 'fallback', 'O serviço de recomendações cai na Black Friday. O que o circuit breaker permite?',
      ['Derrubar o site inteiro', 'Mostrar "mais vendidos" no lugar das recomendações personalizadas', 'Recusar todos os pedidos', 'Reiniciar o banco'], 1,
      'Com o serviço de recomendações fora, o disjuntor abre e para de chamá-lo. A página do produto abre na hora mostrando "mais vendidos". A venda continua, só com menos personalização.',
      'quiz/circuit-breaker-q3', ['O disjuntor existe para o site não cair junto.', 'Certo: corta a chamada ruim e usa o substituto.', 'As vendas devem continuar.', 'Não há motivo para reiniciar o banco.']),
    legado(4, 'multipla', 'facil', 'aprofundamento', 'backoff', 'Por que usar backoff com jitter nos retries?',
      ['Para tentar mais rápido', 'Para evitar que milhares de clientes tentem de novo no mesmo instante', 'Para eliminar o timeout', 'Para guardar dados em cache'], 1,
      'Backoff é esperar cada vez mais entre tentativas (1 s, 2 s, 4 s). Se milhares de clientes falharam juntos, todos tentariam de novo juntos. O jitter soma um sorteio à espera, espalhando as tentativas e dando fôlego ao serviço.',
      'circuit-breaker/alg-2', ['O backoff faz o contrário: espera mais.', 'Certo: evita a avalanche sincronizada.', 'O timeout continua necessário.', 'Não guarda dado nenhum.']),
    legado(5, 'cenario', 'dificil', 'aprofundamento', 'saturacao', 'O checkout recebe 1.000 req/s e chama um serviço lento com timeout de 2 s; o pool tem 500 threads. O que acontece?',
      ['Nada, o pool aguenta', 'São 2.000 threads necessárias, o pool esgota e o checkout cai', 'O timeout de 2 s é curto demais', 'O serviço acelera sozinho'], 1,
      'Lei de Little: threads ocupadas = pedidos por segundo × segundos que cada um espera = 1.000 × 2 = 2.000. Há só 500. Em 500 ÷ 1.000 = 0,5 segundo todas ficam presas e o checkout para de atender, por causa de um serviço secundário.',
      'quiz/circuit-breaker-q5', ['500 threads não cobrem 2.000 chamadas em andamento.', 'Certo: faltam 1.500 threads e o checkout cai.', 'O problema é o timeout longo demais, não curto.', 'Serviço lento não melhora sozinho sob carga.']),
    legado(6, 'multipla', 'facil', 'aprofundamento', 'deadline', 'Por que repassar o tempo restante entre serviços?',
      ['Para sincronizar relógios', 'Para não gastar trabalho numa resposta que já passou do prazo', 'Para aumentar o timeout', 'Para registrar o usuário'], 1,
      'O usuário não espera para sempre. Se ele tinha 2 s e o primeiro serviço gastou 1,8 s, sobram 0,2 s; um serviço que precisa de 1 s deve desistir já, pois a resposta chegaria tarde e ninguém a usaria.',
      'circuit-breaker/alg-4', ['Não serve para sincronizar relógios.', 'Certo: evita trabalho inútil.', 'Não aumenta o prazo.', 'Não tem relação com cadastro.']),
    legado(7, 'cenario', 'media', 'aprofundamento', 'amplificacao', 'Três camadas tentam 3 vezes cada. Quantas chamadas podem chegar ao último serviço por pedido?',
      ['3', '9', '27', '81'], 2,
      '"Tentar 3 vezes" são 3 chamadas. A primeira camada faz 3; cada uma delas faz a segunda camada fazer 3 (9); cada uma dessas faz a terceira fazer 3: 3 × 3 × 3 = 27 chamadas no último serviço, para um único pedido. Por isso se repete em uma camada só.',
      'circuit-breaker/alg-5', ['3 seria com uma única camada.', '9 seria com duas camadas.', 'Certo: as três camadas se multiplicam.', '81 seriam quatro camadas.']),
    legado(8, 'vf', 'facil', 'aprofundamento', 'orcamento', 'Um orçamento de retries limita as tentativas extras a uma fração do tráfego normal.', V, 0,
      'Verdadeiro. O orçamento define, por exemplo, que repetições podem ser no máximo 10% do tráfego: com 1.000 pedidos, até 100 tentativas extras. Numa falha geral o sistema para de insistir em vez de multiplicar a carga.',
      'circuit-breaker/alg-5', ['Certo: protege contra a tempestade de tentativas.', 'Seria falso se cada pedido repetisse sem limite.']),
    legado(9, 'cenario', 'media', 'aprofundamento', 'saturacao', 'Todas as threads ficaram presas esperando um serviço lento. O que faltou?',
      ['Disco', 'Timeout curto e disjuntor', 'CDN', 'Mais logs'], 1,
      'Sem timeout, a thread espera enquanto o outro demorar. Com timeout curto ela é liberada logo; com o disjuntor aberto, a chamada nem é feita. Os dois juntos impedem a lentidão de um serviço ocupar todos os recursos.',
      'circuit-breaker/met-5', ['Disco não é a causa.', 'Certo: liberam as threads.', 'CDN não atua nessa chamada.', 'Logs só registrariam o travamento.']),
    legado(10, 'multipla', 'facil', 'aprofundamento', 'estados', 'Com o disjuntor aberto, o que o usuário recebe?',
      ['Uma espera longa', 'A resposta substituta imediata', 'Sempre um erro 500', 'Nada'], 1,
      'Com o disjuntor aberto a dependência não é chamada: a resposta substituta (fallback) volta na hora. O usuário recebe algo útil e rápido em vez de esperar o timeout.',
      'circuit-breaker/met-4', ['É justamente o que ele evita.', 'Certo: resposta substituta imediata.', 'Erro só quando não há substituto.', 'Há sempre uma resposta.']),
    base(11, 'cenario', 'dificil', 'situacao-ideal', 'isolamento', 'regional-estado-divergente', entrevista,
      'Depois de um incidente na rota sul, a réplica norte continua com 99% de sucesso. Cada rota tem sua própria dependência. Qual política corta chamadas comprometidas sem desativar a rota saudável?',
      'Manter a janela de saúde por rota isola o domínio da falha. Um único estado compartilhado pela frota pode interromper a rota saudável a partir da amostra ruim da rota sul.', {
        alternativas: ['Abrir o mesmo disjuntor para toda chamada do produto', 'Aplicar apenas retry global', 'Registrar a saúde e o disjuntor por rota independente', 'Desligar o fallback em ambas as regiões'],
        correta: 2, porque: ['A abertura global bloqueia a dependência saudável.', 'O retry não separa trajetos com saúdes diferentes.',
          'Cada estado acompanha o caminho efetivamente atingido.', 'O fallback pode reduzir o impacto na rota afetada.']
      }),
    base(12, 'multipla', 'dificil', 'trade-off', 'limiar', 'reducao-injustificada-amostra', entrevista,
      'Um tradutor externo recebe poucas chamadas à noite. O mecanismo abre com duas falhas em duas chamadas; o tráfego normal volta a funcionar no minuto seguinte. Como reduzir aberturas por amostra pequena sem abandonar a proteção?',
      'Um volume mínimo de observações evita decidir a partir de uma proporção extrema em uma amostra minúscula. Um timeout por tentativa continua limitando a espera quando o volume é baixo demais para abrir o circuito.', {
        alternativas: ['Retirar todos os timeouts no turno da noite', 'Usar volume mínimo e preservar o timeout por tentativa', 'Repetir até somar pelo menos o mínimo', 'Contar recusa local como nova observação remota'],
        correta: 1, porque: ['Cada chamada lenta ainda deve ter duração limitada.', 'A combinação trata separadamente a confiabilidade da amostra e a espera individual.',
          'Produzir chamadas artificiais aumenta carga e altera a amostra.', 'Uma recusa local não mede a resposta do tradutor.']
      }),
    base(13, 'vf', 'media', 'pros', 'recuperacao', 'teste-sem-desbloqueio-total', concurso,
      'Em situação de recuperação, um disjuntor que deixa passar somente uma chamada de teste ainda pode manter bloqueadas as demais chamadas.',
      'O fluxo de teste pode operar com uma cota deliberadamente pequena. Manter recusas para os pedidos fora da cota evita liberar toda a pressão antes de observar o resultado.', {
        alternativas: V, correta: 0, porque: ['A cota de teste coexiste com a recusa das demais chamadas.', 'Liberar uma sonda não exige voltar imediatamente ao tráfego normal.']
      }),
    base(14, 'varias', 'dificil', 'caso', 'fallback', 'reserva-pendente-sob-incerteza', entrevista,
      'Uma reserva recebe timeout na confirmação do parceiro. O parceiro pode ter confirmado e retém a chave da operação por um dia. O produto aceita estado pendente. Quais decisões preservam exclusividade e permitem recuperar a reserva?',
      'Timeout deixa o resultado remoto desconhecido. Uma reserva pendente consultável, com chave estável para a mesma operação, permite reconciliar o efeito antes de confirmar ou liberar o recurso.', {
        alternativas: ['Criar uma chave nova ao reenviar', 'Persistir a reserva como pendente', 'Reutilizar a chave enquanto durar o contrato',
          'Mostrar confirmação só após obter evidência do parceiro', 'Liberar imediatamente o assento sem verificar o resultado'],
        corretas: [1, 2, 3], porque: ['Uma chave nova pode produzir uma reserva adicional.', 'O estado persistido sobrevive à queda do processo.',
          'A mesma chave identifica a mesma intenção de negócio.', 'A confirmação depende de evidência de que o efeito ocorreu.', 'O parceiro pode já ter ocupado o assento.']
      }),
    base(15, 'varias', 'dificil', 'erros', 'telemetria', 'telemetria-sucesso-degradado', entrevista,
      'A taxa de HTTP 200 permanece igual depois que o circuito abre, mas o preço passa a vir de um cache com idade máxima de quinze minutos. Quais sinais distinguem degradação, proteção da dependência e recuperação?',
      'Um status de sucesso não mostra se o resultado veio do substituto nem quanto o produto perdeu de frescor. Medir o fallback, as chamadas remotas e o estado do disjuntor oferece observações diferentes sobre o mesmo incidente.', {
        alternativas: ['Fração de respostas provenientes do fallback', 'Soma de respostas 200 sem separar origem', 'Idade dos registros servidos pelo cache',
          'Número de chamadas às rotas antiga e de teste por intervalo', 'Somente a latência do código que imprime o log'],
        corretas: [0, 2, 3], porque: ['Mostra o quanto do tráfego recebeu a versão degradada.', 'A soma não distingue qual caminho produziu o resultado.',
          'A idade pode revelar violação da tolerância de frescor.', 'A série separa alívio de carga e retorno das sondas.', 'A latência de log não mede a experiência nem a dependência.']
      }),
    base(16, 'varias', 'dificil', 'exemplos', 'recuperacao', 'sondas-limite-por-frota', concurso,
      'Vinte réplicas permitem cada uma três sondas ao mudar de estado. O serviço a jusante só aguenta oito sondas simultâneas. Quais ajustes podem respeitar esse limite sem desistir de medir a recuperação?',
      'A cota local se multiplica quando todas as réplicas recuperam ao mesmo tempo. Uma cota compartilhada ou uma seleção controlada de poucos emissores mantém a soma sob o limite e conserva observações reais.', {
        alternativas: ['Aumentar para quatro sondas em todas as réplicas', 'Usar um limite global de oito sondas em andamento',
          'Guardar toda leitura do circuit breaker em cache pelo resto do dia', 'Eleger no máximo quatro réplicas, com duas sondas cada'],
        corretas: [1, 3], porque: ['A capacidade de teste seria excedida ainda mais.', 'O limite global recusa uma nona sonda concorrente.',
          'O congelamento impede obter dados de recuperação novos.', 'Quatro réplicas vezes duas sondas respeitam o teto de oito.']
      }),
    base(17, 'ordenar', 'dificil', 'casos', 'recuperacao', 'rampa-com-queda-na-primeira-unidade', concurso,
      'Ordene a recuperação de um emissor de notas cuja política libera duas sondas depois da espera e eleva o tráfego apenas se ambas forem confirmadas dentro do prazo.',
      'O período aberto dá tempo para a dependência estabilizar e evita pressão durante a indisponibilidade. A rampa posterior condiciona a ampliação a resultados reais no volume de teste, em vez de inferir saúde pelo relógio.', {
        itens: ['Esperar o fim do período aberto', 'Enviar as duas sondas com prazo', 'Verificar as duas confirmações antes dos prazos', 'Começar a elevar o volume'],
        porque: ['O período aberto ainda bloqueia a sonda.', 'A sonda precisa gerar uma observação do serviço.',
          'Confirmações no prazo satisfazem o critério combinado.', 'A rampa é autorizada após a verificação.']
      }),
    base(18, 'ordenar', 'dificil', 'pratique', 'deadline', 'propagar-cancelamento-exportacao', curso,
      'Ordene o cancelamento de um cálculo caro quando a API mãe detecta que o cliente desistiu. O trabalhador precisa registrar que recebeu o cancelamento antes de devolver a vaga ao pool.',
      'Repassar a desistência evita gastar os últimos recursos com saída que ninguém vai receber. Registrar o cancelamento antes de liberar a vaga permite correlacionar a redução de ocupação com o encerramento do trabalho correto.', {
        itens: ['Identificar a operação associada à sessão que desistiu', 'Enviar o cancelamento para essa operação',
          'Confirmar no trabalhador que o cálculo foi interrompido', 'Devolver a vaga e registrar seu próximo uso'],
        porque: ['A identidade evita cancelar outra operação concorrente.', 'A instrução só pode ser direcionada depois de obter a identidade.',
          'Confirmar a interrupção comprova que a execução parou.', 'O trabalhador só pode usar a vaga novamente após a confirmação.']
      }),
    base(19, 'associar', 'dificil', 'contras', 'telemetria', 'separar-tres-causas-de-falso-sucesso', entrevista,
      'Associe a observação durante o incidente à investigação que mede primeiro a variável pertinente.',
      'Uma resposta rápida com o circuito aberto prova que o substituto respondeu, mas pode ocultar dados antigos. Observar apenas um indicador mistura causas de falsos sucessos, falhas de recuperação e esperas no caminho remoto.', {
        pares: [{ de: 'Preço antigo com HTTP 200 no modo degradado', para: 'Idade do item servido pelo fallback' },
          { de: 'O modo de teste reabre mesmo com sonda HTTP 200', para: 'Duração da sonda em relação ao prazo configurado' },
          { de: 'Timeout da dependência aparece junto com checkout indisponível', para: 'Ocupação de vagas compartilhadas durante a espera' }],
        distratores: ['Somatório de espaço em disco de todos os serviços'],
        porque: ['A idade caracteriza o frescor do dado servido.', 'Uma resposta pode chegar depois do prazo apesar do status.',
          'A ocupação indica se a lentidão drenou o recurso de um caminho saudável.']
      }),
    base(20, 'associar', 'dificil', 'o-que-e', 'isolamento', 'intervencoes-causas-distintas', entrevista,
      'Um serviço lista itens, calculando frete e similares. Associe cada objetivo à intervenção que age diretamente sobre ele.',
      'Cada proteção limita um mecanismo distinto. Uma resposta substituta controla o que se entrega, um pool dedicado impede disputa de recursos e uma janela de falhas decide se novas chamadas devem passar.', {
        pares: [{ de: 'Preservar a rota de frete quando similares ocupa todas as conexões', para: 'Separar o pool de similares' },
          { de: 'Interromper novas chamadas quando as falhas ultrapassam o limite', para: 'Abrir o circuito da dependência afetada' },
          { de: 'Entregar uma lista genérica quando a personalização é dispensável', para: 'Usar um fallback permitido e local' }],
        distratores: ['Subir o timeout da personalização em todas as rotas'],
        porque: ['Pools separados isolam a contenção.', 'O estado aberto bloqueia as novas chamadas da dependência.',
          'O substituto oferece funcionalidade útil sem tornar a rota dependente.']
      }),
    base(21, 'lacunas', 'dificil', 'trade-off', 'limiar', 'medir-falha-remota-vs-negocio', entrevista,
      'O disjuntor de confirmação precisa detectar indisponibilidade de rede sem transformar pedidos rejeitados por regra válida em falha do serviço. Complete sua classificação.',
      'Uma recusa legítima é uma resposta válida e não indica a mesma falha de um timeout. O indicador de abertura deve representar a incapacidade da dependência de atender ao contrato técnico, mantendo as recusas comerciais numa série separada.', {
        texto: 'Um timeout sem resposta dentro do prazo entra na métrica de {1}. Um pedido rejeitado por exceder o limite de compra entra na métrica de {2}.',
        banco: ['recusas de negócio', 'falhas técnicas', 'sondas bem-sucedidas', 'tempo de recuperação'],
        respostas: ['falhas técnicas', 'recusas de negócio'],
        porque: ['O timeout sinaliza que a dependência não respondeu no tempo contratado.', 'O domínio respondeu e aplicou uma regra comercial.']
      }),
    base(22, 'numerica', 'dificil', 'pratique', 'recuperacao', 'sondas-rotacao-grupo-orcamento', concurso,
      'Um cluster tem 15 instâncias. Uma janela de recuperação permite ativar a quinta parte das instâncias e cada ativa pode manter quatro sondas simultâneas. O banco reserva três vagas simultâneas para operações internas, além das sondas. Quantas vagas simultâneas precisa reservar no total?',
      'O escalonamento só ativa três instâncias naquela janela, portanto elas podem criar doze sondas. As três vagas de operações internas precisam continuar disponíveis somadas às doze.', {
        resposta: 15, tolerancia: 0, unidade: 'vagas',
        passos: [passo('Dividir 15 por 5 para obter três instâncias ativas.', 'divisao', [15, 5]),
          passo('Multiplicar as três instâncias por quatro sondas.', 'multiplicacao', [{ etapa: 1 }, 4]),
          passo('Somar as três vagas internas.', 'soma', [{ etapa: 2 }, 3])]
      }),
    base(23, 'numerica', 'dificil', 'pratique', 'orcamento', 'orcamento-falha-parcial-ids-distintos', curso,
      'Chegam 800 pedidos originais por minuto e um quarto falha de forma transitória. Entre as falhas transitórias, metade aceita repetição segura. O orçamento limita repetições a 8% do volume original e há no máximo uma repetição por pedido. Quantas chamadas extras no máximo saem nesse minuto?',
      'Somente cem pedidos estão elegíveis. O orçamento global libera 64 tentativas extras, portanto o limite global é atingido antes de esgotar as falhas elegíveis.', {
        resposta: 64, tolerancia: 0, unidade: 'chamadas extras',
        passos: [passo('Calcular 8% dos 800 pedidos originais: 64 tentativas extras.', 'multiplicacao', [800, 0.08])]
      }),
    base(24, 'curta', 'media', 'contras', 'isolamento', 'heap-shared-com-threads-separadas', curso,
      'Uma biblioteca tem um pool para cada cliente externo. O serviço de busca esgota seu pool e o checkout continua com vagas. Qual padrão de isolamento explica o resultado?',
      'O padrão bulkhead divide recursos em compartimentos independentes. O excesso de trabalho na busca usa suas próprias vagas e não consome as do checkout.', {
        aceitas: ['bulkhead', 'isolamento por compartimentos', 'compartimentação de recursos']
      }),
    base(25, 'curta', 'dificil', 'erros', 'observabilidade', 'distinguir-timeout-musica-sistema', entrevista,
      'Um player disfarça falhas de personalização com uma lista local. Ao abrir o circuito, o p99 da página melhora e o total de 200 permanece igual. Que métrica de proporção distingue melhora de tempo de uma perda temporária de personalização?',
      'A melhoria de p99 mede rapidez de resposta, não a função entregue. A fração de respostas pelo modo substituto indica quanto da personalização foi perdido enquanto o circuito estava aberto.', {
        aceitas: ['taxa de fallback', 'percentual de fallback', 'taxa de respostas degradadas', 'fração de respostas degradadas']
      })
  ];
});
