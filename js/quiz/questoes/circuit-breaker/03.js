/* Banco de circuit-breaker, parte 03. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("circuit-breaker", "03.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "circuit-breaker-q51", modulo: "circuit-breaker", tipo: "cenario", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-controle-fronteira", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Onde colocar o disjuntor que deve evitar novos acessos de um portal à API de mapas?",
    explicacao: "O portal pode recusar antes de abrir uma conexão. A proteção fica no caminho chamador que acessa os mapas.",
    alternativas: ["No banco de ruas","Na API remota depois de processar","No chamador da API de mapas","No navegador que apresenta o desenho"],
    correta: 2,
    porque: ["O banco fica depois da chamada.","O processamento remoto já começou.","O chamador pode evitar o envio.","O navegador não controla esse enlace."]
  },
  {
    id: "circuit-breaker-q52", modulo: "circuit-breaker", tipo: "cenario", secao: "situacao-ideal",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-capa-padrao", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "O catálogo aceita uma capa padrão quando o gerador de fotos está fora. Qual resposta preserva a navegação?",
    explicacao: "A capa padrão mantém a navegação disponível. A foto gerada volta após a recuperação.",
    alternativas: ["Usar a capa padrão prevista","Confirmar o processamento da foto ausente","Manter a página esperando a recuperação","Ocultar os produtos cadastrados"],
    correta: 0,
    porque: ["O substituto cumpre o contrato.","A aprovação seria falsa.","A espera impede a navegação.","Os produtos ainda podem ser apresentados."]
  },
  {
    id: "circuit-breaker-q53", modulo: "circuit-breaker", tipo: "cenario", secao: "exemplos",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-semaforo-parceiro", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Qual mecanismo do padrão bulkhead limita chamadas simultâneas a um único parceiro?",
    explicacao: "Um semáforo dedicado fornece permissões para aquele destino. Os outros destinos podem usar suas próprias permissões.",
    alternativas: ["Uma versão de configuração","Um cache de DNS","Uma fila global ilimitada","Um semáforo dedicado ao parceiro"],
    correta: 3,
    porque: ["Versões não controlam simultaneidade.","DNS resolve endereços.","A fila global não separa destinos.","Permissões dedicadas isolam a concorrência."]
  },
  {
    id: "circuit-breaker-q54", modulo: "circuit-breaker", tipo: "cenario", secao: "caso",
    tema: "circuit-breaker-saturacao", grupo: "circuit-breaker-anexos-texto", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Uma rota bloqueante espera anexos. Uma rota de texto tem trabalhadores próprios e nenhuma dependência dos anexos. Qual teste verifica a proteção?",
    explicacao: "A saturação dos anexos exercita o isolamento. A estabilidade de sucesso e latência do texto mostra se a falha ficou confinada.",
    alternativas: ["Medir tamanho dos anexos durante a pane","Saturar anexos e medir latência e sucesso do texto","Trocar o gerador antes de testar","Medir somente a latência média geral"],
    correta: 1,
    porque: ["O tamanho não mede a rota de texto.","A medição mostra se o texto foi afetado.","A troca remove a falha que deve ser testada.","A média mistura serviços diferentes."]
  },
  {
    id: "circuit-breaker-q55", modulo: "circuit-breaker", tipo: "cenario", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-ciclo-nova-espera", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "A primeira sonda falha e o disjuntor reabre. A regra recalcula a espera a cada abertura. Quando um novo teste pode começar?",
    explicacao: "A falha inicia outro intervalo aberto. A próxima sonda depende de acabar a nova espera e obter permissão.",
    alternativas: ["Ao receber qualquer pedido novo","No instante da falha","No horário da primeira sonda","Ao terminar a espera contada da reabertura"],
    correta: 3,
    porque: ["Pedidos novos não mudam a regra.","A abertura ainda exige espera.","O ciclo anterior terminou.","A reabertura define o novo marco."]
  },
  {
    id: "circuit-breaker-q56", modulo: "circuit-breaker", tipo: "cenario", secao: "contras",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-janela-ociosidade", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "A janela de saúde contém apenas resultados dos últimos 30 segundos. Depois de 45 segundos sem respostas, o próximo resultado pode ser somado aos anteriores?",
    explicacao: "A janela expira eventos antigos pelo relógio. O novo resultado só se soma a eventos que ainda pertencem ao intervalo.",
    alternativas: ["Os resultados antigos expiraram","Tudo permanece até um sucesso","A janela ainda não começou","A janela usa número fixo de resultados"],
    correta: 0,
    porque: ["A ociosidade supera a janela.","Um sucesso não controla o relógio.","O recorte avança com o tempo.","Esse recorte foi definido por duração."]
  },
  {
    id: "circuit-breaker-q57", modulo: "circuit-breaker", tipo: "cenario", secao: "trade-off",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-cancelamento-bilhete", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "O cancelamento do bilhete sofreu timeout. O provedor persiste o resultado por chave e devolve esse resultado em chamadas iguais. Qual estratégia de retomada evita um segundo cancelamento?",
    explicacao: "O timeout não determina se houve efeito remoto. Reconciliar com a chave inicial mantém a operação original como objeto da verificação.",
    alternativas: ["Criar uma chave a cada tentativa","Cancelar um bilhete semelhante","Registrar pendência e verificar a chave original","Marcar cancelado quando atingir o prazo"],
    correta: 2,
    porque: ["Chaves novas representam novas ações.","Outro bilhete não prova esta situação.","A identidade da operação é preservada.","O prazo mede espera."]
  },
  {
    id: "circuit-breaker-q58", modulo: "circuit-breaker", tipo: "varias", secao: "pros",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-progresso-sonda", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Uma política só fecha após três sondas positivas. Quais registros distinguem progresso parcial de recuperação concluída?",
    explicacao: "A contagem revela se o critério foi atingido. O evento da transição confirma quando o circuito fechou.",
    alternativas: ["Contagem de sondas positivas","Quantidade de páginas do portal","Evento de transição para fechado","Tamanho da configuração"],
    corretas: [0,2],
    porque: ["A quantidade mede progresso.","A interface não comprova estado.","O evento revela o retorno ao fechado.","O tamanho não registra resultados."]
  },
  {
    id: "circuit-breaker-q59", modulo: "circuit-breaker", tipo: "varias", secao: "erros",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-reentrega-cadastro", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um consumidor reinicia após atualizar o cadastro, mas antes de confirmar o evento. Que medidas evitam aplicar a mudança duas vezes na reentrega?",
    explicacao: "A reentrega ocorre se a confirmação se perde. Guardar a identidade junto do efeito permite reconhecer eventos já aplicados.",
    alternativas: ["Preservar o ID da mensagem na reentrega","Gravar ID e alteração na mesma transação","Gerar ID novo ao recomeçar","Confirmar a fila antes de gravar o cadastro"],
    corretas: [0,1],
    porque: ["A identidade liga as entregas.","A atomicidade cobre a perda da confirmação.","ID novo esconde a repetição.","A confirmação antecipada pode perder a atualização."]
  },
  {
    id: "circuit-breaker-q60", modulo: "circuit-breaker", tipo: "varias", secao: "casos",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-fallback-indice-busca", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Uma busca mantém HTTP 200 servindo um índice antigo. Que sinais revelam volume remoto, frescor e mudanças na admissão?",
    explicacao: "O HTTP 200 mostra apenas o resultado externo. Idade do dado, taxa de envio e transições medem efeitos diferentes.",
    alternativas: ["Envios ao índice principal","Tamanho do HTML","Idade do índice servido","Eventos do disjuntor","Número de volumes no host"],
    corretas: [0,2,3],
    porque: ["A taxa mede o uso da origem.","O HTML não revela a fonte.","A idade mede frescor.","As transições medem a admissão.","Volumes de disco não medem saúde."]
  },
  {
    id: "circuit-breaker-q61", modulo: "circuit-breaker", tipo: "varias", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-duas-zonas-sem-enlace", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Duas zonas podem ficar isoladas entre si. O operador quer garantir no máximo duas sondas somadas. Que duas divisões do orçamento atendem por construção?",
    explicacao: "A divisão estática delimita o máximo de cada zona. Independência com duas permissões em cada lado poderia admitir quatro sondas.",
    alternativas: ["Duas em cada zona","Uma por zona","Dobrar permissões quando cair o enlace","Duas somente na zona escolhida antecipadamente"],
    corretas: [1,3],
    porque: ["As zonas poderiam somar quatro.","A soma fica limitada a duas.","Dobrar piora o excesso.","A exclusividade limita a soma."]
  },
  {
    id: "circuit-breaker-q62", modulo: "circuit-breaker", tipo: "varias", secao: "contras",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-cpu-orfa", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um produtor deixa de esperar saídas lentas no timeout, mas as tarefas seguem consumindo CPU remota. Quais mudanças atacam diretamente o trabalho órfão?",
    explicacao: "Sair da espera não encerra a execução remota. Propagar o cancelamento e observá-lo no servidor interrompe trabalho sem consumidor.",
    alternativas: ["Propagar cancelamento ao fechar o pedido","Aumentar conexões do cliente","Registrar só o HTTP devolvido","Fazer o trabalhador verificar o prazo em pontos seguros"],
    corretas: [0,3],
    porque: ["A indicação chega a quem usa CPU.","Mais conexões não encerram tarefas.","O código local não interrompe processamento.","A verificação permite cooperar com o limite."]
  },
  {
    id: "circuit-breaker-q63", modulo: "circuit-breaker", tipo: "vf", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-ordem-recusa-e-chamada", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "No estado aberto, o disjuntor convencional faz a chamada remota normal antes de decidir se recusa.",
    explicacao: "A decisão de admissão acontece antes do envio. Durante a abertura, chamadas normais são recusadas localmente.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 1,
    porque: ["Essa ordem ainda gastaria uma chamada.","A recusa antecede a chamada remota."]
  },
  {
    id: "circuit-breaker-q64", modulo: "circuit-breaker", tipo: "ordenar", secao: "casos",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-reconciliar-importacao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um importador só avança sua próxima linha após reconciliar uma escrita que sofreu timeout. O provedor recupera o resultado pela chave gravada na primeira tentativa. Ordene a retomada.",
    explicacao: "A chave registrada liga a retomada à escrita original. O cursor só deve avançar quando o resultado estiver gravado de modo durável.",
    itens: ["Ler a chave da linha","Consultar o resultado com a chave","Persistir a situação confirmada","Avançar o cursor"],
    porque: ["A leitura recupera a identidade.","A consulta acha o resultado correto.","A gravação sobrevive a nova queda.","O avanço vem após a confirmação."]
  },
  {
    id: "circuit-breaker-q65", modulo: "circuit-breaker", tipo: "ordenar", secao: "exemplos",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-reproduzir-transicao-registrada", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Para reproduzir uma transição precoce, o teste usa tempo virtual e precisa observar todos os eventos. Ordene a preparação e a comparação.",
    explicacao: "Um relógio controlado elimina a dependência da velocidade da máquina. Assinar antes da injeção captura a primeira abertura.",
    itens: ["Instalar relógio virtual","Assinar os eventos","Injetar falhas e avançar o relógio","Comparar a sequência coletada"],
    porque: ["A política usa a base de tempo.","A assinatura captura o primeiro evento.","As ações exercitam as transições.","A sequência é o resultado sob teste."]
  },
  {
    id: "circuit-breaker-q66", modulo: "circuit-breaker", tipo: "ordenar", secao: "erros",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-trocar-copia-local", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma busca prepara um índice local alternativo. A candidata só pode atender após inspeção e a versão antiga precisa ficar disponível para reverter. Ordene a ativação.",
    explicacao: "A versão candidata pode ser inspecionada antes da exposição. Manter a referência antiga permite voltar ao estado conhecido.",
    itens: ["Preservar o ponteiro anterior","Preparar a cópia candidata fora da rota ativa","Validar integridade e idade da candidata","Trocar o ponteiro ativo"],
    porque: ["A referência antiga permite reversão.","A preparação evita entrega parcial.","A inspeção impede ativação indevida.","A troca inicia a operação da cópia."]
  },
  {
    id: "circuit-breaker-q67", modulo: "circuit-breaker", tipo: "associar", secao: "exemplos",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-medidas-tres-efeitos", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Associe os efeitos de um incidente de tradução às medidas que capturam cada um. A taxa pública inclui fallback.",
    explicacao: "Uma resposta pode ser bem-sucedida por caminho alternativo. Medir fila, recusa e fallback separadamente identifica a diferença.",
    pares: [{"de":"Fila cresce","para":"Tempo da entrada na fila até a permissão"},{"de":"Abertura bloqueia saídas","para":"Quantidade de recusas locais em aberto"},{"de":"Fallback ganha usuários","para":"Fração de respostas com cópia local"}],
    distratores: ["Tamanho da tabela de idiomas"],
    porque: ["O intervalo mede espera de admissão.","O contador confirma recusa prévia à rede.","A fração revela degradação visível."]
  },
  {
    id: "circuit-breaker-q68", modulo: "circuit-breaker", tipo: "associar", secao: "caso",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-medir-fases-distintas", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Associe cada objetivo à medição em uma API que passa por fila, conexão e processamento remoto.",
    explicacao: "O cronômetro global detecta lentidão sem explicar sua causa. Instrumentar os limites de cada fase localiza onde o prazo foi gasto.",
    pares: [{"de":"Achar espera de vaga","para":"Medir da fila até a permissão"},{"de":"Achar demora em abrir rede","para":"Medir o estabelecimento da conexão"},{"de":"Achar espera de serviço remoto","para":"Medir entrada e saída no servidor"}],
    distratores: ["Medir idade do binário cliente"],
    porque: ["A permissão encerra a primeira fase.","O estabelecimento encerra a fase de conexão.","O par de tempos separa processamento e rede."]
  },
  {
    id: "circuit-breaker-q69", modulo: "circuit-breaker", tipo: "lacunas", secao: "trade-off",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-vaga-versus-saude", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Complete a política que limita relatórios concorrentes em operação normal e suspende chamadas após falhas persistentes da dependência.",
    explicacao: "A primeira decisão controla vagas. A segunda usa a saúde observada para interromper chamadas.",
    texto: "Para limitar o pool, use {1}. Para suspender chamadas pela saúde da dependência, use {2}.",
    respostas: ["bulkhead","circuit breaker"],
    banco: ["bulkhead","circuit breaker","compressão","sharding"],
    porque: ["A primeira técnica restringe recurso por caminho.","A segunda altera a admissão por estado."]
  },
  {
    id: "circuit-breaker-q70", modulo: "circuit-breaker", tipo: "lacunas", secao: "aprofundamento",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-prazo-e-vaga", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Complete uma política em que a retomada depende de espera e concorrência limitada. Quando uma sonda termina, a vaga volta conforme a política do ciclo.",
    explicacao: "A espera evita retomar pressão imediatamente. A permissão limita o volume de chamadas de teste.",
    texto: "O teste exige vencer o {1} e obter uma {2}.",
    respostas: ["período aberto","vaga de sonda"],
    banco: ["período aberto","vaga de sonda","tempo de cópia","vaga de relatório"],
    porque: ["A abertura governa o intervalo antes de sondar.","A vaga controla a concorrência da recuperação."]
  },
  {
    id: "circuit-breaker-q71", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-amplificacao", grupo: "circuit-breaker-dois-leitores-politicas", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Em uma janela, entram 120 pedidos de A e 80 de B. Só B repete falhas uma vez. Um quarto dos primeiros pedidos de B falha. Quantas chamadas remotas saem ao todo?",
    explicacao: "As rotas somam 200 chamadas iniciais. A política de B acrescenta 20 chamadas ao total.",
    resposta: 220,
    unidade: "chamadas",
    tolerancia: 0,
    passos: [{"rotulo":"Somar chamadas iniciais","operacao":"soma","operandos":[120,80]},{"rotulo":"Calcular retries de B","operacao":"multiplicacao","operandos":[80,0.25]},{"rotulo":"Somar tentativas","operacao":"soma","operandos":[{"etapa":1},{"etapa":2}]}]
  },
  {
    id: "circuit-breaker-q72", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-saturacao", grupo: "circuit-breaker-threads-reserva", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um exportador recebe 240 chamadas por segundo em regime estável e usa uma thread por chamada durante 250 ms. Outras rotas exigem 35 threads de reserva. Qual capacidade mínima sem margem extra?",
    explicacao: "A espera de um quarto de segundo ocupa 60 threads. A reserva eleva o total a 95 threads.",
    resposta: 95,
    unidade: "threads",
    tolerancia: 0,
    passos: [{"rotulo":"Converter ms para segundos","operacao":"divisao","operandos":[250,1000]},{"rotulo":"Calcular ocupação","operacao":"multiplicacao","operandos":[240,{"etapa":1}]},{"rotulo":"Somar reserva","operacao":"soma","operandos":[{"etapa":2},35]}]
  },
  {
    id: "circuit-breaker-q73", modulo: "circuit-breaker", tipo: "curta", secao: "casos",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-nome-do-efeito-unico", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "O financeiro reconhece a mesma chave de transferência nas reentregas e impede efeitos adicionais. Qual propriedade permite repetir o comando mantendo o mesmo efeito?",
    explicacao: "A mesma chave identifica entregas de uma operação lógica. A propriedade garante que a repetição preserve o efeito original.",
    aceitas: ["idempotência","operação idempotente"]
  },
  {
    id: "circuit-breaker-q74", modulo: "circuit-breaker", tipo: "curta", secao: "trade-off",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-latencia-um-por-cento", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um painel procura a latência que deixa cerca de 1% das observações acima desse valor. Como se chama esse ponto de corte da distribuição?",
    explicacao: "O percentil noventa e nove representa esse limite. Ele revela a cauda que a média pode ocultar.",
    aceitas: ["p99","percentil 99","percentil noventa e nove"]
  },
  {
    id: "circuit-breaker-q75", modulo: "circuit-breaker", tipo: "curta", secao: "contras",
    tema: "circuit-breaker-backoff", grupo: "circuit-breaker-dispersao-reconexao", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Leitores de um feed usam o mesmo backoff e se reconectam no mesmo instante. Que componente introduz variação aleatória nos intervalos sem fila central?",
    explicacao: "Uma parcela aleatória separa chamadas que compartilhavam o cronograma. A dispersão reduz os picos de carga simultânea.",
    aceitas: ["jitter","aleatoriedade do intervalo"]
  }
]);
