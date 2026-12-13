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
    1: ['observabilidade/met-0', ['Certo: a medida e a meta.', 'Está invertido; o contrato com multa é o SLA.', 'São papéis diferentes.', 'Os dois falam do serviço visto pelo usuário.']],
    2: ['observabilidade/met-1', ['A média esconde os lentos.', 'Certo: só os percentis mostram quanto eles esperam.']],
    3: ['observabilidade/alg-1', ['Mais gente lendo ruído não resolve o ruído.', 'Certo: o alerta passa a falar do que o cliente sente.', 'Sem alerta, a falha passa despercebida.', 'Só esconde um sintoma que já era o errado.']],
    4: ['observabilidade/alg-2', ['CPU não mostra onde aquele pedido esperou.', 'Certo: o identificador liga os trechos e expõe o lento.', 'É tentativa e erro em produção.', 'Só faria o usuário esperar mais.']],
    5: ['observabilidade/alg-1', ['100 falhas seria um SLO de 99,99%.', 'Certo: 1.000.000 × 0,001 = 1.000.', '10.000 seria um SLO de 99%.', '100.000 seria um SLO de 90%.']]
  };
  return [
    q(1, 'multipla', 'Qual a diferença entre SLI e SLO?', ['SLI é a medida; SLO é a meta para essa medida', 'SLI é a meta; SLO é o contrato com multa', 'São nomes para a mesma coisa', 'SLI mede máquinas; SLO mede pessoas'], 0, 'o-que-e',
      'SLI (indicador) é o número medido, por exemplo "99,95% dos pedidos responderam certo". SLO (objetivo) é a meta para esse número, por exemplo "pelo menos 99,9% em 30 dias". SLA é o contrato com o cliente, que pode ter multa.'),
    q(2, 'vf', 'Uma média de latência baixa garante que quase todos os usuários são atendidos rápido.', V, 1, 'aprofundamento',
      'Falso. A média mistura tudo. Com 99 pedidos de 100 ms e 1 de 10.000 ms, a média é (99 × 100 + 10.000) ÷ 100 = 199 ms: parece bom, mas alguém esperou 10 segundos. Os percentis (p95, p99) mostram os lentos.'),
    q(3, 'cenario', 'O plantão recebe 60 alertas por dia de CPU alta e perdeu uma falha no checkout. O que fazer?', ['Aumentar o número de pessoas no plantão', 'Alertar pelo consumo do orçamento de erro do checkout', 'Desligar todos os alertas', 'Subir o limite de CPU para 100%'], 1, 'aprofundamento',
      'Alerta deve avisar que o cliente está sendo afetado. CPU alta muitas vezes não afeta ninguém. Alertando quando o checkout gasta o orçamento de erro rápido demais, chegam poucos avisos e todos pedem ação.'),
    q(4, 'cenario', 'Um pedido passa por 6 serviços e às vezes demora 3 segundos. Como descobrir em qual?', ['Olhar a CPU de cada máquina', 'Rastreamento distribuído com um identificador repassado entre os serviços', 'Reiniciar os serviços um a um', 'Aumentar o timeout'], 1, 'aprofundamento',
      'No rastreamento distribuído, cada pedido ganha um identificador (trace ID) que passa pelos 6 serviços, e cada um anota quanto tempo gastou. Vendo o pedido lento, aparece onde os 3 segundos foram.'),
    q(5, 'multipla', 'Com SLO de 99,9% em 30 dias e 1 milhão de pedidos no período, quantos podem falhar?', ['100', '1.000', '10.000', '100.000'], 1, 'o-que-e',
      'SLO de 99,9% quer dizer que 100% − 99,9% = 0,1% pode falhar. 0,1% é 0,001. Então 1.000.000 × 0,001 = 1.000 pedidos. Esse é o orçamento de erro do período.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
