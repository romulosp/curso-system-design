/* Fundamentos, questões 176–200. Enunciados e dados autorais. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('fundamentos', '08.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function original(secao) {
    return { tipo: 'original', referencia: 'Treinamento de System Design, Fundamentos, ' + secao };
  }
  function entrevista(exercicio) {
    return { tipo: 'entrevista', referencia: 'System Design Primer, cenário de entrevista: ' + exercicio };
  }
  function concurso(item, tce) {
    return { tipo: 'concurso', referencia: tce ? 'Cebraspe, TCE/MA 2026, questão ' + item :
      'Cebraspe, Banco do Nordeste 2022, conhecimentos específicos, item ' + item };
  }
  function q(n, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'fundamentos-q' + n, modulo: 'fundamentos', tipo: tipo, secao: secao,
      tema: 'fundamentos-' + tema, grupo: 'fundamentos-' + grupo, fonte: fonte,
      dificuldade: n <= 178 ? 'facil' : n <= 182 ? 'media' : 'dificil',
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }
  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }
  return [
    q(176, 'multipla', 'animacao', 'vazao', 'contador-saidas-linha', original('Veja funcionando'),
      'Na animação de uma cozinha, cada pizza pronta acende um marcador. Qual indicador mede a vazão da cozinha?',
      'Vazão conta unidades concluídas por intervalo. Medir apenas os pedidos recebidos pode ocultar o acúmulo de pedidos em espera.', {
        alternativas: ['Pedidos recebidos no minuto', 'Segundos até a primeira pizza', 'Pizzas prontas por minuto', 'Total de pedidos na bancada'],
        correta: 2, porque: ['Isso mede chegadas.', 'Esse intervalo é uma medida de latência.', 'A relação entre saídas e tempo mede vazão.', 'O total na bancada é o estoque em processo.']
      }),
    q(177, 'vf', 'conceitos', 'elasticidade', 'elasticidade-reduzir-recursos', concurso(111),
      'Uma aplicação que libera trabalhadores sempre que a demanda cai praticou elasticidade mesmo sem aumentar a capacidade naquele momento.',
      'A elasticidade acompanha a demanda nos dois sentidos. Liberar capacidade ociosa também é ajustar recursos à carga.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 0,
        porque: ['Reduzir capacidade na baixa demanda é uma manifestação da elasticidade.', 'Elasticidade abrange diminuir e ampliar capacidade.']
      }),
    q(178, 'curta', 'analogia', 'gargalo', 'balcao-etapa-limitante', original('Analogia'),
      'Numa padaria, o balcão só entrega 18 cestas por hora e a cozinha prepara 36. Qual conceito nomeia a etapa que limita o fluxo?',
      'O balcão é o gargalo porque consegue entregar menos cestas do que a cozinha produz. Aumentar a produção da cozinha aumentaria a espera de cestas nesse ponto.', {
        aceitas: ['gargalo', 'gargalo do sistema', 'bottleneck']
      }),
    q(179, 'cenario', 'conceitos', 'dominio-de-falha', 'duas-salas-falha-eletrica', concurso(116),
      'Uma escola compara duas salas atendidas pelo mesmo quadro elétrico com salas ligadas a quadros efetivamente independentes. Para sobreviver à falha isolada de um quadro, qual distribuição atende?',
      'Distribuir as cópias entre domínios de falha independentes permite que o outro continue ativo após a perda de um quadro. Dois equipamentos sob a mesma alimentação ainda compartilham a causa da falha.', {
        alternativas: ['Instalar ambos no quadro maior', 'Colocar cada cópia em um quadro independente', 'Manter as duas cópias na mesma sala e ampliar a bateria compartilhada', 'Duplicar a rede e continuar no mesmo quadro'],
        correta: 1, porque: ['Os dois sistemas perderiam a alimentação juntos.', 'A falha descrita atingiria apenas um dos quadros.', 'O quadro compartilhado continua no caminho das duas cópias.', 'Redundância de rede não resolve a perda de alimentação.']
      }),
    q(180, 'lacunas', 'animacao', 'filas', 'animacao-regime-entrada-saida', original('Veja funcionando'),
      'Uma oficina tem espaço para filas. Complete as tendências enquanto as taxas indicadas forem mantidas.',
      'O tamanho da fila varia com a diferença entre entradas e saídas. Se entram menos itens do que saem, a fila esvazia até chegar a zero.', {
        texto: 'Com 10 fichas por minuto entrando e 7 saindo, a fila tende a {1}. Com 6 entrando e capacidade de 9 saindo, a fila existente tende a {2}.',
        banco: ['diminuir', 'crescer', 'ficar constante'], respostas: ['crescer', 'diminuir'],
        porque: ['Sobram três fichas por minuto.', 'A capacidade excedente consome as três fichas por minuto até o esvaziamento.']
      }),
    q(181, 'numerica', 'pratique', 'indisponibilidade', 'tempo-util-fechamento', original('Pratique'),
      'Uma central fica aberta 50 horas por semana e perde 2% do horário útil por falhas. Quantos minutos de atendimento perde nessa semana?',
      'A referência aqui é a duração em que o serviço deveria atender. A conversão para minutos deixa a unidade explícita antes de aplicar o percentual.', {
        resposta: 60, tolerancia: 0, unidade: 'minutos',
        passos: [passo('Converter 50 horas em 3.000 minutos.', 'multiplicacao', [50, 60]),
          passo('Aplicar 2% a 3.000 minutos.', 'multiplicacao', [{ etapa: 1 }, 0.02])]
      }),
    q(182, 'curta', 'casos', 'escalabilidade', 'replicar-api-sem-aumentar-maquina', original('Casos na prática'),
      'Uma API sem estado esgota CPU no pico. O balanceamento já existe, a base de dados tem folga e a VM atual é o maior tamanho disponível. Qual estratégia de escala pode absorver mais requisições usando essa oferta de VMs?',
      'Escala horizontal acrescenta instâncias sem exigir uma máquina maior. Como a API não guarda estado e a base tem capacidade sobrando, o balanceador já existente pode distribuir a carga adicional.', {
        aceitas: ['escala horizontal', 'escalabilidade horizontal', 'scale out', 'escalonamento horizontal']
      }),
    q(183, 'cenario', 'erros', 'estimativa', 'encurtador-mistura-media-pico', entrevista('encurtador de links'),
      'Um encurtador faz 90% das leituras diárias em quatro horas. O destino é consultado no banco em 5% das leituras, mas novos links não entram no cache antes do primeiro acesso. Qual medição dimensiona melhor a capacidade de leitura do banco?',
      'A média de acessos ao longo do dia perde o pico. Medir a taxa de faltas no período de pico também captura a mudança da proporção causada pelos links novos.', {
        alternativas: ['Média de leituras por segundo multiplicada por 0,05', 'Taxa efetiva de faltas por segundo nos intervalos mais carregados e com links novos',
          'Tráfego de criação no dia inteiro dividido pela taxa de acertos', 'Soma da latência média da aplicação com a mediana do banco'],
        correta: 1, porque: ['Ela mistura a distribuição horária com um acerto global.', 'Essa série mede o trabalho que realmente chega ao banco no pico.',
          'Criações não representam a mistura de leituras e faltas.', 'Latências não dão a taxa de consultas necessárias.']
      }),
    q(184, 'cenario', 'aprofundamento', 'percentis', 'percentil-transporte-retransmissao', concurso(52, true),
      'A infraestrutura de uma central de imagens mantém utilização média de 35% e p50 de 8 ms. Em períodos de rajada, p99 sobe a 120 ms e o contador de descarte cresce. Qual conclusão pode orientar o diagnóstico?',
      'O descarte crescente durante as rajadas é compatível com saturação momentânea ou fragmentação de capacidade entre caminhos. A utilização média e o p50 não descartam esse problema, então é preciso medir por enlace e em janelas curtas.', {
        alternativas: ['A rede está descartada como hipótese porque sobram 65% de banda em média', 'O p99 significa que 99% dos pedidos demoram mais de 120 ms',
          'Investigar congestionamento transitório, comparando descarte e latência por caminho', 'Aumentar CPU do serviço antes de medir qualquer componente da rede'],
        correta: 2, porque: ['A média pode esconder caminhos congestionados.', 'O percentil é um limiar que contém aproximadamente essa fração das observações abaixo dele.',
          'A correlação com rajadas ajuda a localizar a causa sem confundir utilização média com capacidade ociosa local.', 'Não há evidência de CPU saturada.']
      }),
    q(185, 'cenario', 'caso', 'consistencia', 'feed-excluir-vs-publicar', entrevista('linha do tempo de rede social'),
      'A réplica regional de um mural fica isolada. O produto admite atraso em novas postagens, mas divulga que remoções por privacidade valem imediatamente. Qual política cumpre os dois compromissos?',
      'A tolerância a atraso na publicação não se estende à remoção. Para cumprir o compromisso de privacidade, a réplica deve consultar o estado autoritativo ou se recusar a entregar conteúdo cujo estado não consegue confirmar.', {
        alternativas: ['Exibir o cache completo e anotar a decisão para reconciliação', 'Impedir toda criação de postagem até o fim de qualquer atraso',
          'Servir rascunhos novos como se fossem postagens confirmadas', 'Servir a coleção com atraso onde permitido e bloquear conteúdos cuja remoção não pode ser verificada'],
        correta: 3, porque: ['Aqueles itens podem ter sido removidos com efeito imediato.', 'Novas postagens toleram atraso, então o bloqueio geral não é necessário.',
          'Rascunho não comprova autorização de leitura.', 'O fluxo diferencia os requisitos para publicar e para ocultar conteúdo.']
      }),
    q(186, 'cenario', 'ideias', 'gargalo', 'crawler-impedimento-distinto-por-dominio', entrevista('coletor distribuído de páginas'),
      'Um coletor tolera 20 requisições simultâneas no total e impõe 2 por domínio. Nove domínios têm fila contínua e um décimo está temporariamente fora do ar. O time quer manter limites e aproveitar recursos. Qual alteração ajuda?',
      'Distribuir vagas conforme a elegibilidade de cada domínio permite manter atividade nas nove filas saudáveis. Vagas livres só viram vazão extra se houver outro trabalho elegível, pois elevar o limite por domínio muda o compromisso com a origem.', {
        alternativas: ['Agendar por domínio com limite local e retomar o domínio fora do ar em um ritmo independente',
          'Aumentar para quatro os acessos simultâneos a cada domínio saudável', 'Repetir indiscriminadamente cada acesso ao domínio fora do ar', 'Prender duas vagas globais ao domínio indisponível sem prazo de liberação'],
        correta: 0, porque: ['Essa política respeita o limite por domínio e evita que uma origem impeça o avanço das demais.',
          'A alteração quebra o limite de dois por destino.', 'Repetições ocupam vagas escassas sem produzir trabalho útil.', 'Vagas presas não podem atender trabalho elegível.']
      }),
    q(187, 'cenario', 'aprofundamento', 'custo', 'recursos-transientes-prazo-interrompivel', concurso(112),
      'Uma fila contém pedidos com prazo contratual e reprocessamentos que podem parar e retomar. O preço de capacidade interrompível é menor, mas ela pode desaparecer por horas. Qual compra preserva prazo e reduz custo?',
      'Dimensione a base estável para a carga que precisa cumprir prazo mesmo sem o recurso interrompível. Coloque o trabalho recuperável na capacidade mais barata com checkpoints, evitando perda integral de processamento.', {
        alternativas: ['Comprar somente máquinas interrompíveis e usar a média do tempo ativo', 'Misturar todas as tarefas numa fila sem classe de serviço',
          'Usar capacidade estável para o prazo e a interrompível para o trabalho retomável', 'Atribuir máquinas estáveis apenas aos reprocessamentos já atrasados'],
        correta: 2, porque: ['A média não garante capacidade quando chegam pedidos urgentes.', 'Uma fila compartilhada sem prioridades permite que tarefas de fundo ocupem recursos críticos.',
          'A arquitetura liga a fonte de capacidade ao compromisso temporal de cada classe.', 'A política deixa os pedidos contratuais dependentes da capacidade incerta.']
      }),
    q(188, 'varias', 'erros', 'estimativa', 'origens-eventos-duplicados', entrevista('eventos de um aplicativo de finanças'),
      'Um importador mede saldo processado. Uma retransmissão com identificador igual gera dois registros na telemetria, mas deve alterar o saldo apenas uma vez. Marque as medidas que distinguem volume de carga e efeito de negócio.',
      'O sistema precisa medir tentativas por capacidade e identificadores efetivamente aplicados por impacto financeiro. Uma chave estável permite reconhecer reenvios sem confundir duas operações legítimas de valor igual.', {
        alternativas: ['Medir tentativas recebidas por intervalo', 'Deduplicar pelo valor da transferência', 'Medir IDs distintos aplicados',
          'Excluir todas as tentativas rejeitadas das métricas de carga', 'Conferir se a segunda tentativa altera o saldo novamente'],
        corretas: [0, 2, 4], porque: ['Tentativas também consomem recursos de entrada.', 'Valores iguais podem pertencer a operações diferentes.',
          'IDs distintos aplicados descrevem os efeitos efetivos.', 'Uma rejeição ainda pode ter consumido trabalho.', 'O teste verifica a propriedade de uma aplicação por ID.']
      }),
    q(189, 'varias', 'pratique', 'filas', 'fila-lote-pico-inesperado', entrevista('processamento e indexação de páginas'),
      'Por 15 minutos entram 250 registros por minuto e são processados 200 por minuto. Em seguida entram 120 por minuto e o processamento continua a 200. Se a fila iniciou vazia, marque as conclusões corretas.',
      'No pico entram 50 registros a mais por minuto, somando 750. Depois a capacidade excedente é de 80 por minuto, suficiente para esvaziar em 9,375 minutos no modelo contínuo.', {
        alternativas: ['Ao final do pico, há 750 registros esperando', 'Depois do pico a fila esvazia em menos de dez minutos',
          'Dobrar o buffer impediria todo aumento de latência', 'Depois do pico a capacidade disponível para a fila é de 200 registros por minuto'],
        corretas: [0, 1], porque: ['A diferença de 50 persistiu por 15 minutos.', 'A divisão 750 por 80 é 9,375.',
          'O buffer acomoda trabalho mas não o conclui mais cedo.', 'O tráfego novo consome 120 dos 200 disponíveis.']
      }),
    q(190, 'varias', 'animacao', 'elasticidade', 'elasticidade-tempo-aquecimento', concurso(114),
      'Uma demonstração dispara expansão manual quando a fila passa de seis minutos. Os novos processos demoram quatro minutos para atender e a carga reaparece diariamente em horário previsto. Quais intervenções reduzem o atraso recorrente sem manter excesso o dia inteiro?',
      'Escala programada antecipa o tempo de preparação e o retorno posterior ao mínimo limita custo ocioso. A prática deve verificar se a capacidade entra de fato no caminho de atendimento antes de considerar o pico coberto.', {
        alternativas: ['Preparar capacidade antes do horário previsto', 'Contar processos em inicialização como prontos', 'Remover a capacidade extra após a normalização sustentada',
          'Medir quanto tempo passa entre pedir capacidade e ela atender', 'Configurar a medição apenas para contabilizar pedidos concluídos com sucesso'],
        corretas: [0, 2, 3], porque: ['A antecipação incorpora os quatro minutos de preparação.', 'A preparação ainda não atende solicitações.',
          'O retorno à base evita o excesso persistente.', 'Essa medida revela o atraso que precisa ser antecipado.', 'A série apenas de sucessos oculta a pressão da fila e os pedidos malsucedidos.']
      }),
    q(191, 'varias', 'casos', 'tolerancia-a-falhas', 'backup-cliente-parcial', entrevista('sincronização de arquivos'),
      'Depois de enviar um arquivo grande, um cliente recebe confirmação HTTP, mas a ficha do arquivo ainda não é legível em outra região. O contrato promete recuperação do conteúdo e leitura imediata local. Quais testes verificam essas duas propriedades em separado?',
      'Recuperação verifica se bytes confirmados continuam disponíveis após a falha especificada. Uma leitura no mesmo local logo após a confirmação verifica outro compromisso, o de enxergar o próprio envio nesse escopo.', {
        alternativas: ['Simular falha após confirmação e restaurar os bytes da cópia esperada', 'Verificar somente o código HTTP entregue no envio',
          'Logo após a confirmação, ler a ficha e os bytes pelo caminho local', 'Exigir que a leitura da ficha em toda região ocorra antes de qualquer envio'],
        corretas: [0, 2], porque: ['A simulação testa a recuperação sob a falha relevante.', 'Um código de sucesso sozinho não confirma restauração.',
          'A leitura nesse ponto verifica visibilidade imediata no local prometido.', 'A exigência global é mais forte do que o contrato descrito.']
      }),
    q(192, 'varias', 'aprofundamento', 'vazao', 'vazao-uplink-destinos-assimetricos', concurso(51, true),
      'Quatro emissores tentam enviar 1 Gb/s cada ao mesmo tempo em um arquivo distribuído. Só 10% do volume vai para um destino ligado por 1 Gb/s. Esse destino passa a concentrar 60% após uma redistribuição. Quais afirmações se mantêm com a mesma demanda na origem?',
      'Com a carga total de 4 Gb/s, a nova fração exige 2,4 Gb/s do enlace. A redistribuição do tráfego pode limitar a vazão percebida mesmo que todos os emissores conservem sua capacidade nominal.', {
        alternativas: ['Antes, o enlace deste destino receberia aproximadamente 0,4 Gb/s', 'Depois, reduzir a concentração pode evitar o gargalo nesse enlace',
          'O enlace é superdimensionado porque é igual à capacidade individual de um emissor', 'A banda de um único emissor é a única grandeza pertinente'],
        corretas: [0, 1], porque: ['Dez por cento de quatro gigabits por segundo são 0,4.', 'Diminuir a fração reduz carga no caminho compartilhado.',
          'O enlace recebe tráfego agregado de emissores simultâneos.', 'O gargalo depende da demanda agregada destinada ao enlace.']
      }),
    q(193, 'ordenar', 'erros', 'estimativa', 'estimativa-banda-p95-arquivos', entrevista('sincronização de arquivos'),
      'Um servidor entrega metadados leves e arquivos grandes. A mistura muda no pico e o relatório precisa registrar a demanda de pico em bytes/s antes de cotar interfaces em bits/s. Ordene o dimensionamento com folga final.',
      'Obter a média ponderada pela mistura do pico evita dimensionar a rede pela composição mais leve do dia. Registrar bytes por segundo antes da conversão deixa o resultado intermediário auditável, e a folga é aplicada à taxa final.', {
        itens: ['Estimar os bytes por resposta com a mistura de pedidos do pico', 'Multiplicar os bytes por resposta pela taxa de respostas do mesmo pico',
          'Converter a demanda registrada em bytes/s para bits/s', 'Escolher a menor interface que também comporte a folga'],
        porque: ['O tamanho representativo depende da composição das classes no pico.', 'A multiplicação converte carga por resposta em bytes por segundo.',
          'O relatório já tem sua medida intermediária e a interface anuncia bits por segundo.', 'A capacidade da interface deve comportar tanto a demanda convertida quanto a folga.']
      }),
    q(194, 'ordenar', 'caso', 'consistencia', 'recuperar-bloqueio-compartilhamento', entrevista('edição colaborativa de documentos'),
      'Um editor isolado guarda rascunhos sem confirmar versões públicas. Ordene a retomada após expirar a credencial do coordenador anterior. Apenas o coordenador vigente fornece a versão autoritativa usada para resolver conflitos.',
      'A publicação pública requer autorização vigente e comparação com a versão que avançou no outro lado. Recuperar a conectividade por si só não autoriza reaplicar um rascunho sobre um estado possivelmente novo.', {
        itens: ['Restabelecer a comunicação com o grupo autoritativo', 'Confirmar a credencial do coordenador vigente', 'Reconciliar rascunhos com a versão pública daquele coordenador', 'Publicar a versão reconciliada'],
        porque: ['A autoridade precisa estar acessível para ser identificada.', 'Isso exclui a identidade expirada antes de consultar alterações públicas.',
          'A revisão pode ter avançado durante o isolamento.', 'A versão só pode ser confirmada depois da reconciliação.']
      }),
    q(195, 'ordenar', 'animacao', 'dominio-de-falha', 'comparacao-alimentacao-reproduzivel', concurso(119),
      'Uma equipe quer comparar uma topologia em zona única e outra em zonas independentes, com exatamente a mesma carga e uma falha que afeta apenas uma zona. Ordene a experiência partindo de nenhuma topologia provisionada.',
      'A comparação exige tornar a topologia repetível e registrar o estado saudável antes da intervenção. A mesma perturbação aplicada ao mesmo estágio expõe a diferença de sobrevivência entre os desenhos.', {
        itens: ['Provisionar as duas topologias pelo mesmo procedimento parametrizado', 'Executar a carga e registrar a referência saudável de cada cenário',
          'Retirar a zona-alvo enquanto a mesma carga continua', 'Comparar as respostas concluídas com a referência anterior'],
        porque: ['Parâmetros reproduzíveis reduzem diferenças de configuração não controladas.', 'A referência mede o comportamento de cada cenário sem falha.',
          'A retirada isola a variável que se quer avaliar.', 'O efeito da intervenção é medido em relação à referência.']
      }),
    q(196, 'associar', 'pratique', 'escalabilidade', 'diagnostico-busca-tres-sintomas', entrevista('chave-valor para um serviço de busca'),
      'Associe cada sintoma medido ao próximo experimento que separa a hipótese dominante das demais.',
      'O tipo de saturação depende de onde o aumento de trabalho se propaga. Comparações controladas por etapa distinguem custo fixo de uma operação, concentração de carga e espera que aumenta perto do limite.', {
        pares: [{ de: 'Uma consulta isolada e sem fila é lenta', para: 'Medir o tempo por etapa de uma única consulta' },
          { de: 'Poucas chaves concentram quase todas as leituras', para: 'Separar métricas de chaves frequentes e raras' },
          { de: 'O tempo de execução é estável, mas a espera sobe no pico', para: 'Varrer a taxa de chegada e medir a fila de entrada' }],
        distratores: ['Trocar a configuração de rede sem um grupo de comparação'],
        porque: ['Uma medição isolada revela trabalho intrínseco do pedido.', 'O contraste por popularidade evidencia concentração.', 'O teste de carga mede a transição para a formação de fila.']
      }),
    q(197, 'associar', 'casos', 'percentis', 'percentis-ordens-por-coorte', concurso(52, true),
      'Um serviço relata que a maioria dos pedidos segue rápida. Só ordens de importação e clientes de uma filial reclamam. Associe cada conclusão ao indicador capaz de sustentá-la.',
      'Percentis globais podem misturar populações com volumes e comportamentos diferentes. Medir por classe e filial ajuda a distinguir a cauda de um fluxo específico da pressão total na plataforma.', {
        pares: [{ de: 'A ordem típica de importação demora vários segundos', para: 'p50 somente das ordens de importação' },
          { de: 'Uma fração pequena dos pedidos de uma filial atrasa', para: 'p99 somente da filial investigada' },
          { de: 'A plataforma entrega menos pedidos válidos por segundo', para: 'Taxa de pedidos válidos concluídos' }],
        distratores: ['Percentual global de uso do espaço em disco'],
        porque: ['A mediana daquele fluxo descreve o caso típico daquela classe.', 'A cauda da filial fica visível numa coorte própria.', 'Esta taxa conta a saída útil por unidade de tempo.']
      }),
    q(198, 'associar', 'ideias', 'custo', 'feed-custos-etapas', entrevista('linha do tempo de rede social'),
      'Associe as decisões para uma linha do tempo a sua consequência primária. Considere que cada publicação pode atingir muitos seguidores e que a leitura pode consultar várias linhas de origem.',
      'O trabalho de montar o feed pode cair na publicação ou na leitura. Um limite de defasagem e o perfil de distribuição de seguidores ajudam a decidir em quais casos vale pagar por pré-montagem.', {
        pares: [{ de: 'Montar os feeds individuais na publicação', para: 'Amplificar o trabalho por seguidor na escrita' },
          { de: 'Combinar as linhas de origem somente ao ler', para: 'Aumentar o trabalho de composição no caminho da leitura' },
          { de: 'Combinar publicações muito populares na leitura e pré-montar o restante', para: 'Evitar o maior pico de escrita mantendo parte das leituras rápidas' }],
        distratores: ['Tornar todos os feeds instantaneamente consistentes com custo constante'],
        porque: ['O evento é distribuído para os seguidores antes das consultas.',
          'A resposta passa a depender da coleta e composição dos itens naquele instante.', 'A política híbrida troca parte do custo de leitura pela redução da cauda de escrita.']
      }),
    q(199, 'lacunas', 'analogia', 'elasticidade', 'cozinha-elasticidade-trabalho-serial', concurso(115),
      'Complete a análise de uma cozinha com bancada limitante. A equipe já dobrou de tamanho, mas a etapa de embalagem usa uma única seladora a 80 cestas por hora.',
      'Adicionar pessoas não eleva a vazão quando a última etapa obrigatória permanece limitada. Uma segunda seladora só aumenta a capacidade efetiva se as outras etapas sustentarem o ritmo adicional.', {
        texto: 'Enquanto a embalagem continuar exigindo a única seladora, a equipe tem um {1}. Ativar e devolver uma segunda seladora conforme a carga, com espaço e equipe disponíveis, exemplifica {2}.',
        banco: ['elasticidade', 'gargalo', 'percentil', 'redundância de dados'], respostas: ['gargalo', 'elasticidade'],
        porque: ['A seladora limita a saída mesmo após aumentar a equipe.', 'A capacidade aumenta ou diminui em resposta à demanda.']
      }),
    q(200, 'numerica', 'caso', 'estimativa', 'links-armazenar-copias-reserva', entrevista('encurtador de links'),
      'Um catálogo recebe 3 milhões de novos links por dia. Cada registro, com índice, usa 400 bytes. Mantêm-se 30 dias, duas cópias completas e 25% de folga sobre o volume copiado. Qual espaço total reservar, em GB decimais?',
      'A retenção determina quantos registros coexistem e a cópia integral multiplica seus bytes. O enunciado pede folga sobre o volume copiado e usa um bilhão de bytes por GB.', {
        resposta: 90, unidade: 'GB decimais', tolerancia: 0,
        passos: [passo('Calcular os 90 milhões de registros retidos.', 'multiplicacao', [3000000, 30]),
          passo('Multiplicar por 400 bytes, obtendo 36 bilhões de bytes por cópia.', 'multiplicacao', [{ etapa: 1 }, 400]),
          passo('Contabilizar duas cópias, obtendo 72 bilhões de bytes.', 'multiplicacao', [{ etapa: 2 }, 2]),
          passo('Aplicar a folga multiplicando por 1,25.', 'multiplicacao', [{ etapa: 3 }, 1.25]),
          passo('Converter 90 bilhões de bytes para 90 GB decimais.', 'divisao', [{ etapa: 4 }, 1000000000])]
      })
  ];
});
