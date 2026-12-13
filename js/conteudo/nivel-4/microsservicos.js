/* Padrão 7 · Microsserviços e API Gateway (fonte: Guia dos 10 padrões, nível 4). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'microsservicos', nivel: 4, ordem: 1, numero: 7,
    titulo: 'Microsserviços e API Gateway',
    resumo: 'Vários serviços pequenos, cada um dono de uma parte do negócio, atrás de uma porta única.',
    oQueE: [
      'O sistema deixa de ser um bloco único (monolito) e vira vários serviços pequenos, cada um dono de uma parte do negócio: catálogo, carrinho, pagamento, entrega.',
      'Cada serviço tem seu próprio banco e seu próprio deploy.',
      'Na frente de todos fica um API Gateway, a porta única que autentica, aplica rate limit e encaminha cada chamada para o serviço certo.'
    ],
    situacaoIdeal: 'Uma empresa com dezenas de times mexendo no mesmo produto, como um app de delivery. O time de pagamentos publica uma correção sem esperar o time de busca, e na Black Friday só o serviço de checkout precisa escalar 10 vezes.',
    pros: [
      'Times independentes entregam mais rápido, cada um no seu ritmo',
      'Cada serviço escala só o quanto precisa',
      'Uma falha na busca não precisa derrubar o pagamento',
      'Cada serviço pode usar a tecnologia mais adequada'
    ],
    contras: [
      'Chamadas pela rede são mais lentas e falham mais que chamadas dentro do mesmo programa',
      'Dados espalhados: uma operação que envolve três serviços não tem transação simples',
      'Exige observabilidade forte (logs, métricas, tracing) para achar onde o erro está',
      'Para times pequenos, o custo operacional costuma ser maior que o ganho'
    ],
    tradeOff: 'Autonomia de times e escala por parte em troca de complexidade distribuída. Antes de cerca de 20 a 30 engenheiros, um monolito bem organizado normalmente vence.',
    exemplos: [
      'Netflix e Amazon são os casos clássicos, com centenas de serviços atrás de gateways. O Nubank roda centenas de microsserviços.',
      'O caminho inverso também é real: a Segment publicou em 2018 por que voltou para um monolito, e um time do Amazon Prime Video contou em 2023 que juntou serviços de monitoramento e cortou o custo em cerca de 90%.'
    ],
    estudoDeCaso: {
      titulo: 'Dividido, mas ainda grudado',
      situacao: 'Um time separou o sistema em 8 serviços que precisavam ser publicados juntos.',
      decisao: 'Juntar os que sempre mudavam juntos e adotar contratos testados entre os demais.',
      resultado: 'Sobraram 4 serviços que cada time publica sozinho, com menos chamadas por tela.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Saga com compensação', explicacao: 'Uma operação entre serviços vira uma sequência de passos locais. Se o pagamento falha depois da reserva de estoque, um passo de compensação libera o estoque. Pode ser orquestrada (um coordenador) ou coreografada (por eventos).' },
        { nome: 'Service discovery', explicacao: 'Os serviços se registram num catálogo (Consul, DNS do Kubernetes) e o gateway descobre os endereços vivos, sem IPs fixos.' },
        { nome: 'Backend for Frontend (BFF)', explicacao: 'Um gateway por tipo de cliente (app, web) agrega várias chamadas internas numa resposta só, reduzindo idas e vindas pela rede móvel.' },
        { nome: 'Tracing distribuído', explicacao: 'Cada requisição recebe um trace ID propagado por todos os serviços (OpenTelemetry), permitindo ver em qual salto o tempo foi gasto.' },
        { nome: 'Estrangulamento do monolito', explicacao: 'Na migração, um roteador desvia uma função de cada vez do monolito para um serviço novo, com volta fácil.' },
        { nome: 'Contratos testados entre serviços', explicacao: 'Cada consumidor descreve o que espera da resposta, e o fornecedor testa isso antes de publicar.' }
      ],
      metricas: [
        { nome: 'Latência por salto e no total', explicacao: 'Cada chamada de rede soma tempo; uma tela com 6 chamadas em série de 30 ms já gasta 180 ms.' },
        { nome: 'Taxa de erro por serviço', explicacao: 'Mostra qual dependência está puxando a disponibilidade para baixo.' },
        { nome: 'Disponibilidade composta', explicacao: 'Serviços em série multiplicam disponibilidades: 5 serviços de 99,9% dão cerca de 99,5% para a operação inteira.' },
        { nome: 'Frequência e independência de deploy', explicacao: 'Se todos os serviços precisam subir juntos, os ganhos de autonomia não existem (monolito distribuído).' },
        { nome: 'Chamadas entre serviços por pedido', explicacao: 'Quantas chamadas internas um pedido do usuário gera. Muitas indicam fronteiras mal cortadas.' },
        { nome: 'Tempo para entregar uma mudança', explicacao: 'Do código pronto à produção. Se não melhorou ao dividir, os serviços ainda dependem uns dos outros.' }
      ],
      modosDeFalha: [
        { falha: 'Monolito distribuído: serviços que só funcionam se forem publicados juntos.', mitigacao: 'Fronteiras pelo domínio do negócio, contratos versionados e banco próprio por serviço.' },
        { falha: 'Cadeia síncrona longa: uma lentidão no fim trava tudo.', mitigacao: 'Timeouts curtos, circuit breaker e troca de chamadas síncronas por eventos onde der.' },
        { falha: 'Gateway vira ponto único de falha e gargalo.', mitigacao: 'Várias instâncias atrás de balanceador e o gateway sem lógica de negócio.' },
        { falha: 'Operação pela metade entre três serviços.', mitigacao: 'Saga com compensação e chaves de idempotência.' }
      ],
      capacidade: {
        enunciado: 'A tela de pedido chama 5 serviços em série, cada um com 99,9% de disponibilidade e 40 ms de latência média.',
        dados: [
          { valor: '99,9% = 0,999',
            origem: 'Disponibilidade de cada serviço, do enunciado.' },
          { valor: '40 ms',
            origem: 'Latência média de cada serviço, do enunciado.' },
          { valor: '43.200 minutos',
            origem: 'É um mês de 30 dias: 30 × 24 × 60.' },
          { valor: '3 serviços em paralelo',
            origem: 'Proposta: os que não dependem um do outro são chamados ao mesmo tempo.' }
        ],
        passos: [
          { objetivo: 'Disponibilidade da tela, que precisa dos 5 serviços',
            conta: '0,999 × 0,999 × 0,999 × 0,999 × 0,999 ≈ 0,995',
            porque: 'Em série, a tela só funciona se os 5 funcionarem, então as chances se multiplicam: 99,5%.' },
          { objetivo: 'Minutos fora do ar por mês da tela',
            conta: '43.200 × 0,005 = 216 minutos',
            porque: '0,005 é o 0,5% que falta para 100%.' },
          { objetivo: 'Minutos fora do ar por mês de um serviço só',
            conta: '43.200 × 0,001 = 43,2 minutos',
            porque: '0,001 é o 0,1% que falta para 99,9%.' },
          { objetivo: 'Latência chamando os 5 em série',
            conta: '5 × 40 = 200 ms',
            porque: 'Um espera o outro, então os tempos se somam.' },
          { objetivo: 'Latência com 3 deles em paralelo (pelo BFF)',
            conta: '40 + 40 + 40 = 120 ms',
            porque: 'Dois continuam em série (40 + 40) e os três juntos custam só o tempo de um (40).' }
        ],
        resultado: 'Dividir em serviços cobra em disponibilidade e latência; paralelismo, cache e plano B precisam compensar.'
      }
    },
    errosEntrevista: [
      'Propor microsserviços para um time pequeno ou um MVP.',
      'Ignorar como fica uma transação que atravessa vários serviços.',
      'Esquecer observabilidade e o custo das chamadas de rede.',
      'Compartilhar um único banco entre todos os serviços.'
    ],
    laboratorio: null,
    questoes: ['microsservicos-q1', 'microsservicos-q2', 'microsservicos-q3', 'microsservicos-q4', 'microsservicos-q5', 'microsservicos-q6', 'microsservicos-q7', 'microsservicos-q8', 'microsservicos-q9', 'microsservicos-q10']
  };
});
