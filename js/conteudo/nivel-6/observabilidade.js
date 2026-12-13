/* Padrão 11 · Observabilidade e SLO (Nível 6). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'observabilidade', nivel: 6, ordem: 1, numero: 11,
    desde: '1.2.0',
    titulo: 'Observabilidade e SLO',
    resumo: 'Saber, pelos dados que o sistema emite, se os usuários estão bem atendidos e onde está o problema.',
    oQueE: [
      'Observabilidade é conseguir explicar o que o sistema está fazendo a partir do que ele emite: métricas (números ao longo do tempo), logs (o registro de cada acontecimento) e traces (o caminho de um pedido por todos os serviços).',
      'SLI é a medida do que o usuário sente, como a porcentagem de pedidos que respondem certo em menos de 300 ms. SLO é a meta para essa medida, como 99,9% em 30 dias.',
      'O orçamento de erro é o que sobra da meta: com 99,9%, 0,1% dos pedidos pode falhar. Enquanto há saldo, o time publica novidades; quando acaba, a prioridade passa a ser estabilidade.'
    ],
    situacaoIdeal: 'Na Black Friday, o pagamento fica lento só para parte dos clientes. O painel mostra o p99 subindo, o trace mostra que o tempo é gasto no serviço antifraude e o log do mesmo pedido mostra o erro de conexão. Em minutos se sabe onde agir.',
    pros: [
      'Encontra a causa sem precisar publicar código novo para investigar',
      'O alerta avisa sobre o que o usuário sente, e não sobre cada máquina',
      'O orçamento de erro dá um critério para decidir entre publicar e estabilizar'
    ],
    contras: [
      'Guardar métricas, logs e traces custa caro e cresce com o tráfego',
      'Instrumentar todos os serviços exige padrão e disciplina',
      'Alertas demais cansam o plantão, que passa a ignorá-los'
    ],
    tradeOff: 'Visibilidade para diagnosticar em troca de custo de armazenamento, processamento e de trabalho para instrumentar.',
    exemplos: [
      'O Google descreve SLOs e orçamento de erro nos livros de Site Reliability Engineering, usados como referência no mercado.',
      'O OpenTelemetry, projeto da CNCF, padroniza como as aplicações emitem métricas, logs e traces para ferramentas como Prometheus, Grafana e Jaeger.'
    ],
    estudoDeCaso: {
      titulo: 'O alerta que ninguém ouvia',
      situacao: 'Uma loja tinha alertas de CPU e memória para cada máquina. O time recebia dezenas por dia e um erro no checkout passou 40 minutos sem resposta.',
      decisao: 'Trocar os alertas de máquina por alertas sobre o SLO do checkout: avisar quando o orçamento de erro está sendo gasto rápido demais.',
      resultado: 'O plantão passou a receber poucos avisos, todos com efeito no cliente, e os painéis de máquina ficaram só para diagnóstico.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Os quatro sinais dourados', explicacao: 'Para cada serviço, acompanhe latência, tráfego, erros e saturação. Eles cobrem quase todo problema visível ao usuário e são o primeiro painel a montar.' },
        { nome: 'Alerta por consumo do orçamento de erro', explicacao: 'Em vez de alertar por qualquer erro, alerte quando o orçamento do mês está sendo gasto rápido demais. Uma janela curta pega incidentes graves e uma longa pega vazamentos lentos.' },
        { nome: 'Rastreamento distribuído', explicacao: 'Cada pedido recebe um identificador (trace ID) repassado a todos os serviços. Cada trecho registra quanto tempo levou, e o conjunto mostra onde o pedido demorou.' },
        { nome: 'Logs estruturados e amostragem', explicacao: 'Logs em campos (JSON) com o trace ID permitem buscar e cruzar. Para não pagar por tudo, guarde todos os erros e só uma amostra dos sucessos.' }
      ],
      metricas: [
        { nome: 'Disponibilidade e latência (SLI)', explicacao: 'Porcentagem de pedidos bons sobre o total. "Bom" combina responder sem erro e dentro do tempo combinado.' },
        { nome: 'Percentis p95 e p99', explicacao: 'O p99 é o tempo que 99% dos pedidos não ultrapassam. A média esconde a cauda lenta, que costuma atingir os clientes mais ativos.' },
        { nome: 'Taxa de queima do orçamento', explicacao: 'Quantas vezes mais rápido que o permitido o orçamento está sendo gasto. Taxa 1 gasta tudo exatamente no fim do mês; taxa 10 gasta em 3 dias.' },
        { nome: 'Tempo para detectar e para recuperar', explicacao: 'MTTD é o tempo até perceber o problema; MTTR, até resolver. Juntos, medem o quanto a observabilidade ajuda no incidente.' }
      ],
      modosDeFalha: [
        { falha: 'Alertas demais fazem o plantão ignorar o aviso importante.', mitigacao: 'Alertar só por sintoma no SLO, e revisar os alertas que não geraram ação.' },
        { falha: 'Os logs crescem e o custo explode.', mitigacao: 'Amostrar sucessos, guardar todos os erros e definir retenção por tipo.' },
        { falha: 'Um rótulo com o ID do usuário multiplica as séries de métrica.', mitigacao: 'Não usar valores ilimitados como rótulo; deixar o detalhe para logs e traces.' },
        { falha: 'A observabilidade cai junto com o sistema.', mitigacao: 'Rodar o monitoramento em infraestrutura separada e checar de fora.' }
      ],
      capacidade: {
        enunciado: 'Um serviço recebe 2.000 pedidos por segundo. Cada pedido gera um log de 1 KB e o SLO é 99,9% em 30 dias.',
        passos: [
          'Pedidos no mês: 2.000 × 86.400 × 30 = 5,18 bilhões.',
          'Orçamento de erro: 0,1% de 5,18 bilhões = cerca de 5,2 milhões de pedidos.',
          'Logs de tudo: 2.000 KB/s × 86.400 = cerca de 173 GB por dia.',
          'Guardando 1% dos sucessos e 100% dos erros (supondo 0,5% de erro): cerca de 2,6 GB por dia.'
        ],
        resultado: 'A amostragem reduz os logs de 173 GB para perto de 3 GB por dia, sem perder erros.'
      }
    },
    errosEntrevista: [
      'Citar "monitorar CPU" sem dizer o que o usuário sente (SLI).',
      'Prometer 100% de disponibilidade, o que não deixa margem para mudar nada.',
      'Usar a média de latência em vez de percentis.'
    ],
    laboratorio: null,
    questoes: ['observabilidade-q1', 'observabilidade-q2', 'observabilidade-q3', 'observabilidade-q4', 'observabilidade-q5']
  };
});
