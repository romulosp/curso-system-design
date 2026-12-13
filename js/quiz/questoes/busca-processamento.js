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
    1: ['busca-processamento/alg-0', ['Ordem por data não ajuda a achar palavras.', 'Termo aponta para documentos.', 'É uma estrutura de consulta, não um backup.', 'O histórico não encontra produtos.']],
    2: ['busca-processamento/met-1', ['Perder o índice seria perder o catálogo.', 'Ele é alimentado a partir do banco.']],
    3: ['busca-processamento/alg-3', ['Chegaria um dia tarde.', 'O evento é avaliado na hora.', 'Tarde demais.', 'Não analisa nada.']],
    4: ['busca-processamento/alg-1', ['É justamente para isso que ele serve.', 'Quanto mais partes, maior a chance de uma atrasar.', 'CDN não acelera a consulta ao índice.', 'A busca não passa pelo banco.']],
    5: ['busca-processamento/alg-2', ['Contaria o começo duas vezes.', 'O resultado parcial é descartado.', 'A média de errado continua errada.', 'Os dados ficariam incompletos.']]
  };
  return [
    q(1, 'multipla', 'O que um índice invertido guarda?', ['Os documentos em ordem de data', 'Para cada termo, a lista de documentos que o contêm', 'Uma cópia compactada do banco', 'O histórico de buscas'], 1, 'o-que-e',
      'É a estrutura que permite achar documentos sem ler todos.'),
    q(2, 'vf', 'O índice de busca pode ser a única cópia dos dados do catálogo.', V, 1, 'erros',
      'Falso. O índice é derivado: a verdade fica no banco e o índice pode ser reconstruído.'),
    q(3, 'cenario', 'É preciso bloquear um cartão suspeito segundos depois da compra. Qual processamento?', ['Lote diário', 'Fluxo', 'Relatório mensal', 'Backup incremental'], 1, 'situacao-ideal',
      'A reação em segundos pede processar cada evento na chegada.'),
    q(4, 'cenario', 'A busca precisa consultar 200 partes e o p99 ficou alto. Qual a causa mais provável?', ['O índice invertido não serve para texto', 'A parte mais lenta define o tempo de cada busca', 'Falta de CDN', 'Excesso de réplicas de leitura do banco'], 1, 'aprofundamento',
      'No espalhar e juntar, basta uma parte lenta para atrasar a resposta.'),
    q(5, 'multipla', 'Um lote falhou na metade e será repetido. O que evita valores duplicados?', ['Somar de novo sobre o resultado parcial', 'Gravar numa área nova e trocar só no fim', 'Rodar duas vezes e tirar a média', 'Ignorar a falha'], 1, 'aprofundamento',
      'Com saída idempotente, repetir dá o mesmo resultado.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
