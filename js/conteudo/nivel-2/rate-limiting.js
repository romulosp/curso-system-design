/* Padrão 4 · Rate limiting e sala de espera virtual (fonte: Guia dos 10 padrões, nível 2). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'rate-limiting', nivel: 2, ordem: 2, numero: 4,
    titulo: 'Rate limiting e sala de espera virtual',
    resumo: 'Limitar quantas requisições cada cliente faz e colocar o excesso numa fila justa.',
    oQueE: [
      'Rate limiting limita quantas requisições cada usuário, IP ou cliente pode fazer por segundo; o excedente recebe erro 429 ("muitas requisições").',
      'A sala de espera virtual vai além: quando o site atinge a capacidade, os novos visitantes entram numa fila com posição e tempo estimado, e são liberados aos poucos.',
      'O limite pode ser por usuário (justiça), por IP (contra robôs) ou global (proteção da capacidade total).'
    ],
    situacaoIdeal: 'A abertura da venda de ingressos de um grande show, ou a última hora de apostas da Mega da Virada. A demanda é muito maior que a capacidade por alguns minutos, e é melhor atender bem 50 mil pessoas por vez do que deixar o site cair para 2 milhões.',
    pros: [
      'O sistema nunca recebe mais carga do que aguenta, então não cai',
      'Protege contra robôs, scraping e abuso de API',
      'A fila é justa e transparente: quem chegou antes entra antes'
    ],
    contras: [
      'Parte dos usuários é recusada ou espera, o que gera frustração e reclamação',
      'Limites mal calibrados bloqueiam clientes legítimos',
      'Exige um contador rápido e compartilhado (geralmente Redis) entre todos os servidores'
    ],
    tradeOff: 'Disponibilidade garantida para quem está dentro em troca de recusar ou atrasar parte de quem está fora.',
    exemplos: [
      'A Ticketmaster usa fila virtual em grandes vendas, e a pré-venda da turnê de Taylor Swift em 2022 mostrou o limite do modelo quando a demanda real superou muito a prevista.',
      'A Cloudflare vende a Waiting Room como produto.',
      'APIs públicas como as do GitHub e do X limitam o número de chamadas por hora de cada cliente.',
      'A Stripe publicou como usa vários tipos de rate limiter para proteger sua API de pagamentos.'
    ],
    estudoDeCaso: {
      titulo: 'O parceiro que derrubava todo mundo',
      situacao: 'Um parceiro sincronizava o catálogo inteiro de hora em hora e a API ficava lenta para os demais.',
      decisao: 'Criar um limite por chave de cliente, responder 429 com o tempo de espera e oferecer uma exportação em lote.',
      resultado: 'O parceiro passou a distribuir os pedidos e os outros deixaram de sentir o horário cheio.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Token bucket (balde de fichas)', explicacao: 'O balde ganha R fichas por segundo até a capacidade B; cada requisição gasta uma. Permite rajadas de até B e média R. Em qualquer intervalo t, passam no máximo B + R × t requisições.' },
        { nome: 'Janela fixa', explicacao: 'Conta requisições por minuto cheio (12:00:00 a 12:00:59). Simples, mas permite o dobro do limite na virada da janela (fim de uma e começo da outra).' },
        { nome: 'Janela deslizante', explicacao: 'Considera os últimos 60 s a partir de agora, por log de horários ou por média ponderada das duas janelas. Mais justo, um pouco mais caro.' },
        { nome: 'Leaky bucket (balde furado)', explicacao: 'As requisições entram numa fila que esvazia a taxa constante. Suaviza a saída; é a ideia por trás da sala de espera.' },
        { nome: 'Limite distribuído com contador central', explicacao: 'Vários servidores somam no mesmo contador (como no Redis), com operação atômica, para o limite valer para o conjunto.' },
        { nome: 'Prioridade sob sobrecarga', explicacao: 'Quando falta capacidade, o sistema descarta primeiro o que é menos importante, como recomendações, e protege o pagamento.' }
      ],
      metricas: [
        { nome: 'Taxa de 429 por cliente', explicacao: 'Muitos 429 em clientes legítimos indicam limite baixo demais.' },
        { nome: 'Vazão de liberação da fila', explicacao: 'Quantas pessoas por minuto saem da sala de espera; deve igualar a capacidade medida do checkout.' },
        { nome: 'Tempo estimado e abandono', explicacao: 'Quanto tempo a pessoa espera e quantas desistem. Mostrar posição reduz abandono.' },
        { nome: 'Latência do contador', explicacao: 'O contador compartilhado (Redis) entra no caminho de toda requisição; precisa responder em menos de 1 ms.' },
        { nome: 'Proporção de pedidos recusados', explicacao: 'Parcela barrada sobre o total. Alta sem abuso indica limite apertado ou capacidade curta.' },
        { nome: 'Uso do limite por cliente', explicacao: 'Quanto cada cliente usa da própria cota. Mostra quem vive no teto e quem está muito longe.' }
      ],
      modosDeFalha: [
        { falha: 'O contador compartilhado cai e todas as requisições são bloqueadas.', mitigacao: 'Falhar aberto com limite local por instância, ou fechado só para rotas críticas, por decisão explícita.' },
        { falha: 'Robôs com muitos IPs contornam o limite por IP.', mitigacao: 'Limitar por conta, por dispositivo e por comportamento; desafio para tráfego suspeito.' },
        { falha: 'Clientes fazem retry imediato ao receber 429 e aumentam a carga.', mitigacao: 'Cabeçalho Retry-After e backoff com jitter nos clientes.' },
        { falha: 'Fila liberando mais rápido que o sistema aguenta.', mitigacao: 'Liberação controlada pela saúde do sistema (latência e erros), não por um número fixo.' }
      ],
      capacidade: {
        enunciado: 'O checkout aguenta 2.000 pedidos/min. Às 20h00 chegam 600.000 pessoas para uma oferta. Como dimensionar a ' +
          'sala de espera?',
        dados: [
          { valor: '2.000 pedidos por minuto',
            origem: 'Vem do enunciado: a capacidade medida do checkout.' },
          { valor: '600.000 pessoas',
            origem: 'Vem do enunciado.' },
          { valor: '50.000 unidades',
            origem: 'Premissa: o estoque da oferta. Depois de vendido, não adianta liberar mais ninguém.' },
          { valor: '5 req/s com rajada de 20',
            origem: 'Premissa: uma pessoa navegando quase nunca passa de 5 requisições por segundo; uma página que carrega várias ' +
              'coisas de uma vez cabe na rajada de 20. Um robô passa disso e é barrado.' }
        ],
        passos: [
          { objetivo: 'Quantas pessoas liberar por minuto',
            conta: '2.000 × 1 = 2.000 pessoas/min',
            porque: 'A sala de espera libera no ritmo que o checkout aguenta, acompanhando se os erros ficam abaixo de 1%.' },
          { objetivo: 'Tempo para atender a fila inteira',
            conta: '600.000 ÷ 2.000 = 300 minutos',
            porque: '300 minutos são 5 horas, se ninguém desistir.' },
          { objetivo: 'Tempo até o estoque acabar',
            conta: '50.000 ÷ 2.000 = 25 minutos',
            porque: 'Contando que cada pessoa liberada compra uma unidade. É o cenário mais rápido; se parte desistir, demora um ' +
              'pouco mais.' },
          { objetivo: 'Máximo que um usuário faz em 10 segundos no token bucket',
            conta: '20 + 5 × 10 = 70 requisições',
            porque: 'O balde começa com 20 fichas e ganha 5 por segundo. Isso dá folga para navegar e limita robôs.' }
        ],
        resultado: 'Fila liberando 2.000 pessoas por minuto, encerrada quando o estoque acabar (cerca de 25 minutos), com o tempo ' +
          'estimado visível para quem espera.'
      }
    },
    errosEntrevista: [
      'Não dizer onde o contador fica nem o que acontece se ele cair.',
      'Escolher janela fixa sem perceber a rajada dupla na virada da janela.',
      'Limitar só por IP e esquecer contas e robôs distribuídos.'
    ],
    laboratorio: 'rate-limiter',
    questoes: ['rate-limiting-q1', 'rate-limiting-q2', 'rate-limiting-q3', 'rate-limiting-q4', 'rate-limiting-q5', 'rate-limiting-q6', 'rate-limiting-q7', 'rate-limiting-q8', 'rate-limiting-q9', 'rate-limiting-q10']
  };
});
