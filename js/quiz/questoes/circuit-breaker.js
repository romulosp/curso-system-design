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
    1: ['circuit-breaker/alg-0', ['Não são os estados do padrão.', 'Certo: passa, recusa e testa.', 'O disjuntor não classifica velocidade.', 'São operações de banco.']],
    2: ['quiz/circuit-breaker-q2', ['Um pagamento não pode ser inventado.', 'Certo: o plano B é pensado caso a caso.']],
    3: ['quiz/circuit-breaker-q3', ['O disjuntor existe para o site não cair junto.', 'Certo: corta a chamada ruim e usa o substituto.', 'As vendas devem continuar.', 'Não há motivo para reiniciar o banco.']],
    4: ['circuit-breaker/alg-2', ['O backoff faz o contrário: espera mais.', 'Certo: evita a avalanche sincronizada.', 'O timeout continua necessário.', 'Não guarda dado nenhum.']],
    5: ['quiz/circuit-breaker-q5', ['500 threads não cobrem 2.000 chamadas em andamento.', 'Certo: faltam 1.500 threads e o checkout cai.', 'O problema é o timeout longo demais, não curto.', 'Serviço lento não melhora sozinho sob carga.']],
    6: ['circuit-breaker/alg-4', ['Não serve para sincronizar relógios.', 'Certo: evita trabalho inútil.', 'Não aumenta o prazo.', 'Não tem relação com cadastro.']],
    7: ['circuit-breaker/alg-5', ['3 seria com uma única camada.', '9 seria com duas camadas.', 'Certo: as três camadas se multiplicam.', '81 seriam quatro camadas.']],
    8: ['circuit-breaker/alg-5', ['Certo: protege contra a tempestade de tentativas.', 'Seria falso se cada pedido repetisse sem limite.']],
    9: ['circuit-breaker/met-5', ['Disco não é a causa.', 'Certo: liberam as threads.', 'CDN não atua nessa chamada.', 'Logs só registrariam o travamento.']],
    10: ['circuit-breaker/met-4', ['É justamente o que ele evita.', 'Certo: resposta substituta imediata.', 'Erro só quando não há substituto.', 'Há sempre uma resposta.']]
  };
  return [
    q(1, 'multipla', 'Quais são os três estados do circuit breaker?', ['Ligado, desligado e reiniciando', 'Fechado, aberto e meio-aberto', 'Lento, médio e rápido', 'Leitura, escrita e réplica'], 1, 'aprofundamento',
      'Fechado é o normal: as chamadas passam e as falhas são contadas. Passou do limite, abre: responde na hora com o plano B, sem chamar. Depois de um tempo fica meio-aberto: deixa algumas chamadas de teste; se derem certo, fecha; se falharem, abre de novo. O nome vem do disjuntor elétrico, em que "fechado" deixa a corrente passar.'),
    q(2, 'vf', 'Todo serviço pode ter um fallback razoável, inclusive o pagamento.', V, 1, 'contras',
      'Falso. Fallback é uma resposta substituta aceitável. Para recomendações, "mais vendidos" serve. Para pagamento não existe substituto: fingir que cobrou dá prejuízo. O certo é avisar o erro ou tentar depois com segurança.'),
    q(3, 'cenario', 'O serviço de recomendações cai na Black Friday. O que o circuit breaker permite?', ['Derrubar o site inteiro', 'Mostrar "mais vendidos" no lugar das recomendações personalizadas', 'Recusar todos os pedidos', 'Reiniciar o banco'], 1, 'situacao-ideal',
      'Com o serviço de recomendações fora, o disjuntor abre e para de chamá-lo. A página do produto abre na hora mostrando "mais vendidos". A venda continua, só com menos personalização.'),
    q(4, 'multipla', 'Por que usar backoff com jitter nos retries?', ['Para tentar mais rápido', 'Para evitar que milhares de clientes tentem de novo no mesmo instante', 'Para eliminar o timeout', 'Para guardar dados em cache'], 1, 'aprofundamento',
      'Backoff é esperar cada vez mais entre tentativas (1 s, 2 s, 4 s). Se milhares de clientes falharam juntos, todos tentariam de novo juntos. O jitter soma um sorteio à espera, espalhando as tentativas e dando fôlego ao serviço.'),
    q(5, 'cenario', 'O checkout recebe 1.000 req/s e chama um serviço lento com timeout de 2 s; o pool tem 500 threads. O que acontece?', ['Nada, o pool aguenta', 'São 2.000 threads necessárias, o pool esgota e o checkout cai', 'O timeout de 2 s é curto demais', 'O serviço acelera sozinho'], 1, 'aprofundamento',
      'Lei de Little: threads ocupadas = pedidos por segundo × segundos que cada um espera = 1.000 × 2 = 2.000. Há só 500. Em 500 ÷ 1.000 = 0,5 segundo todas ficam presas e o checkout para de atender, por causa de um serviço secundário.'),
    q(6, 'multipla', 'Por que repassar o tempo restante entre serviços?', ['Para sincronizar relógios', 'Para não gastar trabalho numa resposta que já passou do prazo', 'Para aumentar o timeout', 'Para registrar o usuário'], 1, 'aprofundamento',
      'O usuário não espera para sempre. Se ele tinha 2 s e o primeiro serviço gastou 1,8 s, sobram 0,2 s; um serviço que precisa de 1 s deve desistir já, pois a resposta chegaria tarde e ninguém a usaria.'),
    q(7, 'cenario', 'Três camadas tentam 3 vezes cada. Quantas chamadas podem chegar ao último serviço por pedido?', ['3', '9', '27', '81'], 2, 'aprofundamento',
      '"Tentar 3 vezes" são 3 chamadas. A primeira camada faz 3; cada uma delas faz a segunda camada fazer 3 (9); cada uma dessas faz a terceira fazer 3: 3 × 3 × 3 = 27 chamadas no último serviço, para um único pedido. Por isso se repete em uma camada só.'),
    q(8, 'vf', 'Um orçamento de retries limita as tentativas extras a uma fração do tráfego normal.', V, 0, 'aprofundamento',
      'Verdadeiro. O orçamento define, por exemplo, que repetições podem ser no máximo 10% do tráfego: com 1.000 pedidos, até 100 tentativas extras. Numa falha geral o sistema para de insistir em vez de multiplicar a carga.'),
    q(9, 'cenario', 'Todas as threads ficaram presas esperando um serviço lento. O que faltou?', ['Disco', 'Timeout curto e disjuntor', 'CDN', 'Mais logs'], 1, 'aprofundamento',
      'Sem timeout, a thread espera enquanto o outro demorar. Com timeout curto ela é liberada logo; com o disjuntor aberto, a chamada nem é feita. Os dois juntos impedem a lentidão de um serviço ocupar todos os recursos.'),
    q(10, 'multipla', 'Com o disjuntor aberto, o que o usuário recebe?', ['Uma espera longa', 'A resposta substituta imediata', 'Sempre um erro 500', 'Nada'], 1, 'aprofundamento',
      'Com o disjuntor aberto a dependência não é chamada: a resposta substituta (fallback) volta na hora. O usuário recebe algo útil e rápido em vez de esperar o timeout.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
