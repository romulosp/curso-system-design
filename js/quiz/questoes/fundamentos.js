/* Questões do módulo "fundamentos" (ids fundamentos-q1 a fundamentos-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'fundamentos-q' + n, modulo: 'fundamentos', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['quiz/fundamentos-q1', ['Isso é throughput: conta quantos pedidos saem por segundo. Não diz quanto cada pessoa esperou.', 'Certo: é a espera entre fazer o pedido e receber a resposta, em milissegundos.', 'Isso é disponibilidade: a parte do tempo em que o sistema está de pé.', 'É o tamanho da infraestrutura, não uma medida de tempo.']],
    2: ['quiz/fundamentos-q2', ['A frase descreve a latência. Throughput é a quantidade atendida por segundo.', 'Certo: throughput conta pedidos por segundo; o tempo de resposta de um pedido é a latência.']],
    3: ['quiz/fundamentos-q3', ['O cliente faz o pedido; ele não limita a produção.', 'Certo: o forno assa só 40 por hora, então a pizzaria toda entrega no máximo 40.', 'Banco de dados guarda informação; aqui o limite é o forno.', 'Disponibilidade é quanto tempo a pizzaria fica aberta, não o que limita a produção.']],
    4: ['quiz/fundamentos-q4', ['5 minutos por ano é o que sobra com 99,999%: 8.760 h × 0,00001 ≈ 0,09 h.', 'Certo: 0,1% das 8.760 horas do ano é cerca de 8,8 horas.', '3,6 dias corresponde a 99%: 365 dias × 0,01.', 'Um mês fora seria cerca de 8% do ano, ou seja, 92% de disponibilidade.']],
    5: ['fundamentos/ideia-0', ['Máquina maior é escalar na vertical.', 'Certo: somar máquinas que dividem a carga.', 'Reduzir pedidos diminui a demanda; não aumenta a capacidade.', 'Cache alivia a carga, mas não é o que "escalar horizontalmente" significa.']],
    6: ['fundamentos/ideia-2', ['Certo: saldo errado é pior que resposta recusada, então escolhe consistência.', 'Responder sempre poderia mostrar saldo errado e permitir gastar o mesmo dinheiro duas vezes.']],
    7: ['quiz/fundamentos-q7', ['4 sai de 200 ÷ 50. A lei de Little multiplica, e o tempo vai em segundos.', 'Certo: 200 × 0,05 s = 10 pedidos em andamento.', '40 não sai da conta: 200 × 0,05 é 10.', '100 apareceria se cada pedido levasse 0,5 s; 50 ms são 0,05 s.']],
    8: ['fundamentos/alg-1', ['A espera não cresce em linha reta: quanto menos sobra livre, mais ela dispara.', 'Certo: vai de 9 unidades (a 90%) para 99 (a 99%), onze vezes mais.', 'Com mais uso, a espera aumenta; nunca cai.', 'A fila não tem tamanho fixo: cresce quando há menos folga.']],
    9: ['fundamentos/met-0', ['p99 não é média: é o valor que 99% dos pedidos não ultrapassam.', 'Certo: em cada 100, 99 ficam até 300 ms e 1 demora mais.', 'p99 fala de tempo de resposta, não de falhas.', 'Disponibilidade é outra medida; p99 é de latência.']],
    10: ['quiz/fundamentos-q10', ['Escolher ferramenta antes de entender o volume é o erro clássico.', 'Certo: perguntar e estimar mostra o que o desenho precisa aguentar.', 'Serviços sem requisitos criam complexidade sem motivo.', '100% de disponibilidade não existe e não ajuda a começar o desenho.']],
    11: ['fundamentos/alg-3', ['10 seria para 864 mil pedidos por dia: dez vezes menos.', 'Certo: 8.640.000 ÷ 86.400 segundos = 100.', '1.000 por segundo daria 86,4 milhões por dia: dez vezes mais.', '10.000 por segundo daria 864 milhões por dia: cem vezes mais.']],
    12: ['fundamentos/alg-4', ['A parte em série não se divide entre máquinas e limita o ganho.', 'Certo: o máximo é 1 ÷ 0,2 = 5 vezes, com quantas máquinas for.']],
    13: ['fundamentos/met-4', ['A chegada é a mesma: o enunciado diz que o tráfego não mudou.', 'Certo: mais tempo por pedido significa mais pedidos acumulados ao mesmo tempo.', 'O limite de conexões não mudou; a necessidade é que subiu.', 'Perda de pacotes não é o que o cenário descreve.']],
    14: ['fundamentos/alg-3', ['Não há dados para acertar o valor exato nessa hora.', 'Certo: a ordem de grandeza orienta o desenho.', 'O valor está na decisão que a conta permite, não nas fórmulas.', 'O teste de carga continua necessário para confirmar.']],
    15: ['fundamentos/met-5', ['Latência não fala de dinheiro.', 'Certo: liga o gasto ao trabalho feito.', 'Número de tabelas não mede custo.', 'Tamanho do time não é medida do sistema.']]
  };
  return [
    q(1, 'multipla', 'O que é latência?', ['A quantidade de requisições atendidas por segundo', 'O tempo entre pedir e receber a resposta', 'O percentual do tempo em que o sistema funciona', 'O número de servidores do sistema'], 1, 'conceitos',
      'Latência é o tempo de UMA resposta: começa quando o pedido sai e termina quando a resposta chega. Por isso é medida em milissegundos (ms; 1.000 ms = 1 segundo). Quantos pedidos cabem por segundo é outra medida (throughput), e quanto tempo o sistema fica no ar é outra (disponibilidade).'),
    q(2, 'vf', 'Throughput é o tempo que uma requisição leva para ser respondida.', V, 1, 'conceitos',
      'Falso. São duas perguntas diferentes: "quanto tempo demora?" é latência; "quantos atendo por segundo?" é throughput. Uma pizzaria pode levar 40 minutos por pizza (latência) e ainda assim entregar 40 pizzas por hora (throughput), porque várias são preparadas ao mesmo tempo.'),
    q(3, 'cenario', 'Uma pizzaria recebe 200 pedidos por hora e tem um único forno que assa 40 por hora. Como se chama essa parte que limita o sistema todo?', ['Cliente', 'Gargalo', 'Banco de dados', 'Disponibilidade'], 1, 'conceitos',
      'Chegam 200 pedidos por hora e o forno só assa 40 por hora. Não importa quantos atendentes existam: saem no máximo 40 e 200 − 40 = 160 pedidos ficam esperando a cada hora. A parte mais lenta, que limita o todo, chama-se gargalo. Melhorar qualquer outra parte não muda o resultado.'),
    q(4, 'multipla', 'Uma disponibilidade de 99,9% equivale a cerca de quanto tempo fora do ar por ano?', ['Cerca de 5 minutos', 'Cerca de 8,8 horas', 'Cerca de 3,6 dias', 'Cerca de 1 mês'], 1, 'conceitos',
      'Um ano tem 365 × 24 = 8.760 horas. Se o sistema fica no ar 99,9% do tempo, fica fora nos 0,1% restantes. 0,1% é 0,001, e 8.760 × 0,001 = 8,76 horas, cerca de 8,8 horas por ano. Cada "9" a mais divide esse tempo por 10 e custa bem mais caro.'),
    q(5, 'multipla', 'O que é escalar horizontalmente?', ['Trocar o servidor por uma máquina maior', 'Adicionar mais máquinas para dividir a carga', 'Reduzir o número de requisições', 'Guardar os dados em cache'], 1, 'ideias',
      'Há dois jeitos de aguentar mais carga. Vertical: trocar por uma máquina maior (um forno maior). Horizontal: colocar mais máquinas iguais lado a lado (mais fornos). "Horizontal" vem da imagem das máquinas enfileiradas, dividindo o trabalho.'),
    q(6, 'vf', 'Pelo teorema CAP, durante uma falha de rede um saldo bancário costuma escolher estar correto em vez de responder sempre.', V, 0, 'ideias',
      'Verdadeiro. O teorema CAP diz que, quando a rede entre os servidores falha, eles não conseguem combinar o valor atual. Sobram duas escolhas: responder assim mesmo (disponibilidade) ou recusar até ter certeza (consistência). Num saldo, responder errado pode deixar gastar o mesmo dinheiro duas vezes, então o banco prefere recusar. Um feed de rede social prefere mostrar algo um pouco velho.'),
    q(7, 'multipla', 'Pela lei de Little, com 200 requisições por segundo e 50 ms de tempo médio, quantas requisições estão em andamento em média?', ['4', '10', '40', '100'], 1, 'aprofundamento',
      'A lei de Little diz: pedidos em andamento (L) = quantos chegam por segundo (λ) × quantos segundos cada um fica no sistema (W). O tempo precisa estar em segundos: 50 ms = 50 ÷ 1.000 = 0,05 s. Então L = 200 × 0,05 = 10. É útil porque diz quantas conexões ou threads ficam ocupadas ao mesmo tempo.'),
    q(8, 'cenario', 'Um serviço trabalha com 90% de utilização no pico e o time quer chegar a 99% para "economizar servidores". O que acontece com a espera na fila?', ['Praticamente nada, só o custo diminui', 'Passa de cerca de 9 para cerca de 99 unidades: dispara', 'A espera cai pela metade', 'A espera fica igual porque a fila é fixa'], 1, 'aprofundamento',
      'ρ (utilização) é a parte da capacidade em uso: 90% = 0,9. Numa fila simples, a espera cresce como ρ ÷ (1 − ρ), ou seja, "quanto está ocupado" dividido por "quanto está livre". Com 90%: 0,9 ÷ 0,1 = 9. Com 99%: 0,99 ÷ 0,01 = 99. A espera fica 11 vezes maior para economizar pouco servidor. Por isso se planeja com folga, em torno de 70%.'),
    q(9, 'multipla', 'O que significa um p99 de latência de 300 ms?', ['A média de todas as requisições é 300 ms', '1 em cada 100 requisições demora mais que 300 ms', '99% das requisições falham', 'O servidor tem 99% de disponibilidade'], 1, 'aprofundamento',
      'p99 é o "percentil 99". Se você ordenar 100 pedidos do mais rápido ao mais lento, o 99º é o p99. Dizer p99 = 300 ms é dizer que 99 deles levaram até 300 ms e só 1 demorou mais. Ele é usado porque a média esconde os lentos: 99 pedidos de 100 ms e 1 de 10 segundos dão média de 199 ms, e ninguém vê o usuário que esperou 10 segundos.'),
    q(10, 'cenario', 'Numa entrevista de System Design, qual é o melhor primeiro passo?', ['Escolher Kafka e Redis', 'Perguntar o volume, o pico e o que pode dar errado, e estimar os números', 'Desenhar logo dez microsserviços', 'Dizer que o sistema precisa de 100% de disponibilidade'], 1, 'erros',
      'Antes de escolher ferramenta é preciso saber o tamanho do problema: quantos pedidos por segundo (volume), quanto no pior momento (pico), quantos GB guardar e o que não pode falhar. 80 escritas por segundo cabem num banco só; 60.000 pedem outra arquitetura. Sem o número, qualquer desenho é chute.'),
    q(11, 'multipla', 'Um sistema tem 8,64 milhões de pedidos por dia. Qual a média por segundo?', ['10', '100', '1.000', '10.000'], 1, 'aprofundamento',
      'Para achar a média por segundo, divida o total do dia pelos segundos do dia. Um dia tem 24 horas × 60 minutos × 60 segundos = 86.400 segundos. Então 8.640.000 ÷ 86.400 = 100 pedidos por segundo. É só a média: o horário de pico costuma ser várias vezes maior.'),
    q(12, 'vf', 'Se 20% de uma tarefa só roda em série, mil máquinas podem deixá-la mil vezes mais rápida.', V, 1, 'aprofundamento',
      'Falso. Se 20% do trabalho só pode ser feito um de cada vez, esses 20% não encolhem com mais máquinas. Mesmo que os outros 80% passassem a levar tempo zero, sobraria 0,2 do tempo original, e 1 ÷ 0,2 = 5. Portanto o ganho máximo é 5 vezes (lei de Amdahl).'),
    q(13, 'cenario', 'O banco ficou 10 vezes mais lento e logo faltaram conexões, sem o tráfego mudar. Por quê?', ['O tráfego aumentou sozinho', 'Cada pedido demora mais, então há mais pedidos em andamento ao mesmo tempo', 'As conexões encolheram', 'A rede perdeu pacotes'], 1, 'aprofundamento',
      'Pela lei de Little, pedidos em andamento = chegada × tempo de cada um. O tráfego não mudou, mas cada pedido passou a demorar 10 vezes mais; então há 10 vezes mais pedidos abertos ao mesmo tempo. Cada um segura uma conexão. Exemplo: 100/s × 0,05 s = 5 conexões; com 0,5 s passam a ser 50.'),
    q(14, 'multipla', 'Para que serve uma estimativa rápida de capacidade numa entrevista?', ['Acertar o valor exato', 'Saber a ordem de grandeza e escolher o desenho', 'Impressionar com fórmulas', 'Substituir o teste de carga'], 1, 'erros',
      'A estimativa rápida não busca precisão: busca a ordem de grandeza (são dezenas, milhares ou milhões?). É ela que decide se cabe em uma máquina ou se precisa de cache, réplicas ou divisão de dados. Por isso se usam números redondos, como 86.400 ≈ 100.000.'),
    q(15, 'cenario', 'A conta da nuvem dobrou e o tráfego subiu 10%. Que medida mostra o problema?', ['Latência p50', 'Custo por mil pedidos', 'Número de tabelas', 'Tamanho do time'], 1, 'aprofundamento',
      'Custo por mil pedidos = gasto ÷ (pedidos ÷ 1.000). Se a conta dobrou (×2) e o tráfego subiu só 10% (×1,1), cada pedido ficou 2 ÷ 1,1 ≈ 1,8 vez mais caro. A medida mostra que o problema é eficiência, não crescimento.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
