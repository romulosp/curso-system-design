/* Load Balancer, questões 76–100. */
(function (root, criar) {
  var lista = criar();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('load-balancer', '04.js', lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var entrevista = { tipo: 'entrevista', referencia: 'System Design Primer, Donne Martin — Load balancer e escala horizontal' };
  var sebrae = { tipo: 'concurso', referencia: 'Cebraspe 2024, Sebrae Nacional, Analista Técnico II — Infraestrutura e Sistemas Operacionais, questão 48' };
  var banrisul = { tipo: 'concurso', referencia: 'Cebraspe 2025, Banrisul, Analista de Tecnologia da Informação — Suporte à Infraestrutura, questão 65' };
  var curso = { tipo: 'original', referencia: 'Treinamento de System Design — Load Balancer, estudo de caso e aprofundamento' };

  function q(n, tipo, secao, tema, grupo, fonte, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'load-balancer-q' + n, modulo: 'load-balancer', tipo: tipo, secao: secao,
      tema: 'load-balancer-' + tema, grupo: 'load-balancer-' + grupo,
      dificuldade: n <= 79 ? 'facil' : n <= 84 ? 'media' : 'dificil', fonte: fonte,
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }

  function passo(rotulo, operacao, operandos) {
    return { rotulo: rotulo, operacao: operacao, operandos: operandos };
  }

  return [
    q(76, 'multipla', 'caso', 'drenagem', 'apos-retirada-pedido-aceito', curso,
      'Durante uma publicação, o proxy está drenando uma instância que já começou a enviar um arquivo. Qual operação deve continuar enquanto o destino drena?',
      'A drenagem permite que a transferência já admitida termine dentro do prazo configurado. O balanceador encaminha novos pedidos a outros destinos.', {
        alternativas: ['Receber todos os uploads novos', 'Iniciar uma sessão nova no destino em retirada', 'Concluir o envio do arquivo em andamento', 'Remover imediatamente o processo do servidor'],
        correta: 2, porque: ['Esses uploads ainda não foram admitidos.', 'Sessões novas usam outros destinos.', 'O envio já aceito pode terminar no mesmo destino.', 'O desligamento teria efeito antes do fim da transferência.']
      }),
    q(77, 'multipla', 'casos', 'camadas', 'camada-porta-protocolo-binario', sebrae,
      'Uma borda escolhe o destino de um protocolo binário TCP usando apenas a porta informada pelo cliente. Em qual camada ocorre a escolha?',
      'O número da porta é um campo do transporte. A decisão pode ser feita com TCP sem depender da interpretação dos dados de aplicação.', {
        alternativas: ['Transporte', 'Aplicação', 'Enlace', 'Física'], correta: 0,
        porque: ['A porta pertence ao cabeçalho de transporte.', 'A decisão dispensa inspecionar o protocolo binário.', 'Endereços de enlace não expressam a porta.', 'A camada física trata da transmissão de sinais.']
      }),
    q(78, 'multipla', 'erros', 'dependencias', 'bd-unico-na-expansao-web', entrevista,
      'Adicionar quatro servidores web não reduziu a espera por consultas, e o banco único permanece a 100% de utilização. Qual recurso ainda está saturado?',
      'A capacidade web cresceu, mas o mesmo banco processa as consultas. A utilização e a espera indicam que ele ainda é o recurso limitante no cenário.', {
        alternativas: ['O cache do navegador', 'O servidor de DNS', 'A placa de rede do cliente', 'O banco de dados compartilhado'], correta: 3,
        porque: ['O enunciado localiza a saturação no servidor de dados.', 'Não há evidência de atraso de resolução.', 'A espera apontada é de consultas no banco.', 'O componente comum continua totalmente ocupado.']
      }),
    q(79, 'multipla', 'aprofundamento', 'metricas', 'percentil-comparar-instancias', curso,
      'Qual métrica representa o tempo de resposta abaixo do qual ficam aproximadamente 99% das requisições de uma instância em uma janela?',
      'O p99 é o percentil 99 da distribuição de latências. Ele descreve a cauda observada com mais detalhe que a média.', {
        alternativas: ['Taxa de erros', 'Latência p99', 'Contagem de conexões', 'Latência média'], correta: 1,
        porque: ['Essa taxa mede ocorrências de respostas com erro.', 'O percentil descreve a posição aproximada de 99% dos tempos.', 'A contagem mede concorrência ou sessões abertas.', 'A média não identifica o corte de 99%.']
      }),
    q(80, 'cenario', 'caso', 'saude', 'admitir-apos-tres-sucessos-consecutivos', sebrae,
      'Um destino de pagamentos removido só volta após três sondas bem-sucedidas consecutivas. Chegam sucesso, falha, sucesso e sucesso. Quantos sucessos imediatos ainda são necessários para readmiti-lo?',
      'A falha quebra a sequência inicial. Os dois resultados finais iniciaram outra sequência, que precisa de mais um sucesso.', {
        alternativas: ['Nenhum', 'Dois', 'Um', 'Três'], correta: 2,
        porque: ['Os três sucessos observados não foram consecutivos.', 'Dois sucessos já são consecutivos.', 'Um novo sucesso completa a série exigida.', 'A última falha ocorreu antes dos dois sucessos finais.']
      }),
    q(81, 'cenario', 'casos', 'algoritmos', 'peso-rotear-cento-e-vinte-sessoes', banrisul,
      'Uma frota tem pesos 1 para A, 2 para B e 3 para C. Em rodízio ponderado, com todos aptos e 120 sessões novas em ciclos completos, quantas sessões C recebe?',
      'O ciclo tem seis posições e três pertencem a C. A fatia de metade aplicada a 120 sessões resulta em 60.', {
        alternativas: ['60', '20', '40', '90'], correta: 0,
        porque: ['Três de seis posições correspondem à metade.', 'Vinte é a fatia de A.', 'Quarenta é a fatia de B.', 'Noventa corresponderia a três quartos do total.']
      }),
    q(82, 'cenario', 'erros', 'elasticidade', 'prontidao-antes-da-janela-de-venda', entrevista,
      'O autoscaler conta oito instâncias como criadas, mas três ainda não estão prontas. Cada instância apta admite 200 req/s no limite de latência. Que capacidade está disponível agora para a fila de ingressos?',
      'A capacidade imediata só inclui os cinco destinos prontos. Multiplicar cinco por 200 dá 1.000 req/s até que a prontidão das demais seja confirmada.', {
        alternativas: ['1.600 req/s', '600 req/s', '800 req/s', '1.000 req/s'], correta: 3,
        porque: ['Esse total inclui instâncias que ainda não atendem.', 'Essa é a capacidade futura das três pendentes.', 'O número pressupõe apenas quatro alvos prontos.', 'Cinco destinos entregam 200 req/s cada.']
      }),
    q(83, 'cenario', 'aprofundamento', 'metricas', 'p99-diverge-em-um-alvo-com-carga-similar', entrevista,
      'Quatro réplicas recebem carga parecida e todas passam na sonda. Uma delas tem p99 de 900 ms e as outras ficam perto de 140 ms. Qual verificação inicial é mais informativa?',
      'A comparação por instância já localiza a diferença. Verificar o destino discrepante e sua dependência ajuda a distinguir lentidão local de mudança no volume total.', {
        alternativas: ['Acompanhar só o p50 de todo o serviço', 'Comparar recursos e chamadas de dependências da réplica lenta com as saudáveis', 'Aumentar o peso do destino lento', 'Medir a quantidade de rotas DNS cadastradas'], correta: 1,
        porque: ['A mediana agregada pode ocultar a cauda de uma réplica.', 'A comparação mostra quais recursos ou caminhos são diferentes.', 'Mais carga pode agravar a lentidão observada.', 'A contagem de rotas não explica a anomalia de uma réplica.']
      }),
    q(84, 'varias', 'casos', 'saude', 'elegibilidade-falha-em-servico-de-preco', sebrae,
      'Um proxy recebe três falhas consecutivas na sonda de uma instância de preço, e a política retira após a terceira. Quais dois dados confirmam a aplicação dessa regra?',
      'O estado do grupo confirma que a instância ficou inelegível. A contagem de pedidos novos por destino indica se o encaminhamento seguiu a decisão.', {
        alternativas: ['A lista elegível omite a instância', 'O inventário físico apaga a instância', 'Pedidos novos foram encaminhados aos outros destinos', 'O cookie dos clientes mudou de nome'], corretas: [0, 2],
        porque: ['A lista representa a visão aplicada pela borda.', 'A máquina pode continuar inventariada durante a falha.', 'O destino de novos pedidos confirma o roteamento em uso.', 'O nome do cookie não comprova retirada de um destino.']
      }),
    q(85, 'varias', 'aprofundamento', 'algoritmos', 'ocupacao-desigual-com-sessoes-de-custos-distintos', banrisul,
      'Duas instâncias iguais recebem o mesmo número de conexões. Uma sofre CPU alta porque concentra conexões com transcodificação, enquanto a outra mantém conexões ociosas. Quais mudanças testam uma escolha de alvos mais representativa do custo sem alterar conexões existentes?',
      'A contagem trata sessões de custos diferentes como iguais. Usar um indicador ligado ao trabalho e observá-lo sob a mesma mistura permite verificar a distribuição das novas sessões.', {
        alternativas: ['Decidir só pela quantidade de endereços da frota', 'Comparar requisições em execução ponderadas pelo custo previsto', 'Repetir o teste com a mesma proporção entre sessões ociosas e de transcodificação', 'Mover todas as sessões existentes durante o teste'], corretas: [1, 2],
        porque: ['O número de endereços não representa o custo das sessões.', 'A medida distingue trabalho leve de trabalho pesado.', 'Uma mistura constante permite comparar as políticas.', 'A mudança solicitada vale para sessões novas.']
      }),
    q(86, 'varias', 'caso', 'drenagem', 'interromper-exportacoes-na-rotacao', entrevista,
      'Exportações aceitas podem levar nove minutos, mas a infraestrutura termina processos três minutos após sinalizar a retirada. O produto exige preservar exportações aceitas e continuar admitindo novas durante a versão. Quais ajustes combinados atendem ao contrato?',
      'É necessário fechar a admissão no alvo antigo e manter a instância enquanto o trabalho anterior termina. O orçamento de desligamento precisa cobrir o tempo de execução previsto.', {
        alternativas: ['Retirar o alvo da seleção de novos pedidos', 'Esperar a última exportação antes de encerrar, com prazo compatível', 'Fechar conexões em andamento ao começar a versão', 'Manter os processos até que os novos alvos passem em prontidão', 'Reencaminhar a meio caminho o corpo de cada resposta'], corretas: [0, 1, 3],
        porque: ['Isso impede a entrada de trabalho novo na frota antiga.', 'O prazo de três minutos não comporta o máximo de nove.', 'Pedidos aceitos precisam continuar.', 'A prontidão mantém destino disponível para tráfego novo durante a troca.', 'Respostas iniciadas não podem ser transferidas assim sem um protocolo de retomada.']
      }),
    q(87, 'varias', 'casos', 'dependencias', 'rampa-de-cache-em-banco-compartilhado', entrevista,
      'As réplicas antigas estão no limite, mas 30 réplicas frias fariam milhares de leituras de catálogo ao entrar juntas. A abertura do evento pode ser antecipada sem clientes. Quais ações conciliam o preparo da frota com o teto do banco?',
      'Aquecer antes do evento cria tempo para limitar o trabalho de preparação. Controlar a admissão e aumentar o peso só após prontidão evita entregar a demanda real às réplicas frias.', {
        alternativas: ['Aquecer em ondas antes da abertura', 'Liberar o peso total assim que o processo abrir a porta', 'Limitar consultas usadas no aquecimento', 'Aumentar peso gradualmente após a prontidão', 'Pedir que todos os clientes recarreguem o catálogo de uma vez'], corretas: [0, 2, 3],
        porque: ['As ondas diluem a carga de preparo.', 'Aceitar TCP não garante que o catálogo esteja pronto.', 'Um limite compartilhado protege a origem.', 'A rampa evita transferir toda a carga de uma vez.', 'Essa estratégia concentraria trabalho sobre o banco.']
      }),
    q(88, 'vf', 'erros', 'elasticidade', 'cpu-baixa-oculta-espera-de-conexao', curso,
      'Se o gargalo é um pool de conexões que mantém tarefas esperando sem usar CPU, uma regra de autoscaling baseada só em CPU pode permanecer inativa mesmo com a latência acima da meta.',
      'Tarefas enfileiradas por conexões não precisam consumir CPU enquanto aguardam. O tempo de espera e a ocupação do pool podem revelar o incidente antes da utilização do processador.', {
        alternativas: ['Verdadeiro', 'Falso'], correta: 0,
        porque: ['O indicador de CPU pode ficar abaixo do limiar durante a espera.', 'O cenário descreve uma contenção que não necessariamente eleva CPU.']
      }),
    q(89, 'ordenar', 'caso', 'drenagem', 'rampa-de-cenario-com-reversao', entrevista,
      'Uma nova versão só pode receber um pequeno tráfego depois de passar em prontidão. A janela de comparação valida a rampa, e a retirada definitiva da versão anterior só pode ocorrer após término dos pedidos antigos. Ordene a publicação.',
      'A prontidão precede qualquer uso por clientes. Usar uma fração inicial antes da rampa deixa a equipe detectar regressões enquanto ainda consegue redirecionar para a versão antiga.', {
        itens: ['Confirmar a prontidão da versão nova', 'Selecionar a fração inicial e medir sua janela', 'Aumentar a fração até desativar novas admissões na versão antiga', 'Esperar os pedidos antigos e então desligar a versão anterior'],
        porque: ['O destino novo precisa estar apto antes de receber pedidos.', 'A janela coleta sinais com o volume de avaliação controlado.', 'A rampa acontece depois da comparação.', 'A etapa encerra apenas o trabalho que já pôde terminar.']
      }),
    q(90, 'ordenar', 'casos', 'saude', 'congelar-carga-apos-alerta-de-exclusoes', entrevista,
      'Durante uma simulação, o plano exige interromper o gerador assim que metade dos alvos for excluída. Só depois se medem os tempos sem o gerador e se readmite tráfego de teste após dois sucessos nas sondas. Ordene as ações.',
      'O plano elimina a carga de teste antes de medir a recuperação. A volta gradual depende de observar a condição de prontidão definida para o exercício.', {
        itens: ['Registrar o cruzamento do limiar de exclusões', 'Pausar o gerador de carga', 'Medir recuperação e confirmar os dois sucessos', 'Readmitir o tráfego de teste'],
        porque: ['O limiar é o gatilho explícito da intervenção.', 'Parar a carga de teste inicia a medição prevista.', 'Esses sinais são esperados sem o gerador em operação.', 'O teste volta após aprovação nas sondas.']
      }),
    q(91, 'associar', 'aprofundamento', 'metricas', 'metricas-para-identificar-fila-local', curso,
      'Associe cada série de observabilidade à hipótese que ela testa primeiro em uma publicação com o mesmo volume total de pedidos.',
      'O mesmo volume pode produzir saturação se a concentração ou o custo mudarem. Comparar medidas por destino e por etapa separa o tempo em fila do tempo fora da aplicação.', {
        pares: [{ de: 'Req/s por destino, máximo dividido pela média', para: 'Carga concentrada em parte da frota' },
          { de: 'Latência até adquirir conexão com o banco', para: 'Espera no pool usado pela aplicação' },
          { de: 'Idade do processo até a primeira sonda bem-sucedida', para: 'Tempo de preparo para entrada na frota' }],
        distratores: ['Taxa de compressão do HTML enviado'],
        porque: ['Uma razão alta aponta alvos acima da média.', 'O tempo é medido antes da execução da consulta.', 'A prontidão marca quando o proxy pode encaminhar trabalho.']
      }),
    q(92, 'associar', 'casos', 'camadas', 'separar-erro-de-rota-de-erro-de-destino', entrevista,
      'Para um gateway com TLS na borda e HTTP ao destino, associe a evidência ao primeiro componente do caminho a investigar.',
      'A negociação externa termina antes do roteamento HTTP. Uma regra HTTP já selecionada e uma sonda TCP interna observam etapas distintas depois dessa negociação.', {
        pares: [{ de: 'O cliente rejeita o certificado antes de enviar o pedido', para: 'Configuração TLS do listener público' },
          { de: 'A regra seleciona faturamento para a URL declarada de inventário', para: 'Mapeamento de caminho para grupo' },
          { de: 'A rota seleciona o grupo correto, mas a porta do alvo recusa conexão', para: 'Listener de transporte da instância de destino' }],
        distratores: ['Política de retenção de histórico de pedidos'],
        porque: ['A falha ocorre antes de existir pedido HTTP na borda.', 'O grupo divergente é resultado da regra observada.', 'A recusa acontece ao tentar conectar ao alvo selecionado.']
      }),
    q(93, 'lacunas', 'erros', 'saude', 'politica-duas-janelas-tonalidade', sebrae,
      'Complete a política que limita oscilações de elegibilidade quando uma sonda alterna entre falhas ocasionais e sucessos ocasionais.',
      'Exigir falhas consecutivas evita tomar uma única falha como evidência suficiente. O critério de retorno usa uma série de sucessos para reduzir readmissões precoces.', {
        texto: 'A retirada depende de uma sequência mínima de {1}, e a readmissão exige uma sequência mínima de {2}.',
        respostas: ['falhas', 'sucessos'], banco: ['falhas', 'sucessos', 'sessões encerradas', 'novos endereços'],
        porque: ['Falhas consecutivas sustentam a retirada do alvo.', 'Sucessos consecutivos sustentam a confirmação de recuperação.']
      }),
    q(94, 'lacunas', 'casos', 'afinidade', 'separar-localidade-de-durabilidade', entrevista,
      'Um editor de documentos quer manter boa localidade do cache de renderização e preservar o último salvamento confirmado quando o destino muda. Complete a decisão.',
      'A política de destino pode explorar a afinidade para usar um cache já quente. A confirmação exige uma gravação durável acessível a outras instâncias para que a troca não descarte o documento.', {
        texto: 'Use {1} para aumentar a chance de reaproveitar o cache do renderizador e grave a versão confirmada em {2}.',
        respostas: ['afinidade de destino', 'armazenamento persistente compartilhado'],
        banco: ['afinidade de destino', 'rodízio sem memória', 'armazenamento persistente compartilhado', 'memória exclusiva do renderizador'],
        porque: ['A mesma chave tende a reencontrar o cache local.', 'Outra instância precisa conseguir acessar a versão salva.']
      }),
    q(95, 'numerica', 'aprofundamento', 'capacidade', 'frota-minima-com-aprovacao-por-zona', curso,
      'Três zonas iguais precisam atender 4.200 req/s após a perda de uma zona. Cada instância entrega 300 req/s no teste e a política admite 70% disso inclusive durante a falha. Quantas instâncias ao todo devem ficar pré-alocadas?',
      'Cada instância contribui com 210 req/s e duas zonas precisam receber todo o tráfego. Dez instâncias por zona atendem a essa meta, totalizando 30 nas três zonas.', {
        resposta: 30, unidade: 'instâncias', tolerancia: 0,
        passos: [passo('Calcular a capacidade permitida por instância', 'multiplicacao', [300, 0.7]),
          passo('Dividir a demanda pelas duas zonas restantes', 'divisao', [4200, 2]),
          passo('Dividir a demanda da zona pela capacidade da instância', 'divisao', [{ etapa: 2 }, { etapa: 1 }]),
          passo('Contar a frota inicial nas três zonas', 'multiplicacao', [{ etapa: 3 }, 3])]
      }),
    q(96, 'numerica', 'caso', 'algoritmos', 'peso-capacidade-sobreviva-perda-pool', banrisul,
      'O rodízio ponderado usa A com peso 5, B com peso 3 e C com peso 2. A é excluído. Com 250 novos pedidos em ciclos completos e teto individual de 120 pedidos por janela, quantos pedidos atribuídos a B excedem seu teto?',
      'Após excluir A, os pesos elegíveis somam cinco e B recebe três quintos dos pedidos. Dos 150 atribuídos a B, trinta ficam acima de seu teto.', {
        resposta: 30, unidade: 'pedidos', tolerancia: 0,
        passos: [passo('Somar os pesos elegíveis', 'soma', [3, 2]),
          passo('Obter a fração destinada a B', 'divisao', [3, { etapa: 1 }]),
          passo('Calcular pedidos atribuídos a B', 'multiplicacao', [250, { etapa: 2 }]),
          passo('Descontar o teto de B', 'subtracao', [{ etapa: 3 }, 120])]
      }),
    q(97, 'numerica', 'casos', 'elasticidade', 'janela-reserva-para-preparar-lotes', curso,
      'Uma instância de análise leva 150 segundos para iniciar. Depois disso, aquece 3.600 entradas consultando a origem, que oferece 240 consultas/s e usa 120 delas com produção. Quatro instâncias iniciam em paralelo, e o aquecimento divide a sobra igualmente. Quantos segundos passam até todas ficarem prontas?',
      'Cada instância recebe 30 consultas por segundo e termina o aquecimento em 120 segundos. Como o aquecimento só começa após a inicialização paralela, o total é 270 segundos.', {
        resposta: 270, unidade: 's', tolerancia: 0,
        passos: [passo('Calcular as consultas livres por segundo', 'subtracao', [240, 120]),
          passo('Dividir a sobra entre as quatro instâncias', 'divisao', [{ etapa: 1 }, 4]),
          passo('Calcular a duração do aquecimento paralelo', 'divisao', [3600, { etapa: 2 }]),
          passo('Somar o tempo de inicialização', 'soma', [150, { etapa: 3 }])]
      }),
    q(98, 'curta', 'aprofundamento', 'algoritmos', 'nome-arbitragem-por-duas-amostras', entrevista,
      'O proxy tem 20 mil destinos e uma visão local de ocupação. Para limitar o custo da escolha, sorteia dois alvos elegíveis por requisição e avalia só a ocupação dos dois. Qual algoritmo resolve essa seleção?',
      'O sorteio de dois candidatos limita quantos estados o proxy consulta por decisão. Escolher o menos ocupado da dupla reduz a chance de atribuir trabalho a um destino congestionado.', {
        aceitas: ['power of two choices', 'poder das duas escolhas', 'p2c']
      }),
    q(99, 'curta', 'casos', 'saude', 'nome-do-limiar-assimetrico-de-admissao', sebrae,
      'A borda tira um alvo após duas falhas seguidas e só o devolve após cinco acertos seguidos. O objetivo é recuperar capacidade sem oscilar a cada resposta da sonda. Como se chama a propriedade dessa política de transição dependente do estado?',
      'A política aplica limiares diferentes para sair e entrar no conjunto saudável. Essa diferença, dependente do estado atual, reduz a oscilação na fronteira da mudança.', {
        aceitas: ['histerese', 'histerese na verificação de saúde', 'health check com histerese']
      }),
    q(100, 'curta', 'caso', 'drenagem', 'nome-da-rampa-em-destino-recem-pronto', entrevista,
      'Após um deploy, os destinos novos respondem à sonda, mas ainda enchem caches a cada pedido. O proxy deve elevar o peso durante alguns minutos até igualá-lo ao dos destinos antigos. Qual recurso aplica essa política?',
      'A entrada gradual limita a carga que chega a um destino recém-admitido. Seu peso cresce conforme a janela configurada, permitindo que o destino se aqueça antes de receber a fração normal.', {
        aceitas: ['slow start', 'início gradual', 'aquecimento gradual', 'partida lenta']
      })
  ];
});
