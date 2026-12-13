/* Questões do módulo "busca-contexto". Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'busca-contexto-q' + n, modulo: 'busca-contexto', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['busca-contexto/alg-1', ['Não serve para reconstruir o arquivo.', 'A busca compara proximidade.', 'Não protege o conteúdo.', 'Permissão é outro metadado.']],
    2: ['busca-contexto/alg-3', ['Uma instrução pode ser contornada.', 'O que não entra no pedido não pode vazar.']],
    3: ['busca-contexto/alg-2', ['O problema está na busca, não na geração.', 'As palavras pegam o código.', 'Só varia o texto.', 'Não traz o trecho que faltou.']],
    4: ['busca-contexto/alg-0', ['O modelo só vê o que recebe.', 'O trecho antigo é substituído.', 'Traria ainda mais texto antigo.', 'O índice continuaria velho.']],
    5: ['busca-contexto/met-0', ['Não separa as etapas.', 'Isola a etapa de busca.', 'É tentativa sem diagnóstico.', 'Mede custo, não acerto.']]
  };
  return [
    q(1, 'multipla', 'Para que serve o vetor (embedding) de um trecho?', ['Compactar o arquivo', 'Representar o significado para achar trechos parecidos com a pergunta', 'Criptografar o conteúdo', 'Definir quem pode ler'], 1, 'o-que-e',
      'Textos de sentido próximo ficam com vetores próximos.'),
    q(2, 'vf', 'Pedir ao modelo que não revele salários é suficiente para proteger essa informação.', V, 1, 'erros',
      'Falso. O filtro precisa ser aplicado na busca, para o trecho nem chegar ao modelo.'),
    q(3, 'cenario', 'A busca por vetores não acha o produto quando a pessoa digita o código "XR-200". O que ajuda?', ['Um modelo maior', 'Busca híbrida, com palavras exatas e vetores', 'Mais temperatura na geração', 'Aumentar o tamanho da resposta'], 1, 'aprofundamento',
      'Códigos e nomes são melhor achados por correspondência exata.'),
    q(4, 'cenario', 'O assistente responde com uma política antiga. Qual a correção?', ['Pedir ao modelo para ser atual', 'Reindexar quando o documento muda e guardar a versão', 'Aumentar o número de trechos', 'Trocar de fornecedor'], 1, 'aprofundamento',
      'O índice precisa acompanhar a fonte.'),
    q(5, 'multipla', 'Como saber se o problema está na busca ou na geração?', ['Olhar só a satisfação geral', 'Medir se o trecho correto foi recuperado num conjunto de perguntas conhecidas', 'Trocar o modelo e ver', 'Contar os tokens'], 1, 'aprofundamento',
      'Se o trecho certo não veio, o problema é a busca; se veio e a resposta errou, é a geração.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
