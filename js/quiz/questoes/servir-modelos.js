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
    1: ['servir-modelos/alg-1', ['Só permite esperar mais.', 'Certo: o texto aparece aos poucos.', 'Dobraria o custo.', 'Atrasaria ainda mais.']],
    2: ['servir-modelos/alg-0', ['Certo: a máquina deixa de ficar ociosa.', 'O total sobe, mesmo que cada pedido fique um pouco mais lento.']],
    3: ['servir-modelos/met-1', ['2 fariam só 5.000 tokens por segundo.', 'Certo: 4 × 2.500 = 10.000.', 'Muito além do necessário.', 'Dez vezes mais que o preciso.']],
    4: ['servir-modelos/alg-2', ['Aumentaria o custo.', 'Certo: o modelo grande fica só para o que precisa.', 'Sem cache se gastaria mais.', 'Respostas maiores geram mais tokens e custo.']],
    5: ['servir-modelos/alg-2', ['Insistir na hora piora o excesso.', 'Certo: o pedido é atendido um pouco depois.', 'O trabalho do usuário se perde.', 'Contorna a regra do fornecedor e não resolve.']]
  };
  return [
    q(1, 'multipla', 'Como fazer a pessoa ver algo cedo numa resposta longa?', ['Aumentar o timeout', 'Transmitir os tokens conforme são gerados', 'Gerar duas respostas', 'Guardar a resposta no banco antes de mostrar'], 1, 'aprofundamento',
      'O modelo gera o texto pedaço por pedaço (token). Se o servidor envia cada um assim que sai, a pessoa começa a ler em cerca de 1 segundo, mesmo que a resposta inteira leve 12.'),
    q(2, 'vf', 'Juntar pedidos em lote contínuo aumenta o total de tokens por segundo de uma GPU.', V, 0, 'pros',
      'Verdadeiro. A GPU calcula muito mais rápido quando processa vários pedidos no mesmo passo. No lote contínuo, quando um termina, outro entra na hora. Cada pedido pode ficar um pouco mais lento, mas o total por segundo sobe bastante.'),
    q(3, 'multipla', 'Chegam 10.000 tokens por segundo a gerar e cada GPU faz 2.500. Quantas GPUs, sem folga?', ['2', '4', '10', '40'], 1, 'aprofundamento',
      'Divida o que precisa gerar pelo que cada GPU gera: 10.000 ÷ 2.500 = 4 GPUs. É o mínimo, com elas a 100%; na prática soma-se folga (por exemplo 50%, ficando 6).'),
    q(4, 'cenario', 'O custo está alto e a maioria dos pedidos é classificação simples. O que fazer?', ['Usar o maior modelo para errar menos', 'Rotear os simples para um modelo menor e avaliar a qualidade', 'Desligar o cache', 'Aumentar o tamanho das respostas'], 1, 'trade-off',
      'O custo acompanha o tamanho do modelo e o número de tokens. Classificar texto é simples e um modelo pequeno costuma resolver por uma fração do preço. Mede-se a qualidade antes, para confirmar que não piorou.'),
    q(5, 'cenario', 'O fornecedor passa a recusar pedidos por limite de uso no pico. Qual a reação?', ['Repetir na hora, sem parar', 'Enfileirar, repetir com espera crescente e ter um substituto', 'Mostrar erro e descartar', 'Criar várias contas'], 1, 'aprofundamento',
      'O limite de uso é temporário. Guarda-se o pedido numa fila, tenta-se de novo esperando cada vez mais (1 s, 2 s, 4 s) e, se preciso, usa-se um modelo substituto. A pessoa espera um pouco em vez de ver erro.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
