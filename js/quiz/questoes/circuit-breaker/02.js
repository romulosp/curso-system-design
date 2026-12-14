/* Circuit breaker, questões 26–50. Cenários autorais. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('circuit-breaker', '02.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design, nível 4, Circuit breaker e resiliência' };
  var tce = { tipo: 'concurso', referencia: 'Cebraspe, TCE/MA 2026, questão 81, arquitetura de microsserviços e isolamento' };
  var eleitoral = { tipo: 'concurso', referencia: 'Cebraspe, CPNUJE 2024, caderno 017, item 72, circuit breaker' };
  var entrevista = { tipo: 'entrevista', referencia: 'SystemDesignOS, Circuit breakers and bulkheads, preparação para entrevista' };
  function q(n, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'circuit-breaker-q' + n, modulo: 'circuit-breaker', tipo: tipo, secao: secao,
      tema: 'circuit-breaker-' + tema, grupo: 'circuit-breaker-' + grupo, fonte: fonte,
      dificuldade: n <= 29 ? 'facil' : n <= 34 ? 'media' : 'dificil', enunciado: enunciado, explicacao: explicacao
    }, dados);
  }
  function passo(rotulo, operacao, operandos) { return { rotulo: rotulo, operacao: operacao, operandos: operandos }; }
  return [
    q(26, 'multipla', 'o-que-e', 'estados', 'fechado-encaminha-cobranca', eleitoral,
      'O disjuntor para chamadas de consulta de cobrança está fechado. Qual é o comportamento de uma nova chamada?',
      'Nesse estado a chamada segue para o destino e seu resultado pode alimentar a janela de saúde. Recusar sem encaminhar é a política aplicada durante o estado aberto.', {
        alternativas: ['Ela passa pelo disjuntor e é encaminhada', 'Ela dispara a reabertura imediata', 'Ela é recusada antes de sair', 'Ela só pode tentar depois de uma sonda'],
        correta: 0, porque: ['O estado fechado admite o fluxo normal.', 'A transição depende da regra de abertura.', 'A recusa imediata caracteriza o estado aberto.', 'Sondas limitadas pertencem à recuperação.']
      }),
    q(27, 'multipla', 'o-que-e', 'deadline', 'limite-aguardo-operacao-unica', entrevista,
      'Qual mecanismo determina o máximo que um cliente aguarda uma única chamada HTTP sem resposta?',
      'O timeout delimita a espera daquela tentativa. Outros mecanismos podem limitar quantas vezes o cliente volta a chamar ou quantas chamadas ocupam recursos em paralelo.', {
        alternativas: ['Jitter', 'Fallback', 'Timeout', 'Janela de taxa de falhas'], correta: 2,
        porque: ['O jitter distribui a espera de novas tentativas.', 'O fallback define a resposta substituta.', 'O timeout corta a espera de uma tentativa.',
          'A janela agrega amostras que alimentam o estado do circuito.']
      }),
    q(28, 'vf', 'pros', 'saturacao', 'falha-isolada-painel-e-relatorios', tce,
      'Se um painel tem disjuntor apenas nas chamadas de relatórios, a abertura desse disjuntor obriga o painel a suspender chamadas independentes de autenticação.',
      'A abertura atinge as chamadas protegidas por aquele disjuntor. Um caminho independente pode continuar saudável e atender normalmente.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 1,
        porque: ['O escopo informado abrange apenas relatórios.', 'Autenticação não depende desse circuito.']
      }),
    q(29, 'lacunas', 'o-que-e', 'estados', 'encaminhar-vs-bloquear-caminhos', eleitoral,
      'Complete os dois estados para uma dependência, sem considerar o teste de recuperação.',
      'Fechado mantém os pedidos passando. Aberto corta as novas chamadas até o momento em que a política permita avaliar a recuperação.', {
        texto: 'No estado {1}, uma chamada normal passa. No estado {2}, novas chamadas são recusadas antes da dependência.',
        respostas: ['fechado', 'aberto'], banco: ['meio-aberto', 'aberto', 'fechado'],
        porque: ['A operação ordinária ocorre com o circuito fechado.', 'O estado aberto interrompe o envio de novas chamadas.']
      }),
    q(30, 'cenario', 'situacao-ideal', 'fallback', 'previsao-tempo-cache-idade', entrevista,
      'Um mapa pode aceitar previsão meteorológica de até vinte minutos. A origem falhou e o cache contém previsão de doze minutos. Que comportamento atende sem apresentar dados antigos como atuais?',
      'A previsão guardada ainda está dentro do limite definido pelo produto. Mostrar seu horário preserva a transparência e evita consultar a origem durante a abertura do circuito.', {
        alternativas: ['Exibir o cache como se tivesse sido atualizado agora', 'Forçar acesso remoto até voltar a ter previsão nova',
          'Ocultar o horário da previsão e servir a cópia indefinidamente', 'Servir a cópia com o horário de obtenção'],
        correta: 3, porque: ['O horário mostrado seria incorreto.', 'Isso contraria a política de recusa no circuito aberto.',
          'A cópia deixará de atender ao limite de frescor.', 'O substituto respeita a idade máxima e informa quando os dados foram coletados.']
      }),
    q(31, 'numerica', 'aprofundamento', 'limiar', 'janela-contagem-quatro-falhas', entrevista,
      'Uma janela já completou doze chamadas. Nove foram bem-sucedidas e as demais falharam. Qual é a taxa de falhas em porcentagem?',
      'Das doze chamadas, três não tiveram sucesso. Dividir as três falhas pelo total e expressar a proporção em porcentagem produz 25%.', {
        resposta: 25, tolerancia: 0, unidade: '%',
        passos: [passo('Obter três falhas subtraindo os nove sucessos das doze chamadas.', 'subtracao', [12, 9]),
          passo('Dividir três pelo equivalente a doze chamadas por 100 unidades percentuais.', 'divisao', [{ etapa: 1 }, 0.12])]
      }),
    q(32, 'numerica', 'exemplos', 'backoff', 'janela-espera-quarta-repeticao', curso,
      'A equipe desativa o jitter temporariamente para medir o backoff. O primeiro intervalo é de 150 ms e, após cada espera, o próximo intervalo dobra. Qual é a duração da quarta espera, em milissegundos?',
      'Chegar do primeiro intervalo até o quarto exige três duplicações. Multiplicar 150 por oito dá 1.200 ms para aquela espera isolada.', {
        resposta: 1200, tolerancia: 0, unidade: 'ms',
        passos: [passo('Calcular o fator de três duplicações, 2³.', 'potencia', [2, 3]),
          passo('Aplicar o fator ao primeiro intervalo de 150 ms.', 'multiplicacao', [150, { etapa: 1 }])]
      }),
    q(33, 'curta', 'pros', 'orcamento', 'teto-por-fluxo-extra', curso,
      'Uma API aceita novas tentativas só até consumir 3% do tráfego original na janela. Qual nome descreve esse limite coletivo?',
      'O orçamento de retries limita a carga adicional somada entre pedidos durante a janela. Ele é distinto do limite de tentativas por pedido, que pode ser satisfeito mesmo quando a frota inteira já gera carga demais.', {
        aceitas: ['orçamento de retries', 'orçamento de retentativas', 'retry budget', 'orçamento de repetições']
      }),
    q(34, 'curta', 'situacao-ideal', 'fallback', 'resposta-substituta-placar', entrevista,
      'Um placar aceita lista vazia com aviso quando a fonte oficial está fora e a consulta é interrompida pelo disjuntor. Qual nome é dado a esse caminho de resposta substituta?',
      'O fallback define o que o usuário recebe quando a resposta principal não pode ser entregue a tempo. Uma lista vazia acompanhada de aviso é adequada apenas porque o contrato permite esse modo degradado.', {
        aceitas: ['fallback', 'resposta de fallback', 'contingência de resposta']
      }),
    q(35, 'cenario', 'pratique', 'deadline', 'saldo-deadline-dependencia-e-finalizacao', curso,
      'Um relatório tem 950 ms para entregar. O acesso inicial consumiu 420 ms, a publicação final exige 180 ms e o enriquecimento dispensável costuma levar pelo menos 400 ms. Qual ação respeita o prazo de forma mais direta?',
      'A folga para o enriquecimento é de 350 ms depois de reservar a publicação. Como o enriquecimento não cabe, avançar com os dados disponíveis preserva os 180 ms necessários à saída.', {
        alternativas: ['Chamar o enriquecimento com timeout de 600 ms', 'Manter os dados já obtidos e reservar o prazo da publicação',
          'Chamar o enriquecimento com limite de 530 ms', 'Reiniciar a contagem de 950 ms depois do acesso inicial'],
        correta: 1, porque: ['O limite isolado ignora tempo já gasto e a publicação.', 'A rota crítica continua dentro da janela restante.',
          'Os 530 ms ainda incluem a publicação.', 'O usuário já esperou os 420 ms iniciais.']
      }),
    q(36, 'cenario', 'contras', 'limiar', 'rota-a-volume-imobiliza-b', tce,
      'Uma empresa agrupa no mesmo disjuntor duas operações de um serviço. Uma leitura de catálogo avariada representa 96% da amostra. A operação de emissão funciona, mas passou a ser recusada. Qual desenho estima a saúde pertinente sem perder isolamento?',
      'Medir por operação evita que o volume e as falhas de uma rota definam a política de outra rota independente. Para a emissão de volume menor, o mínimo de amostras e o prazo devem ser calibrados para esse tráfego.', {
        alternativas: ['Manter a mesma janela, mas dar peso zero aos erros do catálogo', 'Parar de contar sucessos de emissão',
          'Separar estado, janela e mínimo de amostras por operação', 'Aumentar o timeout até que nenhum erro seja observado'],
        correta: 2, porque: ['Suprimir erros perde a proteção do catálogo.', 'Retirar sucessos distorce a saúde da emissão.',
          'Cada decisão passa a corresponder ao caminho que ela autoriza.', 'Esperar mais não resolve a mistura entre operações.']
      }),
    q(37, 'cenario', 'casos', 'recuperacao', 'sondas-que-nao-provam-escrita', eleitoral,
      'Depois de recuperar leitura, três sondas de consulta passam. A indisponibilidade original veio de saturação no gravador, que não participa da consulta. Antes de elevar o tráfego de escrita, qual prova é adequada?',
      'Recuperação do leitor não demonstra condição do gravador. Uma sonda de escrita com efeito limitado percorre o caminho relevante e permite verificar o compromisso técnico da operação.', {
        alternativas: ['Contar as consultas como evidência suficiente', 'Aumentar imediatamente toda a escrita', 'Esperar mais a mesma duração sem medir',
          'Validar com escrita de teste isolada e reversível antes da rampa'],
        correta: 3, porque: ['O componente original da falha ficou fora da verificação.', 'A elevação pode voltar a sobrecarregar o gravador.',
          'O tempo por si só não mede a condição do caminho.', 'A sonda exercita o gravador com efeito controlado.']
      }),
    q(38, 'cenario', 'trade-off', 'fallback', 'fallback-segundo-produto-fresco', entrevista,
      'O estoque é necessário para aceitar pagamento. O cache de estoque pode estar dois minutos atrasado. A página de fotos tolera imagens genéricas. Durante a mesma falha, qual política preserva a transação e mantém algo útil?',
      'Dados figurativos podem degradar sem confirmar fatos operacionais. Aceitar pagamento a partir de uma leitura potencialmente antiga pode vender um item que acabou, então a transação precisa aguardar confirmação ou falhar com clareza.', {
        alternativas: ['Bloquear confirmação de estoque e manter a visualização com imagens genéricas', 'Confirmar compra com estoque antigo e substituir imagens',
          'Pagar primeiro e verificar se há estoque depois', 'Abrir também o circuito do serviço saudável de fotos sem avaliar o caminho'],
        correta: 0, porque: ['A política respeita os compromissos distintos de compra e visualização.', 'A cópia pode ignorar uma venda recente.',
          'Cobrar sem saber se há estoque muda o compromisso do produto.', 'O serviço saudável não precisa ser cortado sem um motivo.']
      }),
    q(39, 'cenario', 'caso', 'saturacao', 'executor-pool-separado-fila-global', tce,
      'Foram criados pools separados para catálogo e busca, mas os pedidos de busca entram numa fila compartilhada antes da divisão. A fila se enche e recusas de catálogo crescem sem que seu pool ocupe todas as vagas. Qual ajuste ataca a causa observada?',
      'O isolamento foi aplicado depois do ponto que satura. Separar ou limitar a admissão antes da fila compartilhada impede que um fluxo preencha toda a capacidade que protege o outro.', {
        alternativas: ['Aumentar apenas as vagas do pool de catálogo', 'Aplicar cotas por fluxo na entrada da fila', 'Alongar o timeout de busca',
          'Mover a contagem da fila para o final do processamento'],
        correta: 1, porque: ['O travamento acontece antes desse pool.', 'Uma cota na admissão protege espaço para ambos os fluxos.',
          'Os itens podem continuar aguardando e consumindo a fila.', 'Mover a métrica não modifica o ponto de contenção.']
      }),
    q(40, 'varias', 'erros', 'amplificacao', 'insistencia-apos-recusa-local', entrevista,
      'Uma API repete consultas uma vez em timeout. Após abrir o circuito, dezenas de clientes externos passaram a repetir imediatamente as recusas locais. Quais mudanças reduzem a amplificação e mantêm oportunidade de recuperar?',
      'Uma recusa local informa que repetir imediatamente pode ser inútil. Uma indicação de espera, um orçamento externo e sondas controladas desacoplam a recuperação do volume de clientes em falha.', {
        alternativas: ['Responder à recusa com indicação de aguardar antes de tentar novamente', 'Desabilitar a cota global para compensar a abertura',
          'Separar a sonda administrada das repetições dos clientes', 'Aplicar limite de repetições também no ponto de entrada', 'Substituir recusa por chamadas remotas sem prazo'],
        corretas: [0, 2, 3], porque: ['Desencoraja tentativas no mesmo instante.', 'A medida deixa o incidente gerar mais carga de entrada.',
          'A recuperação passa a ter volume controlado pelo serviço.', 'O limite protege o ponto que recebe a nova rajada.', 'Esperas ilimitadas voltariam a reter recursos.']
      }),
    q(41, 'varias', 'aprofundamento', 'limiar', 'falha-distinguir-criterio-amostra', eleitoral,
      'O disjuntor abre com 50% ou mais de falhas após pelo menos dez resultados. Um lote tem seis erros de validação, dois timeouts e quatro sucessos. A política conta como amostra somente operações elegíveis para o serviço, excluindo validações recusadas localmente. Quais afirmações se seguem?',
      'A amostra é formada pelos quatro sucessos e os dois timeouts. A taxa técnica é um terço e o tamanho da amostra ainda não atingiu o mínimo, de modo que o lote não basta para abrir o circuito.', {
        alternativas: ['A amostra elegível tem seis resultados', 'A taxa técnica é oito de doze', 'A taxa técnica é dois de seis',
          'As validações locais devem ser computadas como sucessos remotos', 'O volume mínimo ainda não foi atingido'],
        corretas: [0, 2, 4], porque: ['Foram quatro sucessos e dois timeouts elegíveis.', 'Essa fração mistura falhas técnicas e negativas locais.',
          'Os dois timeouts são as únicas falhas elegíveis.', 'A validação ocorre antes da dependência.', 'Seis resultados não satisfazem o mínimo de dez.']
      }),
    q(42, 'varias', 'casos', 'custo', 'duplicacao-fallback-que-tambem-usa-origem', entrevista,
      'Em uma loja, o fallback de recomendações consulta o mesmo armazenamento que deixou o caminho principal lento. O checkout também consulta esse armazenamento para finalizar carrinhos. Quais mudanças reduzem a dependência adicional sem falsear compras?',
      'Um fallback que usa a origem ruim não corta o mecanismo de falha. Uma lista previamente materializada fora dela preserva a parte opcional, enquanto a finalização conserva sua verificação obrigatória.', {
        alternativas: ['Construir a lista alternativa antes do incidente e guardá-la fora da origem afetada', 'Abaixar o timeout, mantendo duas consultas simultâneas ao mesmo armazenamento a cada falha',
          'Separar a decisão de checkout do estado das recomendações', 'Tratar qualquer cópia de recomendação como confirmação de compra'],
        corretas: [0, 2], porque: ['O substituto não precisa fazer outra chamada à origem ruim.', 'A consulta redundante aumenta a pressão justamente na falha.',
          'Degradação opcional não deve alterar a regra de finalização.', 'Os caminhos têm requisitos de consistência diferentes.']
      }),
    q(43, 'varias', 'pros', 'isolamento', 'fila-compartilhada-filtro-dependencia', tce,
      'Dois serviços ainda compartilham o mesmo conjunto de conexões de saída. Um serviço faz requisições lentas e o outro perde vazão apesar de responder rapidamente quando recebe uma vaga. Quais medidas demonstram redução do efeito em cascata?',
      'Para demonstrar isolamento, é preciso provocar ou reproduzir a demora da dependência e medir o fluxo saudável no mesmo intervalo. Conexões reservadas ou limitadas por dependência impedem o fluxo lento de apropriar-se de todas as vagas.', {
        alternativas: ['Comparar a vazão do fluxo saudável antes e durante a demora do outro', 'Medir apenas a latência média do fluxo lento',
          'Limitar a parcela de conexões ocupada pelo fluxo lento', 'Remover guardas de prazo para observar a fila por mais tempo'],
        corretas: [0, 2], porque: ['A comparação mostra o efeito sobre quem deveria permanecer saudável.', 'A métrica isolada não mede o efeito em cascata.',
          'A cota impede que o fluxo lento esgote o recurso compartilhado.', 'Esperas sem limite podem agravar o problema em vez de verificar a mitigação.']
      }),
    q(44, 'ordenar', 'exemplos', 'telemetria', 'teste-janela-com-relogio-simulado', eleitoral,
      'Em um teste determinístico, o circuito abre após quatro falhas, fica aberto durante dez segundos e só registra sucesso de sonda depois que ela responde. Ordene as ações que demonstram bloqueio antes do prazo e liberação posterior.',
      'O relógio controlado evita que o teste confunda passagem de tempo real e estado. Confirmar bloqueio antes do limiar e executar uma sonda depois dele verifica as duas partes da fronteira.', {
        itens: ['Registrar as quatro falhas que abrem o circuito', 'Tentar uma chamada aos nove segundos e verificar a recusa',
          'Avançar o relógio ao décimo segundo e admitir a sonda', 'Entregar o sucesso da sonda ao mecanismo de decisão'],
        porque: ['A primeira fase estabelece o estado aberto.', 'O tempo ainda está dentro da janela de recusa.',
          'Só então uma chamada de teste passa pelo limite.', 'O mecanismo precisa observar o resultado para decidir o estado seguinte.']
      }),
    q(45, 'ordenar', 'pratique', 'backoff', 'retry-unico-com-prazo-e-orcamento', curso,
      'Um cliente só repete timeout se ainda houver orçamento e tempo suficiente. O sorteio do intervalo usa o tempo restante como teto e a vaga de retry é consumida apenas no envio. Ordene as ações de uma repetição.',
      'Calcular o prazo primeiro delimita o intervalo sorteável e evita ocupar uma vaga por uma chamada impossível. Conferir novamente orçamento e prazo depois da espera garante que a decisão continue válida no momento do envio.', {
        itens: ['Calcular o tempo que resta ao receber o timeout', 'Sortear e cumprir uma espera que caiba no tempo disponível',
          'Conferir o tempo restante e o orçamento imediatamente antes do envio', 'Consumir a vaga de retry e iniciar a repetição'],
        porque: ['O restante limita as próximas ações.', 'O intervalo sorteável usa esse limite como entrada.',
          'O tempo e a capacidade de repetição podem mudar durante a espera.', 'A vaga só é usada quando o envio pode ocorrer.']
      }),
    q(46, 'associar', 'situacao-ideal', 'fallback', 'requisitos-degradacao-por-fluxo', entrevista,
      'Associe cada requisito a uma política em caso de indisponibilidade do serviço principal.',
      'Os fallbacks pertencem ao contrato da operação. Um resultado substituto pode ser imediato, um registro durável pode ficar pendente e uma operação que exige confirmação deve informar indisponibilidade.', {
        pares: [{ de: 'Tabela antiga permitida se o horário for mostrado', para: 'Servir cache com carimbo de atualização' },
          { de: 'Solicitação pode chegar depois com acompanhamento', para: 'Salvar o trabalho e devolver um protocolo pendente' },
          { de: 'Só é válido responder se a autorização for confirmada', para: 'Recusar depressa sem simular aprovação' }],
        distratores: ['Declarar aprovação antes de conhecer o resultado'],
        porque: ['O carimbo permite interpretar a idade do dado.', 'A persistência mantém a solicitação recuperável.', 'A negativa evita inventar um fato não verificado.']
      }),
    q(47, 'associar', 'casos', 'telemetria', 'indicadores-disjuntor-tres-eventos', eleitoral,
      'Associe os eventos do disjuntor a seus efeitos observáveis no caminho remoto e no chamador.',
      'A abertura contém a carga antes de a dependência receber o pedido. Já as sondas e a retomada devem aparecer na medição remota, com volumes diferentes definidos pela fase de recuperação.', {
        pares: [{ de: 'Queda a zero nos envios com requisições ainda chegando no chamador', para: 'Bloqueio pela abertura' },
          { de: 'Duas tentativas novas depois da espera e demais recusas locais', para: 'Cota de teste no estado meio-aberto' },
          { de: 'O fluxo normal retorna após as duas confirmações no prazo', para: 'Retomada depois das sondas bem-sucedidas' }],
        distratores: ['Recusa de regra comercial antes de chegar ao disjuntor'],
        porque: ['O chamador continua recebendo, mas não encaminha ao remoto.', 'Poucas chamadas autorizadas caracterizam a fase de prova.',
          'A transição após evidência admite novamente tráfego ordinário.']
      }),
    q(48, 'associar', 'trade-off', 'saturacao', 'separar-saturacao-ocupacao-e-erros', tce,
      'Associe a falha observada ao recurso que precisa ser delimitado primeiro.',
      'A espera prende capacidade do chamador, enquanto tempestades de novas tentativas aumentam chegadas. Separar o mecanismo físico de cada falha evita tratar a mesma métrica como sintoma de causas distintas.', {
        pares: [{ de: 'Operações pendentes duram mais que o tempo útil para o usuário', para: 'Tempo máximo em cada chamada' },
          { de: 'Uma operação secundária ocupa todas as conexões do serviço', para: 'Parcela do pool cedida à dependência' },
          { de: 'Clientes precisam repetir, mas a taxa total aumenta após o incidente', para: 'Quantidade de repetições no intervalo' }],
        distratores: ['Número de filas vazias por conexão'],
        porque: ['O prazo interrompe espera que perdeu valor.', 'A cota preserva vagas para fluxos vizinhos.',
          'O orçamento controla a carga produzida pelas tentativas extras.']
      }),
    q(49, 'lacunas', 'erros', 'limiar', 'reativacao-nao-contar-trafego-negado', eleitoral,
      'Complete como medir recuperação quando o sistema está rejeitando chamadas localmente, mas libera uma sonda controlada.',
      'Uma recusa local informa sobre o estado do disjuntor, sem exercer a dependência. O resultado da sonda vem do caminho remoto e permite verificar se há evidência de recuperação.', {
        texto: 'A recusa sem envio entra na métrica de {1}. A resposta dentro do prazo da sonda entra na métrica de {2}.',
        respostas: ['bloqueios locais', 'sucessos de teste'], banco: ['falhas remotas novas', 'sucessos de teste', 'bloqueios locais', 'tentativas agendadas'],
        porque: ['A dependência não recebeu a solicitação.', 'A sonda foi encaminhada e comprovou um sucesso dentro da janela.']
      }),
    q(50, 'numerica', 'aprofundamento', 'deadline', 'prazo-lote-consulta-paralela-grupos', curso,
      'Um extrato tem prazo de 850 ms e a preparação leva 120 ms. Em seguida duas consultas independentes começam juntas, com limite de 200 ms para a primeira e 330 ms para a segunda. Reserve 150 ms para incorporar o resultado e responder. Quantos milissegundos de folga sobram se a preparação e as consultas usarem todo o tempo previsto?',
      'As duas consultas sobrepõem o tempo, portanto a fase de consultas dura 330 ms, o maior dos limites. Preparação, consultas e resposta consomem 600 ms, restando 250 ms.', {
        resposta: 250, tolerancia: 0, unidade: 'ms',
        passos: [passo('Somar a preparação de 120 ms à fase paralela de 330 ms.', 'soma', [120, 330]),
          passo('Somar os 150 ms reservados para consolidar e responder.', 'soma', [{ etapa: 1 }, 150]),
          passo('Subtrair 600 ms do prazo total de 850 ms.', 'subtracao', [850, { etapa: 2 }])]
      })
  ];
});
