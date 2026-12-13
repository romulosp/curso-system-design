/* Questões do módulo "circuit-breaker" (ids circuit-breaker-q1 a circuit-breaker-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'circuit-breaker-q' + n, modulo: 'circuit-breaker', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['circuit-breaker/alg-0', ['Esses nomes não são os estados do padrão.', 'Fechado deixa passar, aberto recusa na hora e meio-aberto testa.', 'O disjuntor não mede velocidade em níveis.', 'São operações de banco, não estados do disjuntor.']],
    2: ['quiz/circuit-breaker-q2', ['Um pagamento não pode ser inventado: não há resposta substituta segura.', 'Para recomendações há fallback; para pagamento, o certo é avisar o erro ou tentar depois.']],
    3: ['quiz/circuit-breaker-q3', ['O disjuntor existe para o site não cair junto.', 'Ele corta a chamada ruim e usa uma resposta substituta.', 'As vendas devem continuar.', 'Recomendações fora do ar não pedem reiniciar o banco.']],
    4: ['circuit-breaker/alg-2', ['O backoff faz o contrário: espera mais a cada tentativa.', 'O sorteio espalha as tentativas e evita uma nova avalanche.', 'O timeout continua necessário.', 'Não guarda nada.']],
    5: ['quiz/circuit-breaker-q5', ['500 threads não cobrem 2.000 chamadas em andamento.', '1.000 req/s × 2 s = 2.000 em espera; com 500 threads, o checkout trava.', 'O problema é o timeout longo, que prende threads.', 'Serviço lento não melhora sozinho sob carga.']],
    6: ['circuit-breaker/alg-4', ['Não é esse o fim.', 'Evita trabalho inútil.', 'Não aumenta o prazo.', 'Não tem relação.']],
    7: ['circuit-breaker/alg-5', ['Só uma camada.', 'Duas camadas.', 'As três se multiplicam.', 'Seriam quatro camadas.']],
    8: ['circuit-breaker/alg-5', ['É a proteção contra a tempestade.', 'Seria falso se cada pedido repetisse sem limite.']],
    9: ['circuit-breaker/met-5', ['Não é a causa.', 'Liberam as threads.', 'Não atua na chamada.', 'Só registrariam o travamento.']],
    10: ['circuit-breaker/met-4', ['É o que ele evita.', 'É o fallback.', 'Só se não houver substituto.', 'Há uma resposta.']]
  };
  return [
    q(1, 'multipla', 'Quais são os três estados do circuit breaker?', ['Ligado, desligado e reiniciando', 'Fechado, aberto e meio-aberto', 'Lento, médio e rápido', 'Leitura, escrita e réplica'], 1, 'aprofundamento',
      'Fechado deixa passar e conta falhas; aberto responde na hora com fallback; meio-aberto testa algumas chamadas.'),
    q(2, 'vf', 'Todo serviço pode ter um fallback razoável, inclusive o pagamento.', V, 1, 'contras',
      'Falso. O fallback precisa ser pensado caso a caso; nem toda função tem plano B. Para pagamento não há resposta degradada aceitável.'),
    q(3, 'cenario', 'O serviço de recomendações cai na Black Friday. O que o circuit breaker permite?', ['Derrubar o site inteiro', 'Mostrar "mais vendidos" no lugar das recomendações personalizadas', 'Recusar todos os pedidos', 'Reiniciar o banco'], 1, 'situacao-ideal',
      'O usuário recebe uma resposta degradada em vez de um erro, e a falha pequena não derruba o sistema.'),
    q(4, 'multipla', 'Por que usar backoff com jitter nos retries?', ['Para tentar mais rápido', 'Para evitar que milhares de clientes tentem de novo no mesmo instante', 'Para eliminar o timeout', 'Para guardar dados em cache'], 1, 'aprofundamento',
      'Sem jitter, as tentativas se sincronizam (thundering herd) e podem derrubar o serviço que tentava se recuperar.'),
    q(5, 'cenario', 'O checkout recebe 1.000 req/s e chama um serviço lento com timeout de 2 s; o pool tem 500 threads. O que acontece?', ['Nada, o pool aguenta', 'São 2.000 threads necessárias, o pool esgota e o checkout cai', 'O timeout de 2 s é curto demais', 'O serviço acelera sozinho'], 1, 'aprofundamento',
      'Pela lei de Little: 1.000 × 2 = 2.000 threads, quatro vezes o pool. Timeout de 200 ms (200 threads) e disjuntor aberto mantêm o checkout vivo.'),
    q(6, 'multipla', 'Por que repassar o tempo restante entre serviços?', ['Para sincronizar relógios', 'Para não gastar trabalho numa resposta que já passou do prazo', 'Para aumentar o timeout', 'Para registrar o usuário'], 1, 'aprofundamento',
      'Quem chamou já desistiu depois do prazo.'),
    q(7, 'cenario', 'Três camadas tentam 3 vezes cada. Quantas chamadas podem chegar ao último serviço por pedido?', ['3', '9', '27', '81'], 2, 'aprofundamento',
      '3 × 3 × 3 = 27.'),
    q(8, 'vf', 'Um orçamento de retries limita as tentativas extras a uma fração do tráfego normal.', V, 0, 'aprofundamento',
      'Verdadeiro. Assim a repetição não amplifica a falha.'),
    q(9, 'cenario', 'Todas as threads ficaram presas esperando um serviço lento. O que faltou?', ['Disco', 'Timeout curto e disjuntor', 'CDN', 'Mais logs'], 1, 'aprofundamento',
      'Sem prazo, a lentidão de fora ocupa tudo.'),
    q(10, 'multipla', 'Com o disjuntor aberto, o que o usuário recebe?', ['Uma espera longa', 'A resposta substituta imediata', 'Sempre um erro 500', 'Nada'], 1, 'aprofundamento',
      'O disjuntor responde sem chamar a dependência.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
