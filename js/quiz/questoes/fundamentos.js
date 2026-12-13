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
    1: ['quiz/fundamentos-q1', ['Isso é throughput: mede quantidade por segundo, não o tempo de uma resposta.', 'Latência é a espera entre fazer o pedido e receber a resposta.', 'Isso é disponibilidade: mede quanto tempo o sistema fica de pé.', 'É o tamanho da infraestrutura, não uma medida de tempo.']],
    2: ['quiz/fundamentos-q2', ['Essa frase descreve a latência. Throughput é quantidade atendida por segundo.', 'Throughput conta requisições por segundo; o tempo de resposta de uma requisição é a latência.']],
    3: ['quiz/fundamentos-q3', ['O cliente é quem faz o pedido; ele não limita a capacidade de produção.', 'O gargalo é a parte mais lenta: o forno só assa 40 por hora, então a pizzaria toda entrega no máximo 40.', 'Banco de dados é um componente; na pizzaria o limite é o forno, chamado de gargalo.', 'Disponibilidade é o tempo em que o sistema está no ar, não o que limita a vazão.']],
    4: ['quiz/fundamentos-q4', ['5 minutos por ano é o que sobra com 99,999%.', '0,1% das 8.760 horas do ano é cerca de 8,8 horas.', '3,6 dias por ano corresponde a 99%.', 'Um mês fora corresponderia a cerca de 92%.']],
    5: ['fundamentos/ideia-0', ['Máquina maior é escalar na vertical.', 'Horizontal é somar máquinas que dividem a carga.', 'Reduzir pedidos diminui a demanda, não aumenta a capacidade.', 'Cache alivia a carga, mas não é o que "escalar horizontalmente" significa.']],
    6: ['fundamentos/ideia-2', ['Numa falha de rede, saldo errado é pior que resposta recusada: escolhe consistência.', 'Responder sempre poderia mostrar saldo errado e permitir gastar o mesmo dinheiro duas vezes.']],
    7: ['quiz/fundamentos-q7', ['4 é 200 dividido por 50; a lei de Little multiplica, com o tempo em segundos.', 'L = λ × W = 200 × 0,05 s = 10.', '40 não sai da conta: 200 × 0,05 dá 10.', '100 aparece quando o tempo vira 0,5 s; 50 ms são 0,05 s.']],
    8: ['fundamentos/alg-1', ['A espera cresce como ρ/(1 − ρ): perto de 100% ela explode.', 'De 9 (a 90%) para 99 (a 99%): onze vezes mais espera.', 'Com mais uso, a espera aumenta, nunca cai.', 'A fila não é fixa: ela cresce quando há menos folga.']],
    9: ['fundamentos/met-0', ['p99 não é média; é o valor que 99% das requisições não passam.', 'Em cada 100 requisições, 99 ficam até 300 ms e 1 demora mais.', 'p99 fala de tempo de resposta, não de falhas.', 'Disponibilidade é outra medida; p99 é de latência.']],
    10: ['quiz/fundamentos-q10', ['Escolher ferramenta antes de entender o volume é o erro clássico.', 'Perguntar e estimar primeiro mostra o que o desenho precisa aguentar.', 'Desenhar serviços sem requisitos cria complexidade sem motivo.', '100% de disponibilidade não existe e não ajuda a começar o desenho.']],
    11: ['fundamentos/alg-3', ['Dez vezes menos.', 'É a conta certa.', 'Dez vezes mais.', 'Cem vezes mais.']],
    12: ['fundamentos/alg-4', ['A parte em série limita o ganho.', 'O máximo é 5 vezes.']],
    13: ['fundamentos/met-4', ['A chegada é a mesma.', 'É a lei de Little.', 'O limite não mudou.', 'Não é o que o cenário descreve.']],
    14: ['fundamentos/alg-3', ['Não há precisão para isso.', 'É o que orienta a decisão.', 'O valor está na decisão.', 'O teste ainda é necessário.']],
    15: ['fundamentos/met-5', ['Não fala de dinheiro.', 'Relaciona gasto e trabalho feito.', 'Não mede custo de operação.', 'Não é métrica do sistema.']]
  };
  return [
    q(1, 'multipla', 'O que é latência?', ['A quantidade de requisições atendidas por segundo', 'O tempo entre pedir e receber a resposta', 'O percentual do tempo em que o sistema funciona', 'O número de servidores do sistema'], 1, 'conceitos',
      'Latência é o tempo entre o pedido e a resposta, medido em milissegundos. A quantidade por segundo é o throughput e o percentual de funcionamento é a disponibilidade.'),
    q(2, 'vf', 'Throughput é o tempo que uma requisição leva para ser respondida.', V, 1, 'conceitos',
      'Falso. Throughput é quantas requisições o sistema atende por segundo. O tempo de resposta é a latência.'),
    q(3, 'cenario', 'Uma pizzaria recebe 200 pedidos por hora e tem um único forno que assa 40 por hora. Como se chama essa parte que limita o sistema todo?', ['Cliente', 'Gargalo', 'Banco de dados', 'Disponibilidade'], 1, 'conceitos',
      'O gargalo é a parte mais lenta, que limita o sistema inteiro. Aumentar atendentes não ajuda enquanto o forno for o limite.'),
    q(4, 'multipla', 'Uma disponibilidade de 99,9% equivale a cerca de quanto tempo fora do ar por ano?', ['Cerca de 5 minutos', 'Cerca de 8,8 horas', 'Cerca de 3,6 dias', 'Cerca de 1 mês'], 1, 'conceitos',
      '0,1% de 8.760 horas do ano é cerca de 8,8 horas. Cada "9" a mais reduz muito esse tempo, e custa mais.'),
    q(5, 'multipla', 'O que é escalar horizontalmente?', ['Trocar o servidor por uma máquina maior', 'Adicionar mais máquinas para dividir a carga', 'Reduzir o número de requisições', 'Guardar os dados em cache'], 1, 'ideias',
      'Horizontal é somar máquinas (mais fornos). Trocar por uma máquina maior é escalar verticalmente.'),
    q(6, 'vf', 'Pelo teorema CAP, durante uma falha de rede um saldo bancário costuma escolher estar correto em vez de responder sempre.', V, 0, 'ideias',
      'Verdadeiro. Um saldo errado é pior do que uma resposta atrasada ou recusada, então escolhe consistência. Um feed de rede social escolhe responder.'),
    q(7, 'multipla', 'Pela lei de Little, com 200 requisições por segundo e 50 ms de tempo médio, quantas requisições estão em andamento em média?', ['4', '10', '40', '100'], 1, 'aprofundamento',
      'L = λ × W = 200 × 0,05 = 10 requisições em andamento. Serve para dimensionar threads, conexões e filas.'),
    q(8, 'cenario', 'Um serviço trabalha com 90% de utilização no pico e o time quer chegar a 99% para "economizar servidores". O que acontece com a espera na fila?', ['Praticamente nada, só o custo diminui', 'Passa de cerca de 9 para cerca de 99 unidades: dispara', 'A espera cai pela metade', 'A espera fica igual porque a fila é fixa'], 1, 'aprofundamento',
      'A espera cresce como ρ/(1 − ρ): 9 a 90% e 99 a 99%. Por isso sistemas saudáveis têm folga, perto de 60% a 70% no pico.'),
    q(9, 'multipla', 'O que significa um p99 de latência de 300 ms?', ['A média de todas as requisições é 300 ms', '1 em cada 100 requisições demora mais que 300 ms', '99% das requisições falham', 'O servidor tem 99% de disponibilidade'], 1, 'aprofundamento',
      'p99 é o percentil 99: 1% das requisições demora mais que o valor. A média esconde a cauda dos usuários mais lentos.'),
    q(10, 'cenario', 'Numa entrevista de System Design, qual é o melhor primeiro passo?', ['Escolher Kafka e Redis', 'Perguntar o volume, o pico e o que pode dar errado, e estimar os números', 'Desenhar logo dez microsserviços', 'Dizer que o sistema precisa de 100% de disponibilidade'], 1, 'erros',
      'Falar de tecnologia antes de entender o volume e as falhas é um erro comum. Estimar req/s, GB e conexões vem antes de desenhar.'),
    q(11, 'multipla', 'Um sistema tem 8,64 milhões de pedidos por dia. Qual a média por segundo?', ['10', '100', '1.000', '10.000'], 1, 'aprofundamento',
      'Um dia tem 86.400 segundos: 8.640.000 ÷ 86.400 = 100.'),
    q(12, 'vf', 'Se 20% de uma tarefa só roda em série, mil máquinas podem deixá-la mil vezes mais rápida.', V, 1, 'aprofundamento',
      'Falso. Pela lei de Amdahl, o ganho não passa de 1 ÷ 0,2 = 5 vezes.'),
    q(13, 'cenario', 'O banco ficou 10 vezes mais lento e logo faltaram conexões, sem o tráfego mudar. Por quê?', ['O tráfego aumentou sozinho', 'Cada pedido demora mais, então há mais pedidos em andamento ao mesmo tempo', 'As conexões encolheram', 'A rede perdeu pacotes'], 1, 'aprofundamento',
      'Concorrência = chegada × tempo. Se o tempo sobe 10 vezes, a concorrência também.'),
    q(14, 'multipla', 'Para que serve uma estimativa rápida de capacidade numa entrevista?', ['Acertar o valor exato', 'Saber a ordem de grandeza e escolher o desenho', 'Impressionar com fórmulas', 'Substituir o teste de carga'], 1, 'erros',
      'A ordem de grandeza decide se cabe numa máquina ou pede outra estrutura.'),
    q(15, 'cenario', 'A conta da nuvem dobrou e o tráfego subiu 10%. Que medida mostra o problema?', ['Latência p50', 'Custo por mil pedidos', 'Número de tabelas', 'Tamanho do time'], 1, 'aprofundamento',
      'O custo por pedido mostra que cada atendimento ficou mais caro.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
