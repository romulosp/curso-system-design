/* Padrão 5 · Filas e processamento assíncrono (fonte: Guia dos 10 padrões, nível 3). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'filas', nivel: 3, ordem: 1, numero: 5,
    titulo: 'Filas e processamento assíncrono',
    resumo: 'Gravar o pedido numa fila, responder "recebemos" e processar no ritmo que o sistema aguenta.',
    oQueE: [
      'Em vez de fazer todo o trabalho enquanto o usuário espera, o sistema grava um pedido numa fila (RabbitMQ, Amazon SQS, Kafka) e responde na hora "recebemos".',
      'Trabalhadores em segundo plano consomem a fila no ritmo que conseguem: cobram o cartão, baixam o estoque, mandam o e-mail.',
      'A maioria das filas garante entrega "pelo menos uma vez": uma mensagem pode ser entregue de novo se o consumidor cair antes de confirmar.'
    ],
    situacaoIdeal: 'O checkout da Black Friday. O pico de pedidos à meia-noite vira uma fila que é processada nos minutos seguintes, em vez de derrubar o serviço de pagamento. O mesmo vale para registrar milhões de apostas da Mega da Virada e processar depois.',
    pros: [
      'Absorve picos: a fila cresce, mas nada cai',
      'Se um serviço de destino está fora do ar, as mensagens esperam e são reprocessadas depois',
      'Cada etapa escala de forma independente, só adicionando consumidores'
    ],
    contras: [
      'O usuário não recebe a resposta final na hora ("pedido em processamento")',
      'Mensagens podem chegar duplicadas ou fora de ordem, então cada consumidor precisa ser idempotente',
      'Mais difícil de depurar: o caminho de um pedido passa por vários processos e horários'
    ],
    tradeOff: 'Resiliência e capacidade de absorver picos em troca de respostas atrasadas e de mais complexidade operacional.',
    exemplos: [
      'O LinkedIn criou o Kafka para mover bilhões de eventos por dia entre sistemas, e hoje Uber, Netflix e Nubank estão entre os usuários conhecidos.',
      'A Amazon processa pedidos de forma assíncrona: a confirmação "pedido recebido" chega antes da cobrança ser concluída.'
    ],
    estudoDeCaso: {
      titulo: 'O código de acesso que chegava tarde',
      situacao: 'Os códigos de verificação dividiam a fila com o envio de campanhas e chegavam 10 minutos depois.',
      decisao: 'Separar uma fila de alta prioridade com consumidores próprios e alerta pelo tempo de ponta a ponta.',
      resultado: 'Os códigos voltaram a chegar em segundos, mesmo durante as campanhas.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Idempotência por chave', explicacao: 'Cada pedido leva uma chave única (ID da aposta, do pagamento). O consumidor grava a chave processada e ignora repetições, tornando seguro o "pelo menos uma vez".' },
        { nome: 'Retry com backoff e fila de mensagens mortas (DLQ)', explicacao: 'Falhou? Tenta de novo após 1 s, 2 s, 4 s... Depois de N tentativas, a mensagem vai para a DLQ para análise, sem travar a fila principal.' },
        { nome: 'Outbox transacional', explicacao: 'A aplicação grava o pedido e a mensagem a publicar na mesma transação do banco; um processo separado publica a mensagem. Evita salvar o pedido e perder o evento (ou o contrário).' },
        { nome: 'Partições e ordem', explicacao: 'Kafka garante ordem só dentro de uma partição. Mensagens do mesmo pedido usam a mesma chave de partição para chegar em ordem.' },
        { nome: 'Filas por prioridade', explicacao: 'Trabalhos urgentes vão para uma fila própria, com consumidores reservados, para não esperar atrás de trabalhos grandes.' },
        { nome: 'Contrapressão', explicacao: 'Quando a fila passa do limite, o produtor é avisado para reduzir o ritmo ou recusar, em vez de acumular sem fim.' }
      ],
      metricas: [
        { nome: 'Profundidade da fila e idade da mensagem mais antiga', explicacao: 'Fila crescendo por muito tempo indica consumo menor que chegada. A idade diz quanto atraso o usuário sente.' },
        { nome: 'Taxa de consumo por trabalhador', explicacao: 'Quantas mensagens por segundo cada consumidor processa; base para calcular quantos consumidores escalar.' },
        { nome: 'Taxa de DLQ', explicacao: 'Mensagens que falharam definitivamente. Qualquer valor acima de zero precisa de alerta.' },
        { nome: 'Duplicatas detectadas', explicacao: 'Quantas vezes a idempotência barrou uma repetição; mostra se produtores ou consumidores estão reentregando demais.' },
        { nome: 'Tempo de ponta a ponta', explicacao: 'Do pedido aceito até o trabalho concluído. Soma a espera na fila e o processamento.' },
        { nome: 'Consumidores ativos', explicacao: 'Quantos trabalhadores estão de fato processando. Caiu sem a chegada cair: a fila vai crescer.' }
      ],
      modosDeFalha: [
        { falha: 'Mensagem duplicada gera cobrança em dobro.', mitigacao: 'Consumidor idempotente com chave única e restrição de unicidade no banco.' },
        { falha: 'Mensagem envenenada (sempre falha) trava o consumidor em loop.', mitigacao: 'Limite de tentativas e DLQ com alerta.' },
        { falha: 'Fila cresce mais rápido do que esvazia por horas.', mitigacao: 'Autoscaling de consumidores pela idade da mensagem e rate limiting na entrada.' },
        { falha: 'Pedido salvo, mas evento não publicado (ou o contrário).', mitigacao: 'Padrão outbox transacional.' }
      ],
      capacidade: {
        enunciado: 'À meia-noite chegam 120.000 pedidos em 10 minutos. Cada pagamento leva 400 ms e o provedor aceita até 300 ' +
          'cobranças simultâneas.',
        dados: [
          { valor: '120.000 pedidos em 10 minutos',
            origem: 'Vem do enunciado.' },
          { valor: '600 segundos',
            origem: 'São os 10 minutos: 10 × 60.' },
          { valor: '400 ms = 0,4 s',
            origem: 'Tempo de um pagamento, do enunciado. 1.000 ms são 1 segundo.' },
          { valor: '300 cobranças simultâneas',
            origem: 'Limite do provedor de pagamento, do enunciado.' },
          { valor: '40 consumidores',
            origem: 'Cenário de comparação: o que acontece com metade do necessário.' }
        ],
        passos: [
          { objetivo: 'Quantos pedidos chegam por segundo',
            conta: '120.000 ÷ 600 = 200 pedidos/s',
            porque: 'Total dividido pelos segundos.' },
          { objetivo: 'Quantos pagamentos um consumidor faz por segundo',
            conta: '1 ÷ 0,4 = 2,5 pagamentos/s',
            porque: 'Cada um leva 0,4 s, fazendo um de cada vez.' },
          { objetivo: 'Consumidores para acompanhar a chegada',
            conta: '200 ÷ 2,5 = 80 consumidores',
            porque: 'Com menos que isso, a fila cresce.' },
          { objetivo: 'O máximo que o provedor permite',
            conta: '300 ÷ 0,4 = 750 pagamentos/s',
            porque: 'Muito acima dos 200/s, então os 80 consumidores cabem no limite.' },
          { objetivo: 'Fila acumulada no fim do pico com 40 consumidores',
            conta: '(200 − 100) × 600 = 60.000 pedidos',
            porque: '40 × 2,5 = 100 por segundo; chegam 200, então sobram 100 a cada segundo.' },
          { objetivo: 'Tempo para esvaziar essa fila depois do pico',
            conta: '60.000 ÷ 100 = 600 segundos',
            porque: 'São mais 10 minutos.' }
        ],
        resultado: '80 consumidores processam em tempo real. Com 40, o último cliente recebe a confirmação cerca de 20 minutos ' +
          'depois da meia-noite, mas nada cai.'
      }
    },
    errosEntrevista: [
      'Assumir entrega "exatamente uma vez" sem idempotência.',
      'Não dizer o que acontece com mensagens que falham sempre (DLQ).',
      'Usar fila onde o usuário precisa da resposta final na hora, como a autorização do cartão no caixa.'
    ],
    laboratorio: 'fila',
    questoes: ['filas-q1', 'filas-q2', 'filas-q3', 'filas-q4', 'filas-q5', 'filas-q6', 'filas-q7', 'filas-q8', 'filas-q9', 'filas-q10']
  };
});
