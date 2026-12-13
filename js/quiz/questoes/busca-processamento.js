/* Questões do módulo "busca-processamento". Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'busca-processamento-q' + n, modulo: 'busca-processamento', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['busca-processamento/alg-0', ['Ordem por data não ajuda a achar palavras.', 'Certo: cada termo aponta para os documentos.', 'É uma estrutura de consulta, não um backup.', 'O histórico de buscas não encontra produtos.']],
    2: ['busca-processamento/met-1', ['Perder o índice seria perder o catálogo.', 'Certo: ele é alimentado a partir do banco.']],
    3: ['busca-processamento/alg-3', ['Chegaria até um dia tarde.', 'Certo: cada evento é avaliado na hora.', 'Tarde demais.', 'Backup não analisa nada.']],
    4: ['busca-processamento/alg-1', ['É justamente para texto que ele serve.', 'Certo: quanto mais partes, maior a chance de uma atrasar.', 'CDN não acelera a consulta ao índice.', 'A busca não passa pelo banco.']],
    5: ['busca-processamento/alg-2', ['O começo seria contado duas vezes.', 'Certo: o parcial é descartado.', 'A média de resultados errados continua errada.', 'Os dados ficariam incompletos.']]
  };
  return [
    q(1, 'multipla', 'O que um índice invertido guarda?', ['Os documentos em ordem de data', 'Para cada termo, a lista de documentos que o contêm', 'Uma cópia compactada do banco', 'O histórico de buscas'], 1, 'o-que-e',
      'O índice invertido é como o índice no fim de um livro: para cada palavra, a lista de documentos onde ela aparece. A busca vai direto na lista, sem ler documento por documento.'),
    q(2, 'vf', 'O índice de busca pode ser a única cópia dos dados do catálogo.', V, 1, 'erros',
      'Falso. O índice é uma cópia derivada, organizada para buscar. A fonte da verdade é o banco. Se o índice se corromper, é reconstruído a partir do banco; o contrário não seria confiável.'),
    q(3, 'cenario', 'É preciso bloquear um cartão suspeito segundos depois da compra. Qual processamento?', ['Lote diário', 'Fluxo', 'Relatório mensal', 'Backup incremental'], 1, 'situacao-ideal',
      'Lote processa dados acumulados de tempos em tempos: um lote diário responderia só no dia seguinte. Fluxo processa cada evento quando chega, então a compra suspeita é avaliada em segundos.'),
    q(4, 'cenario', 'A busca precisa consultar 200 partes e o p99 ficou alto. Qual a causa mais provável?', ['O índice invertido não serve para texto', 'A parte mais lenta define o tempo de cada busca', 'Falta de CDN', 'Excesso de réplicas de leitura do banco'], 1, 'aprofundamento',
      'A consulta vai às 200 partes e espera todas. Se cada uma demora muito só 1 vez em 100, com 200 partes quase toda busca pega pelo menos uma lenta. A parte mais lenta define o tempo.'),
    q(5, 'multipla', 'Um lote falhou na metade e será repetido. O que evita valores duplicados?', ['Somar de novo sobre o resultado parcial', 'Gravar numa área nova e trocar só no fim', 'Rodar duas vezes e tirar a média', 'Ignorar a falha'], 1, 'aprofundamento',
      'Se o lote soma por cima do resultado parcial, a primeira metade conta duas vezes. Gravando numa área nova e trocando só no fim, a tentativa que falhou é descartada, e repetir dá sempre o mesmo resultado (idempotente).')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
