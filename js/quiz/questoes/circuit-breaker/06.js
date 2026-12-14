/* Banco de circuit-breaker, parte 06. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("circuit-breaker", "06.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "circuit-breaker-q126", modulo: "circuit-breaker", tipo: "cenario", secao: "situacao-ideal",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-contato-sem-classificacao", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um diretório continua disponível quando o classificador de relevância falha. O contrato permite listar contatos em ordem alfabética. Qual caminho oferece essa degradação?",
    explicacao: "A ordem alfabética usa dados ainda disponíveis. A classificação pode ser retomada quando o classificador voltar.",
    alternativas: ["Bloquear a lista de contatos","Exibir a ordem alfabética sem prometer relevância","Indicar que a relevância foi recalculada","Buscar de novo sem limite até classificar"],
    correta: 1,
    porque: ["A lista permanece disponível.","O substituto respeita o contrato.","O cálculo não foi executado.","As tentativas extras pressionam a dependência."]
  },
  {
    id: "circuit-breaker-q127", modulo: "circuit-breaker", tipo: "cenario", secao: "o-que-e",
    tema: "circuit-breaker-timeout", grupo: "circuit-breaker-conceito-de-limite-espera", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Num cliente HTTP, qual configuração estabelece um teto para aguardar a resposta de uma tentativa específica?",
    explicacao: "O timeout limita a espera daquela tentativa. Outros limites podem controlar o prazo da operação inteira ou a taxa de chamadas.",
    alternativas: ["Tamanho máximo de resultados","Compressão de resposta","Consistência de leitura","Timeout da tentativa"],
    correta: 3,
    porque: ["Resultados limitam volume de dados.","Compressão altera bytes.","Consistência trata da versão lida.","Timeout governa o tempo de espera."]
  },
  {
    id: "circuit-breaker-q128", modulo: "circuit-breaker", tipo: "cenario", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-vaga-apos-espera-cumprida", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "O cronômetro do estado aberto termina às 14h02. Às 14h01 chega uma leitura com uma vaga potencial de sonda. Qual decisão corresponde a uma política que exige ambas as condições para testar?",
    explicacao: "Uma vaga disponível não substitui o tempo de isolamento. A tentativa só é elegível quando termina a espera e ainda existe uma vaga.",
    alternativas: ["Liberar toda a rota porque há uma vaga","Recusar agora, pois a espera ainda não venceu","Liberar a sonda e reiniciar o relógio com seu resultado","Fechar o circuito sem medição"],
    correta: 1,
    porque: ["A vaga vale para teste condicionado.","O limite temporal continua ativo.","Testar antecipadamente viola a regra.","Fechar exige observação."]
  },
  {
    id: "circuit-breaker-q129", modulo: "circuit-breaker", tipo: "cenario", secao: "caso",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-comparar-taxas-same-minute", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Após abrir o circuito, os erros HTTP públicos caem quase a zero e os acessos ao provedor caem 80%. Qual leitura ainda precisa ser feita antes de afirmar que o provedor recuperou?",
    explicacao: "A melhora no contrato público pode vir apenas de bloqueio e fallback. É necessário observar uma amostra de chamadas que chegou ao provedor em condições representativas.",
    alternativas: ["Contar apenas HTTP 200 do fallback","Medir o tamanho da página do produto","Verificar resultados de sondas realmente encaminhadas","Calcular o total de recusas locais como sucessos remotos"],
    correta: 2,
    porque: ["Fallback não testa o provedor.","Tamanho não prova saúde.","Sondas precisam executar o caminho remoto.","Recusar localmente não produz resultado remoto."]
  },
  {
    id: "circuit-breaker-q130", modulo: "circuit-breaker", tipo: "cenario", secao: "contras",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-timeout-erro-e-retry-pedido", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Uma API devolve erro HTTP por parâmetro ausente e a mesma requisição é enviada quinze vezes. Qual correção remove as chamadas extras sem esconder a causa?",
    explicacao: "Parâmetro ausente é uma falha até corrigir a entrada. Tornar essa classe inelegível para retry corta as repetições e preserva a mensagem de validação.",
    alternativas: ["Classificar o erro de validação como definitivo","Aumentar a quantidade permitida de tentativas","Reduzir a quantidade de campos da mensagem de erro","Contabilizar o erro como sucesso no circuito"],
    correta: 0,
    porque: ["A ação corta retries sem alterar o significado.","Mais tentativas agravam o tráfego.","Alterar a apresentação não muda a regra de retry.","Sucesso seria uma classificação falsa."]
  },
  {
    id: "circuit-breaker-q131", modulo: "circuit-breaker", tipo: "cenario", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-prioridade-permissao-docentes", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma biblioteca digital deseja garantir filas distintas para abertura de livros e exportação. Qual política cumpre a garantia sem presumir que exportações serão sempre rápidas?",
    explicacao: "Uma cota delimitada por classe protege a capacidade da rota interativa. Com fila ou pool único sem reserva, exportações lentas podem ocupar todas as vagas.",
    alternativas: ["Aumentar apenas o tamanho máximo de livros","Registrar exportações sob a mesma etiqueta","Entrar pela mesma fila ilimitada","Separar vagas e filas por classe de trabalho"],
    correta: 3,
    porque: ["O tamanho de arquivos não reserva capacidade.","Etiquetas ajudam medir, sem garantir reserva.","A fila comum permite saturação cruzada.","A divisão protege rotas interativas."]
  },
  {
    id: "circuit-breaker-q132", modulo: "circuit-breaker", tipo: "cenario", secao: "trade-off",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-escopo-da-chave-tenant", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um provedor guarda o resultado de pedidos por ID. Clientes de duas organizações mandam o mesmo ID ao mesmo tempo. Qual chave impede que a repetição de uma organização seja confundida com a primeira operação da outra?",
    explicacao: "A identidade precisa incluir o domínio de unicidade. Combinar o identificador da organização e do pedido evita colidir operações de clientes distintos.",
    alternativas: ["Somente o ID numérico do pedido","Somente o número da última tentativa","Organização e ID do pedido","Instante da decisão de timeout"],
    correta: 2,
    porque: ["O ID se repete entre organizações.","O número da tentativa não identifica a ação.","O par define uma identidade lógica por organização.","O relógio não representa a posse do pedido."]
  },
  {
    id: "circuit-breaker-q133", modulo: "circuit-breaker", tipo: "varias", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-configuracao-versus-retorno", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Quais eventos são próprios de uma decisão de reabertura de um circuito após teste, sob política que tem espera nova e uma única sonda a cada ciclo?",
    explicacao: "Uma sonda negativa encerra o ciclo de recuperação. O novo intervalo protege a dependência de mais chamadas imediatamente após o resultado.",
    alternativas: ["Aceitar todas as chamadas da rota","Registrar a transição para aberto","Somar os relatórios atendidos por outro grupo","Iniciar nova contagem do período aberto"],
    corretas: [1,3],
    porque: ["A reabertura bloqueia a admissão normal.","A transição indica proteção novamente ativa.","Grupo diferente não decide este ciclo.","A espera recomputa a elegibilidade da próxima sonda."]
  },
  {
    id: "circuit-breaker-q134", modulo: "circuit-breaker", tipo: "varias", secao: "casos",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-fallback-proprio-limite", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Um extrato usa um fallback recalculado intensivamente sempre que a dependência cai. O CPU compartilhado sobe e a autenticação fica lenta. Que mudanças preservam o substituto sem saturar a operação principal?",
    explicacao: "Também é preciso limitar os recursos consumidos pela resposta degradada. Pré-calcular componentes e impor cota própria reduzem o custo imposto à autenticação.",
    alternativas: ["Pré-calcular a parte estável fora do caminho síncrono","Executar um recálculo para cada pedido sem limite","Dar ao fallback um limite separado de concorrência","Aumentar o timeout da autenticação"],
    corretas: [0,2],
    porque: ["O reaproveitamento elimina repetição custosa.","O recálculo agrava a pressão.","A cota limita consumo de CPU pelo caminho substituto.","Mais espera não reduz o trabalho."]
  },
  {
    id: "circuit-breaker-q135", modulo: "circuit-breaker", tipo: "varias", secao: "caso",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-progresso-stream-tempo-total", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um provedor envia um byte a cada 150 ms. Um timeout de inatividade de 200 ms nunca dispara, mas o contrato exige entregar tudo em até 800 ms. Quais ações garantem o contrato de tempo?",
    explicacao: "Progresso lento pode manter o temporizador de inatividade vivo indefinidamente. Um prazo total e o cancelamento desse limite obrigam a encerrar a operação vencida.",
    alternativas: ["Aumentar o timeout de inatividade","Aplicar deadline total de 800 ms ao pedido","Contar bytes recebidos como conclusão","Cancelar o stream quando vencer o deadline global"],
    corretas: [1,3],
    porque: ["O ajuste deixa o problema sem solução.","O total governa o limite visível ao cliente.","Transferência parcial não satisfaz o contrato.","Cancelar evita processamento fora da janela."]
  },
  {
    id: "circuit-breaker-q136", modulo: "circuit-breaker", tipo: "varias", secao: "exemplos",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-duracao-e-transicoes", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Dois circuitos registraram dez aberturas hoje. Um passou quase todo o dia aberto e recebe muito tráfego, e o outro abre por poucos segundos com poucos pedidos. Que medidas adicionais distinguem o impacto?",
    explicacao: "A contagem não informa duração nem volume afetado. Tempo aberto e pedidos recusados mostram dimensões complementares do incidente.",
    alternativas: ["Tempo acumulado no estado aberto","Quantidade de pedidos negados no circuito","Quantidade de linhas da configuração","Divisão das recusas pelo volume de pedidos da própria rota","Número de códigos fonte do cliente"],
    corretas: [0,1,3],
    porque: ["O tempo registra indisponibilidade operacional.","Pedidos recusados medem efeito em volume.","O tamanho não explica impacto.","A proporção contextualiza o tráfego.","A organização do código não mede incidente."]
  },
  {
    id: "circuit-breaker-q137", modulo: "circuit-breaker", tipo: "varias", secao: "contras",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-sintomas-sonda-limite", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Uma recuperação passa com uma sonda isolada, mas o provedor volta a falhar quando recebe dezenas de chamadas simultâneas. Quais ensaios ou ajustes ajudam a verificar capacidade sem voltar diretamente ao pico?",
    explicacao: "Uma observação isolada testa função e pouca carga. Medir a curva sob um aumento limitado ajuda a estimar se a dependência sustenta produção.",
    alternativas: ["Fechar abruptamente após cada sucesso isolado","Liberar grupos crescentes com teto e avaliar cada estágio","Medir latência e recusas em cada estágio","Descartar a métrica de concorrência do teste"],
    corretas: [1,2],
    porque: ["A liberação total repete a saturação.","A rampa contém os efeitos durante a medição.","Os sinais indicam degradação antes do pico.","Concorrência é a variável sob teste."]
  },
  {
    id: "circuit-breaker-q138", modulo: "circuit-breaker", tipo: "vf", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-periodo-aberto-sem-apagar-configuracao", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Abrir normalmente um circuito exige apagar sua configuração e recriá-la antes da recuperação.",
    explicacao: "A abertura altera o estado de execução conforme a política. Recuperar usa as mesmas regras de espera e sondas enquanto a configuração continua ativa.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 1,
    porque: ["Alterar estado não requer recriar configuração.","A política permanece disponível durante o bloqueio."]
  },
  {
    id: "circuit-breaker-q139", modulo: "circuit-breaker", tipo: "ordenar", secao: "erros",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-parar-duplicidade-de-caixas", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Dois mecanismos repetem a mesma chamada. A equipe descobre por traces qual camada gera a repetição e depois mantém só uma. Ordene o diagnóstico e a correção.",
    explicacao: "Identificar os filhos do pedido lógico revela multiplicação. Comparar traces após a mudança comprova a retirada da segunda camada.",
    itens: ["Correlacionar envios pelo ID lógico","Identificar a origem de cada chamada adicional","Desligar a repetição da camada redundante","Injetar a falha e confirmar uma única política ativa"],
    porque: ["A correlação define a população.","A origem separa responsabilidades.","A configuração remove a duplicidade.","O reteste comprova o efeito."]
  },
  {
    id: "circuit-breaker-q140", modulo: "circuit-breaker", tipo: "ordenar", secao: "trade-off",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-troca-fila-migracao-preserva-prioridade", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Uma API moverá relatórios para fila própria. Pedidos novos devem usar a nova fila somente após verificar sua cota, e a fila antiga precisa drenar trabalho antes de ser removida. Ordene a troca.",
    explicacao: "A fila nova precisa estar pronta antes do desvio. Drenar os pedidos antigos preserva o trabalho admitido antes da mudança.",
    itens: ["Criar a fila dedicada e aplicar sua cota","Verificar o limite de admissão em teste","Desviar novos relatórios para a nova fila","Drenar relatórios antigos antes de remover a rota anterior"],
    porque: ["A infraestrutura precisa existir.","O teste comprova que há isolamento.","A mudança separa os novos envios.","A drenagem protege trabalho já admitido."]
  },
  {
    id: "circuit-breaker-q141", modulo: "circuit-breaker", tipo: "ordenar", secao: "caso",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-verificar-retorno-com-paridade", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um serviço usa cópia local durante o incidente e quer voltar ao provedor quando ele passar na sonda, sem misturar respostas de versões incompatíveis. Ordene a comutação.",
    explicacao: "A sonda deve validar o formato consumido pelo chamador. Comparar versões antes de expor o novo caminho reduz incoerências durante a troca.",
    itens: ["Registrar a versão usada no fallback","Executar uma sonda representativa no provedor","Conferir compatibilidade da versão retornada","Restaurar o caminho principal se as verificações passarem"],
    porque: ["Conhecer a versão inicial permite a comparação.","A chamada prova o caminho real.","A verificação impede servir formato incoerente.","A retomada depende do resultado."]
  },
  {
    id: "circuit-breaker-q142", modulo: "circuit-breaker", tipo: "associar", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-recursos-nao-equivalentes", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Associe cada forma de isolamento ao recurso que ela controla diretamente. O serviço armazena mensagens e processa chamadas externas.",
    explicacao: "Separar apenas um recurso pode deixar outro ponto comum exposto. Identificar o recurso explícito permite combinar controles em vez de confundi-los.",
    pares: [{"de":"Pool dedicado","para":"Vagas de execução"},{"de":"Cota na fila","para":"Pedidos pendentes no buffer"},{"de":"Limite por processo","para":"Consumo de memória daquele processo"}],
    distratores: ["Frescor do feed"],
    porque: ["O pool controla trabalhadores disponíveis.","A cota restringe espera acumulada.","O sistema pode limitar memória por processo."]
  },
  {
    id: "circuit-breaker-q143", modulo: "circuit-breaker", tipo: "associar", secao: "casos",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-sementes-recriacao-de-falhas", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Associe cada requisito de um teste de resiliência à preparação que oferece a evidência desejada. A implementação usa tempo e aleatoriedade.",
    explicacao: "Controlar entradas torna o experimento reproduzível. Transportar essa intenção à instrumentação permite distinguir atraso, configuração e aleatoriedade.",
    pares: [{"de":"Repetir a mesma sequência de jitter","para":"Fixar a semente do gerador"},{"de":"Forçar expiração sem esperar de verdade","para":"Avançar o relógio virtual"},{"de":"Observar por que houve recusa","para":"Registrar o estado que motivou a decisão"}],
    distratores: ["Aumentar a latência da interface"],
    porque: ["A semente reproduz os sorteios.","O relógio prova a transição temporal.","O estado explica a admissão bloqueada."]
  },
  {
    id: "circuit-breaker-q144", modulo: "circuit-breaker", tipo: "associar", secao: "erros",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-classificar-erros-em-agendamento", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Associe cada retorno à política de repetição indicada, considerando orçamento disponível e respeito ao prazo. O provedor fornece chaves para mutações incertas.",
    explicacao: "As respostas distinguem erro permanente, adiamento explícito e resultado incerto. O retry só é apropriado depois de enquadrar a operação e as condições do prazo.",
    pares: [{"de":"Parâmetro inexistente","para":"Exigir correção da entrada"},{"de":"Limite temporário com espera sugerida","para":"Respeitar a espera se o prazo permitir"},{"de":"Timeout após envio de mutação","para":"Consultar ou repetir com a mesma chave"}],
    distratores: ["Alocar outra conta para cada incidente"],
    porque: ["Entradas inválidas precisam ser corrigidas.","A orientação do provedor distribui pressão.","A chave conserva identidade em situação incerta."]
  },
  {
    id: "circuit-breaker-q145", modulo: "circuit-breaker", tipo: "lacunas", secao: "aprofundamento",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-salto-limite-e-criterio", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Complete a configuração de uma proteção que mede chamadas lentas separadamente de erros explícitos. Uma resposta correta ainda pode ser lenta.",
    explicacao: "Para avaliar lentidão é preciso fixar um tempo por pedido. O efeito coletivo é medido pela proporção de chamadas que ultrapassam esse tempo.",
    texto: "Configure a {1} de cada chamada lenta e a {2} que pode disparar proteção.",
    respostas: ["duração de referência","taxa de chamadas lentas"],
    banco: ["duração de referência","taxa de chamadas lentas","idade da chave","taxa de downloads"],
    porque: ["O tempo define a classe lenta.","A taxa indica incidência na amostra."]
  },
  {
    id: "circuit-breaker-q146", modulo: "circuit-breaker", tipo: "lacunas", secao: "casos",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-saldo-para-preparacao-e-retorno", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma operação reparte seu prazo entre consulta e montagem da resposta. Complete a regra que protege a fase final mesmo se a consulta atrasar.",
    explicacao: "O prazo global indica o total disponível. A reserva precisa ser descontada antes de gastar o saldo com uma dependência.",
    texto: "A consulta recebe o {1} descontada a {2} necessária para montar a resposta.",
    respostas: ["tempo restante","reserva final"],
    banco: ["tempo restante","reserva final","cache antigo","idade do processo"],
    porque: ["O saldo deriva do prazo da operação.","A montagem ainda precisará de tempo."]
  },
  {
    id: "circuit-breaker-q147", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-erros-para-taxareabrir", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um circuito aberto retomará por sondas e reabre quando 40% ou mais dos resultados falharem. Há quatro falhas em nove resultados. A política ainda avalia ao fim de 15 resultados. Quantas outras falhas são necessárias para acionar a reabertura?",
    explicacao: "Ao fim de quinze resultados, o limiar exige seis falhas. Já há quatro, então serão necessárias duas adicionais.",
    resposta: 2,
    unidade: "falhas",
    tolerancia: 0,
    passos: [{"rotulo":"Calcular limiar final","operacao":"multiplicacao","operandos":[15,0.4]},{"rotulo":"Descontar falhas registradas","operacao":"subtracao","operandos":[{"etapa":1},4]}]
  },
  {
    id: "circuit-breaker-q148", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-saturacao", grupo: "circuit-breaker-vazao-com-ocupacao-tempo-medio", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um pool tem 96 trabalhadores elegíveis e precisa manter 12 vagas livres para picos. A espera média de cada chamada é 375 ms. Em regime estável, qual vazão atende a ocupação planejada, sem arredondamento intermediário?",
    explicacao: "Há 84 vagas que podem ficar ocupadas. A taxa obtida dividindo esse número por 0,375 segundo é 224 chamadas por segundo.",
    resposta: 224,
    unidade: "chamadas/s",
    tolerancia: 0,
    passos: [{"rotulo":"Separar reserva","operacao":"subtracao","operandos":[96,12]},{"rotulo":"Converter tempo em segundos","operacao":"divisao","operandos":[375,1000]},{"rotulo":"Calcular vazão","operacao":"divisao","operandos":[{"etapa":1},{"etapa":2}]}]
  },
  {
    id: "circuit-breaker-q149", modulo: "circuit-breaker", tipo: "curta", secao: "aprofundamento",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-nome-unificador-da-mesma-operacao", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Qual atributo persistente o cliente repete em novas entregas de um comando para que a dependência detecte que se trata da mesma operação lógica?",
    explicacao: "O atributo identifica a intenção do pedido através das tentativas. O provedor associa a chave ao resultado já produzido e evita repetir o efeito.",
    aceitas: ["chave de idempotência","idempotency key"]
  },
  {
    id: "circuit-breaker-q150", modulo: "circuit-breaker", tipo: "curta", secao: "trade-off",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-nome-uso-seguindo-alternativa", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Qual indicador relaciona quantas respostas vieram do caminho substituto com o total entregue ao usuário?",
    explicacao: "O indicador usa todas as respostas entregues como referência. Um valor alto revela degradação mesmo se a API continua retornando sucesso.",
    aceitas: ["taxa de fallback","proporção de respostas por fallback"]
  }
]);
