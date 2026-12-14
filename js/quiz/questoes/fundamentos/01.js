/* Fundamentos, questões 1 a 25. As 15 iniciais preservam os dados publicados. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('fundamentos', '01.js', lista); }
})(typeof self !== 'undefined' ? self : this, (function () {
  'use strict';
  function q(n, tipo, secao, dificuldade, tema, grupo, enunciado, explicacao, dados) {
    return Object.assign({
      id: 'fundamentos-q' + n, modulo: 'fundamentos', tipo: tipo, secao: secao, dificuldade: dificuldade,
      tema: 'fundamentos-' + tema, grupo: 'fundamentos-' + grupo,
      fonte: { tipo: 'original', referencia: 'Treinamento de System Design, Fundamentos, seção ' + secao },
      enunciado: enunciado, explicacao: explicacao
    }, dados);
  }
  return [
    q(1, "multipla", "conceitos", "facil", "latencia", "definicao-latencia",
      "O que é latência?",
      "Latência é o tempo de UMA resposta: começa quando o pedido sai e termina quando a resposta chega. Por isso é medida em milissegundos (ms; 1.000 ms = 1 segundo). Quantos pedidos cabem por segundo é outra medida (throughput), e quanto tempo o sistema fica no ar é outra (disponibilidade).", {
        alternativas: ["A quantidade de requisições atendidas por segundo", "O tempo entre pedir e receber a resposta", "O percentual do tempo em que o sistema funciona", "O número de servidores do sistema"],
        correta: 1,
        animacao: "quiz/fundamentos-q1",
        porque: [
          "Isso é throughput: conta quantos pedidos saem por segundo. Não diz quanto cada pessoa esperou.",
          "Certo: é a espera entre fazer o pedido e receber a resposta, em milissegundos.",
          "Isso é disponibilidade: a parte do tempo em que o sistema está de pé.",
          "É o tamanho da infraestrutura, não uma medida de tempo."
        ]
      }),
    q(2, "vf", "conceitos", "facil", "throughput", "definicao-throughput",
      "Throughput é o tempo que uma requisição leva para ser respondida.",
      "Falso. São duas perguntas diferentes: \"quanto tempo demora?\" é latência; \"quantos atendo por segundo?\" é throughput. Uma pizzaria pode levar 40 minutos por pizza (latência) e ainda assim entregar 40 pizzas por hora (throughput), porque várias são preparadas ao mesmo tempo.", {
        alternativas: ["Verdadeiro", "Falso"],
        correta: 1,
        animacao: "quiz/fundamentos-q2",
        porque: ["A frase descreve a latência. Throughput é a quantidade atendida por segundo.", "Certo: throughput conta pedidos por segundo; o tempo de resposta de um pedido é a latência."]
      }),
    q(3, "cenario", "conceitos", "media", "gargalo", "identificar-gargalo",
      "Uma pizzaria recebe 200 pedidos por hora e tem um único forno que assa 40 por hora. Como se chama essa parte que limita o sistema todo?",
      "Chegam 200 pedidos por hora e o forno só assa 40 por hora. Não importa quantos atendentes existam: saem no máximo 40 e 200 − 40 = 160 pedidos ficam esperando a cada hora. A parte mais lenta, que limita o todo, chama-se gargalo. Melhorar qualquer outra parte não muda o resultado.", {
        alternativas: ["Cliente", "Gargalo", "Banco de dados", "Disponibilidade"],
        correta: 1,
        animacao: "quiz/fundamentos-q3",
        porque: [
          "O cliente faz o pedido; ele não limita a produção.",
          "Certo: o forno assa só 40 por hora, então a pizzaria toda entrega no máximo 40.",
          "Banco de dados guarda informação; aqui o limite é o forno.",
          "Disponibilidade é quanto tempo a pizzaria fica aberta, não o que limita a produção."
        ]
      }),
    q(4, "multipla", "conceitos", "media", "disponibilidade", "indisponibilidade-anual",
      "Uma disponibilidade de 99,9% equivale a cerca de quanto tempo fora do ar por ano?",
      "Um ano tem 365 × 24 = 8.760 horas. Se o sistema fica no ar 99,9% do tempo, fica fora nos 0,1% restantes. 0,1% é 0,001, e 8.760 × 0,001 = 8,76 horas, cerca de 8,8 horas por ano. Cada \"9\" a mais divide esse tempo por 10 e custa bem mais caro.", {
        alternativas: ["Cerca de 5 minutos", "Cerca de 8,8 horas", "Cerca de 3,6 dias", "Cerca de 1 mês"],
        correta: 1,
        animacao: "quiz/fundamentos-q4",
        porque: [
          "5 minutos por ano é o que sobra com 99,999%: 8.760 h × 0,00001 ≈ 0,09 h.",
          "Certo: 0,1% das 8.760 horas do ano é cerca de 8,8 horas.",
          "3,6 dias corresponde a 99%: 365 dias × 0,01.",
          "Um mês fora seria cerca de 8% do ano, ou seja, 92% de disponibilidade."
        ]
      }),
    q(5, "multipla", "ideias", "facil", "escalabilidade", "escalar-horizontal",
      "O que é escalar horizontalmente?",
      "Há dois jeitos de aguentar mais carga. Vertical: trocar por uma máquina maior (um forno maior). Horizontal: colocar mais máquinas iguais lado a lado (mais fornos). \"Horizontal\" vem da imagem das máquinas enfileiradas, dividindo o trabalho.", {
        alternativas: ["Trocar o servidor por uma máquina maior", "Adicionar mais máquinas para dividir a carga", "Reduzir o número de requisições", "Guardar os dados em cache"],
        correta: 1,
        animacao: "fundamentos/ideia-0",
        porque: [
          "Máquina maior é escalar na vertical.",
          "Certo: somar máquinas que dividem a carga.",
          "Reduzir pedidos diminui a demanda; não aumenta a capacidade.",
          "Cache alivia a carga, mas não é o que \"escalar horizontalmente\" significa."
        ]
      }),
    q(6, "vf", "ideias", "media", "cap", "consistencia-saldos",
      "Pelo teorema CAP, durante uma falha de rede um saldo bancário costuma escolher estar correto em vez de responder sempre.",
      "Verdadeiro. O teorema CAP diz que, quando a rede entre os servidores falha, eles não conseguem combinar o valor atual. Sobram duas escolhas: responder assim mesmo (disponibilidade) ou recusar até ter certeza (consistência). Num saldo, responder errado pode deixar gastar o mesmo dinheiro duas vezes, então o banco prefere recusar. Um feed de rede social prefere mostrar algo um pouco velho.", {
        alternativas: ["Verdadeiro", "Falso"],
        correta: 0,
        animacao: "fundamentos/ideia-2",
        porque: ["Certo: saldo errado é pior que resposta recusada, então escolhe consistência.", "Responder sempre poderia mostrar saldo errado e permitir gastar o mesmo dinheiro duas vezes."]
      }),
    q(7, "multipla", "aprofundamento", "media", "lei-de-little", "calcular-concorrencia",
      "Pela lei de Little, com 200 requisições por segundo e 50 ms de tempo médio, quantas requisições estão em andamento em média?",
      "A lei de Little diz: pedidos em andamento (L) = quantos chegam por segundo (λ) × quantos segundos cada um fica no sistema (W). O tempo precisa estar em segundos: 50 ms = 50 ÷ 1.000 = 0,05 s. Então L = 200 × 0,05 = 10. É útil porque diz quantas conexões ou threads ficam ocupadas ao mesmo tempo.", {
        alternativas: ["4", "10", "40", "100"],
        correta: 1,
        animacao: "quiz/fundamentos-q7",
        porque: [
          "4 sai de 200 ÷ 50. A lei de Little multiplica, e o tempo vai em segundos.",
          "Certo: 200 × 0,05 s = 10 pedidos em andamento.",
          "40 não sai da conta: 200 × 0,05 é 10.",
          "100 apareceria se cada pedido levasse 0,5 s; 50 ms são 0,05 s."
        ]
      }),
    q(8, "cenario", "aprofundamento", "media", "filas", "efeito-da-saturacao",
      "Um serviço trabalha com 90% de utilização no pico e o time quer chegar a 99% para \"economizar servidores\". O que acontece com a espera na fila?",
      "ρ (utilização) é a parte da capacidade em uso: 90% = 0,9. Numa fila simples, a espera cresce como ρ ÷ (1 − ρ), ou seja, \"quanto está ocupado\" dividido por \"quanto está livre\". Com 90%: 0,9 ÷ 0,1 = 9. Com 99%: 0,99 ÷ 0,01 = 99. A espera fica 11 vezes maior para economizar pouco servidor. Por isso se planeja com folga, em torno de 70%.", {
        alternativas: ["Praticamente nada, só o custo diminui", "Passa de cerca de 9 para cerca de 99 unidades: dispara", "A espera cai pela metade", "A espera fica igual porque a fila é fixa"],
        correta: 1,
        animacao: "fundamentos/alg-1",
        porque: [
          "A espera não cresce em linha reta: quanto menos sobra livre, mais ela dispara.",
          "Certo: vai de 9 unidades (a 90%) para 99 (a 99%), onze vezes mais.",
          "Com mais uso, a espera aumenta; nunca cai.",
          "A fila não tem tamanho fixo: cresce quando há menos folga."
        ]
      }),
    q(9, "multipla", "aprofundamento", "facil", "percentis", "interpretar-p99",
      "O que significa um p99 de latência de 300 ms?",
      "p99 é o \"percentil 99\". Se você ordenar 100 pedidos do mais rápido ao mais lento, o 99º é o p99. Dizer p99 = 300 ms é dizer que 99 deles levaram até 300 ms e só 1 demorou mais. Ele é usado porque a média esconde os lentos: 99 pedidos de 100 ms e 1 de 10 segundos dão média de 199 ms, e ninguém vê o usuário que esperou 10 segundos.", {
        alternativas: ["A média de todas as requisições é 300 ms", "1 em cada 100 requisições demora mais que 300 ms", "99% das requisições falham", "O servidor tem 99% de disponibilidade"],
        correta: 1,
        animacao: "fundamentos/met-0",
        porque: [
          "p99 não é média: é o valor que 99% dos pedidos não ultrapassam.",
          "Certo: em cada 100, 99 ficam até 300 ms e 1 demora mais.",
          "p99 fala de tempo de resposta, não de falhas.",
          "Disponibilidade é outra medida; p99 é de latência."
        ]
      }),
    q(10, "cenario", "erros", "facil", "entrevista", "requisitos-primeiro",
      "Numa entrevista de System Design, qual é o melhor primeiro passo?",
      "Antes de escolher ferramenta é preciso saber o tamanho do problema: quantos pedidos por segundo (volume), quanto no pior momento (pico), quantos GB guardar e o que não pode falhar. 80 escritas por segundo cabem num banco só; 60.000 pedem outra arquitetura. Sem o número, qualquer desenho é chute.", {
        alternativas: ["Escolher Kafka e Redis", "Perguntar o volume, o pico e o que pode dar errado, e estimar os números", "Desenhar logo dez microsserviços", "Dizer que o sistema precisa de 100% de disponibilidade"],
        correta: 1,
        animacao: "quiz/fundamentos-q10",
        porque: [
          "Escolher ferramenta antes de entender o volume é o erro clássico.",
          "Certo: perguntar e estimar mostra o que o desenho precisa aguentar.",
          "Serviços sem requisitos criam complexidade sem motivo.",
          "100% de disponibilidade não existe e não ajuda a começar o desenho."
        ]
      }),
    q(11, "multipla", "aprofundamento", "media", "estimativa", "media-diaria",
      "Um sistema tem 8,64 milhões de pedidos por dia. Qual a média por segundo?",
      "Para achar a média por segundo, divida o total do dia pelos segundos do dia. Um dia tem 24 horas × 60 minutos × 60 segundos = 86.400 segundos. Então 8.640.000 ÷ 86.400 = 100 pedidos por segundo. É só a média: o horário de pico costuma ser várias vezes maior.", {
        alternativas: ["10", "100", "1.000", "10.000"],
        correta: 1,
        animacao: "fundamentos/alg-3",
        porque: [
          "10 seria para 864 mil pedidos por dia: dez vezes menos.",
          "Certo: 8.640.000 ÷ 86.400 segundos = 100.",
          "1.000 por segundo daria 86,4 milhões por dia: dez vezes mais.",
          "10.000 por segundo daria 864 milhões por dia: cem vezes mais."
        ]
      }),
    q(12, "vf", "aprofundamento", "media", "amdahl", "limite-da-parte-serial",
      "Se 20% de uma tarefa só roda em série, mil máquinas podem deixá-la mil vezes mais rápida.",
      "Falso. Se 20% do trabalho só pode ser feito um de cada vez, esses 20% não encolhem com mais máquinas. Mesmo que os outros 80% passassem a levar tempo zero, sobraria 0,2 do tempo original, e 1 ÷ 0,2 = 5. Portanto o ganho máximo é 5 vezes (lei de Amdahl).", {
        alternativas: ["Verdadeiro", "Falso"],
        correta: 1,
        animacao: "fundamentos/alg-4",
        porque: ["A parte em série não se divide entre máquinas e limita o ganho.", "Certo: o máximo é 1 ÷ 0,2 = 5 vezes, com quantas máquinas for."]
      }),
    q(13, "cenario", "aprofundamento", "media", "lei-de-little", "conexoes-e-latencia",
      "O banco ficou 10 vezes mais lento e logo faltaram conexões, sem o tráfego mudar. Por quê?",
      "Pela lei de Little, pedidos em andamento = chegada × tempo de cada um. O tráfego não mudou, mas cada pedido passou a demorar 10 vezes mais; então há 10 vezes mais pedidos abertos ao mesmo tempo. Cada um segura uma conexão. Exemplo: 100/s × 0,05 s = 5 conexões; com 0,5 s passam a ser 50.", {
        alternativas: ["O tráfego aumentou sozinho", "Cada pedido demora mais, então há mais pedidos em andamento ao mesmo tempo", "As conexões encolheram", "A rede perdeu pacotes"],
        correta: 1,
        animacao: "fundamentos/met-4",
        porque: [
          "A chegada é a mesma: o enunciado diz que o tráfego não mudou.",
          "Certo: mais tempo por pedido significa mais pedidos acumulados ao mesmo tempo.",
          "O limite de conexões não mudou; a necessidade é que subiu.",
          "Perda de pacotes não é o que o cenário descreve."
        ]
      }),
    q(14, "multipla", "erros", "facil", "estimativa", "ordem-de-grandeza",
      "Para que serve uma estimativa rápida de capacidade numa entrevista?",
      "A estimativa rápida não busca precisão: busca a ordem de grandeza (são dezenas, milhares ou milhões?). É ela que decide se cabe em uma máquina ou se precisa de cache, réplicas ou divisão de dados. Por isso se usam números redondos, como 86.400 ≈ 100.000.", {
        alternativas: ["Acertar o valor exato", "Saber a ordem de grandeza e escolher o desenho", "Impressionar com fórmulas", "Substituir o teste de carga"],
        correta: 1,
        animacao: "fundamentos/alg-3",
        porque: [
          "Não há dados para acertar o valor exato nessa hora.",
          "Certo: a ordem de grandeza orienta o desenho.",
          "O valor está na decisão que a conta permite, não nas fórmulas.",
          "O teste de carga continua necessário para confirmar."
        ]
      }),
    q(15, "cenario", "aprofundamento", "media", "custo", "custo-por-pedido",
      "A conta da nuvem dobrou e o tráfego subiu 10%. Que medida mostra o problema?",
      "Custo por mil pedidos = gasto ÷ (pedidos ÷ 1.000). Se a conta dobrou (×2) e o tráfego subiu só 10% (×1,1), cada pedido ficou 2 ÷ 1,1 ≈ 1,8 vez mais caro. A medida mostra que o problema é eficiência, não crescimento.", {
        alternativas: ["Latência p50", "Custo por mil pedidos", "Número de tabelas", "Tamanho do time"],
        correta: 1,
        animacao: "fundamentos/met-5",
        porque: [
          "Latência não fala de dinheiro.",
          "Certo: liga o gasto ao trabalho feito.",
          "Número de tabelas não mede custo.",
          "Tamanho do time não é medida do sistema."
        ]
      }),
    q(16, "curta", "analogia", "facil", "cliente-servidor", "papel-do-cliente",
      "Na analogia da pizzaria, o aplicativo representa a pessoa que telefona para fazer o pedido. Qual o nome desse papel no sistema?",
      "O cliente inicia a requisição e espera uma resposta. O servidor recebe a requisição e a processa como a pizzaria que atende a ligação.", {
        aceitas: ["cliente", "client"]
      }),
    q(17, "associar", "animacao", "facil", "cliente-servidor", "fluxo-da-requisicao",
      "Na animação de uma consulta ao cardápio, associe cada componente ao papel que ele cumpre.",
      "O cliente faz a requisição e o servidor prepara a resposta. O banco mantém o catálogo disponível mesmo entre requisições de clientes diferentes.", {
        pares: [{"de": "Cliente", "para": "Dispara a consulta"}, {"de": "Servidor", "para": "Prepara a resposta HTTP"}, {"de": "Banco de dados", "para": "Mantém o catálogo persistido"}],
        distratores: ["Decide a latência total antes do acesso"],
        porque: ["O cliente inicia o pedido.", "A aplicação do servidor responde à consulta.",
          "O banco retém o catálogo para consultas futuras."]
      }),
    q(18, "lacunas", "casos", "media", "gargalo", "fila-apos-melhorar-atendimento",
      "Complete o diagnóstico depois de dobrar o número de atendentes sem mexer na cozinha.",
      "Se os atendentes entregam pedidos à cozinha mais depressa, a preparação continua limitada pelos fornos. A fila cresce na entrada da etapa cuja capacidade ficou abaixo da taxa de chegada.", {
        contexto: "A pizzaria recebe 120 pedidos por hora. A equipe da frente agora registra até 180, mas a cozinha prepara só 90.",
        texto: "O {1} continua na cozinha e o {2} sustentado de pizzas é de até 90 por hora.",
        respostas: ["gargalo", "throughput"],
        banco: ["throughput", "latência", "gargalo", "pico"],
        porque: ["A cozinha tem a menor taxa de serviço entre as etapas.", "Throughput conta o que sai por unidade de tempo."]
      }),
    q(19, "numerica", "aprofundamento", "dificil", "lei-de-little", "pico-segmentado-pool",
      "Quantas conexões ficam ocupadas em média no pico descrito?",
      "A demanda de conexões é a soma da concorrência média de cada classe. Cada classe combina a taxa de chegada àquele banco com a duração média de ocupação da conexão em segundos.", {
        contexto: "Chegam 300 operações por segundo. Dois terços são consultas de 90 ms e um terço são gravações de 210 ms. Cada operação ocupa uma conexão durante todo o tempo informado e o sistema está estável.",
        resposta: 39,
        tolerancia: 0,
        unidade: "conexões",
        passos: [
          {"rotulo": "Multiplique 300 por dois terços para obter 200 consultas por segundo", "operacao": "multiplicacao", "operandos": [300, 0.6666666666666666]},
          {"rotulo": "Calcule as conexões de consulta usando 90 ms = 0,09 s", "operacao": "multiplicacao", "operandos": [{"etapa": 1}, 0.09]},
          {"rotulo": "Subtraia as consultas para obter 100 gravações por segundo", "operacao": "subtracao", "operandos": [300, {"etapa": 1}]},
          {"rotulo": "Calcule as conexões de gravação usando 210 ms = 0,21 s", "operacao": "multiplicacao", "operandos": [{"etapa": 3}, 0.21]},
          {"rotulo": "Some a ocupação média das duas classes", "operacao": "soma", "operandos": [{"etapa": 2}, {"etapa": 4}]}
        ]
      }),
    q(20, "varias", "pratique", "dificil", "percentis", "diagnostico-de-cauda-e-conexoes",
      "Quais medições discriminam uma regressão no banco de um problema entre o cliente e a aplicação?",
      "Uma distribuição por etapa e o tempo de espera por conexão permitem localizar a nova demora. A comparação é mais informativa se preserva o mesmo tipo de requisição e usa a identidade da operação para correlacionar as medições.", {
        contexto: "Após uma implantação, a mediana e o volume seguem parecidos, mas o p99 que o navegador vê duplicou. Rotas sem banco também pioraram para parte dos clientes e só uma região registrou alertas.",
        alternativas: ["Comparar o p99 do tempo de aplicação e de banco por rota e região.", "Separar espera para obter uma conexão do tempo de execução da consulta.", "Calcular apenas a média de todas as rotas no mundo.", "Correlacionar o tempo no cliente e no servidor para as mesmas operações lentas.", "Comparar somente custos de nuvem entre as versões."],
        corretas: [0, 1, 3],
        porque: [
          "Separar rota e região evita diluir uma regressão localizada.",
          "Separar espera e execução distingue saturação do pool de demora da consulta.",
          "A média global pode ficar estável com a cauda regional pior.",
          "Os mesmos IDs revelam quais operações têm tempo alto fora da aplicação.",
          "O custo agregado não localiza uma etapa da requisição."
        ]
      }),
    q(21, "ordenar", "erros", "dificil", "estimativa", "criterio-de-mudanca-de-arquitetura",
      "Ordene os quatro marcos de um teste para decidir se é preciso dividir o armazenamento de pedidos antes da campanha.",
      "O tamanho da campanha orienta a carga que o teste precisa reproduzir. O gargalo observado orienta o menor ajuste de arquitetura que atende ao limite de operação.", {
        contexto: "A equipe só deve ensaiar a carga depois de acordar os volumes, e só deve propor mudanças após identificar o primeiro limite medido.",
        itens: ["Estimar pico de leituras, escritas e tamanho de dados usando os números da campanha.", "Reproduzir as proporções e o volume estimados numa cópia segura.", "Medir qual recurso atinge primeiro seu limite de saturação.", "Comparar o limite com a meta e propor a menor mudança necessária."],
        porque: [
          "O plano precisa de números antes de montar a carga.",
          "O ensaio deve reproduzir o perfil calculado para encontrar o limite aplicável.",
          "As métricas do ensaio localizam o gargalo real.",
          "A proposta parte da evidência sobre o primeiro recurso saturado."
        ]
      }),
    q(22, "cenario", "caso", "dificil", "escalabilidade", "limite-vertical-com-risco-operacional",
      "Qual proposta atende ao lançamento com menor custo recorrente e uma condição explícita para rever a decisão?",
      "Um único nó maior atende ao pico com folga comprovada, e a réplica preserva o objetivo de recuperação já exigido. O limite medido transforma a revisão futura em uma decisão baseada em demanda ou saturação.", {
        contexto: "O pico previsto é de 300 escritas por segundo. O banco atual aguenta 310 no máximo, enquanto um nó maior com réplica suporta 600 e foi ensaiado. Migrar para dois fragmentos custaria o dobro e ainda exige adaptar relatórios entre fragmentos.",
        alternativas: ["Dobrar os servidores HTTP e exigir o mesmo limite do banco atual.", "Dividir imediatamente o banco para eliminar qualquer chance de revisar a arquitetura.", "Subir o banco maior com réplica e revisar antes de atingir a utilização alvo medida.", "Aguardar atingir 310 escritas por segundo durante a campanha e então aumentar a máquina."],
        correta: 2,
        porque: [
          "Escalar o HTTP não aumenta a capacidade de escrita do banco.",
          "Fragmentar antecipa custo e complexidade que a carga atual não exige.",
          "A solução usa a capacidade ensaiada e cria um gatilho observável.",
          "Esperar o limite máximo deixa a operação exposta a fila e falta de tempo para reagir."
        ]
      }),
    q(23, "vf", "aprofundamento", "dificil", "disponibilidade", "redundancia-com-dependencia-compartilhada",
      "Mesmo com dois servidores de aplicação em paralelo, uma falha no banco único pode indisponibilizar todas as escritas que dependem dele.",
      "A redundância da aplicação cobre falhas isoladas de um servidor HTTP. Se ambos precisam do mesmo banco para gravar e ele está indisponível, ambos perdem a capacidade de concluir as escritas.", {
        alternativas: ["Verdadeiro", "Falso"],
        correta: 0,
        porque: ["O banco comum é uma dependência em série de todos os caminhos de escrita.", "A redundância no servidor não oferece um caminho alternativo ao banco compartilhado."]
      }),
    q(24, "curta", "ideias", "dificil", "cap", "politica-de-escrita-com-particao",
      "No teorema CAP, que propriedade se busca preservar ao recusar a confirmação de transferência na região isolada?",
      "Ao deixar de confirmar gravações em lados incomunicáveis, o sistema preserva uma visão única do saldo. A recusa de algumas operações troca disponibilidade por consistência durante a partição.", {
        contexto: "Duas regiões recebem transferências da mesma conta. Elas perderam comunicação entre si, e só o lado com autorização de escrita confirma débitos. Consultas de extrato com aviso de atraso continuam em ambos os lados.",
        aceitas: ["consistência", "consistência forte", "linearizabilidade"]
      }),
    q(25, "numerica", "pratique", "dificil", "escalabilidade", "frota-com-folga-e-falha",
      "Quantas instâncias precisam estar disponíveis antes do pico para manter a meta após uma falha?",
      "Cada instância preserva a utilização alvo ao operar com até 500 pedidos por segundo. Depois de arredondar para cima o número necessário para a carga, somamos uma instância para que a falha única não tire a folga.", {
        contexto: "A carga de pico chega a 2.400 pedidos por segundo. Cada instância sustenta 625 pedidos por segundo no limite e o teto operacional é 80% desse valor. A carga se distribui uniformemente e a perda de uma instância deve ser absorvida.",
        resposta: 6,
        tolerancia: 0,
        unidade: "instâncias",
        passos: [
          {"rotulo": "Capacidade por instância no teto operacional de 80%", "operacao": "multiplicacao", "operandos": [625, 0.8]},
          {"rotulo": "Divida a carga de pico pelo teto operacional", "operacao": "divisao", "operandos": [2400, {"etapa": 1}]},
          {"rotulo": "Arredonde a frota em operação para cima", "operacao": "arredondar-cima", "operandos": [{"etapa": 2}]},
          {"rotulo": "Some uma instância para absorver a falha", "operacao": "soma", "operandos": [{"etapa": 3}, 1]}
        ]
      })
  ];
})());
