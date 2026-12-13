/* Padrão 15 · Servir modelos de linguagem (Nível 8). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'servir-modelos', nivel: 8, ordem: 1, numero: 15,
    desde: '1.7.0',
    titulo: 'Servir modelos de linguagem',
    resumo: 'Atender pedidos a um modelo de linguagem com tempo de resposta aceitável e custo controlado.',
    oQueE: [
      'Um modelo de linguagem gera o texto token por token, um pedaço de palavra por vez. Quanto maior a resposta, mais tempo e mais custo.',
      'O hardware caro são as GPUs. O servidor de inferência junta vários pedidos no mesmo passo de cálculo (lote contínuo) para aproveitar a máquina.',
      'Pode-se usar a API de um fornecedor, pagando por token, ou hospedar o modelo, pagando pelas máquinas.'
    ],
    situacaoIdeal: 'Um assistente de atendimento: a resposta aparece aos poucos na tela, pedidos longos vão para uma fila, perguntas repetidas saem do cache e há limite de gasto por cliente.',
    pros: [
      'Transmitir os tokens mostra resposta em pouco mais de um segundo',
      'O lote contínuo multiplica o que cada GPU atende',
      'Cache de respostas e de prefixos corta custo'
    ],
    contras: [
      'GPU é cara e demora a ser ligada',
      'A latência varia muito com o tamanho do pedido e da resposta',
      'As respostas podem vir erradas e precisam de avaliação'
    ],
    tradeOff: 'Qualidade do modelo maior em troca de custo e latência; modelos menores respondem rápido e barato, com mais erros.',
    exemplos: [
      'Servidores de inferência como o vLLM usam lote contínuo para atender muitos pedidos por GPU.',
      'Fornecedores de modelos por API cobram por tokens de entrada e de saída e aplicam limites de uso por minuto.'
    ],
    estudoDeCaso: {
      titulo: 'A fila que o usuário não via',
      situacao: 'Um produto chamava o modelo grande para tudo. No pico, os pedidos estouravam o limite do fornecedor e a tela ficava parada até dar erro.',
      decisao: 'Mandar tarefas simples a um modelo menor, transmitir a resposta, enfileirar trabalhos longos e definir orçamento por cliente.',
      resultado: 'O custo por conversa caiu, as respostas começaram a aparecer logo e o pico virou espera curta em vez de erro.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Lote contínuo', explicacao: 'A GPU processa um passo de vários pedidos juntos. Quando um termina, outro entra no lugar, sem esperar o lote todo acabar.' },
        { nome: 'Transmissão dos tokens', explicacao: 'Em vez de esperar o texto completo, o servidor envia cada trecho assim que é gerado (por exemplo com server-sent events).' },
        { nome: 'Roteamento por tamanho e dificuldade', explicacao: 'Um roteador escolhe o modelo: o pequeno para tarefas simples, o grande quando precisa. Se um falha ou atinge o limite, há um substituto.' },
        { nome: 'Cache de resposta e de prefixo', explicacao: 'Perguntas idênticas devolvem a resposta guardada. O cache de prefixo reaproveita o processamento das instruções longas que se repetem em todo pedido.' }
      ],
      metricas: [
        { nome: 'Tempo até o primeiro token', explicacao: 'O quanto a pessoa espera antes de ver algo. Cresce com a fila e com o tamanho da entrada.' },
        { nome: 'Tokens por segundo', explicacao: 'Velocidade de geração por pedido e total por GPU. Lotes maiores sobem o total e podem baixar o de cada um.' },
        { nome: 'Custo por pedido', explicacao: 'Tokens de entrada e saída vezes o preço. É o número que decide qual modelo e quanto contexto usar.' },
        { nome: 'Taxa de acerto do cache', explicacao: 'Parcela dos pedidos respondidos sem chamar o modelo. Só vale para perguntas cuja resposta pode ser repetida.' }
      ],
      modosDeFalha: [
        { falha: 'O fornecedor atinge o limite ou cai.', mitigacao: 'Fila, novas tentativas com espera e modelo substituto.' },
        { falha: 'O custo dispara com um cliente ou um laço.', mitigacao: 'Orçamento e limite por cliente e tamanho máximo de resposta.' },
        { falha: 'A resposta sai errada ou inventada.', mitigacao: 'Avaliar com casos conhecidos, citar fontes e pedir confirmação nas ações.' },
        { falha: 'Texto de um documento vira instrução para o modelo.', mitigacao: 'Tratar conteúdo externo como dado e limitar o que o modelo pode executar.' }
      ],
      capacidade: {
        enunciado: 'Chegam 20 pedidos por segundo, cada resposta com 500 tokens, e cada GPU gera 2.500 tokens por segundo no ' +
          'total.',
        dados: [
          { valor: '20 pedidos/s e 500 tokens por resposta',
            origem: 'Vêm do enunciado. Token é um pedaço de palavra.' },
          { valor: '2.500 tokens/s por GPU',
            origem: 'Do enunciado: o total que uma GPU gera atendendo vários pedidos juntos.' },
          { valor: '50% de folga',
            origem: 'Premissa: margem para o pico e para uma máquina cair. É maior que a de servidores comuns porque GPU demora a ' +
              'ligar.' },
          { valor: '40 tokens/s por resposta',
            origem: 'Premissa: velocidade em que cada resposta individual é gerada. É menor que o total da GPU porque ela atende ' +
              'várias ao mesmo tempo.' }
        ],
        passos: [
          { objetivo: 'Tokens a gerar por segundo',
            conta: '20 × 500 = 10.000 tokens/s',
            porque: 'Pedidos × tamanho da resposta.' },
          { objetivo: 'GPUs no limite',
            conta: '10.000 ÷ 2.500 = 4 GPUs',
            porque: 'Sem nenhuma sobra.' },
          { objetivo: 'GPUs com 50% de folga',
            conta: '4 × 1,5 = 6 GPUs',
            porque: 'Com uma a menos, as 5 restantes ainda dão conta.' },
          { objetivo: 'Duração de uma resposta',
            conta: '500 ÷ 40 = 12,5 segundos',
            porque: 'Tamanho dividido pela velocidade.' },
          { objetivo: 'Respostas em andamento ao mesmo tempo',
            conta: '20 × 12,5 = 250 pedidos',
            porque: 'Lei de Little: chegada × tempo.' }
        ],
        resultado: '6 GPUs atendem com folga. Mostrar o texto conforme é gerado evita que os 12 segundos pareçam travamento.'
      }
    },
    errosEntrevista: [
      'Esperar a resposta inteira antes de mostrar qualquer coisa.',
      'Não limitar tamanho nem gasto por cliente.',
      'Escolher o maior modelo para todas as tarefas.'
    ],
    laboratorio: null,
    questoes: ['servir-modelos-q1', 'servir-modelos-q2', 'servir-modelos-q3', 'servir-modelos-q4', 'servir-modelos-q5']
  };
});
