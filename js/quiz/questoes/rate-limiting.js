/* Questões do módulo "rate-limiting" (ids rate-limiting-q1 a rate-limiting-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'rate-limiting-q' + n, modulo: 'rate-limiting', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['quiz/rate-limiting-q1', ['Deixar todos entrarem é o que derruba o sistema.', 'Ele limita a entrada para a carga nunca passar da capacidade.', 'Cache reduz leituras, mas não é o que o rate limiting faz.', 'Réplica aumenta capacidade de leitura; não controla a entrada.']],
    2: ['rate-limiting/alg-1', ['100 no fim de uma janela e 100 no começo da outra passam: 200 em poucos segundos.', 'Seria falso com janela deslizante; a janela fixa zera a contagem na virada.']],
    3: ['quiz/rate-limiting-q3', ['50 são só as fichas repostas em 5 s; falta o balde cheio.', '100 é só o balde; faltam as 50 repostas.', '100 do balde + 10 × 5 repostas = 150.', '500 seria multiplicar B por 5; o balde não passa de 100.']],
    4: ['quiz/rate-limiting-q4', ['Ao contrário: ele protege contra quedas.', 'Quem passa do limite recebe 429 ou espera na fila.', 'Limitar pedidos não muda a consistência dos dados.', 'Não exige dividir o banco.']],
    5: ['rate-limiting/met-1', ['2 milhões num sistema de 50 mil derruba tudo.', 'A sala de espera segura a multidão e libera o que o sistema aguenta, informando a espera.', 'Desligar perde todas as vendas.', 'Um servidor não cobre uma diferença de 40 vezes.']],
    6: ['rate-limiting/alg-4', ['Só com contador compartilhado.', 'São quatro cotas separadas.', 'Ao contrário, passa mais.', 'O limite efetivo quadruplica.']],
    7: ['rate-limiting/alg-5', ['É o mais importante.', 'A compra continua sem elas.', 'Derruba a loja inteira.', 'Impede de comprar.']],
    8: ['rate-limiting/met-4', ['Ajuda o cliente a se comportar.', 'Seria falso se o HTTP não previsse o cabeçalho.']],
    9: ['rate-limiting/met-4', ['São as duas causas prováveis.', 'Não afeta recusas.', 'Não gera 429.', 'Não afeta recusas.']],
    10: ['rate-limiting/met-5', ['Não gera ação.', 'Orienta a conversa e o limite.', 'Não é objetivo.', 'Não decorre da medida.']]
  };
  return [
    q(1, 'multipla', 'Qual é o objetivo do rate limiting e da sala de espera?', ['Deixar todo mundo entrar ao mesmo tempo', 'Garantir que o sistema nunca receba mais carga do que aguenta', 'Aumentar o cache', 'Replicar o banco'], 1, 'pros',
      'Limitar a entrada protege o sistema: é melhor atender bem 50 mil pessoas por vez do que cair para 2 milhões.'),
    q(2, 'vf', 'No algoritmo de janela fixa, é possível passar o dobro do limite na virada da janela.', V, 0, 'aprofundamento',
      'Verdadeiro. O fim de uma janela e o começo da seguinte somam o limite duas vezes em poucos segundos. A janela deslizante evita isso.'),
    q(3, 'cenario', 'Um balde de fichas tem capacidade B = 100 e recebe R = 10 fichas por segundo. Quantas requisições passam no máximo em 5 segundos, começando com o balde cheio?', ['50', '100', '150', '500'], 2, 'aprofundamento',
      'No máximo B + R × t = 100 + 10 × 5 = 150. O balde permite rajadas de até B com média R.'),
    q(4, 'multipla', 'Qual é uma desvantagem do rate limiting?', ['O sistema cai com mais frequência', 'Parte dos usuários é recusada ou espera', 'Os dados ficam inconsistentes', 'Exige sharding'], 1, 'contras',
      'Limites recusam ou atrasam parte de quem está fora, e limites mal calibrados bloqueiam clientes legítimos.'),
    q(5, 'cenario', 'A venda de ingressos de um grande show atrai 2 milhões de pessoas para um sistema que atende 50 mil por vez. O que fazer?', ['Deixar todos entrarem e torcer', 'Sala de espera que libera a taxa que o sistema aguenta, com tempo estimado visível', 'Desligar o site', 'Adicionar só um servidor'], 1, 'situacao-ideal',
      'Uma fila virtual libera os usuários no ritmo da capacidade e informa o tempo estimado aos demais.'),
    q(6, 'multipla', 'Com 4 servidores e um limite de 100 por cliente, o que acontece se cada um contar sozinho?', ['O limite continua 100', 'O cliente pode fazer até cerca de 400', 'O cliente é bloqueado', 'Nada muda'], 1, 'aprofundamento',
      'Cada contador local libera 100.'),
    q(7, 'cenario', 'Na sobrecarga, o que descartar primeiro numa loja?', ['O pagamento', 'As recomendações de produtos', 'Tudo ao mesmo tempo', 'O login'], 1, 'aprofundamento',
      'Descarta-se o que menos afeta o objetivo do usuário.'),
    q(8, 'vf', 'Uma resposta 429 pode dizer ao cliente quanto esperar antes de tentar de novo.', V, 0, 'aprofundamento',
      'Verdadeiro. O cabeçalho Retry-After serve para isso.'),
    q(9, 'cenario', 'As recusas subiram para 25% sem sinal de abuso. O que investigar?', ['Se o limite está apertado ou a capacidade ficou curta', 'A cor da página', 'O DNS', 'O backup'], 0, 'aprofundamento',
      'Recusa alta com uso legítimo é problema de calibragem ou capacidade.'),
    q(10, 'multipla', 'Para que medir o uso da cota por cliente?', ['Decorar o painel', 'Achar quem vive no teto e ajustar limites ou oferecer alternativa', 'Aumentar a latência', 'Trocar o algoritmo todo dia'], 1, 'aprofundamento',
      'Mostra quem precisa de outra solução.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
