/* Banco de Fundamentos, questões 51 a 75. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('fundamentos', '03.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function q(n, tipo, secao, dificuldade, tema, grupo, fonte, enunciado, explicacao, detalhes) {
    return Object.assign({
      id: 'fundamentos-q' + n, modulo: 'fundamentos', tipo: tipo, secao: secao,
      dificuldade: dificuldade, tema: 'fundamentos-' + tema, grupo: 'fundamentos-' + grupo,
      fonte: fonte, enunciado: enunciado, explicacao: explicacao
    }, detalhes);
  }

  function entrevista(topico) { return { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — ' + topico }; }
  function stm(item) { return { tipo: 'concurso', referencia: 'Cebraspe 2025, STM, Analista Judiciário — Análise de Sistemas, item ' + item }; }
  function bnb(item) { return { tipo: 'concurso', referencia: 'Cebraspe 2022, BNB, Especialista Técnico — Desenvolvimento de Sistemas, item ' + item }; }
  function curso(secao) { return { tipo: 'original', referencia: 'Treinamento de System Design, Fundamentos — ' + secao }; }
  function passo(rotulo, operacao, operandos) { return { rotulo: rotulo, operacao: operacao, operandos: operandos }; }

  return [
    q(51, 'multipla', 'analogia', 'facil', 'latencia', 'cronometro-telefonema-pizzaria', curso('Pizzaria'),
      'Uma cliente inicia um cronômetro ao fazer o pedido e para quando recebe a pizza. O que essa medida representa para o pedido?',
      'O cronômetro acompanha o intervalo transcorrido para um pedido individual. A medida equivalente em sistemas é a latência de ponta a ponta.',
      { alternativas: ['Tempo de ponta a ponta', 'Pedidos concluídos por hora', 'Ocupação média dos fornos', 'Percentual de tempo em funcionamento'], correta: 0,
        porque: ['A medição se inicia no pedido e termina no recebimento.', 'Para essa taxa seria preciso contar vários pedidos em um intervalo.', 'O cronômetro não observa quantos fornos estão em uso.', 'O intervalo de um pedido não é uma amostra de disponibilidade do estabelecimento.'] }),

    q(52, 'cenario', 'ideias', 'media', 'escalabilidade', 'capacidade-maquina-sem-elasticidade', bnb(111),
      'Uma clínica troca o único servidor de agendamento por outro com o dobro de memória. A nova configuração permanece igual durante o dia inteiro. Como classificar a mudança?',
      'A clínica ampliou recursos de uma única instância, então escalou verticalmente. Um recurso fixo maior não equivale a ajustar a capacidade conforme a carga muda.',
      { alternativas: ['Escala horizontal e elasticidade.', 'Elasticidade automática e redistribuição de tráfego.', 'Escala vertical com capacidade fixa.', 'Escala horizontal sem elasticidade.'], correta: 2,
        porque: ['Não foi adicionada outra instância nem configurado ajuste dinâmico.', 'A capacidade é constante depois da troca.', 'O servidor maior caracteriza escala vertical e fica com tamanho fixo.', 'O número de servidores continua sendo um.'] }),

    q(53, 'cenario', 'ideias', 'dificil', 'particao', 'preferencia-cap-diferente-por-operacao', entrevista('Availability vs consistency'),
      'Um streaming perde a comunicação entre regiões. O histórico de popularidade aceita até 15 minutos de atraso, mas a mudança de plano deve aplicar exatamente o preço já atualizado na região que controla a assinatura. Que política serve às duas funções na região isolada?',
      'Cada operação pode ter exigências diferentes durante a falha de rede. É aceitável usar uma cópia dentro do limite de idade para um ranking, mas aplicar um preço exige confirmar a informação na autoridade.',
      { alternativas: ['Publicar o ranking local se estiver dentro da idade permitida e pausar a mudança de plano.', 'Pausar ranking e preço mesmo com cópia do ranking dentro do limite exigido.', 'Autorizar ambos com qualquer versão local até restabelecer a conexão.', 'Autorizar mudança de preço primeiro e manter o ranking oculto.'], correta: 0,
        porque: ['A política mantém a leitura tolerante a atraso e protege a operação que exige informação atual.', 'Pausar o ranking descarta disponibilidade permitida pelo requisito.', 'Versões locais envelhecidas podem violar tanto a idade do ranking quanto o preço correto.', 'A política preserva a função menos crítica e arrisca justamente o preço.'] }),

    q(54, 'cenario', 'casos', 'dificil', 'latencia', 'separar-melhoria-rede-trabalho-banco', stm(66),
      'Uma tela demora 1.200 ms. A medição mostra seis chamadas sequenciais de 85 ms de ida e volta, 560 ms de trabalho total no banco e 130 ms de renderização. Uma chamada em lote reduz as idas e voltas para uma, sem alterar os outros tempos. Qual é a latência prevista?',
      'Cinco idas e voltas de 85 ms são eliminadas e economizam 425 ms. O banco continua com 560 ms de trabalho e a tela continua usando 130 ms para renderizar.',
      { alternativas: ['690 ms', '775 ms', '1.115 ms', '215 ms'], correta: 1,
        porque: ['O cálculo elimina todas as idas e voltas, inclusive a que ainda é necessária.', 'Uma ida e volta de 85 ms mais 560 ms e 130 ms totalizam 775 ms.', 'Esse valor subtrai apenas uma ida e volta em vez de cinco.', 'O cálculo deixa de contar o trabalho que ainda ocorre no banco.'] }),

    q(55, 'cenario', 'conceitos', 'dificil', 'medicao', 'comparar-taxa-erro-com-denominador', entrevista('Performance vs scalability'),
      'Após otimizar um sistema, o log passou de 9.000 sucessos e 100 falhas para 11.000 sucessos e 150 falhas, em intervalos iguais. A meta é no máximo 1,2% de falhas sobre requisições recebidas. Assumindo que os totais incluem todas as requisições, qual avaliação é correta?',
      'A taxa usa sucesso e falha no denominador em cada janela. A primeira janela tem aproximadamente 1,10% de falhas, enquanto a segunda tem aproximadamente 1,35%, acima da meta.',
      { alternativas: ['A primeira janela viola a meta porque tem menos sucessos.', 'Ambas as janelas atendem à meta por ficarem abaixo de 2%.', 'A segunda janela atende à meta porque o número de sucessos aumentou.', 'A segunda janela faz mais trabalho útil, mas viola a meta de falhas.'], correta: 3,
        porque: ['A meta compara a fração de falhas, que na primeira janela ainda está dentro do limite.', 'O limite informado é 1,2%, e a segunda janela o excede.', 'Mais sucessos não bastam para compensar o crescimento percentual das falhas.', 'O número de sucessos aumenta, mas o percentual de falhas também sobe.'] }),

    q(56, 'cenario', 'casos', 'dificil', 'capacidade', 'armazenamento-direciona-laudo-e-medicao', entrevista('Estimativa de guardanapo — exercícios de armazenamento'),
      'Um arquivo de exames precisa de 150 GB novos por semana, sem descarte por 20 semanas. O banco atual tem 2,4 TB decimais livres e atende a taxa de gravação com folga comprovada. Qual é o primeiro problema que a estimativa já revela?',
      'O volume projetado para vinte semanas é 3.000 GB. Ele supera 2.400 GB livres, indicando falta de espaço mesmo com capacidade de escrita suficiente.',
      { alternativas: ['Falta de vazão de gravação sem necessidade de medir espaço.', 'Falta de pelo menos 600 GB de espaço no horizonte, antes de contar margem operacional.', 'Necessidade de dividir a taxa de gravação entre dois bancos, porque o espaço livre é menor que a demanda.', 'Consumo insuficiente para justificar qualquer plano de expansão.'], correta: 1,
        porque: ['Os dados fornecidos indicam folga de gravação e déficit de armazenamento.', 'A diferença entre 3.000 GB e 2.400 GB é 600 GB.', 'O volume indica uma limitação de espaço, sem demonstrar que a taxa de gravação precisa de divisão.', 'O crescimento projetado ultrapassa o espaço disponível.'] }),

    q(57, 'varias', 'conceitos', 'media', 'medicao', 'benchmark-repetivel-por-rota', stm(65),
      'Um teste de desempenho compara dois tempos de resposta da mesma rota. Quais controles tornam a comparação reproduzível?',
      'A repetibilidade exige que seja possível gerar de novo a mesma carga e identificar as condições em que ela foi medida. Comparar mudanças com entrada ou aquecimento diferentes pode misturar efeitos.',
      { alternativas: ['Guardar a configuração e a entrada do gerador de carga.', 'Escolher um horário diferente em cada rodada sem registrar o tráfego externo.', 'Fixar a política de aquecimento e a duração da medição.', 'Registrar só o menor tempo observado em cada rodada.'], corretas: [0, 2],
        porque: ['O registro permite voltar a produzir a carga comparável.', 'Um tráfego de fundo diferente altera a condição experimental.', 'Aquecimento e janela iguais reduzem diferenças externas à versão testada.', 'O menor tempo observado não explica de onde vieram as demais diferenças.'] }),

    q(58, 'varias', 'ideias', 'dificil', 'disponibilidade', 'alternativa-tempo-promocao-capacidade', entrevista('Availability patterns'),
      'A loja precisa atender 180 req/s após a queda de qualquer instância. O desenho usa duas instâncias ativas de 120 req/s cada e um mecanismo que redistribui em até 30 segundos; a meta tolera 10 segundos para recuperação completa. Quais ajustes são indispensáveis?',
      'A configuração não tem capacidade remanescente suficiente nem cumpre o prazo de recuperação. É preciso tratar as duas limitações em conjunto.',
      { alternativas: ['Reduzir o tempo de redistribuição comprovadamente para até 10 segundos.', 'Mudar para três instâncias de 120 req/s cada e provar que duas atendem o pico.', 'Manter duas instâncias e reservar 60 req/s na que já comporta no máximo 120 req/s.', 'Manter a redistribuição de até 30 segundos e aceitar duas saídas saudáveis após a falha.'], corretas: [0, 1],
        porque: ['O limite atual de redistribuição excede a meta de recuperação.', 'Com a perda de uma instância, duas ainda somam 240 req/s.', 'O limite de 120 req/s não comporta 180 req/s, independentemente da reserva declarada.', 'Capacidade saudável não encurta o tempo necessário para usá-la.'] }),

    q(59, 'varias', 'analogia', 'dificil', 'fila', 'balcao-limite-wip-e-pedido-expirado', stm(53),
      'Uma pizzaria exibe a promessa de 30 minutos. Durante uma rajada, há 70 comandas abertas e 25 já ultrapassaram o prazo. O forno está em sua vazão máxima e adicionar outro demora uma hora. Quais reações imediatas ajudam a manter o prazo de novas encomendas?',
      'A restrição imediata é o trabalho pendente diante da capacidade efetiva. Controlar admissões e comunicar estimativas realistas protegem novos compromissos enquanto houver excesso de fila.',
      { alternativas: ['Abrir mais comandas pelo aplicativo sem limitar a entrada.', 'Suspender a promessa de 30 minutos enquanto a fila estiver acima do limite calibrado.', 'Oferecer ao cliente um pedido para mais tarde com tempo estimado com base na fila.', 'Trocar o nome do estado de aguardando para em produção.'], corretas: [1, 2],
        porque: ['Receber trabalho acima da capacidade agrava os atrasos.', 'Um limite de admissão protege os compromissos assumidos durante a rajada.', 'Uma reserva para outro horário ajusta o compromisso à capacidade medida.', 'Mudar o rótulo não altera nem o prazo nem a taxa de saída.'] }),

    q(60, 'varias', 'animacao', 'dificil', 'latencia', 'mover-cauda-rede-contra-servidor', entrevista('Latency numbers every programmer should know'),
      'Uma versão da animação envia dois pedidos pelo mesmo caminho. O primeiro gasta 30 ms na ida, 30 no servidor e 30 na volta. O segundo gasta 120 ms na ida, 30 no servidor e 30 na volta. Quais diagnósticos ou intervenções são coerentes com o que foi medido?',
      'Os dois pedidos têm a mesma duração no servidor, por isso a diferença observada vem da ida pela rede. Uma modificação de rota pode eliminar a diferença, enquanto acelerar igualmente o servidor reduz ambos os tempos.',
      { alternativas: ['A diferença de 90 ms está localizada na ida pela rede.', 'Eliminar o tempo de servidor justificaria sozinho a diferença entre pedidos.', 'Um teste com rotas de ida comparáveis pode isolar a diferença entre usuários.', 'O p99 anual da aplicação pode ser calculado apenas com esses dois exemplos.', 'Reduzir em 10 ms a atividade no servidor diminui os dois tempos em 10 ms.'], corretas: [0, 2, 4],
        porque: ['O único desvio entre os intervalos informados está na ida.', 'O servidor gasta os mesmos 30 ms nos dois pedidos.', 'Igualar a rota torna comparável o componente que variou.', 'Dois pedidos não representam a distribuição anual da latência.', 'A parte de servidor é uma etapa sequencial nos dois caminhos.'] }),

    q(61, 'varias', 'casos', 'dificil', 'gargalo', 'capacidade-disco-indice-livro-atualizacao', entrevista('Database scaling — indexing'),
      'No catálogo de notas, a leitura mais lenta examina todas as linhas; as gravações já usam 70% da capacidade de disco. Quais testes tratam o possível ganho de um índice sem perder de vista seu custo?',
      'O índice reduz o trabalho de uma consulta quando o plano consegue usá-lo. Sua manutenção também pode gravar mais dados, então é necessário medir os dois caminhos com a mesma mistura de carga.',
      { alternativas: ['Verificar se o plano usa o índice com filtros reais.', 'Aprovar a mudança se uma única consulta aquecida ficar mais rápida.', 'Medir espaço e custo das atualizações com o índice ativo.', 'Testar p95 de tempo de leitura e vazão de gravações em concorrência.'], corretas: [0, 2, 3],
        porque: ['O ganho depende de o índice servir à consulta que ficou lenta.', 'Uma consulta isolada não revela efeito sobre o tráfego normal ou sobre as escritas.', 'Manutenção e armazenamento do índice afetam o recurso já ocupado.', 'A mistura concurrente torna visível um trade-off entre os dois caminhos.'] }),

    q(62, 'vf', 'ideias', 'facil', 'disponibilidade', 'diferenciar-regiao-de-zona', bnb(116),
      'Duas zonas distintas podem fazer parte da mesma região de um provedor de nuvem.',
      'Uma região é uma área geográfica que pode conter várias zonas. Por isso distribuir recursos entre zonas é diferente de operar em regiões diferentes.',
      { alternativas: ['Verdadeiro', 'Falso'], correta: 0,
        porque: ['Zonas distintas podem pertencer à mesma região.', 'Separação de zona não implica separação de região.'] }),

    q(63, 'ordenar', 'animacao', 'media', 'requisicao', 'validacao-resposta-antes-renderizacao', curso('Uma requisição indo e voltando'),
      'Ordene o que acontece quando o celular exibe o preço devolvido pelo servidor, com uma etapa explícita de validação antes da exibição.',
      'Para exibir o preço confirmado, o celular precisa da resposta produzida pelo servidor. Nesse cenário, ele valida os dados recebidos antes de atualizar a tela.',
      { itens: ['Celular pede o preço do item.', 'Servidor envia a resposta com o preço.', 'Celular valida que a resposta é do item solicitado.', 'Celular atualiza o valor na tela.'],
        porque: ['O pedido identifica o item cujo preço precisa ser consultado.', 'A resposta segue o pedido e contém o valor que será validado.', 'A checagem precisa do conteúdo recebido e antecede a exibição.', 'A interface exibe o valor depois da validação.'] }),

    q(64, 'ordenar', 'animacao', 'dificil', 'requisicao', 'negocio-entre-tela-e-banco', stm(68),
      'Um app lê a reserva pela API, cuja regra de negócio precisa confirmar se a pessoa pode ver o horário. Só o servidor possui acesso ao banco. Ordene as etapas para que a tela jamais exiba primeiro um dado cuja visibilidade ainda não foi decidida.',
      'A tela deve usar a resposta da aplicação em vez de consultar diretamente a base. O servidor lê o necessário para aplicar a regra de visibilidade e devolve apenas o conteúdo autorizado.',
      { itens: ['Tela solicita a reserva identificada à API.', 'Servidor lê os dados necessários para verificar a visibilidade.', 'Servidor decide quais campos podem aparecer e devolve somente esses campos.', 'Tela apresenta a versão que recebeu.'],
        porque: ['A solicitação abre o fluxo no servidor responsável pela regra.', 'A decisão de visibilidade usa os dados e ocorre no servidor.', 'Limitar a resposta evita entregar primeiro um dado que seria escondido depois.', 'A interface só apresenta os campos que finalmente recebeu.'] }),

    q(65, 'ordenar', 'casos', 'dificil', 'disponibilidade', 'retirada-planejada-em-app-replicado', entrevista('Availability patterns — fail-over'),
      'Uma loja com duas instâncias vai retirar A para manutenção. B ainda não recebe tráfego, e seu estado precisa ser validado sob o mesmo teste de saúde de A. Ordene a mudança sem enviar pedidos a um destino não verificado nem derrubar as requisições já em curso.',
      'Verificar B antes do redirecionamento permite manter uma rota saudável. Drenar as conexões que ficaram em A evita interromper trabalho já encaminhado.',
      { itens: ['Executar a verificação de saúde em B.', 'Encaminhar novas requisições somente a B.', 'Aguardar o término das requisições admitidas em A.', 'Desligar A para a manutenção.'],
        porque: ['A saúde deve ser conhecida antes de usar a instância de reserva.', 'Retirar A do encaminhamento impede que cheguem mais requisições a ela.', 'Manter A ligada durante a drenagem protege os pedidos em curso.', 'Só depois da drenagem é seguro desligar A.'] }),

    q(66, 'associar', 'analogia', 'media', 'medicao', 'pizzaria-observar-fluxo-e-duracao', curso('Pizzaria'),
      'Associe cada pergunta do dono da pizzaria à métrica adequada.',
      'A duração acompanha um pedido, e a taxa contabiliza quantos terminam em um intervalo. A lotação observa a ocupação em vez de contar entregas.',
      { pares: [{ de: 'Quanto tempo a comanda 51 levou?', para: 'Latência' }, { de: 'Quantas pizzas saíram na última hora?', para: 'Throughput' }, { de: 'Qual parcela dos espaços do forno está ocupada?', para: 'Utilização' }],
        distratores: ['Disponibilidade mensal'], porque: ['A comanda define uma operação individual delimitada no tempo.', 'O número por hora mede saída por unidade de tempo.', 'A fração de espaços ocupados mede uso do recurso.'] }),

    q(67, 'associar', 'ideias', 'dificil', 'escalabilidade', 'orquestrar-sem-confundir-restricao', stm(62),
      'Em um sistema com réplicas stateless e banco único, a equipe quer distinguir o que cada ação modifica diretamente. Associe para separar paralelismo de aplicação, velocidade individual do processo e resiliência a falha de dados.',
      'Aumentar réplicas muda o paralelismo de aplicação. Uma instância maior altera o recurso por processo, enquanto um segundo caminho para os dados trata a dependência do primário.',
      { pares: [{ de: 'Iniciar mais três réplicas do aplicativo com a mesma configuração', para: 'Escala horizontal da aplicação' }, { de: 'Fornecer uma máquina maior ao processo que faz relatórios', para: 'Escala vertical do processo' }, { de: 'Testar promoção de réplica do banco com o primário desligado', para: 'Verificação de substituição da dependência de dados' }],
        distratores: ['Redução automática de tráfego'], porque: ['Mais processos iguais podem atender em paralelo.', 'A mesma instância recebe mais recursos.', 'O teste demonstra se dados e rota de conexão continuam acessíveis após falha.'] }),

    q(68, 'lacunas', 'analogia', 'media', 'gargalo', 'pizzaria-investir-qual-etapa', curso('Pizzaria e escala vertical ou horizontal'),
      'Complete a recomendação para uma pizzaria cujo forno limita a produção. O balcão consegue encaminhar mais pedidos do que um forno consegue assar.',
      'Trocar o forno por outro maior amplia a capacidade de uma unidade. Colocar outro forno para trabalhar junto usa duas unidades em paralelo.',
      { texto: 'Um forno maior no lugar do atual é escala {1}. Manter o atual e assar em outro forno ao mesmo tempo é escala {2}.',
        respostas: ['vertical', 'horizontal'], banco: ['horizontal', 'síncrona', 'vertical', 'de disponibilidade'],
        porque: ['Aumentar uma única unidade corresponde à escala vertical.', 'Aumentar o número de unidades paralelas corresponde à escala horizontal.'] }),

    q(69, 'lacunas', 'casos', 'dificil', 'fila', 'email-acuse-de-cadastro-recuperavel', stm(67),
      'O cadastro pode responder antes de o e-mail ser entregue, mas seu contrato exige que toda confirmação implique uma tarefa de envio recuperável, até se o aplicativo reiniciar logo após a resposta. Complete a ação e o efeito.',
      'A confirmação só pode ser devolvida depois que a tarefa puder ser recuperada. Isso elimina a espera pelo disparo, mantendo a responsabilidade de enviar posteriormente.',
      { texto: 'Antes de confirmar o cadastro, a tarefa deve estar {1}. O que sai do caminho síncrono é {2}.',
        respostas: ['registrada de forma durável', 'a entrega do e-mail'],
        banco: ['a entrega do e-mail', 'guardada apenas na memória', 'registrada de forma durável', 'a própria confirmação do cadastro'],
        porque: ['A persistência permite reencontrar a tarefa depois de reiniciar a aplicação.', 'O consumidor pode realizar a entrega depois de a requisição do cadastro terminar.'] }),

    q(70, 'numerica', 'conceitos', 'dificil', 'custo', 'custo-por-mil-operacoes-uteis', entrevista('Estimativa de guardanapo e análise de capacidade'),
      'A infraestrutura antiga custava R$ 72 por hora e atendia 24.000 operações úteis nesse intervalo. A nova custa R$ 90 por hora, recebe 48.000 tentativas e confirma 36.000 operações distintas por hora. Quanto caiu o custo por mil operações úteis, em reais?',
      'O custo antigo era R$ 3,00 por mil conclusões úteis e o novo ficou em R$ 2,50. Dividir pelas tentativas faria o custo parecer menor sem representar trabalho entregue.',
      { resposta: 0.5, unidade: 'reais por mil operações', tolerancia: 0,
        passos: [passo('Contar milhares de operações úteis antigas', 'divisao', [24000, 1000]),
          passo('Calcular custo unitário antigo', 'divisao', [72, { etapa: 1 }]),
          passo('Contar milhares de operações úteis novas', 'divisao', [36000, 1000]),
          passo('Calcular custo unitário novo', 'divisao', [90, { etapa: 3 }]),
          passo('Medir a redução', 'subtracao', [{ etapa: 2 }, { etapa: 4 }])] }),

    q(71, 'numerica', 'ideias', 'dificil', 'disponibilidade', 'redundancia-atravessa-unica-porta', entrevista('Availability patterns'),
      'Duas instâncias independentes de uma consulta funcionam 90% do tempo cada uma; basta uma estar de pé. Todo tráfego passa, porém, por um componente único que funciona 98% do tempo independentemente das instâncias. Qual é a disponibilidade de ponta a ponta, em percentual, com duas casas?',
      'A dupla de instâncias só cai quando ambas falham, o que ocorre 1% do tempo no modelo informado. A consulta depende também do componente único, então o percurso completo funciona 97,02% do tempo.',
      { resposta: 97.02, unidade: '%', tolerancia: 0,
        passos: [passo('Determinar indisponibilidade individual', 'subtracao', [1, 0.9]),
          passo('Calcular probabilidade de duas quedas simultâneas', 'potencia', [{ etapa: 1 }, 2]),
          passo('Converter queda conjunta em disponibilidade', 'subtracao', [1, { etapa: 2 }]),
          passo('Combinar com a dependência em série', 'multiplicacao', [{ etapa: 3 }, 0.98]),
          passo('Expressar em percentual', 'multiplicacao', [{ etapa: 4 }, 100])] }),

    q(72, 'numerica', 'casos', 'dificil', 'concorrencia', 'dimensionar-pedidos-mistura-fluxos', entrevista('Latency vs throughput — teste de capacidade'),
      'Em regime estável, uma clínica atende 180 consultas rápidas/s com 100 ms de latência média e 30 consultas complexas/s com 400 ms. Em média, quantas consultas somadas estão dentro do serviço?',
      'A Lei de Little pode ser aplicada separadamente aos dois fluxos, porque cada um tem sua própria taxa e duração média. As rápidas ocupam 18 posições médias e as complexas ocupam 12, totalizando 30.',
      { resposta: 30, unidade: 'consultas simultâneas em média', tolerancia: 0,
        passos: [passo('Converter 100 ms em segundos', 'divisao', [100, 1000]),
          passo('Calcular simultaneidade rápida', 'multiplicacao', [180, { etapa: 1 }]),
          passo('Converter 400 ms em segundos', 'divisao', [400, 1000]),
          passo('Calcular simultaneidade complexa', 'multiplicacao', [30, { etapa: 3 }]),
          passo('Somar as duas populações', 'soma', [{ etapa: 2 }, { etapa: 4 }])] }),

    q(73, 'curta', 'casos', 'facil', 'disponibilidade', 'caso-segundo-servidor-qual-metrica', curso('Um servidor só é um risco'),
      'No caso da loja que ganha um servidor de reserva, qual métrica representa a parte do tempo em que o serviço permanece acessível aos clientes?',
      'O servidor de reserva mantém o serviço funcional durante parte das falhas da primeira instância. O tempo em que a loja continua funcionando conta para sua disponibilidade.',
      { aceitas: ['disponibilidade', 'availability', 'uptime'] }),

    q(74, 'curta', 'ideias', 'dificil', 'escalabilidade', 'capacidade-sobe-desce-eventos', bnb(115),
      'Um lote chega toda tarde e a capacidade fixa do maior dia fica ociosa nas demais horas. A equipe quer aumentar recursos quando o atraso cresce e devolvê-los depois de drenar a fila, com o mesmo objetivo de latência. Qual propriedade da infraestrutura essa política explora?',
      'A fase de subida precisa acompanhar a pressão de demanda e ampliar a capacidade a tempo. A devolução posterior reduz a ociosidade, característica de uma infraestrutura que consegue ajustar recursos nos dois sentidos.',
      { aceitas: ['elasticidade', 'elasticidade de recursos', 'elasticidade da nuvem', 'elasticidade automática', 'autoscaling'] }),

    q(75, 'curta', 'ideias', 'dificil', 'escalabilidade', 'ganho-paralelo-fracao-serial', entrevista('Performance vs scalability'),
      'Uma etapa paralelizável de um relatório é acelerada até ficar desprezível, mas o serviço ainda gasta 25% do tempo original para preparar o trabalho em uma única sequência. Qual lei explica por que o ganho de velocidade fica limitado a quatro vezes?',
      'Eliminar o custo paralelo deixaria um quarto do tempo inicial, o que fixa um limite de aceleração de quatro vezes. A relação entre a fração serial e o ganho total é a Lei de Amdahl.',
      { aceitas: ['Lei de Amdahl', 'Amdahl'] })
  ];
});
