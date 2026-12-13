/* Questões do módulo "observabilidade". Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'observabilidade-q' + n, modulo: 'observabilidade', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['observabilidade/met-0', ['Exato: medida e meta.', 'Está invertido, e o contrato com multa é o SLA.', 'São papéis diferentes.', 'As duas falam do serviço ao usuário.']],
    2: ['observabilidade/met-1', ['A média mistura os rápidos com os lentos.', 'Só os percentis mostram quanto esperam os mais lentos.']],
    3: ['observabilidade/alg-1', ['Mais gente lendo ruído não resolve o ruído.', 'O alerta passa a falar do que o cliente sente.', 'Sem alerta a falha também passa.', 'Só esconde o sintoma errado.']],
    4: ['observabilidade/alg-2', ['CPU não diz onde aquele pedido esperou.', 'O trace ID liga os trechos e expõe o lento.', 'É tentativa e erro com o sistema em produção.', 'Só faz o usuário esperar mais.']],
    5: ['observabilidade/alg-1', ['Seria um SLO de 99,99%.', '1.000.000 × 0,001 = 1.000.', 'Seria um SLO de 99%.', 'Seria um SLO de 90%.']]
  };
  return [
    q(1, 'multipla', 'Qual a diferença entre SLI e SLO?', ['SLI é a medida; SLO é a meta para essa medida', 'SLI é a meta; SLO é o contrato com multa', 'São nomes para a mesma coisa', 'SLI mede máquinas; SLO mede pessoas'], 0, 'o-que-e',
      'O SLI mede o que o usuário sente; o SLO é o valor que se quer atingir nessa medida.'),
    q(2, 'vf', 'Uma média de latência baixa garante que quase todos os usuários são atendidos rápido.', V, 1, 'aprofundamento',
      'Falso. A média esconde a cauda: com média de 120 ms, o p99 pode passar de 2 segundos.'),
    q(3, 'cenario', 'O plantão recebe 60 alertas por dia de CPU alta e perdeu uma falha no checkout. O que fazer?', ['Aumentar o número de pessoas no plantão', 'Alertar pelo consumo do orçamento de erro do checkout', 'Desligar todos os alertas', 'Subir o limite de CPU para 100%'], 1, 'aprofundamento',
      'Alerta deve apontar um sintoma que afeta o usuário e pede ação.'),
    q(4, 'cenario', 'Um pedido passa por 6 serviços e às vezes demora 3 segundos. Como descobrir em qual?', ['Olhar a CPU de cada máquina', 'Rastreamento distribuído com um identificador repassado entre os serviços', 'Reiniciar os serviços um a um', 'Aumentar o timeout'], 1, 'aprofundamento',
      'O trace mostra o tempo gasto em cada trecho do mesmo pedido.'),
    q(5, 'multipla', 'Com SLO de 99,9% em 30 dias e 1 milhão de pedidos no período, quantos podem falhar?', ['100', '1.000', '10.000', '100.000'], 1, 'o-que-e',
      '0,1% de 1.000.000 é 1.000 pedidos: esse é o orçamento de erro.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
