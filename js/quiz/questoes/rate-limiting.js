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
    1: ['quiz/rate-limiting-q1', ['Deixar todos entrarem é o que derruba o sistema.', 'Certo: a carga nunca passa da capacidade.', 'Cache reduz leituras, mas não é o papel do rate limiting.', 'Réplica aumenta leitura; não controla a entrada.']],
    2: ['rate-limiting/alg-1', ['Certo: 100 no fim de uma janela e 100 no começo da outra.', 'Seria falso com janela deslizante; a fixa zera a contagem na virada.']],
    3: ['quiz/rate-limiting-q3', ['50 são só as fichas repostas; faltou o balde cheio.', '100 é só o balde; faltaram as 50 repostas.', 'Certo: 100 + 10 × 5 = 150.', '500 seria 100 × 5; o balde não se enche 5 vezes.']],
    4: ['quiz/rate-limiting-q4', ['Ao contrário: ele protege contra quedas.', 'Certo: quem passa do limite recebe o erro 429 ou espera.', 'Limitar pedidos não muda a consistência dos dados.', 'Não exige dividir o banco.']],
    5: ['rate-limiting/met-1', ['Um sistema para 50 mil cai com 2 milhões.', 'Certo: libera o que aguenta e informa a espera.', 'Desligar perde todas as vendas.', 'Um servidor a mais não cobre uma diferença de 40 vezes.']],
    6: ['rate-limiting/alg-4', ['Só continuaria 100 com contador compartilhado.', 'Certo: são quatro cotas separadas, até 400.', 'Ao contrário: ele passa mais.', 'Muda: o limite efetivo quadruplica.']],
    7: ['rate-limiting/alg-5', ['O pagamento é o mais importante.', 'Certo: a compra continua sem elas.', 'Cortar tudo derruba a loja.', 'Sem login não se compra.']],
    8: ['rate-limiting/met-4', ['Certo: o cabeçalho Retry-After serve para isso.', 'Seria falso se o HTTP não previsse o cabeçalho.']],
    9: ['rate-limiting/met-4', ['Certo: são as duas causas prováveis.', 'A cor da página não causa recusas.', 'DNS não gera erro 429.', 'Backup não explica recusas.']],
    10: ['rate-limiting/met-5', ['Só enfeitar o painel não gera ação.', 'Certo: orienta o ajuste do limite ou uma alternativa.', 'Medir não tem o objetivo de aumentar latência.', 'Trocar de algoritmo não decorre dessa medida.']]
  };
  return [
    q(1, 'multipla', 'Qual é o objetivo do rate limiting e da sala de espera?', ['Deixar todo mundo entrar ao mesmo tempo', 'Garantir que o sistema nunca receba mais carga do que aguenta', 'Aumentar o cache', 'Replicar o banco'], 1, 'pros',
      'Todo sistema tem um limite medido. Se chegam mais pedidos que esse limite, a fila interna cresce, a latência explode e ele cai para todo mundo. O rate limiting recusa o excesso e a sala de espera o segura do lado de fora: quem está dentro é bem atendido.'),
    q(2, 'vf', 'No algoritmo de janela fixa, é possível passar o dobro do limite na virada da janela.', V, 0, 'aprofundamento',
      'Verdadeiro. Na janela fixa o contador zera a cada minuto cheio. Com limite de 100 por minuto, alguém faz 100 pedidos às 12:00:59 e mais 100 às 12:01:00: 200 em 2 segundos, sem quebrar a regra. A janela deslizante olha sempre os últimos 60 segundos e não permite isso.'),
    q(3, 'cenario', 'Um balde de fichas tem capacidade B = 100 e recebe R = 10 fichas por segundo. Quantas requisições passam no máximo em 5 segundos, começando com o balde cheio?', ['50', '100', '150', '500'], 2, 'aprofundamento',
      'O balde começa com 100 fichas (capacidade B) e ganha 10 por segundo (R). Cada requisição gasta 1 ficha. Em 5 segundos há as 100 guardadas mais 10 × 5 = 50 novas, total 150. A regra geral é B + R × t: B é a rajada permitida e R é a média no longo prazo.'),
    q(4, 'multipla', 'Qual é uma desvantagem do rate limiting?', ['O sistema cai com mais frequência', 'Parte dos usuários é recusada ou espera', 'Os dados ficam inconsistentes', 'Exige sharding'], 1, 'contras',
      'O limite protege o sistema recusando ou atrasando quem passa dele, e isso tem custo: gente frustrada. E se o número estiver baixo demais, clientes legítimos são bloqueados. Por isso o limite sai de medição e é acompanhado.'),
    q(5, 'cenario', 'A venda de ingressos de um grande show atrai 2 milhões de pessoas para um sistema que atende 50 mil por vez. O que fazer?', ['Deixar todos entrarem e torcer', 'Sala de espera que libera a taxa que o sistema aguenta, com tempo estimado visível', 'Desligar o site', 'Adicionar só um servidor'], 1, 'situacao-ideal',
      'Chegam 2 milhões e cabem 50 mil: 2.000.000 ÷ 50.000 = 40 vezes mais que o possível. Nenhum ajuste pequeno cobre isso. A sala de espera segura as pessoas fora do sistema, libera no ritmo que ele aguenta e mostra a posição e o tempo estimado.'),
    q(6, 'multipla', 'Com 4 servidores e um limite de 100 por cliente, o que acontece se cada um contar sozinho?', ['O limite continua 100', 'O cliente pode fazer até cerca de 400', 'O cliente é bloqueado', 'Nada muda'], 1, 'aprofundamento',
      'Se cada servidor tem seu próprio contador, cada um permite 100 sem saber dos outros. Com o balanceador espalhando os pedidos, o cliente consegue 4 × 100 = 400. Para o limite valer para o conjunto, o contador precisa ser compartilhado (por exemplo, no Redis).'),
    q(7, 'cenario', 'Na sobrecarga, o que descartar primeiro numa loja?', ['O pagamento', 'As recomendações de produtos', 'Tudo ao mesmo tempo', 'O login'], 1, 'aprofundamento',
      'Quando não há capacidade para tudo, corta-se o que menos atrapalha o objetivo da pessoa. Sem recomendações ela ainda compra; sem pagamento ou login, não. Essa ordem de prioridade precisa ser decidida antes da crise.'),
    q(8, 'vf', 'Uma resposta 429 pode dizer ao cliente quanto esperar antes de tentar de novo.', V, 0, 'aprofundamento',
      'Verdadeiro. O erro 429 ("muitas requisições") pode vir com o cabeçalho Retry-After, que informa em quantos segundos tentar de novo. Um cliente bem feito espera esse tempo em vez de insistir na hora e piorar a carga.'),
    q(9, 'cenario', 'As recusas subiram para 25% sem sinal de abuso. O que investigar?', ['Se o limite está apertado ou a capacidade ficou curta', 'A cor da página', 'O DNS', 'O backup'], 0, 'aprofundamento',
      '25% de recusa significa 1 em cada 4 pedidos barrado. Sem sinal de abuso, são usuários normais. Ou o limite foi configurado baixo demais, ou a capacidade real diminuiu (um servidor a menos, um banco mais lento). Meça as duas coisas.'),
    q(10, 'multipla', 'Para que medir o uso da cota por cliente?', ['Decorar o painel', 'Achar quem vive no teto e ajustar limites ou oferecer alternativa', 'Aumentar a latência', 'Trocar o algoritmo todo dia'], 1, 'aprofundamento',
      'Saber quanto cada cliente usa da própria cota mostra quem vive no limite (talvez precise de plano maior ou de uma exportação em lote) e quem usa pouco. Com isso se ajustam limites com base em fatos.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
