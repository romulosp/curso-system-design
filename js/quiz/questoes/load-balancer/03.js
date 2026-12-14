/* Load Balancer, parte 03. Questões 51–75. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('load-balancer', '03.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var entrevista = { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — Load balancer' };
  var sebrae = { tipo: 'concurso', referencia: 'Cebraspe 2024, Sebrae Nacional, Analista Técnico II — Infraestrutura e Sistemas Operacionais, questão 48' };
  var banrisul = { tipo: 'concurso', referencia: 'Cebraspe 2025, Banrisul, Analista de Tecnologia da Informação — Suporte à Infraestrutura, questão 65' };
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design — Load Balancer' };

  function questao(numero, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'load-balancer-q' + numero, modulo: 'load-balancer', tipo: tipo, secao: secao,
      tema: 'load-balancer-' + tema, grupo: 'load-balancer-' + grupo, fonte: fonte,
      dificuldade: numero <= 54 ? 'facil' : numero <= 59 ? 'media' : 'dificil',
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }

  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }

  return [
    questao(51, 'multipla', 'contras', 'capacidade', 'gargalo-da-borda-unica', entrevista,
      'A borda atinge seu limite de conexões enquanto todos os servidores da aplicação têm folga. Qual componente atingiu o limite primeiro?',
      'O limite observado pertence ao balanceador. A folga dos servidores indica que aumentar a capacidade deles deixaria o gargalo onde está.', {
        alternativas: ['O pool da aplicação', 'O balanceador de entrada', 'O resolvedor DNS', 'O armazenamento dos servidores'],
        correta: 1, porque: ['O pool tem folga.', 'A borda esgotou seu limite.', 'O cenário não relata falha de resolução.', 'O limite informado é de conexões na borda.']
      }),
    questao(52, 'multipla', 'exemplos', 'algoritmos', 'rodizio-lotes-de-tres', sebrae,
      'Um balanceador com três destinos saudáveis repete a ordem B, C, A. Qual algoritmo descreve essa escolha?',
      'A ordem é cíclica e continua do início depois do último alvo. Esse comportamento caracteriza o round robin.', {
        alternativas: ['Menor latência medida', 'Hash de origem', 'Round robin', 'Menor número de conexões'],
        correta: 2, porque: ['O cenário não usa tempos de resposta.', 'A origem não participa da escolha.', 'Cada ciclo percorre os três alvos na ordem.', 'A contagem de conexões não participa da regra.']
      }),
    questao(53, 'multipla', 'trade-off', 'afinidade', 'sessao-estado-apenas-no-alvo', entrevista,
      'Um carrinho existe apenas na memória da instância que abriu a sessão. Em operação normal, qual mecanismo mantém as consultas daquele carrinho no mesmo destino?',
      'A afinidade encaminha requisições da mesma sessão ao mesmo servidor enquanto ele estiver disponível. Isso permite reencontrar o carrinho mantido em memória local.', {
        alternativas: ['Afinidade por sessão', 'Rodízio a cada requisição', 'Rotação do certificado', 'Aumento do limite de conexões'],
        correta: 0, porque: ['A regra identifica a sessão e preserva seu destino.', 'O rodízio pode escolher outra instância.', 'O certificado trata da comunicação TLS.', 'O limite controla concorrência e aceita vários destinos.']
      }),
    questao(54, 'multipla', 'exemplos', 'saude', 'nome-da-sonda-periodica', sebrae,
      'Como se chama a consulta que o balanceador faz a cada cinco segundos para saber se uma instância está apta a receber tráfego?',
      'A verificação ativa de saúde é iniciada periodicamente pelo balanceador. O resultado da consulta alimenta a decisão sobre a elegibilidade do destino.', {
        alternativas: ['Drenagem de conexões', 'Renovação do DNS', 'Aquecimento de cache', 'Verificação ativa de saúde'],
        correta: 3, porque: ['A drenagem governa conexões em retirada.', 'Renovar o DNS atualiza informação de resolução.', 'Aquecer o cache preenche dados antecipadamente.', 'A sonda mede a prontidão antes de encaminhar pedidos.']
      }),
    questao(55, 'cenario', 'caso', 'saude', 'prontidao-da-frota-de-faturas', sebrae,
      'O processo de faturas responde a ping, mas a carga do catálogo de impostos ainda está em execução. Qual sinal deve condicionar o envio de novas faturas?',
      'Ping confirma comunicação com a máquina. Um endpoint de prontidão que só sinaliza sucesso após carregar o catálogo evita encaminhar faturas cedo demais.', {
        alternativas: ['Ping bem-sucedido', 'Prontidão das regras fiscais', 'Registro de DNS presente', 'Processo com PID atribuído'],
        correta: 1, porque: ['A máquina é alcançável antes que o catálogo esteja disponível.', 'O sinal cobre o pré-requisito da operação.', 'DNS informa o endereço.', 'O PID indica que um processo existe.']
      }),
    questao(56, 'cenario', 'trade-off', 'camadas', 'grupo-por-host-http', entrevista,
      'Dois domínios HTTPS compartilham a mesma porta e o mesmo IP. Depois de terminar TLS, o proxy precisa selecionar a frota pelo campo Host de cada pedido HTTP. Qual é o nível dessa decisão?',
      'O campo Host faz parte da mensagem HTTP. Selecionar por esse campo exige uma regra de camada de aplicação.', {
        alternativas: ['Camada de rede por rota IP', 'Camada de transporte por porta', 'Aplicação por cabeçalho HTTP', 'Enlace por endereço MAC'],
        correta: 2, porque: ['O IP é igual para os dois domínios.', 'As duas frotas compartilham a porta de entrada.', 'A regra precisa interpretar o cabeçalho HTTP.', 'O quadro de enlace não descreve o domínio HTTP.']
      }),
    questao(57, 'cenario', 'exemplos', 'algoritmos', 'destino-conexoes-iguais-capacidade', banrisul,
      'Três alvos de igual capacidade mantêm respectivamente 18, 9 e 14 conexões de duração e custo comparáveis. Para qual alvo a regra de menor número de conexões envia a próxima sessão?',
      'O algoritmo escolhe o destino com a menor contagem observada entre os elegíveis. A segunda instância tem nove conexões, abaixo das outras duas.', {
        alternativas: ['O segundo', 'O terceiro', 'O primeiro', 'O próximo na ordem alfabética'],
        correta: 0, porque: ['Nove é a menor contagem informada.', 'Quatorze supera nove.', 'Dezoito é a maior contagem.', 'A política compara contagens.']
      }),
    questao(58, 'varias', 'contras', 'capacidade', 'medir-saturacao-no-proxy', curso,
      'O proxy começa a recusar novas sessões quando a aplicação continua respondendo rapidamente. Quais duas medidas da própria borda ajudam a confirmar saturação no proxy?',
      'A ocupação contemporânea ao incidente mostra quanta capacidade de conexão ainda existe. As recusas vistas no próprio proxy ligam a saturação ao sintoma do cliente.', {
        alternativas: ['Ocupação de conexões frente ao limite', 'Número de cores do painel de status', 'Recusas por limite no proxy', 'Tamanho de uma tabela de auditoria da aplicação'],
        corretas: [0, 2], porque: ['A comparação revela proximidade do limite.', 'A apresentação do painel não mede ocupação.', 'As recusas registram a consequência do limite.', 'A tabela não mede a capacidade de aceitar conexões na borda.']
      }),
    questao(59, 'varias', 'caso', 'saude', 'confirmar-alvo-retirado-na-compra', sebrae,
      'O painel da loja mostra um servidor como reprovado na sonda. Quais duas observações confirmam que a regra foi aplicada para novas compras?',
      'A lista de alvos elegíveis mostra a decisão aplicada pelo balanceador. O log de encaminhamento confirma que novos pedidos passaram a usar os alvos disponíveis.', {
        alternativas: ['O endereço do servidor continua no inventário', 'O alvo saiu do grupo elegível da rota de compras', 'A página de ajuda abre no navegador', 'As novas compras aparecem nos logs dos alvos saudáveis'],
        corretas: [1, 3], porque: ['Inventário e elegibilidade têm finalidades distintas.', 'A exclusão impede novas escolhas para a rota.', 'A ajuda pode usar outra frota.', 'O destino registrado mostra o encaminhamento efetuado.']
      }),
    questao(60, 'varias', 'trade-off', 'afinidade', 'reatribuir-sessao-sem-perder-estado', entrevista,
      'Um painel mantém preferências confirmadas em memória local. Nova versão precisa sobreviver à perda de um alvo e manter leituras corretas depois de trocar de destino. Quais duas mudanças, em conjunto, atendem a esse requisito?',
      'A persistência compartilhada e redundante preserva as preferências quando um servidor cai. Consultá-la ao reatribuir a sessão permite usar a versão que já foi confirmada.', {
        alternativas: ['Persistir as preferências em armazenamento compartilhado redundante antes de confirmar', 'Aumentar a duração do cookie de afinidade', 'Recarregar a preferência persistida quando a sessão mudar de destino', 'Adicionar uma segunda interface de rede ao alvo original'],
        corretas: [0, 2], porque: ['A confirmação passa a depender de um estado acessível por outros alvos.', 'Um cookie longo não replica as preferências.', 'O novo destino recupera o estado confirmado.', 'A interface não protege contra perda da instância.']
      }),
    questao(61, 'varias', 'exemplos', 'algoritmos', 'pesos-opostos-a-contagem-bruta', banrisul,
      'A frota tem dois servidores com limite de 40 conexões e um com limite de 160. As sessões custam aproximadamente o mesmo. O que reduz o risco de os pequenos saturarem enquanto o grande fica ocioso?',
      'Dividir por capacidade transforma a contagem em ocupação comparável. Usar um peso proporcional em distribuição estática também dá mais admissões ao servidor maior sob carga estável.', {
        alternativas: ['Rodízio simples com um pedido para cada servidor', 'Escolha pela razão entre conexões abertas e limite individual', 'Ignorar a capacidade e ordenar por nome', 'Rodízio ponderado na proporção das capacidades'],
        corretas: [1, 3], porque: ['Nesse desenho os pequenos e o grande recebem a mesma fração dos pedidos.', 'A proporção mostra qual alvo está relativamente mais livre.', 'O nome não informa capacidade nem carga.', 'Os pesos refletem a capacidade desigual da frota.']
      }),
    questao(62, 'vf', 'contras', 'saude', 'dns-antigo-apos-falha', banrisul,
      'Trocar o IP em DNS durante uma pane faz com que clientes que ainda usam uma resposta DNS válida em cache deixem imediatamente de tentar o IP antigo.',
      'A alteração vale para respostas DNS novas. Os clientes que continuam usando uma resposta antiga podem tentar o endereço indisponível até voltar a resolver o nome.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 1,
        porque: ['A troca não atualiza respostas armazenadas pelos clientes.', 'O antigo endereço ainda pode ser usado enquanto persistir aquela resolução.']
      }),
    questao(63, 'ordenar', 'caso', 'drenagem', 'relatorio-encerrar-pool-de-manutencao', curso,
      'Ordene a retirada de um destino de relatórios. O protocolo só verifica os trabalhos pendentes depois de confirmar a inelegibilidade. A instância pode parar quando o último relatório em andamento terminar.',
      'A confirmação da inelegibilidade fixa o conjunto de trabalhos a drenar. O desligamento vem depois da conclusão desse conjunto.', {
        itens: ['Confirmar a retirada do destino para novos pedidos', 'Aguardar a conclusão dos relatórios em andamento', 'Desligar a instância em manutenção'],
        porque: ['O destino deixa de receber relatórios novos.', 'Pedidos já admitidos terminam com a instância em operação.', 'Não restam relatórios a interromper naquele destino.']
      }),
    questao(64, 'ordenar', 'trade-off', 'disponibilidade', 'testar-passivo-antes-da-troca', entrevista,
      'Durante um exercício planejado, o caminho de contingência só pode ser anunciado depois de responder a uma sonda privada. O caminho ativo só pode ser removido após confirmar atendimento público pela contingência. Ordene as etapas.',
      'A sonda valida o caminho alternativo antes de receber clientes. A verificação pública confirma que a mudança de roteamento alcançou o caminho previsto.', {
        itens: ['Validar a contingência com a sonda privada', 'Anunciar a contingência ao roteamento público', 'Confirmar atendimento público pela contingência', 'Remover o caminho ativo original'],
        porque: ['O novo caminho precisa passar pelo teste interno.', 'Este passo expõe a rota já testada.', 'A verificação pública depende de a rota estar anunciada.', 'A retirada fica autorizada após o atendimento pela contingência.']
      }),
    questao(65, 'ordenar', 'exemplos', 'roteamento', 'ativar-regra-com-pool-preparado', entrevista,
      'Uma rota HTTP nova só pode receber tráfego depois de sua frota passar por sonda. No sistema, a sonda só pode começar após a criação do grupo e o registro dos membros. Ordene a ativação.',
      'O sistema precisa de um grupo que contenha os endereços a testar. Depois da aprovação pela sonda, a rota pode direcionar pedidos aos alvos prontos.', {
        itens: ['Criar o grupo da nova rota', 'Registrar os destinos no grupo', 'Executar as sondas de prontidão', 'Ativar a regra HTTP que aponta para o grupo'],
        porque: ['O grupo identifica os alvos daquela operação.', 'O registro disponibiliza endereços para a sonda.', 'A frota precisa estar pronta antes da exposição.', 'A rota só passa a receber pedidos após a verificação.']
      }),
    questao(66, 'associar', 'trade-off', 'camadas', 'requisito-por-nivel-da-borda', entrevista,
      'Associe cada requisito ao nível de decisão mais simples que dispõe dos dados necessários. Para TCP cifrado, a borda deve preservar a sessão TLS até o destino.',
      'Endereço e porta existem no transporte, inclusive quando a aplicação permanece cifrada. Selecionar por caminho ou cookie exige interpretar HTTP no ponto em que ele está disponível.', {
        pares: [{ de: 'Separar conexões TLS pela porta de destino', para: 'Transporte por porta' },
          { de: 'Separar uploads pelo prefixo da URL', para: 'Aplicação por caminho' },
          { de: 'Manter afinidade pelo identificador presente em cookie', para: 'Aplicação por cookie' }],
        distratores: ['Enlace pelo MAC de destino'],
        porque: ['O TLS pode seguir intacto com a seleção pela porta.', 'A URL é interpretada na camada de aplicação.', 'O valor da sessão precisa ser extraído do cabeçalho HTTP.']
      }),
    questao(67, 'associar', 'exemplos', 'algoritmos', 'politica-conforme-metrica-operacional', curso,
      'Associe cada política à observação que ela usa. Considere que as três regras são implementadas localmente no proxy de aplicação.',
      'Rodízio, contagem de conexões e afinidade respondem a critérios diferentes. Observar qual entrada muda a escolha ajuda a validar o algoritmo configurado.', {
        pares: [{ de: 'Rodízio', para: 'Cursor do ciclo entre membros elegíveis' },
          { de: 'Menor número de conexões', para: 'Contagem atual por destino' },
          { de: 'Afinidade por cookie', para: 'Identificador de sessão no pedido' }],
        distratores: ['Tempo desde a última resolução pública'],
        porque: ['O cursor indica de onde o próximo ciclo continua.', 'A regra compara a ocupação observada de cada alvo.', 'O cookie identifica a sessão que deve reencontrar o destino.']
      }),
    questao(68, 'associar', 'caso', 'saude', 'descobrir-ponto-de-falha-pelo-sintoma', curso,
      'Um gateway atende dois grupos. Associe cada sintoma à primeira verificação que distingue a causa mais provável, considerando que as demais rotas continuam operando.',
      'O diagnóstico deve seguir a parte do caminho que mudou. Prontidão, capacidade da borda e seleção de rota produzem sintomas distintos quando examinados com as medidas adequadas.', {
        pares: [{ de: 'A API de estoque perde um único alvo após atualizar suas dependências', para: 'Resultado da sonda de estoque no alvo excluído' },
          { de: 'A rota de exportação recusa conexões quando alcança sua cota declarada', para: 'Contadores de conexões admitidas e recusadas na rota' },
          { de: 'Após mudar uma regra, a URL de estoque passa a receber resposta da exportação', para: 'Grupo selecionado pela regra para esse caminho' }],
        distratores: ['Uso médio de disco no resolvedor público'],
        porque: ['A sonda informa por que a instância ficou inelegível.', 'A série de conexões confirma o esgotamento da cota.', 'A seleção de grupo permite confrontar regra e resposta recebida.']
      }),
    questao(69, 'lacunas', 'trade-off', 'disponibilidade', 'tolerancia-a-perda-com-reserva', entrevista,
      'Complete o compromisso de redundância da borda. Os dois proxies já atendem simultaneamente e a carga é redistribuída após uma falha.',
      'Atender simultaneamente caracteriza o arranjo ativo-ativo. Para cumprir a meta durante falha, é preciso dimensionar a capacidade que continua disponível.', {
        texto: 'Dois proxies que recebem tráfego ao mesmo tempo operam em {1}. Para cumprir a meta após a perda de um deles, dimensione a {2}.',
        respostas: ['ativo-ativo', 'capacidade remanescente'],
        banco: ['ativo-ativo', 'ativo-passivo', 'capacidade remanescente', 'validade do cookie'],
        porque: ['Os dois caminhos recebem tráfego na situação normal.', 'Após uma perda, a meta depende do proxy que permaneceu em operação.']
      }),
    questao(70, 'lacunas', 'trade-off', 'afinidade', 'separar-localidade-de-durabilidade', entrevista,
      'Complete o desenho para obter localidade de cache com as mesmas chaves e ainda recuperar o histórico confirmado quando uma instância for perdida.',
      'Hash consistente preserva boa parte da distribuição quando o conjunto de alvos muda. A recuperação do histórico exige persistir os dados em um sistema acessível ao novo alvo.', {
        texto: 'Use {1} para reduzir a remarcação de chaves de cache quando a frota mudar e {2} para recuperar o histórico confirmado em outro servidor.',
        respostas: ['hash consistente', 'persistência compartilhada'],
        banco: ['hash consistente', 'rodízio simples', 'persistência compartilhada', 'tempo de vida reduzido no DNS'],
        porque: ['A técnica reduz as mudanças de destino causadas pela alteração da frota.', 'O novo alvo precisa consultar o estado que foi confirmado.']
      }),
    questao(71, 'numerica', 'contras', 'capacidade', 'excesso-com-perda-de-proxy', curso,
      'Uma das três bordas falha no pico. Cada borda sobrevivente admite 1.200 conexões simultâneas, e as duas já mantêm juntas 1.750. Chegam 800 novas conexões ao mesmo tempo e nenhuma fecha durante o teste. Com encaminhamento equilibrado, quantas conexões novas excedem o limite total?',
      'As duas bordas admitem juntas 2.400 conexões. A demanda total alcança 2.550 conexões e excede a capacidade em 150.', {
        resposta: 150, unidade: 'conexões', tolerancia: 0,
        passos: [passo('Calcular a capacidade das bordas restantes.', 'multiplicacao', [2, 1200]),
          passo('Somar as conexões existentes às novas.', 'soma', [1750, 800]),
          passo('Calcular o excedente da demanda.', 'subtracao', [{ etapa: 2 }, { etapa: 1 }])]
      }),
    questao(72, 'numerica', 'trade-off', 'capacidade', 'capacidade-por-rota-apos-reserva', curso,
      'Após uma pane, cada uma das duas bordas restantes sustenta 1.400 req/s. O contrato reserva 20% da capacidade conjunta para pedidos prioritários. Se a rota comum já atende 1.900 req/s, qual taxa adicional ela pode admitir dentro da capacidade que lhe cabe?',
      'As duas bordas sustentam 2.800 req/s juntas. A rota comum pode usar 80%, ou 2.240 req/s, o que deixa 340 req/s além da carga atual.', {
        resposta: 340, unidade: 'req/s', tolerancia: 0,
        passos: [passo('Calcular a capacidade somada.', 'multiplicacao', [2, 1400]),
          passo('Aplicar a fração da rota comum.', 'multiplicacao', [{ etapa: 1 }, 0.8]),
          passo('Descontar o tráfego já atendido.', 'subtracao', [{ etapa: 2 }, 1900])]
      }),
    questao(73, 'curta', 'exemplos', 'algoritmos', 'nome-do-rodizio-em-proporcao', banrisul,
      'Um proxy repete o ciclo A, A, A, B. A política é estática enquanto ambos estiverem aptos e foi escolhida para que A, com três vezes a capacidade de B, receba três quartos das novas sessões. Qual é o nome específico dessa política?',
      'A seleção percorre um ciclo fixo em que A aparece três vezes para cada aparição de B. O peso aplicado ao ciclo diferencia o rodízio ponderado do rodízio simples.', {
        aceitas: ['round robin ponderado', 'weighted round robin', 'rodízio ponderado']
      }),
    questao(74, 'curta', 'caso', 'drenagem', 'nome-da-retirada-com-conexoes-vivas', entrevista,
      'Uma plataforma de aulas deixa de encaminhar novas sessões para uma instância em atualização. As sessões previamente aceitas continuam até terminar ou até o prazo operacional expirar. Qual procedimento está em execução?',
      'A instância deixa de receber sessões novas e mantém as que estavam em andamento. Essa janela permite retirar o alvo sem cortar imediatamente o trabalho aceito.', {
        aceitas: ['drenagem de conexões', 'connection draining', 'drenagem de sessões']
      }),
    questao(75, 'curta', 'trade-off', 'camadas', 'nome-do-ponto-final-da-sessao-tls', entrevista,
      'O navegador negocia HTTPS com a borda para que ela encaminhe pedidos por caminho HTTP. A borda abre outra sessão TLS com o destino, usando certificado e chaves próprios dessa segunda conexão. Como se chama o papel da borda em relação à primeira sessão TLS?',
      'A primeira sessão cifrada tem a borda como ponto final, o que permite interpretar o pedido HTTP. O enlace para o destino pode então ser cifrado de forma independente.', {
        aceitas: ['terminação TLS', 'TLS termination', 'terminação SSL']
      })
  ];
});
