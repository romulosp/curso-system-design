/* Padrão 8 · Circuit breaker e resiliência (fonte: Guia dos 10 padrões, nível 4). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'circuit-breaker', nivel: 4, ordem: 2, numero: 8,
    titulo: 'Circuit breaker e resiliência',
    resumo: 'Um disjuntor que para de chamar o serviço doente e responde na hora com um plano B.',
    oQueE: [
      'Quando um serviço depende de outro que está lento ou fora do ar, continuar chamando só piora: as requisições se acumulam e a falha se espalha em cascata.',
      'O circuit breaker funciona como o disjuntor de casa. Depois de várias falhas seguidas, ele abre e passa a responder na hora com um plano B (fallback). De tempos em tempos, deixa uma chamada passar para testar se o serviço voltou.',
      'Ele costuma vir junto de três aliados: timeout curto em toda chamada, retry com espera crescente e aleatória (backoff com jitter) e bulkhead, que separa recursos para que um serviço ruim não consuma todas as conexões.'
    ],
    situacaoIdeal: 'O serviço de recomendações de uma loja cai na Black Friday. Com circuit breaker, a página do produto continua abrindo e mostra "mais vendidos" no lugar das recomendações personalizadas.',
    pros: [
      'Evita que uma falha pequena derrube o sistema inteiro',
      'O usuário recebe uma resposta degradada em vez de um erro',
      'Dá tempo para o serviço com problema se recuperar sem ser bombardeado'
    ],
    contras: [
      'Calibrar limites (quantas falhas, quanto tempo aberto) exige testes e ajustes',
      'O fallback precisa ser pensado caso a caso; nem toda função tem plano B (pagamento não tem)',
      'Retries mal configurados multiplicam a carga e causam o problema que deveriam evitar'
    ],
    tradeOff: 'Disponibilidade do todo em troca de entregar funcionalidade reduzida durante a falha.',
    exemplos: [
      'A Netflix popularizou o padrão com a biblioteca Hystrix e criou o Chaos Monkey, que derruba servidores de propósito em produção para provar que o sistema aguenta.',
      'Hoje bibliotecas como Resilience4j e service meshes como Istio oferecem circuit breaker pronto.'
    ],
    estudoDeCaso: {
      titulo: 'As tentativas que viraram ataque',
      situacao: 'Três camadas tentavam 3 vezes cada. Como uma multiplica a outra (3 × 3 × 3), uma lentidão de 30 segundos virou até 27 vezes mais tráfego no serviço.',
      decisao: 'Repetir só na camada mais externa, com espera sorteada e um limite (orçamento) de repetições de no máximo 10% do tráfego normal.',
      resultado: 'Na falha seguinte, o serviço recebeu pouco tráfego extra e voltou sozinho.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Máquina de três estados', explicacao: 'Fechado: chamadas passam e falhas são contadas. Aberto: chamadas são recusadas na hora com fallback. Meio-aberto: depois do tempo de espera, algumas chamadas de teste passam; se derem certo, fecha; se falharem, abre de novo.' },
        { nome: 'Janela deslizante de falhas', explicacao: 'Em vez de contar falhas seguidas, mede a taxa de erro nas últimas N chamadas ou segundos (ex.: abre se mais de 50% de 20 chamadas falharem), com volume mínimo para não abrir por acaso.' },
        { nome: 'Backoff exponencial com jitter', explicacao: 'A espera dobra a cada tentativa: base × 2^tentativa. Com base de 1 s: 1 s, 2 s, 4 s. Um sorteio sobre o valor (jitter) impede que milhares de clientes tentem de novo no mesmo instante (thundering herd).' },
        { nome: 'Bulkhead', explicacao: 'Cada dependência tem seu próprio pool de conexões ou threads. Se recomendações travam, esgotam só o pool delas, não o do checkout.' },
        { nome: 'Prazo propagado (deadline)', explicacao: 'O pedido leva quanto tempo ainda resta. Cada serviço desconta o que gastou e desiste se não der mais.' },
        { nome: 'Orçamento de retries', explicacao: 'As novas tentativas só podem ser uma fração pequena do tráfego. Passou disso, o sistema para de repetir.' }
      ],
      metricas: [
        { nome: 'Estado do disjuntor e transições', explicacao: 'Quantas vezes abriu e por quanto tempo; aberturas frequentes indicam dependência doente ou limite mal calibrado.' },
        { nome: 'Taxa de fallback', explicacao: 'Fração de respostas degradadas; mede o impacto visível para o usuário.' },
        { nome: 'Latência p99 da dependência', explicacao: 'Base para escolher o timeout: um pouco acima do p99 normal.' },
        { nome: 'Fator de amplificação de retries', explicacao: 'Chamadas reais ÷ chamadas originais. Com 3 novas tentativas, cada camada chama até 4 vezes (a original mais 3); em 3 camadas, uma falha pode virar 4 × 4 × 4 = 64 chamadas.' },
        { nome: 'Pedidos recusados com o disjuntor aberto', explicacao: 'Quantos pedidos foram respondidos com o substituto, sem chamar a dependência.' },
        { nome: 'Threads ocupadas esperando', explicacao: 'Quantas estão paradas aguardando a dependência. É o caminho para o travamento em cascata.' }
      ],
      modosDeFalha: [
        { falha: 'Tempestade de retries derruba de vez o serviço que estava se recuperando.', mitigacao: 'Retry só na borda, orçamento de retries, backoff com jitter e circuit breaker.' },
        { falha: 'Sem timeout, threads ficam presas esperando e o serviço chamador também cai.', mitigacao: 'Timeout curto em toda chamada de rede e bulkhead.' },
        { falha: 'Disjuntor abre por poucas falhas em horário de pouco tráfego.', mitigacao: 'Volume mínimo de chamadas na janela antes de avaliar a taxa de erro.' },
        { falha: 'Fallback que também depende do serviço caído.', mitigacao: 'Fallback local e estático (cache, "mais vendidos" pré-calculado) e teste com caos.' }
      ],
      capacidade: {
        enunciado: 'O checkout recebe 1.000 req/s e chama recomendações com timeout de 2 s. Recomendações ficam lentas e todas as ' +
          'chamadas esperam o timeout. O pool do checkout tem 500 threads.',
        dados: [
          { valor: '1.000 req/s',
            origem: 'Vem do enunciado.' },
          { valor: '2 s de timeout',
            origem: 'Do enunciado: quanto o checkout espera antes de desistir.' },
          { valor: '500 threads',
            origem: 'Do enunciado. Cada requisição em andamento ocupa uma thread; acabando as threads, ninguém mais é atendido.' },
          { valor: '200 ms de timeout',
            origem: 'Proposta: um valor um pouco acima do tempo normal da dependência. 200 ms = 0,2 s.' }
        ],
        passos: [
          { objetivo: 'Threads ocupadas esperando com timeout de 2 s',
            conta: '1.000 × 2 = 2.000 threads',
            porque: 'Lei de Little: pedidos em andamento = chegada por segundo × tempo de cada um. É quatro vezes o pool de 500.' },
          { objetivo: 'Em quanto tempo o pool acaba',
            conta: '500 ÷ 1.000 = 0,5 segundo',
            porque: 'Chegam 1.000 por segundo e nenhum libera a thread tão cedo. Depois disso o checkout recusa tudo: a falha se ' +
              'espalhou.' },
          { objetivo: 'Threads ocupadas com timeout de 200 ms',
            conta: '1.000 × 0,2 = 200 threads',
            porque: 'Cabe no pool de 500. Com o disjuntor aberto a chamada nem é feita e o custo cai para quase zero.' }
        ],
        resultado: 'Timeout curto mais disjuntor mantêm o checkout vivo. Sem eles, uma dependência secundária derruba a loja em ' +
          'menos de um segundo.'
      }
    },
    errosEntrevista: [
      'Propor retries sem limite e sem backoff.',
      'Esquecer o timeout das chamadas de rede.',
      'Não dizer qual é o fallback de cada função, ou inventar fallback para pagamento.',
      'Não explicar o estado meio-aberto.'
    ],
    laboratorio: 'circuit-breaker',
    questoes: ['circuit-breaker-q1', 'circuit-breaker-q2', 'circuit-breaker-q3', 'circuit-breaker-q4', 'circuit-breaker-q5', 'circuit-breaker-q6', 'circuit-breaker-q7', 'circuit-breaker-q8', 'circuit-breaker-q9', 'circuit-breaker-q10']
  };
});
