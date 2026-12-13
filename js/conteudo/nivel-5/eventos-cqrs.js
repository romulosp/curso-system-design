/* Padrão 9 · Arquitetura orientada a eventos e CQRS (fonte: Guia dos 10 padrões, nível 5). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'eventos-cqrs', nivel: 5, ordem: 1, numero: 9,
    titulo: 'Arquitetura orientada a eventos e CQRS',
    resumo: 'Serviços publicam fatos num barramento; escritas e leituras usam modelos separados.',
    oQueE: [
      'Em vez de um serviço chamar o outro diretamente, cada serviço publica fatos que aconteceram ("pedido criado", "pagamento aprovado", "post publicado") num barramento de eventos como o Kafka. Quem tiver interesse escuta e reage.',
      'O CQRS leva isso ao banco: o modelo que recebe escritas é separado do modelo que atende leituras, e cada um é otimizado para sua tarefa.',
      'Event sourcing vai um passo além e guarda a sequência de eventos como fonte da verdade, não só o estado final.'
    ],
    situacaoIdeal: 'O feed de uma rede social. Quando alguém posta, um evento é publicado e trabalhadores já montam a timeline pronta de cada seguidor. Quando o seguidor abre o app, a leitura é instantânea porque o feed já foi calculado antes.',
    pros: [
      'Serviços totalmente desacoplados: adicionar um novo consumidor (antifraude, analytics) não muda quem publica',
      'Leituras muito rápidas, porque a visão já vem pronta para a tela',
      'Com event sourcing há histórico completo e auditável, útil em bancos e pagamentos',
      'Dá para reprocessar eventos antigos para criar novas visões dos dados'
    ],
    contras: [
      'Consistência eventual em todo lugar: a curtida aparece para uns antes que para outros',
      'Modelagem difícil e curva de aprendizado alta para o time',
      'Mudar o formato de um evento sem quebrar consumidores exige versionamento cuidadoso',
      'Depurar um fluxo que atravessa dezenas de eventos é trabalhoso'
    ],
    tradeOff: 'Escala e flexibilidade máximas em troca de consistência eventual e de uma arquitetura bem mais difícil de entender.',
    exemplos: [
      'O X (antigo Twitter) descreveu publicamente o "fan-out on write", que copia cada tweet para a timeline em cache de cada seguidor, com exceção de contas com milhões de seguidores, cujos posts são mesclados só na hora da leitura.',
      'A Uber usa Kafka como espinha dorsal de eventos entre centenas de serviços. Bancos digitais usam event sourcing para registrar cada movimentação como um evento imutável.'
    ],
    estudoDeCaso: {
      titulo: 'O saldo que não mudava',
      situacao: 'A tela de pontos ficou horas desatualizada e ninguém percebeu: o consumidor tinha parado num evento com formato novo.',
      decisao: 'Alertar pela idade da projeção, mandar o evento ruim à fila de erro e versionar os formatos.',
      resultado: 'Uma falha parecida passou a avisar em um minuto, sem parar os demais eventos.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Fan-out on write', explicacao: 'Ao publicar, o post é copiado para a timeline de cada seguidor. Leitura barata, escrita cara: proporcional ao número de seguidores.' },
        { nome: 'Fan-out on read', explicacao: 'A timeline é montada na hora da leitura, juntando posts de quem a pessoa segue. Escrita barata, leitura cara. O modelo híbrido usa write para contas comuns e read para celebridades.' },
        { nome: 'Projeções', explicacao: 'Consumidores leem o fluxo de eventos e mantêm visões prontas (timeline, saldo, painel). Uma projeção nova pode ser construída reprocessando o histórico desde o início.' },
        { nome: 'Snapshots no event sourcing', explicacao: 'Em vez de reaplicar milhões de eventos para saber o saldo, grava-se um snapshot periódico e aplicam-se só os eventos posteriores.' },
        { nome: 'Versionamento de eventos', explicacao: 'Campos só são adicionados, nunca removidos ou renomeados; mudanças grandes viram um novo tipo de evento (v2) e um registro de esquemas valida a compatibilidade.' },
        { nome: 'Grupos de consumidores', explicacao: 'Consumidores do mesmo grupo dividem as partições entre si. Grupos diferentes recebem cada um todos os eventos.' },
        { nome: 'Caixa de entrada contra duplicatas', explicacao: 'O consumidor grava o ID do evento na mesma transação do efeito. Se o evento voltar, é ignorado.' }
      ],
      metricas: [
        { nome: 'Atraso do consumidor (lag)', explicacao: 'Quantos eventos ou segundos a projeção está atrás do fluxo; é o tamanho da "janela" de consistência eventual.' },
        { nome: 'Custo de fan-out por post', explicacao: 'Escritas geradas por evento; mostra o peso das contas com muitos seguidores.' },
        { nome: 'Tempo de reconstrução de projeção', explicacao: 'Quanto leva reprocessar o histórico; define o tempo de recuperação de uma visão corrompida.' },
        { nome: 'Eventos rejeitados por esquema', explicacao: 'Detecta produtores publicando formatos incompatíveis antes que quebrem consumidores.' },
        { nome: 'Idade da projeção', explicacao: 'Há quanto tempo foi o último evento aplicado. É o atraso que a tela de leitura mostra.' },
        { nome: 'Eventos na fila de erro', explicacao: 'Eventos que não puderam ser processados. Cada um é uma parte da leitura que ficou errada.' }
      ],
      modosDeFalha: [
        { falha: 'Celebridade com 50 milhões de seguidores gera 50 milhões de escritas por post.', mitigacao: 'Modelo híbrido: fan-out on read para contas acima de um limite.' },
        { falha: 'Mudança de formato do evento quebra consumidores antigos.', mitigacao: 'Versionamento, registro de esquemas e compatibilidade para trás.' },
        { falha: 'Leitura logo após a escrita não mostra o próprio post.', mitigacao: 'Ler do lado da escrita para o próprio autor ou mesclar o post recente na resposta.' },
        { falha: 'Evento processado duas vezes duplica o saldo da projeção.', mitigacao: 'Projeções idempotentes, guardando a posição (offset) já aplicada.' }
      ],
      capacidade: {
        enunciado: 'Uma rede tem 200 milhões de posts por dia e média de 200 seguidores por autor. Uma celebridade tem 50 milhões ' +
          'de seguidores.',
        dados: [
          { valor: '200 milhões de posts por dia',
            origem: 'Vem do enunciado.' },
          { valor: '86.400 segundos',
            origem: 'É um dia inteiro: 24 horas × 60 minutos × 60 segundos. Dividir o total do dia por ele dá a média por segundo.' },
          { valor: '200 seguidores por autor',
            origem: 'Média dada no enunciado.' },
          { valor: '50 milhões de seguidores',
            origem: 'Da celebridade, no enunciado.' }
        ],
        passos: [
          { objetivo: 'Posts por segundo',
            conta: '200.000.000 ÷ 86.400 ≈ 2.300 posts/s',
            porque: 'Total do dia dividido pelos segundos do dia.' },
          { objetivo: 'Escritas por segundo nas timelines (fan-out)',
            conta: '2.300 × 200 = 460.000 escritas/s',
            porque: 'Fan-out é copiar o post para cada seguidor: cada post vira 200 escritas.' },
          { objetivo: 'Quanto vale um único post da celebridade',
            conta: '50.000.000 ÷ 460.000 ≈ 109 segundos',
            porque: 'Um post dela gera tanto trabalho quanto quase 2 minutos da rede inteira.' },
          { objetivo: 'Escritas por post dela no modelo híbrido',
            conta: '1 × 1 = 1 escrita',
            porque: 'O post é gravado uma vez e juntado à timeline só quando alguém lê.' }
        ],
        resultado: 'Fan-out na escrita para a maioria e na leitura para contas gigantes mantém a escrita perto de 460 mil por ' +
          'segundo, sem picos impossíveis.'
      }
    },
    errosEntrevista: [
      'Não perceber o problema das contas com milhões de seguidores.',
      'Prometer consistência forte num sistema orientado a eventos.',
      'Usar event sourcing onde um CRUD simples resolveria.',
      'Esquecer o versionamento dos eventos.'
    ],
    laboratorio: 'eventos-cqrs',
    questoes: ['eventos-cqrs-q1', 'eventos-cqrs-q2', 'eventos-cqrs-q3', 'eventos-cqrs-q4', 'eventos-cqrs-q5', 'eventos-cqrs-q6', 'eventos-cqrs-q7', 'eventos-cqrs-q8', 'eventos-cqrs-q9', 'eventos-cqrs-q10']
  };
});
