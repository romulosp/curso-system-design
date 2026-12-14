/* Banco de circuit-breaker, parte 05. */
(function (root, lista) {
  'use strict';
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte("circuit-breaker", "05.js", lista); }
})(typeof self !== 'undefined' ? self : this, [
  {
    id: "circuit-breaker-q101", modulo: "circuit-breaker", tipo: "cenario", secao: "o-que-e",
    tema: "circuit-breaker-estados", grupo: "circuit-breaker-disjuntor-escopo-cliente", dificuldade: "facil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Quais chamadas são afetadas por um disjuntor aplicado somente ao cliente de avaliações de produtos?",
    explicacao: "O escopo da proteção é o caminho onde o disjuntor foi instalado. Serviços acessados por clientes independentes mantêm suas próprias decisões de admissão.",
    alternativas: ["Todas as chamadas do centro de dados","As respostas HTML estáticas","Qualquer operação no mesmo navegador","As chamadas feitas por aquele cliente de avaliações"],
    correta: 3,
    porque: ["O circuito tem escopo delimitado.","O HTML estático não passa pelo cliente.","O navegador não define a política interna.","Esse cliente executa a chamada protegida."]
  },
  {
    id: "circuit-breaker-q102", modulo: "circuit-breaker", tipo: "cenario", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-reserva-para-rotina-cadastro", dificuldade: "facil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Qual é o benefício de reservar parte das threads somente à rotina de cadastro?",
    explicacao: "A reserva impede que tarefas auxiliares ocupem toda a capacidade do cadastro. Isso reduz a chance de a saturação auxiliar interromper uma função principal.",
    alternativas: ["Preservar a execução do cadastro durante saturação auxiliar","Diminuir automaticamente todos os tempos de rede","Atualizar dados replicados","Normalizar os códigos HTTP recebidos"],
    correta: 0,
    porque: ["A parte reservada continua disponível.","A reserva não acelera a rede.","Replicação é outra função.","A reserva não traduz códigos."]
  },
  {
    id: "circuit-breaker-q103", modulo: "circuit-breaker", tipo: "cenario", secao: "trade-off",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-criterio-segundo-resultado", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "O circuito está meio-aberto e requer dois sucessos; a primeira sonda passa e a segunda retorna falha. A política reabre diante de qualquer falha. Qual evento ocorre agora?",
    explicacao: "O primeiro sucesso representa apenas parte do critério. A falha invalida o teste e reinicia o período aberto.",
    alternativas: ["Fecha com base na primeira sonda","Muda diretamente ao modo de medição","Reabre e registra a falha da segunda sonda","Aceita todo o tráfego para colher outra amostra"],
    correta: 2,
    porque: ["Falta concluir o critério.","O modo de medição não foi configurado.","A falha determina a reabertura.","Admissão plena contradiz a proteção."]
  },
  {
    id: "circuit-breaker-q104", modulo: "circuit-breaker", tipo: "cenario", secao: "casos",
    tema: "circuit-breaker-fallback", grupo: "circuit-breaker-rota-de-horarios-versao-local", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um portal grava horários atualizados às 8h. A origem cai às 10h e os horários podem ter mudado às 9h. O produto aceita dado de até seis horas desde que indique sua data. Qual resposta é coerente?",
    explicacao: "A cópia tem duas horas e cabe no limite de uso. Mostrar o horário permite ao usuário avaliar o risco no contexto.",
    alternativas: ["Mostrar horários como verificados às 10h","Mostrar a cópia sinalizada como atualizada às 8h","Confirmar que nada mudou após as 8h","Esconder qualquer horário de atualização"],
    correta: 1,
    porque: ["A última consulta ocorreu às 8h.","A indicação satisfaz a regra de frescor.","A origem indisponível impede essa confirmação.","A data é parte do contrato."]
  },
  {
    id: "circuit-breaker-q105", modulo: "circuit-breaker", tipo: "cenario", secao: "contras",
    tema: "circuit-breaker-timeout", grupo: "circuit-breaker-prazo-registra-distincao", dificuldade: "media",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "O log diz que a chamada foi cancelada pelo limite de tempo local, mas não há registro de processamento no parceiro. Qual conclusão pode ser tirada diretamente?",
    explicacao: "A ausência de confirmação relata incerteza de observação. O efeito remoto depende de investigação com uma identidade rastreável.",
    alternativas: ["O cliente encerrou a espera sem confirmação","O parceiro nunca recebeu bytes","A operação remota terminou com sucesso","A operação remota falhou antes de qualquer escrita"],
    correta: 0,
    porque: ["O evento local comprova apenas a espera.","Bytes podem ter chegado antes do limite.","Não há confirmação do resultado.","Não há evidência sobre o momento da escrita."]
  },
  {
    id: "circuit-breaker-q106", modulo: "circuit-breaker", tipo: "cenario", secao: "caso",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-repetir-falha-definitiva", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "O parceiro retorna um erro de esquema que permanece até o chamador alterar os campos. Que política de retry economiza recursos e mantém uma mensagem útil ao operador?",
    explicacao: "A repetição literal não muda os campos inválidos. Registrar a validação como falha definitiva permite corrigir a entrada antes de outro envio.",
    alternativas: ["Repetir imediatamente com a mesma carga","Repetir a cada cinco segundos para confirmar","Encerrar e expor qual campo precisa ser corrigido","Adicionar jitter para transformar validação em sucesso"],
    correta: 2,
    porque: ["A mesma entrada falharia novamente.","O tempo não corrige os dados.","O operador recebe causa acionável.","Jitter apenas muda o instante."]
  },
  {
    id: "circuit-breaker-q107", modulo: "circuit-breaker", tipo: "cenario", secao: "trade-off",
    tema: "circuit-breaker-limiar", grupo: "circuit-breaker-amostra-por-criticidade", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Um serviço retorna 90% de sucesso agregado. A emissão obrigatória de recibo falha em 70% dos pedidos, mas a listagem opcional tem volume muito maior. Qual critério detecta a função comprometida com fidelidade?",
    explicacao: "A agregação esconde as falhas do caminho minoritário. Medir e controlar a saúde por rota permite agir sobre emissão sem bloquear listagem saudável.",
    alternativas: ["Usar apenas taxa agregada","Ponderar ainda mais a listagem de maior volume","Excluir todos os erros de emissão","Manter medidas e circuitos separados por operação"],
    correta: 3,
    porque: ["A média dilui a emissão.","O ajuste pioraria a diluição.","Excluir o erro esconde o problema.","A separação preserva o sinal da rota crítica."]
  },
  {
    id: "circuit-breaker-q108", modulo: "circuit-breaker", tipo: "varias", secao: "pros",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-testes-de-compartimento", dificuldade: "media",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Quais observações demonstram que a separação de pools funcionou quando só o gerador de miniaturas está saturado?",
    explicacao: "O objetivo é limitar o raio de impacto da lentidão. Uma fila de miniaturas cheia acompanhada de capacidade e sucesso no catálogo mostra esse resultado.",
    alternativas: ["A fila de miniaturas pode recusar por sua própria cota","Ambas as filas esgotam juntas","Só a média de toda a aplicação é observada","O catálogo conserva capacidade e sucesso no incidente"],
    corretas: [0,3],
    porque: ["A recusa local mostra aplicação do limite.","Esgotamento conjunto sugere compartilhamento.","A média agrega cenários distintos.","A saúde do catálogo materializa o isolamento."]
  },
  {
    id: "circuit-breaker-q109", modulo: "circuit-breaker", tipo: "varias", secao: "erros",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-cancelar-etapa-seguinte-raiz", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "A resposta de um provedor excede o deadline antes que um pipeline grave a descrição derivada. Quais medidas evitam usar um resultado tardio como válido?",
    explicacao: "Uma resposta tardia pode chegar depois que a solicitação expirou. Verificar o prazo antes de publicar e impedir a etapa dependente conservam o contrato.",
    alternativas: ["Verificar saldo restante antes da gravação derivada","Cancelar a etapa seguinte ao vencer o prazo","Redefinir o deadline após receber a resposta","Marcar toda chegada tardia como pronta"],
    corretas: [0,1],
    porque: ["A gravação precisa respeitar o prazo global.","A etapa seguinte já não deve iniciar.","Redefinir viola o contrato original.","Chegar após expiração não significa estar autorizado."]
  },
  {
    id: "circuit-breaker-q110", modulo: "circuit-breaker", tipo: "varias", secao: "casos",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-rastrear-tentativas-e-reentregas", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Uma atualização é chamada pelo cliente e pode ser reentregue pela fila se der timeout. Quais sinais ajudam a identificar onde surgiram as chamadas extras sem confundi-las com novos pedidos?",
    explicacao: "A identidade lógica acompanha as várias entregas. Identidades de tentativa e etiquetas de origem distinguem ações locais, reentregas e novos pedidos.",
    alternativas: ["ID lógico estável do pedido","Marca de cor no painel","Número sequencial da tentativa","Origem da tentativa, cliente ou fila","Índice da imagem exibida"],
    corretas: [0,2,3],
    porque: ["O ID une entregas do mesmo comando.","A marca não correlaciona eventos.","Cada tentativa tem posição observável.","A origem revela a camada que repetiu.","A imagem não identifica envio."]
  },
  {
    id: "circuit-breaker-q111", modulo: "circuit-breaker", tipo: "varias", secao: "exemplos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-ciclo-sonda-validar-estado-e-versao", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Há duas versões do provedor. O grupo tem uma sonda controlada para a nova, mas a conhecida instância antiga está saudável. Quais resultados evidenciam recuperação da nova versão?",
    explicacao: "A sonda precisa ser atribuída à versão sob risco. O sucesso funcional da versão antiga não é evidência sobre o novo caminho.",
    alternativas: ["Sucesso de uma chamada na versão antiga","O roteamento do teste comprova chegada à versão nova","A operação representativa na versão nova conclui no prazo","O DNS responde com algum endereço"],
    corretas: [1,2],
    porque: ["A versão antiga já era saudável.","A confirmação garante a amostra esperada.","O teste funcional valida o motivo da abertura.","DNS não executa a versão."]
  },
  {
    id: "circuit-breaker-q112", modulo: "circuit-breaker", tipo: "varias", secao: "contras",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-ponto-global-suprime-defesa", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Pools separados não impedem que o scanner de anexos derrube o processo por uso de memória. Quais medidas tratam esse risco compartilhado?",
    explicacao: "Memória do processo permanece comum apesar de pools distintos. Limitar arquivos admitidos e isolar o scanner em processo próprio atacam o recurso envolvido.",
    alternativas: ["Aplicar limites ao tamanho e à simultaneidade de anexos","Aumentar a fila global de anexos","Dividir apenas o painel de métricas por rota","Executar o scanner com limite próprio de memória"],
    corretas: [0,3],
    porque: ["Os limites reduzem ocupação potencial de memória.","Aumentar a fila pode aumentar pressão.","Métricas não isolam recurso.","O limite impede consumir toda a memória comum."]
  },
  {
    id: "circuit-breaker-q113", modulo: "circuit-breaker", tipo: "vf", secao: "o-que-e",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-meio-aberto-evidencia-limitada", dificuldade: "facil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "O estado meio-aberto permite testar a recuperação gradualmente mesmo antes de restaurar a admissão normal.",
    explicacao: "Sondas limitadas produzem medidas sob carga controlada. A política usa esses resultados para decidir se fecha ou reabre.",
    alternativas: ["Verdadeiro","Falso"],
    correta: 0,
    porque: ["Pode haver teste antes da liberação ordinária.","Teste e admissão ampla são decisões diferentes."]
  },
  {
    id: "circuit-breaker-q114", modulo: "circuit-breaker", tipo: "ordenar", secao: "caso",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-migra-retry-duas-camadas", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Uma equipe vai mover retries da biblioteca e do proxy para o cliente de entrada. O plano proíbe dupla repetição durante a troca, e aceita um intervalo curto sem retry. Ordene as ações.",
    explicacao: "Desabilitar as políticas antigas evita a sobreposição. Testar a nova camada antes de liberar todo o tráfego comprova que só há um ponto de repetição.",
    itens: ["Desligar retries na biblioteca e no proxy","Confirmar por rastro uma chamada remota por tentativa inicial","Habilitar a repetição controlada na entrada","Injetar falha e comprovar a nova origem das tentativas"],
    porque: ["Remover a política antiga evita concorrência.","A evidência detecta uma camada esquecida.","A entrada assume a função após a confirmação.","A falha exercita a configuração real."]
  },
  {
    id: "circuit-breaker-q115", modulo: "circuit-breaker", tipo: "ordenar", secao: "exemplos",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-diagnosticar-p99-com-trace", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "A média está estável, mas o p99 subiu após adicionar um segundo destino de fallback. A equipe quer localizar o atraso sem desabilitar o fallback. Ordene a investigação.",
    explicacao: "A primeira distinção separa pedidos degradados dos normais. Os rastros identificam o salto adicional que pode explicar piora apenas na cauda.",
    itens: ["Separar a latência por caminho entregue","Identificar pedidos lentos que usaram o segundo caminho","Ler os tempos de cada etapa nesses rastros","Comparar o trecho lento com o mesmo trecho em pedidos rápidos"],
    porque: ["Separar caminhos evita diluição.","O subconjunto contém o cenário suspeito.","Os tempos localizam a etapa.","A comparação distingue atraso típico de exceção."]
  },
  {
    id: "circuit-breaker-q116", modulo: "circuit-breaker", tipo: "ordenar", secao: "casos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-rampa-observar-por-semente", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, CPNUJE 2024, caderno 017, item 72"},
    enunciado: "Um circuito só retoma plena carga após dois estágios de rampa, com avaliação de erros em cada estágio. A primeira amostra deve vir de sondas. Ordene a recuperação.",
    explicacao: "As sondas medem a dependência com baixo risco. Cada rampa testa capacidade sob mais carga antes de chegar à admissão plena.",
    itens: ["Executar sondas limitadas após a espera","Liberar primeiro estágio se a sonda passar","Medir a saúde e liberar o segundo estágio se o primeiro passar","Retomar plena carga se o segundo cumprir o limite"],
    porque: ["O ensaio inicial tem menor impacto.","O primeiro estágio depende da evidência inicial.","A segunda liberação depende da primeira avaliação.","O último estado exige aprovação das duas etapas."]
  },
  {
    id: "circuit-breaker-q117", modulo: "circuit-breaker", tipo: "associar", secao: "caso",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-sinais-de-repeticao-camadas", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Associe cada observação ao componente que introduziu as chamadas adicionais. Os IDs de tentativa são registrados em todos os saltos.",
    explicacao: "Distinguir as camadas requer olhar onde surgiu um segundo envio. O status remoto isolado não identifica quem repetiu o trabalho.",
    pares: [{"de":"Dois envios HTTP com um único clique","para":"Cliente da interface"},{"de":"Um pedido recebido e dois RPCs enviados pelo proxy","para":"Proxy"},{"de":"A mesma mensagem chega após expirar sua invisibilidade","para":"Fila de entrega"}],
    distratores: ["Banco de imagens"],
    porque: ["A interface multiplicou o acesso antes da entrada.","O proxy multiplicou a chamada interna.","A fila tornou a mensagem elegível novamente."]
  },
  {
    id: "circuit-breaker-q118", modulo: "circuit-breaker", tipo: "associar", secao: "erros",
    tema: "circuit-breaker-deadline", grupo: "circuit-breaker-origem-da-ocupacao-em-fases", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Associe cada fenômeno ao comportamento que preserva a capacidade no ponto correto de um relatório com preparação, consulta e publicação.",
    explicacao: "As fases têm trabalhos e critérios diferentes. Interromper cedo em cada ponto evita gastar recursos do resto do pipeline.",
    pares: [{"de":"Fila de preparação contém pedidos vencidos","para":"Expirar trabalho antes de obter thread"},{"de":"Consulta remota continua após cancelamento","para":"Propagar e observar o cancelamento"},{"de":"Publicação começa sem tempo para confirmar","para":"Reservar tempo antes de iniciar consulta"}],
    distratores: ["Duplicar todos os relatórios em paralelo"],
    porque: ["Expirar na fila libera a capacidade futura.","A etapa remota precisa cooperar.","A reserva impede consumir todo o saldo na consulta."]
  },
  {
    id: "circuit-breaker-q119", modulo: "circuit-breaker", tipo: "lacunas", secao: "contras",
    tema: "circuit-breaker-retries", grupo: "circuit-breaker-carga-igual-picos-distintos", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Complete o desenho de retries para clientes que começaram juntos. O produto deseja diminuir concentração por instante e também limitar o volume total extra.",
    explicacao: "Dispersar o tempo das chamadas reduz simultaneidade momentânea. Uma cota separada controla o volume acumulado além dos originais.",
    texto: "Use {1} nos intervalos e um {2} para o total extra.",
    respostas: ["jitter","orçamento de retries"],
    banco: ["jitter","orçamento de retries","pool ilimitado","DNS round robin"],
    porque: ["Variar o intervalo quebra o alinhamento temporal.","O orçamento limita chamadas agregadas."]
  },
  {
    id: "circuit-breaker-q120", modulo: "circuit-breaker", tipo: "lacunas", secao: "pros",
    tema: "circuit-breaker-telemetria", grupo: "circuit-breaker-telemetria-antes-de-experimento", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Complete a medição de um experimento que bloqueia somente o renderizador de anexos. O objetivo é mostrar que a rota independente continua atendendo.",
    explicacao: "Exercitar uma dependência isolada cria o cenário controlado. Medir o resultado da rota preservada permite saber se a falha se propagou.",
    texto: "Induza falha apenas no {1} e observe o sucesso do {2}.",
    respostas: ["renderizador de anexos","caminho independente"],
    banco: ["renderizador de anexos","caminho independente","armazenamento global","gerador de métricas"],
    porque: ["É o componente escolhido para o teste.","É o serviço cujo isolamento precisa ser demonstrado."]
  },
  {
    id: "circuit-breaker-q121", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-orcamento", grupo: "circuit-breaker-retries-divisao-com-reserva", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "O orçamento original é 90 extras por minuto. Foram usados 47, e 18 vagas do saldo são reservadas a clientes prioritários. Quantos retries não prioritários podem sair no restante do minuto?",
    explicacao: "O saldo geral é 43 depois dos envios. Separar 18 para o grupo prioritário deixa 25 para os outros clientes.",
    resposta: 25,
    unidade: "tentativas",
    tolerancia: 0,
    passos: [{"rotulo":"Calcular o saldo","operacao":"subtracao","operandos":[90,47]},{"rotulo":"Separar a reserva","operacao":"subtracao","operandos":[{"etapa":1},18]}]
  },
  {
    id: "circuit-breaker-q122", modulo: "circuit-breaker", tipo: "numerica", secao: "pratique",
    tema: "circuit-breaker-saturacao", grupo: "circuit-breaker-preventivo-ocupacao-alvo", dificuldade: "dificil",
    fonte: {"tipo":"original","referencia":"Treinamento de System Design, nível 4, Circuit breaker e resiliência"},
    enunciado: "Uma API tem 160 threads e guarda 40 para trabalho local. Recebe 300 chamadas remotas por segundo, com cada chamada ocupando uma thread até o timeout. Qual timeout máximo em milissegundos satisfaz a ocupação média permitida, sem margem extra?",
    explicacao: "Restam 120 vagas para chamadas remotas. Dividir essa capacidade pela taxa dá 0,4 segundo, equivalente a 400 ms.",
    resposta: 400,
    unidade: "ms",
    tolerancia: 0,
    passos: [{"rotulo":"Separar vagas locais","operacao":"subtracao","operandos":[160,40]},{"rotulo":"Obter tempo em segundos","operacao":"divisao","operandos":[{"etapa":1},300]},{"rotulo":"Converter segundos em ms","operacao":"multiplicacao","operandos":[{"etapa":2},1000]}]
  },
  {
    id: "circuit-breaker-q123", modulo: "circuit-breaker", tipo: "curta", secao: "casos",
    tema: "circuit-breaker-recuperacao", grupo: "circuit-breaker-nome-da-solicitacao-teste", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"System Design OS, Circuit breakers and bulkheads, preparação para entrevista"},
    enunciado: "Um verificador deixa passar uma solicitação controlada durante a retomada, com objetivo de decidir se a dependência pode voltar a atender. Como se chama essa solicitação individual?",
    explicacao: "O resultado da solicitação ajuda a avaliar o caminho recuperado. O envio controlado tem finalidade de teste antes da admissão ampla.",
    aceitas: ["sonda","chamada de sonda","requisição de teste"]
  },
  {
    id: "circuit-breaker-q124", modulo: "circuit-breaker", tipo: "curta", secao: "trade-off",
    tema: "circuit-breaker-observabilidade", grupo: "circuit-breaker-razao-apos-camadas", dificuldade: "dificil",
    fonte: {"tipo":"entrevista","referencia":"VamsiLabs, Circuit Breakers & Bulkheads, System Design Interview"},
    enunciado: "Qual métrica expressa quantos acessos físicos à dependência ocorreram por pedido lógico quando existem repetições em várias camadas?",
    explicacao: "Comparar acessos efetivos e pedidos lógicos revela o custo oculto das repetições. O resultado indica quantas vezes o trabalho remoto foi multiplicado em média.",
    aceitas: ["fator de amplificação","fator de amplificação de retries","amplificação de tentativas"]
  },
  {
    id: "circuit-breaker-q125", modulo: "circuit-breaker", tipo: "curta", secao: "contras",
    tema: "circuit-breaker-isolamento", grupo: "circuit-breaker-escopo-parcial-em-falha", dificuldade: "dificil",
    fonte: {"tipo":"concurso","referencia":"Cebraspe, SEPLAG/AL 2026, Especialista em Gestão Pública, Análise de Sistemas, circuit breaker e resiliência"},
    enunciado: "Qual conceito nomeia a extensão dos serviços, operações ou usuários prejudicados pela falha de uma dependência? O isolamento busca diminuir essa extensão.",
    explicacao: "Uma falha pode ficar confinada à rota afetada ou alcançar rotas que compartilham recursos. A extensão que ela alcança é uma medida do impacto arquitetural.",
    aceitas: ["raio de impacto","blast radius","raio de falha"]
  }
]);
