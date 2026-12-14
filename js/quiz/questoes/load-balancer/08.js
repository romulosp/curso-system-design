/* Load Balancer, questões 176–200. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('load-balancer', '08.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var entrevista = { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — Load balancer e escala horizontal' };
  var sebrae = { tipo: 'concurso', referencia: 'Cebraspe 2024, Sebrae Nacional, Analista Técnico II — Infraestrutura e Sistemas Operacionais, questão 48' };
  var banrisul = { tipo: 'concurso', referencia: 'Cebraspe 2025, Banrisul, Analista de Tecnologia da Informação — Suporte à Infraestrutura, questão 65' };
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design — Load Balancer, exercícios de diagnóstico e capacidade' };

  function q(n, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'load-balancer-q' + n, modulo: 'load-balancer', tipo: tipo, secao: secao,
      tema: 'load-balancer-' + tema, grupo: 'load-balancer-' + grupo,
      dificuldade: n <= 178 ? 'facil' : n <= 182 ? 'media' : 'dificil', fonte: fonte,
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }

  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }

  return [
    q(176, 'multipla', 'caso', 'saude', 'componente-consulta-prontidao-de-alvo', sebrae,
      'No desenho de publicação, quem consulta periodicamente a prontidão da nova instância para decidir se ela pode receber pedidos?',
      'A borda controla quais destinos podem receber requisições novas. O balanceador usa a sonda para manter atualizada essa lista.', {
        alternativas: ['O navegador do primeiro usuário', 'O balanceador', 'O cliente de linha de comando do deploy', 'O serviço de armazenamento dos logs'], correta: 1,
        porque: ['Clientes consomem o serviço sem administrar os destinos.', 'A sonda informa a decisão de elegibilidade do balanceador.', 'O deploy pode iniciar a instância, mas o cenário atribui a sonda à borda.', 'Logs registram eventos e não selecionam a frota.']
      }),
    q(177, 'multipla', 'casos', 'elasticidade', 'acrescentar-replicas-sem-alterar-capacidade-individual', entrevista,
      'Uma API mantém o mesmo modelo de máquina e passa de quatro para oito instâncias. Qual característica da implantação mudou?',
      'A frota passou a ter mais unidades independentes. A capacidade nominal de cada unidade permanece a mesma pelo modelo escolhido.', {
        alternativas: ['A memória por instância aumentou', 'O TLS passou a terminar na aplicação', 'A capacidade individual de cada CPU dobrou', 'A quantidade de instâncias aumentou'], correta: 3,
        porque: ['O modelo de máquina é o mesmo.', 'A terminação TLS não mudou nas premissas.', 'O número de unidades cresceu sem mudar a configuração de cada uma.', 'A frota saiu de quatro para oito alvos.']
      }),
    q(178, 'multipla', 'erros', 'disponibilidade', 'incluir-balancer-no-inventario-de-falhas', entrevista,
      'Uma revisão lista apenas servidores web redundantes. Qual componente da entrada também precisa constar do inventário de falhas se todo pedido passa por ele?',
      'A disponibilidade da frota depende do caminho que leva os pedidos até ela. O proxy de entrada pode falhar mesmo com todos os destinos saudáveis.', {
        alternativas: ['O balanceador de entrada', 'O esquema de cores do painel', 'O nome da versão no repositório', 'A fonte usada pelos relatórios'], correta: 0,
        porque: ['Ele integra o caminho obrigatório de todos os pedidos.', 'O tema do painel não governa o atendimento.', 'O nome da versão não recebe tráfego.', 'A fonte tipográfica não seleciona destinos.']
      }),
    q(179, 'cenario', 'pratique', 'metricas', 'interpretar-pior-instancia-em-percentis', curso,
      'Três servidores atendem volume semelhante. Seus p99 são 175, 190 e 480 ms, e a meta por servidor é 250 ms. Qual instância pede investigação prioritária?',
      'A meta se aplica por servidor, então é preciso comparar cada valor diretamente ao limite. O terceiro p99 está acima de 250 ms e os outros dois estão abaixo.', {
        alternativas: ['A segunda, por estar mais próxima da média', 'Todas, por receberem a mesma carga', 'A terceira, por exceder a meta', 'A primeira, por receber a menor latência'], correta: 2,
        porque: ['O segundo p99 ainda satisfaz a meta.', 'A carga comparável não torna os percentis iguais.', '480 ms excedem o limite de 250 ms.', 'O primeiro destino cumpre a meta com folga.']
      }),
    q(180, 'cenario', 'aprofundamento', 'algoritmos', 'least-connections-e-ultima-conexao-encerrada', banrisul,
      'O balanceador escolhe pelo menor número de conexões e desempata em ordem A, B, C. A tinha seis, B quatro e C cinco. Antes da decisão, C conclui duas conexões. Qual destino recebe o novo fluxo?',
      'A contagem vigente de C passa a três. Esse valor é menor que as quatro conexões de B e as seis de A, dispensando desempate.', {
        alternativas: ['C', 'A', 'B', 'A ou B por empate'], correta: 0,
        porque: ['O destino termina com a menor ocupação.', 'Seis é a maior contagem.', 'A contagem de B fica acima da de C.', 'O desempate não é aplicado sem igualdade.']
      }),
    q(181, 'cenario', 'caso', 'drenagem', 'desligamento-planejado-com-fluxo-em-curso', curso,
      'A borda remove um alvo de novos pedidos às 13h00 e dá cinco minutos para drenar. Um relatório que já estava em execução termina às 13h04. Pela política, qual é a primeira hora em que o alvo pode ser desligado sem interrompê-lo?',
      'O prazo de cinco minutos é um teto para aguardar a conclusão. Se não há outros pedidos em curso, o servidor pode ser desligado assim que o relatório acaba.', {
        alternativas: ['13h00', '13h05 obrigatoriamente', '13h09', '13h04'], correta: 3,
        porque: ['O relatório ainda está em execução.', 'O limite máximo não obriga esperar após o trabalho terminar.', 'Esse horário adicionaria uma espera sem fundamento no cenário.', 'A última operação já terminou nesse instante.']
      }),
    q(182, 'cenario', 'casos', 'camadas', 'replica-de-frontend-por-versao-de-rota', sebrae,
      'O gateway já distingue a rota /v2 da rota /v1. A frota de /v1 não entende pedidos de /v2. Onde adicionar capacidade para atender mais chamadas a /v2?',
      'As versões têm grupos diferentes porque interpretam operações distintas. Somar destinos compatíveis ao grupo de /v2 aumenta a capacidade realmente usada por essa rota.', {
        alternativas: ['No grupo de /v1', 'No grupo de /v2', 'Em um resolvedor DNS sem regra de destino', 'Na memória local de um cliente'], correta: 1,
        porque: ['Essa frota não implementa a operação de /v2.', 'A regra já seleciona esse grupo para os pedidos da versão nova.', 'O resolvedor não implementa o serviço.', 'A memória de um cliente não amplia a frota servidora.']
      }),
    q(183, 'varias', 'erros', 'saude', 'evidencia-sonda-sobrecarregada-compartilhada', sebrae,
      'A sonda grava no mesmo banco que a operação principal. Durante uma pane desse banco, as sondas intensificam as gravações enquanto a frota inteira oscila. Quais mudanças reduzem o dano mantendo evidência de prontidão?',
      'A verificação precisa medir o pré-requisito da rota sem amplificar a pane. Limitar o custo da sonda e evitar mudanças de elegibilidade por oscilações breves protege tanto o plano de observação quanto os alvos.', {
        alternativas: ['Limitar a frequência e a concorrência do teste', 'Usar uma verificação de baixo custo que ainda observe a dependência necessária', 'Executar gravação pesada em toda sonda sem limite', 'Usar limiares de falha e recuperação adequados à instabilidade observada'], corretas: [0, 1, 3],
        porque: ['O limite evita que a sonda agrave a carga.', 'Uma verificação representativa preserva a informação sobre prontidão.', 'Isso amplia justamente a contenção já presente.', 'A política impede retirada e readmissão a cada oscilação.']
      }),
    q(184, 'varias', 'pratique', 'observabilidade', 'evidencia-de-roteamento-com-ids-e-grupo', curso,
      'Um teste envia a mesma rota antes e depois da mudança de peso sem fixar a origem. Que dados permitem verificar a regra aplicada, a fração efetiva e o impacto sobre os clientes?',
      'O peso é uma hipótese sobre a distribuição do tráfego novo. A identificação dos destinos revela a distribuição alcançada, e as medidas de cliente mostram seu efeito sobre atendimento.', {
        alternativas: ['Contagem por destino e por janela', 'Latência e erros observados no cliente', 'Grupo e versão da regra aplicados em cada amostra', 'Só a contagem total no início do dia', 'A lista de cores do ambiente'], corretas: [0, 1, 2],
        porque: ['A fração depende do volume atribuído a cada destino.', 'Esses valores mostram a experiência resultante.', 'A versão correlaciona o período com a política realmente usada.', 'O total diário omite a distribuição por alvo.', 'Cores não mostram roteamento nem atendimento.']
      }),
    q(185, 'varias', 'aprofundamento', 'algoritmos', 'pesos-persistencia-falha-mudanca-oportuna', banrisul,
      'Uma política de pesos só se aplica a conexões novas, e os clientes existentes mantêm sessões longas. O gerente quer prever quando a distribuição real se aproxima da proporção nova. Quais grandezas deve observar?',
      'O novo peso não migra conexões já abertas. A renovação da população depende de quantas sessões antigas ainda existem e de como as novas são admitidas.', {
        alternativas: ['Duração e contagem das sessões abertas antes da troca', 'Participação de cada destino entre as novas conexões', 'Comprimento dos nomes DNS', 'Estado de elegibilidade dos alvos durante a transição'], corretas: [0, 1, 3],
        porque: ['O tempo de vida das sessões antigas determina quanto do estado anterior persiste.', 'A participação nova indica o ponto para o qual o sistema converge.', 'O tamanho de um nome não modela a dinâmica de sessões.', 'Se um alvo sai, a fração pode ser recalculada entre os sobreviventes.']
      }),
    q(186, 'varias', 'caso', 'estado', 'migrar-upload-com-chave-e-retomada', entrevista,
      'Cada upload tem múltiplas partes, e uma publicação pode levar uma sessão a outro destino. O cliente deve retomar sem reenviar partes confirmadas. Que mudanças precisam funcionar em conjunto?',
      'O servidor novo precisa encontrar as partes que já foram confirmadas e reconhecê-las com a mesma identidade. Ao consultar o progresso persistido, o cliente pode transmitir apenas o que falta.', {
        alternativas: ['Usar um ID de upload verificável em qualquer instância', 'Guardar o manifesto das partes confirmadas em estado compartilhado', 'Usar apenas o IP do primeiro destino como prova de envio', 'Tornar a confirmação de parte idempotente pela identidade da parte'], corretas: [0, 1, 3],
        porque: ['O ID conecta as chamadas ao mesmo upload.', 'O estado comum permite a retomada em outro destino.', 'O endereço não prova que a parte foi recebida e gravada.', 'Uma repetição não duplica a parte já aceita.']
      }),
    q(187, 'varias', 'casos', 'dependencias', 'separar-lote-prioridade-com-limitador-do-banco', entrevista,
      'Consulta ao vivo e exportação em lote compartilham o mesmo banco, mas a consulta tem prazo curto. O proxy pode escolher grupos separados. Quais alterações preservam a prioridade quando as exportações crescem?',
      'Separar grupos isola parte do processamento na web, porém o banco continua compartilhado. Limitar a concorrência do lote e reservar capacidade para consultas dá efeito à prioridade até a dependência comum.', {
        alternativas: ['Usar grupos separados para as duas operações', 'Limitar simultaneamente as consultas ao banco originadas por exportações', 'Desativar a medição da latência interativa', 'Reservar capacidade de banco para consultas ao vivo', 'Adicionar apenas mais exportadores sem limite compartilhado'], corretas: [0, 1, 3],
        porque: ['A separação permite aplicar políticas por operação.', 'Esse teto contém o trabalho que poderia ocupar a dependência.', 'A métrica interativa serve para verificar a prioridade.', 'A reserva preserva espaço para as operações de menor prazo.', 'Aumentar exportadores pode agravar a competição pelo banco.']
      }),
    q(188, 'vf', 'erros', 'disponibilidade', 'reserva-nao-soma-capacidade-falhada', curso,
      'Se a meta exige manter 3.000 req/s mesmo após perder uma zona, é suficiente demonstrar 3.000 req/s de capacidade de serviço somando todas as zonas antes da falha.',
      'A condição de aceite vale quando uma zona já foi perdida. O cálculo precisa excluir a capacidade do domínio indisponível antes de verificar a meta.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 1,
        porque: ['A soma inclui recursos que podem ficar indisponíveis.', 'O teste precisa considerar apenas a frota sobrevivente.']
      }),
    q(189, 'vf', 'pratique', 'metricas', 'percentis-similares-ocultam-erros', curso,
      'Se o p99 de respostas concluídas permanece igual, ainda é preciso conferir timeouts e recusas para afirmar que uma troca de pesos conservou a experiência dos clientes.',
      'O percentil informado descreve apenas a distribuição de respostas concluídas. Clientes recusados ou expirados podem ficar fora dessa amostra e precisam de indicadores próprios.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 0,
        porque: ['O percentil não conta necessariamente pedidos que falharam antes da conclusão.', 'Resultados descartados da amostra podem alterar a experiência.']
      }),
    q(190, 'ordenar', 'aprofundamento', 'controle', 'corrigir-regra-de-saude-com-sala-de-teste', sebrae,
      'Uma equipe troca a configuração de saúde. O processo exige conferir a instalação em uma réplica piloto com falha simulada, verificar a recuperação e só então ampliar a aplicação da regra. Ordene.',
      'O destino piloto oferece uma observação controlada da exclusão. A recuperação exercita o sentido inverso antes de aplicar a política à frota inteira.', {
        itens: ['Instalar a configuração de sonda no piloto', 'Simular a falha do piloto e confirmar a exclusão', 'Restabelecer o piloto e confirmar a readmissão', 'Aplicar a regra à frota após as duas verificações'],
        porque: ['O piloto precisa usar a configuração proposta.', 'A falha exercita a retirada.', 'A recuperação exercita o retorno.', 'A frota recebe a regra após os dois resultados.']
      }),
    q(191, 'ordenar', 'caso', 'drenagem', 'usar-protocolo-de-retirada-apos-replica-esquentar', entrevista,
      'Uma apresentação em tempo real troca de instância de borda. O serviço exige que a nova esteja apta antes de retirar a antiga de novas conexões. Sessões existentes só podem encerrar após drenar. Ordene.',
      'O destino substituto entra em estado saudável antes que a origem se feche a novos clientes. Em seguida o destino antigo permanece vivo durante a janela de drenagem.', {
        itens: ['Verificar prontidão da nova instância', 'Fazer a nova instância elegível e parar novas admissões na antiga', 'Aguardar sessões antigas até concluir ou vencer o prazo', 'Encerrar a instância antiga'],
        porque: ['O substituto precisa estar apto antes da troca.', 'A ordem mantém um caminho para novas conexões.', 'O trabalho em curso permanece no destino original.', 'O destino sai só após a etapa de drenagem.']
      }),
    q(192, 'ordenar', 'casos', 'observabilidade', 'identificar-proxy-lento-com-teste-sem-dependencia', curso,
      'A equipe precisa distinguir uma borda lenta de um banco lento. Ela pode testar uma rota que não acessa o banco e depois incluir o teste da rota principal, mantendo a mesma carga de comparação. Ordene.',
      'A rota simples fornece uma referência do caminho sem banco. Comparar com a rota principal sob carga compatível ajuda a localizar a contribuição da dependência.', {
        itens: ['Medir os tempos da rota de referência sem banco', 'Repetir o perfil de tráfego na rota principal medindo as mesmas etapas', 'Correlacionar a diferença com o tempo da dependência', 'Aplicar e verificar o ajuste no estágio identificado'],
        porque: ['A base de comparação isola o caminho mais curto.', 'O perfil comparável reduz interferência da carga.', 'A diferença precisa ser compatível com os tempos registrados.', 'O ajuste atua na etapa indicada pelo teste.']
      }),
    q(193, 'associar', 'erros', 'disponibilidade', 'incidentes-distintos-por-plano-de-dados', sebrae,
      'Associe cada sintoma à verificação que separa mais diretamente o plano de controle, a seleção de alvos e a capacidade de atendimento.',
      'Uma configuração publicada não garante que todas as bordas a estejam usando. Da mesma forma, seleção correta não comprova que as instâncias restantes tenham folga.', {
        pares: [{ de: 'Uma das bordas continua escolhendo um alvo removido após publicar uma nova configuração', para: 'Versão da configuração efetivamente carregada naquela borda' },
          { de: 'Todas as bordas usam a configuração nova, mas o alvo avariado é considerado elegível', para: 'Resultado e critério da sonda do alvo' },
          { de: 'O alvo avariado foi removido e os sobreviventes devolvem erros sob pico', para: 'Capacidade e saturação das instâncias remanescentes' }],
        distratores: ['Validade do título HTML do portal'],
        porque: ['A versão aplicada pode divergir da versão publicada.', 'A sonda determina o estado aplicado ao destino.', 'Os alvos restantes precisam assumir a demanda desviada do alvo removido.']
      }),
    q(194, 'associar', 'pratique', 'capacidade', 'unidades-concorrencia-vazao-e-espera', curso,
      'Associe cada medida à sua unidade no relatório de dimensionamento do proxy. Os dados descrevem concorrência, vazão e tempo, e serão comparados com cotas de natureza compatível.',
      'Misturar o número de conexões simultâneas com uma taxa de entrada pode sugerir folga inexistente. Separar as unidades permite comparar cada grandeza ao seu limite correto.', {
        pares: [{ de: 'Conexões vivas neste instante', para: 'Conexões' },
          { de: 'Pedidos concluídos por intervalo de um segundo', para: 'Requisições por segundo' },
          { de: 'Tempo que um pedido ficou na fila', para: 'Milissegundos' }],
        distratores: ['Bytes por segundo de tráfego de mídia'],
        porque: ['A concorrência é uma contagem instantânea.', 'A vazão divide contagem por tempo.', 'A espera mede uma duração.']
      }),
    q(195, 'associar', 'caso', 'roteamento', 'classificar-etapas-da-publicacao-por-sinal', entrevista,
      'Numa troca de frota, associe o sinal observado à condição que ele prova mais diretamente. Os registros são coletados na mesma janela.',
      'O estado do destino, os encaminhamentos novos e os fluxos antigos correspondem a etapas diferentes do rollout. Cada medida precisa responder a uma dessas perguntas de forma independente.', {
        pares: [{ de: 'A instância nova passou nas sondas exigidas', para: 'Aptidão da nova instância' },
          { de: 'Nenhuma conexão nova aponta à instância antiga', para: 'Fim da admissão no alvo antigo' },
          { de: 'O contador de conexões remanescentes da instância antiga chegou a zero', para: 'Conclusão da drenagem' }],
        distratores: ['Início da propagação do DNS público'],
        porque: ['As sondas comprovaram prontidão conforme a política.', 'O log mostra como os pedidos novos foram atribuídos.', 'O contador indica que o trabalho admitido já terminou.']
      }),
    q(196, 'lacunas', 'casos', 'afinidade', 'remapear-cache-com-estado-fonte-verdade', entrevista,
      'Ao adicionar réplicas, a equipe quer reduzir a perda de cache por remarcação sem depender de cache local para recuperar preferências confirmadas. Complete as duas escolhas.',
      'A técnica de distribuição reduz mudanças de destino quando a frota cresce. A persistência mantém as preferências recuperáveis inclusive quando uma chave muda de servidor.', {
        texto: 'Escolha {1} para manter mais chaves de cache no mesmo destino e consulte {2} quando o cache novo não encontrar a preferência.',
        respostas: ['hash consistente', 'a fonte persistente compartilhada'], banco: ['hash consistente', 'rodízio simples', 'a fonte persistente compartilhada', 'o cache volátil do destino anterior'],
        porque: ['A redistribuição preserva boa parte do mapeamento já utilizado.', 'A fonte de verdade mantém o conteúdo além do cache local.']
      }),
    q(197, 'numerica', 'erros', 'capacidade', 'superestimar-zona-desbalanceada', curso,
      'Três zonas têm respectivamente 10, 7 e 5 instâncias de 200 req/s. Com pico de 2.800 req/s, quanto da demanda excede a capacidade após perder a zona de maior capacidade?',
      'A perda da maior zona deixa doze instâncias. A capacidade remanescente é 2.400 req/s, ou 400 req/s abaixo do pico.', {
        resposta: 400, unidade: 'req/s', tolerancia: 0,
        passos: [passo('Somar as instâncias das duas zonas remanescentes', 'soma', [7, 5]),
          passo('Calcular a capacidade sobrevivente', 'multiplicacao', [{ etapa: 1 }, 200]),
          passo('Subtrair a capacidade sobrevivente do pico', 'subtracao', [2800, { etapa: 2 }])]
      }),
    q(198, 'numerica', 'pratique', 'capacidade', 'quantidade-de-replicas-com-reserva-lote', banrisul,
      'Cada instância admite 140 conexões simultâneas, mas a política reserva 20% da capacidade de cada uma para outra rota. Para a rota principal, o pico mantém 905 conexões. Qual é a menor quantidade inicial de instâncias que suporta a perda de uma delas?',
      'A política fornece 112 vagas para a rota em cada instância. Oito instâncias sobreviventes dariam 896 vagas, então são necessárias nove sobreviventes e dez inicialmente.', {
        resposta: 10, unidade: 'instâncias', tolerancia: 0,
        passos: [passo('Calcular as vagas disponíveis por instância', 'multiplicacao', [140, 0.8]),
          passo('Dividir o pico pela capacidade de uma instância', 'divisao', [905, { etapa: 1 }]),
          passo('Arredondar para obter a frota sobrevivente', 'arredondar-cima', [{ etapa: 2 }]),
          passo('Adicionar a instância que pode ser perdida', 'soma', [{ etapa: 3 }, 1])]
      }),
    q(199, 'curta', 'caso', 'controle', 'nome-da-publicacao-por-percentual-com-avaliacao', entrevista,
      'Uma versão nova recebe 2% dos pedidos. A equipe compara falhas e latência com a versão de controle e só aumenta a porcentagem após avaliação. Qual estratégia de publicação está sendo executada?',
      'Uma pequena fração real do tráfego produz dados sobre a versão antes de ampliar a exposição. A comparação com a versão de controle sustenta o próximo estágio ou a reversão.', {
        aceitas: ['canário', 'deploy canário', 'canary deployment', 'canary release', 'publicação canário']
      }),
    q(200, 'curta', 'erros', 'elasticidade', 'nome-da-entrada-limitada-de-instancia-fria', curso,
      'O proxy mantém o alvo novo com peso reduzido apesar de ele já aceitar tráfego, depois eleva o peso linearmente até o valor normal. A medida evita que todos os alvos frios provoquem a mesma rajada no banco. Qual controle foi configurado?',
      'O peso inicial reduz a chegada de pedidos a alvos recém-admitidos. A rampa dá tempo de aquecer as dependências locais antes de receber a parcela normal.', {
        aceitas: ['slow start', 'início gradual', 'rampa de entrada', 'aquecimento gradual']
      })
  ];
});
