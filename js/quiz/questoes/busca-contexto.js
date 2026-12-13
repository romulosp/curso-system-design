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
    1: ['busca-contexto/alg-1', ['Não serve para reconstruir o arquivo.', 'Certo: permite achar trechos parecidos com a pergunta.', 'Não protege o conteúdo.', 'Permissão é guardada à parte.']],
    2: ['busca-contexto/alg-3', ['Uma instrução pode ser contornada.', 'Certo: o que não entra no pedido não pode vazar.']],
    3: ['busca-contexto/alg-2', ['O problema está na busca, não na geração.', 'Certo: a busca por palavras acha o código.', 'Temperatura só varia o texto gerado.', 'Resposta maior não traz o trecho que faltou.']],
    4: ['busca-contexto/alg-0', ['O modelo só vê o que recebe.', 'Certo: o trecho antigo é substituído.', 'Viria ainda mais texto antigo.', 'O índice continuaria desatualizado.']],
    5: ['busca-contexto/met-0', ['Não separa as etapas.', 'Certo: isola a etapa de busca.', 'É tentativa sem diagnóstico.', 'Mede custo, não acerto.']]
  };
  return [
    q(1, 'multipla', 'Para que serve o vetor (embedding) de um trecho?', ['Compactar o arquivo', 'Representar o significado para achar trechos parecidos com a pergunta', 'Criptografar o conteúdo', 'Definir quem pode ler'], 1, 'o-que-e',
      'O embedding é uma lista de números que representa o sentido do texto. Textos com sentido parecido ficam com números próximos, então "posso devolver?" encontra o trecho sobre "política de trocas" mesmo sem as mesmas palavras.'),
    q(2, 'vf', 'Pedir ao modelo que não revele salários é suficiente para proteger essa informação.', V, 1, 'erros',
      'Falso. Se o salário está no texto enviado ao modelo, uma pergunta esperta pode fazê-lo repetir. A proteção segura é filtrar por permissão na busca: o trecho proibido nem é enviado.'),
    q(3, 'cenario', 'A busca por vetores não acha o produto quando a pessoa digita o código "XR-200". O que ajuda?', ['Um modelo maior', 'Busca híbrida, com palavras exatas e vetores', 'Mais temperatura na geração', 'Aumentar o tamanho da resposta'], 1, 'aprofundamento',
      'A busca por vetores compara sentido, e um código como "XR-200" não tem sentido, só grafia. A busca híbrida junta a busca por palavra exata (pega o código) com a busca por vetores (pega sinônimos).'),
    q(4, 'cenario', 'O assistente responde com uma política antiga. Qual a correção?', ['Pedir ao modelo para ser atual', 'Reindexar quando o documento muda e guardar a versão', 'Aumentar o número de trechos', 'Trocar de fornecedor'], 1, 'aprofundamento',
      'O assistente responde com o que a busca entrega. Se o índice guarda a versão velha, a resposta será velha. Reindexar quando o documento muda, guardando a versão, troca o trecho antigo pelo novo.'),
    q(5, 'multipla', 'Como saber se o problema está na busca ou na geração?', ['Olhar só a satisfação geral', 'Medir se o trecho correto foi recuperado num conjunto de perguntas conhecidas', 'Trocar o modelo e ver', 'Contar os tokens'], 1, 'aprofundamento',
      'São duas etapas: achar o trecho e escrever a resposta. Com um conjunto de perguntas em que se sabe o trecho certo, mede-se se ele foi recuperado. Se não veio, o problema é a busca; se veio e a resposta errou, é a geração.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
