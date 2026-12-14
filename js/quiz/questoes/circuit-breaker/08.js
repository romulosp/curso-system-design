/* Banco de circuit-breaker, parte 08. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("circuit-breaker", "08.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "circuit-breaker-q176", modulo: "circuit-breaker", tipo: "cenario", secao: "o-que-e",
    tema: "circuit-breaker-backoff", grupo: "circuit-breaker-finalidade-do-atraso-progressivo", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Em um cliente de notificações, por que espaçar retries cada vez mais quando a dependência permanece indisponível?",
    explicacao: "A espera crescente reduz a frequência de novos envios em falhas persistentes. Isso dá mais oportunidade de a dependência recuperar capacidade.",
    alternativas: ["Para torná-los simultâneos","Para diminuir a pressão de novas tentativas","Para trocar o esquema do banco","Para dispensar prazos máximos"],
    correta: 1,
    porque: ["Simultaneidade aumentaria risco de pico.","O espaçamento reduz frequência de tentativas.","O esquema não muda.","A espera também precisa caber no prazo."]
  },
  {
    id: "circuit-breaker-q177", modulo: "circuit-breaker", tipo: "cenario", secao: "situacao-ideal",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-alternativa-sem-conexao-externa", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um aplicativo deve mostrar mensagem local de ajuda se o provedor de chat não responder. Qual opção continua disponível mesmo com as conexões ao provedor bloqueadas?",
    explicacao: "Conteúdo embarcado pode ser servido localmente sem abrir outra sessão de rede. Assim o substituto continua funcionando durante a mesma falha.",
    alternativas: ["Abrir novo chat no mesmo provedor","Aguardar um script remoto de ajuda no mesmo host","Solicitar mensagem ao chat por outro cliente que usa o mesmo host","Mostrar o texto de ajuda incluído no aplicativo"],
    correta: 3,
    porque: ["O chat principal está indisponível.","O script depende do mesmo host.","Trocar cliente não elimina essa dependência.","O texto local dispensa a conexão."]
  },
  {
    id: "circuit-breaker-q178", modulo: "circuit-breaker", tipo: "cenario", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-medidas-para-ciclo-de-uma-sonda", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "A configuração permite uma única sonda no ciclo. Ela devolveu o conteúdo esperado depois do limite de tempo configurado para sondas. A política conta resposta tardia como falha. Qual decisão segue a regra?",
    explicacao: "A sonda precisa passar no teste funcional e de tempo. O retorno tardio aciona a regra de falha mesmo quando o conteúdo está correto.",
    alternativas: ["Fechar porque o conteúdo era correto","Não avaliar o tempo de sondas","Reabrir e esperar novo ciclo","Liberar metade do tráfego sem medir"],
    correta: 2,
    porque: ["O prazo também faz parte do critério.","Tempo lento foi definido como falha.","A regra manda reabrir após falha da sonda.","A política não autoriza rampa após falha."]
  },
  {
    id: "circuit-breaker-q179", modulo: "circuit-breaker", tipo: "cenario", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-medir-cotas-de-solicitacoes", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "O catálogo possui pool próprio, mas aguarda um buffer de logs que também recebe tarefas de vídeo. Como verificar se esse buffer limita a eficácia do isolamento?",
    explicacao: "Um recurso comum pode bloquear caminhos com trabalhadores diferentes. Medir o atraso do catálogo ao saturar apenas o buffer revela dependência cruzada.",
    alternativas: ["Saturar logs de vídeo e acompanhar espera do catálogo","Desligar os logs e medir apenas o catálogo ocioso","Somar os tamanhos dos dois pools","Comparar a versão das bibliotecas sem executar teste"],
    correta: 0,
    porque: ["O estímulo afeta o recurso compartilhado.","O cenário sem logs remove a suspeita.","Somar pools não comprova o gargalo.","Versões não medem espera."]
  },
  {
    id: "circuit-breaker-q180", modulo: "circuit-breaker", tipo: "cenario", secao: "contras",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-clock-recebido-expirado", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Um trabalhador retira da fila um pedido às 9h03. O prazo gravado naquele pedido era 9h02 e a política manda cancelar itens vencidos. Qual decisão evita aumentar a ocupação a jusante?",
    explicacao: "O trabalho perdeu a janela de validade enquanto aguardava. Descartar antes do acesso remoto libera recurso para operações ainda úteis.",
    alternativas: ["Redefinir o prazo a cada retirada","Executar normalmente porque a fila já admitiu","Pedir uma sonda ao destino usando esse pedido","Marcar como expirado antes da chamada remota"],
    correta: 3,
    porque: ["O prazo original não se estende sozinho.","A admissão anterior não invalida o deadline.","Sonda não torna a ação vigente.","A recusa precoce evita trabalho tardio."]
  },
  {
    id: "circuit-breaker-q181", modulo: "circuit-breaker", tipo: "cenario", secao: "trade-off",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-identidade-entre-paises-para-auditoria", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um serviço faz retries só para consultas. Qual observação mostra que esse comportamento está ligado ao tipo de pedido, sem analisar dados sensíveis do usuário?",
    explicacao: "A etiqueta operacional pode separar consulta e mutação. Agrupar números de tentativa por tipo permite comprovar que só consultas geram acessos adicionais.",
    alternativas: ["Quantidade total de bytes da API","Distribuição do número de tentativas por classe de operação","Nome completo do usuário no trace","Versão da fonte usada no navegador"],
    correta: 1,
    porque: ["O total de bytes não distingue tipos.","A classe e a tentativa comprovam a política.","O dado pessoal é desnecessário.","A fonte gráfica é irrelevante."]
  },
  {
    id: "circuit-breaker-q182", modulo: "circuit-breaker", tipo: "cenario", secao: "casos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-politica-picos-quando-capacidade-nao-volta", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Após a pane, o serviço passa em sondas e suporta 20 req/s. A demanda ainda é 150 req/s e só há previsão de voltar à capacidade plena depois. Qual política entrega mais serviços sem provocar nova saturação?",
    explicacao: "O sucesso funcional não demonstra capacidade para o pico. Limitar a admissão ao volume recuperado e aplicar fallback ao excedente protege as consultas possíveis.",
    alternativas: ["Liberar todas as chamadas porque a sonda passou","Manter abertura total sem usar a capacidade conhecida","Admitir até a capacidade verificada, monitorar e degradar o excedente","Multiplicar retries do tráfego excedente"],
    correta: 2,
    porque: ["O pico excede o volume confirmado.","A política desperdiça a capacidade já medida.","A admissão compatível evita sobrecarregar a dependência.","Retries aumentam a pressão."]
  },
  {
    id: "circuit-breaker-q183", modulo: "circuit-breaker", tipo: "varias", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-desvio-entre-teste-e-auditoria", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um produto quer demonstrar que os pedidos comuns ainda são bloqueados durante o estado meio-aberto. Que evidências comprovariam a regra sob carga de teste?",
    explicacao: "A evidência precisa mostrar tanto acesso controlado quanto bloqueio fora dessa permissão. Logs do chamador e da dependência confirmam a origem do resultado.",
    alternativas: ["Contar sondas que chegaram ao provedor","Contar apenas o total de HTTP 200","Registrar recusas locais de pedidos sem permissão","Comparar tamanhos de respostas"],
    corretas: [0,2],
    porque: ["As sondas mostram admissão controlada.","O código sozinho não mostra o caminho.","A recusa comprova o bloqueio normal.","O tamanho não identifica admissão."]
  },
  {
    id: "circuit-breaker-q184", modulo: "circuit-breaker", tipo: "varias", secao: "trade-off",
    tema: "circuit-breaker-orcamento", grupo: "circuit-breaker-orcamento-cota-compartilhada-entre-rotas", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Duas rotas usam a mesma dependência e repassam retries usando uma cota global. Um fluxo de exportação consome todo o saldo. Quais controles preservam tentativas para operações interativas e ainda respeitam o teto global?",
    explicacao: "O teto controla a pressão somada. Reservas ou cotas por classe evitam que uma rota monopolize o espaço permitido.",
    alternativas: ["Separar uma parcela para fluxos interativos","Aplicar tetos explícitos por classe","Multiplicar o teto total sempre que exportar","Verificar a cota agregada ao admitir cada extra","Ignorar tráfego interativo na classificação"],
    corretas: [0,1,3],
    porque: ["A reserva protege uma classe concorrente.","Os tetos limitam o uso individual.","A ampliação elimina o teto contratado.","A verificação evita exceder a soma global.","A preservação da classe depende de identificá-la."]
  },
  {
    id: "circuit-breaker-q185", modulo: "circuit-breaker", tipo: "varias", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-verificar-ciclo-apos-atualizacao-limiar", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "A política mudou de uma para três sondas positivas. Quais características o teste precisa demonstrar para provar que a alteração realmente entrou em vigor?",
    explicacao: "É preciso verificar o momento anterior e posterior ao terceiro sucesso. Registrar a versão aplicada conecta o comportamento observado à configuração nova.",
    alternativas: ["Manter o estado sem fechamento após dois sucessos","Fechar já no primeiro sucesso","Fechar após o terceiro sucesso consecutivo se as demais condições forem atendidas","Registrar qual versão da política estava ativa","Usar somente mensagens locais de fallback como sondas"],
    corretas: [0,2,3],
    porque: ["O estado intermediário prova a exigência maior.","Fechar cedo reproduz a regra antiga.","O terceiro resultado satisfaz a condição nova.","A versão elimina ambiguidade de implantação.","Fallback não executa a operação remota."]
  },
  {
    id: "circuit-breaker-q186", modulo: "circuit-breaker", tipo: "varias", secao: "casos",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-frescor-janela-de-copias-por-uso", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um mesmo cache serve mapas turísticos e rotas de ambulância, com regras de frescor diferentes. Durante uma pane, quais controles impedem oferecer às duas rotas o mesmo dado velho por padrão?",
    explicacao: "A finalidade de cada rota determina a idade tolerável. O fallback precisa aplicar limites próprios e indicar indisponibilidade quando o dado não serve ao contrato.",
    alternativas: ["Usar um prazo genérico para todos os usuários","Avaliar a idade limite de acordo com o uso","Retirar a idade registrada das cópias","Retornar indisponibilidade quando não houver cópia adequada"],
    corretas: [1,3],
    porque: ["O prazo genérico ignora diferenças de risco.","O controle segue o contrato por rota.","A idade é necessária para medir frescor.","A ausência explícita preserva o significado do dado."]
  },
  {
    id: "circuit-breaker-q187", modulo: "circuit-breaker", tipo: "vf", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-aberto-nao-marca-erro-validacao", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "A recusa produzida por circuito aberto demonstra, por si só, que o provedor recebeu o pedido e o rejeitou por regra de negócio.",
    explicacao: "Circuito aberto pode impedir qualquer tentativa remota. Seu resultado registra uma decisão local, diferente da avaliação de negócio do provedor.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 1,
    porque: ["O provedor pode nem ter recebido o pedido.","O estado aberto permite recusa no chamador."]
  },
  {
    id: "circuit-breaker-q188", modulo: "circuit-breaker", tipo: "ordenar", secao: "caso",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-investigar-queda-de-erro-visivel", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Os erros públicos caíram após ativar o fallback, mas reclamações de dados antigos cresceram. Ordene a investigação para distinguir recuperação real de substituição silenciosa.",
    explicacao: "A evolução pública precisa ser segmentada pelo caminho de resposta. Medir a origem e auditar a idade mostra se a melhora escondeu degradação.",
    itens: ["Separar respostas normais e substitutas","Observar sucesso e latência das chamadas realmente enviadas à origem","Medir a idade das cópias usadas em respostas substitutas","Comparar os resultados com os limites prometidos por rota"],
    porque: ["A classificação separa os dois caminhos.","A visão remota dá evidência de recuperação.","A idade explica reclamações de frescor.","O contrato define quando a degradação é aceitável."]
  },
  {
    id: "circuit-breaker-q189", modulo: "circuit-breaker", tipo: "ordenar", secao: "erros",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-calibrar-sem-perder-ocorrencias", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um circuito abre demais em fluxo noturno, embora o destino esteja saudável na maior parte do tempo. A equipe ajustará a amostra por testes controlados. Ordene a calibração.",
    explicacao: "Medir o tráfego por intervalo revela se há amostra insuficiente. Ensaiar falha persistente e sucesso disperso evita resolver apenas o caso ruidoso.",
    itens: ["Reunir amostras noturnas de falha e sucesso","Escolher uma regra candidata de volume mínimo","Executar cenários de falha persistente e ruído isolado","Publicar a regra somente se cumprir as duas metas"],
    porque: ["As medidas descrevem volume e frequência reais.","O candidato responde à lacuna observada.","Os dois cenários testam falso positivo e resposta a pane.","A publicação depende do comportamento verificado."]
  },
  {
    id: "circuit-breaker-q190", modulo: "circuit-breaker", tipo: "associar", secao: "aprofundamento",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-quem-e-dono-da-recusa", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Associe cada evento à fronteira mais diretamente responsável. O cliente distingue fila local, proteção por saúde e limite imposto pelo provedor.",
    explicacao: "A resposta pode ser recusada antes ou depois de chegar ao destino. Registrar o ponto da decisão ajuda a identificar qual componente alterar.",
    pares: [{"de":"Vaga do pool indisponível","para":"Admissão local de recursos"},{"de":"Circuito aberto","para":"Proteção local por saúde"},{"de":"HTTP 429 emitido na origem","para":"Controle de volume no provedor"}],
    distratores: ["Validade de um relatório exportado"],
    porque: ["A falta de vaga ocorre no pool interno.","O estado do circuito decide antes de enviar.","A origem aplicou seu próprio limite."]
  },
  {
    id: "circuit-breaker-q191", modulo: "circuit-breaker", tipo: "associar", secao: "caso",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-medidas-para-ressalva-do-prazo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Associe cada informação à decisão que ela fundamenta no encaminhamento. A política exige reservar tempo para formatar a resposta final.",
    explicacao: "Resolver o prazo exige tempos distintos em pontos definidos. Conhecer a reserva evita gastar no acesso externo o que ainda será usado localmente.",
    pares: [{"de":"Tempo já consumido na entrada","para":"Calcular quanto resta do prazo global"},{"de":"Tempo mínimo de formatação","para":"Reservar saldo para a etapa final"},{"de":"Tempo mínimo do segundo provedor","para":"Decidir se o failover ainda cabe"}],
    distratores: ["Cor da mensagem ao usuário"],
    porque: ["O tempo decorrido reduz o saldo disponível.","A montagem ainda precisa de garantia temporal.","O custo mínimo do alternativo precisa caber antes de iniciar."]
  },
  {
    id: "circuit-breaker-q192", modulo: "circuit-breaker", tipo: "associar", secao: "exemplos",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-problema-versus-modo-degradado", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Associe cada situação ao modo adequado de resposta. O contrato não aceita declarar sucesso de mutação sem confirmação e permite conteúdo redundante quando assinalado.",
    explicacao: "Alternativas preservam a função quando a semântica tolera redução. Para mutação incerta, a saída deve expor pendência e permitir esclarecimento posterior.",
    pares: [{"de":"Portal de imagens aceita miniatura genérica","para":"Servir miniatura local identificada"},{"de":"Pagamento pode ter sido efetuado após timeout","para":"Informar pendência e reconciliar"},{"de":"Lista de pontos de acesso aceita dados com dez minutos","para":"Servir cópia dentro do limite de idade"}],
    distratores: ["Repetir toda mutação usando novo ID"],
    porque: ["A imagem genérica não afirma resultado inexistente.","O estado pendente preserva a incerteza.","O contrato aceita cópia somente até o limite."]
  },
  {
    id: "circuit-breaker-q193", modulo: "circuit-breaker", tipo: "lacunas", secao: "trade-off",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-resultados-de-solicitacao-vistos-por-duas-metricas", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Complete o relatório de uma pane que gerou recusa local, mas permitiu devolver conteúdo alternativo ao usuário. A equipe precisa medir os dois feitos sem duplicar significados.",
    explicacao: "Sinalizar a recusa mede a proteção da dependência. O retorno alternativo mede o tipo de experiência que o usuário recebeu.",
    texto: "Registre {1} para a chamada não enviada e {2} para a resposta degradada entregue.",
    respostas: ["recusa do circuito","uso de fallback"],
    banco: ["recusa do circuito","uso de fallback","sucesso remoto","confirmação de escrita"],
    porque: ["A recusa não produz chamada remota.","O fallback existe no resultado externo."]
  },
  {
    id: "circuit-breaker-q194", modulo: "circuit-breaker", tipo: "lacunas", secao: "casos",
    tema: "circuit-breaker-idempotencia", grupo: "circuit-breaker-correlacao-resultado-em-log", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Complete a informação mantida pelo provedor para conciliar um pedido cujo reconhecimento pode se perder. O contrato exige que as novas entregas representem a mesma intenção.",
    explicacao: "A identidade estável permite procurar o pedido depois de timeout. O efeito armazenado informa se o objetivo já foi realizado.",
    texto: "Associe a {1} ao {2} persistido da operação.",
    respostas: ["chave de idempotência","resultado observado"],
    banco: ["chave de idempotência","resultado observado","nova senha","nome do cliente"],
    porque: ["A chave identifica a mesma operação.","O resultado evita inferir o efeito pelo timeout."]
  },
  {
    id: "circuit-breaker-q195", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-orcamento", grupo: "circuit-breaker-cotas-distintas-saldo-de-emergencia", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Uma dependência suporta 2.100 chamadas no minuto. Há 1.600 chamadas originais e 320 vagas são reservadas para uma reposição interna. Se já houve 90 retries, quantas novas repetições ainda cabem?",
    explicacao: "Após separar o tráfego inicial e o trabalho interno, o orçamento de repetições é 180. O uso de 90 deixa o mesmo número disponível.",
    resposta: 90,
    unidade: "chamadas",
    tolerancia: 0,
    passos: [{"rotulo":"Descontar chamadas originais","operacao":"subtracao","operandos":[2100,1600]},{"rotulo":"Descontar reserva","operacao":"subtracao","operandos":[{"etapa":1},320]},{"rotulo":"Descontar retries usados","operacao":"subtracao","operandos":[{"etapa":2},90]}]
  },
  {
    id: "circuit-breaker-q196", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-amplificacao", grupo: "circuit-breaker-vazao-por-canary-com-percentuais", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Após uma rampa, 12% dos 900 pedidos de entrada são encaminhados ao provedor. Um sexto do grupo encaminhado faz uma repetição. Os pedidos fora do grupo não chegam ao provedor. Quantos acessos ao provedor ocorrem?",
    explicacao: "A rampa encaminha 108 pedidos inicialmente. As dezoito repetições se somam aos acessos iniciais, totalizando 126.",
    resposta: 126,
    unidade: "chamadas",
    tolerancia: 0,
    passos: [{"rotulo":"Encontrar o tráfego aceito","operacao":"multiplicacao","operandos":[900,0.12]},{"rotulo":"Calcular repetições","operacao":"divisao","operandos":[{"etapa":1},6]},{"rotulo":"Somar acessos","operacao":"soma","operandos":[{"etapa":1},{"etapa":2}]}]
  },
  {
    id: "circuit-breaker-q197", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-janela-lenta-falha-disjunta", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Uma equipe acompanha vinte execuções como limite mínimo. Dessas, três falham explicitamente e quatro terminam com sucesso acima do limite de latência. Se as classes são disjuntas, qual porcentagem teria sido sinalizada como anormal na janela?",
    explicacao: "Sete observações estão em classes consideradas anormais. Dividir sete por vinte dá 0,35, ou 35% dos resultados.",
    resposta: 35,
    unidade: "%",
    tolerancia: 0,
    passos: [{"rotulo":"Somar classes","operacao":"soma","operandos":[3,4]},{"rotulo":"Calcular fração","operacao":"divisao","operandos":[{"etapa":1},20]},{"rotulo":"Converter em percentual","operacao":"multiplicacao","operandos":[{"etapa":2},100]}]
  },
  {
    id: "circuit-breaker-q198", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-escolher-teto-com-entrada-minima", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Um painel tem 880 ms. A validação usa 100 ms e ainda exige 160 ms para publicar após a consulta. Consultas usam duas tentativas de duração máxima idêntica, com uma espera de 120 ms entre elas. Qual teto cabe por tentativa, supondo todas as etapas sequenciais?",
    explicacao: "Validação, publicação e espera consomem 380 ms. Os 500 ms restantes comportam duas tentativas de até 250 ms cada.",
    resposta: 250,
    unidade: "ms",
    tolerancia: 0,
    passos: [{"rotulo":"Descontar validação","operacao":"subtracao","operandos":[880,100]},{"rotulo":"Descontar reserva de publicação","operacao":"subtracao","operandos":[{"etapa":1},160]},{"rotulo":"Descontar espera","operacao":"subtracao","operandos":[{"etapa":2},120]},{"rotulo":"Dividir saldo entre tentativas","operacao":"divisao","operandos":[{"etapa":3},2]}]
  },
  {
    id: "circuit-breaker-q199", modulo: "circuit-breaker", tipo: "curta", secao: "trade-off",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-nome-sucesso-parcial-sli", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Uma métrica de atendimento contabiliza páginas canônicas completas e outra registra páginas servidas de forma degradada. Qual nome genérico se dá a uma medida quantitativa do nível de serviço usada para acompanhar um objetivo de qualidade?",
    explicacao: "Uma medida observada, como a proporção de páginas completas, permite avaliar a experiência. Essa medida é o indicador que pode ser comparado a uma meta definida.",
    aceitas: ["indicador de nível de serviço","sli","service level indicator"]
  },
  {
    id: "circuit-breaker-q200", modulo: "circuit-breaker", tipo: "curta", secao: "contras",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-trabalho-que-continua-depois-do-cliente", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Como se chama a ação de informar a cada processo descendente que a solicitação original deixou de ter consumidor ou prazo válido para que ele também possa parar?",
    explicacao: "O cliente local pode desistir sem que o restante do pipeline perceba. Transmitir o encerramento permite que os descendentes liberem recursos associados à mesma solicitação.",
    aceitas: ["propagação de cancelamento","cancelamento propagado","cancellation propagation"]
  }
]);
