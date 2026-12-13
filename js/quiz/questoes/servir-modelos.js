/* Questões do módulo "servir-modelos". Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'servir-modelos-q' + n, modulo: 'servir-modelos', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['servir-modelos/alg-1', ['Só permite esperar mais.', 'O texto aparece aos poucos.', 'Dobra o custo.', 'Atrasa ainda mais.']],
    2: ['servir-modelos/alg-0', ['A máquina deixa de ficar ociosa.', 'O ganho total é grande, mesmo que cada pedido fique um pouco mais lento.']],
    3: ['servir-modelos/met-1', ['Fariam só 5.000.', '4 × 2.500 = 10.000.', 'Muito além do necessário.', 'Dez vezes mais que o preciso.']],
    4: ['servir-modelos/alg-2', ['Aumenta o custo.', 'Gasta o grande só onde precisa.', 'Gastaria mais.', 'Gera mais tokens e mais custo.']],
    5: ['servir-modelos/alg-2', ['Piora o excesso.', 'O pedido é atendido um pouco depois.', 'Perde o trabalho do usuário.', 'Contorna a regra e não resolve.']]
  };
  return [
    q(1, 'multipla', 'Como fazer a pessoa ver algo cedo numa resposta longa?', ['Aumentar o timeout', 'Transmitir os tokens conforme são gerados', 'Gerar duas respostas', 'Guardar a resposta no banco antes de mostrar'], 1, 'aprofundamento',
      'A transmissão reduz o tempo até o primeiro trecho.'),
    q(2, 'vf', 'Juntar pedidos em lote contínuo aumenta o total de tokens por segundo de uma GPU.', V, 0, 'pros',
      'Verdadeiro. A GPU calcula vários pedidos no mesmo passo.'),
    q(3, 'multipla', 'Chegam 10.000 tokens por segundo a gerar e cada GPU faz 2.500. Quantas GPUs, sem folga?', ['2', '4', '10', '40'], 1, 'aprofundamento',
      '10.000 ÷ 2.500 = 4; na prática soma-se folga.'),
    q(4, 'cenario', 'O custo está alto e a maioria dos pedidos é classificação simples. O que fazer?', ['Usar o maior modelo para errar menos', 'Rotear os simples para um modelo menor e avaliar a qualidade', 'Desligar o cache', 'Aumentar o tamanho das respostas'], 1, 'trade-off',
      'Modelos menores resolvem tarefas simples por fração do custo.'),
    q(5, 'cenario', 'O fornecedor passa a recusar pedidos por limite de uso no pico. Qual a reação?', ['Repetir na hora, sem parar', 'Enfileirar, repetir com espera crescente e ter um substituto', 'Mostrar erro e descartar', 'Criar várias contas'], 1, 'aprofundamento',
      'Espera crescente e fila absorvem o pico sem piorar o limite.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
