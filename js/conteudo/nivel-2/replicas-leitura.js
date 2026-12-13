/* Padrão 3 · Réplicas de leitura (fonte: Guia dos 10 padrões, nível 2). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'replicas-leitura', nivel: 2, ordem: 1, numero: 3,
    titulo: 'Réplicas de leitura (replicação de banco)',
    resumo: 'Um banco principal recebe as escritas e copia os dados para réplicas que atendem as leituras.',
    oQueE: [
      'Um banco principal recebe todas as escritas e copia os dados continuamente para uma ou mais réplicas.',
      'As leituras, que costumam ser 80% a 95% do tráfego, são espalhadas entre as réplicas.',
      'A cópia pode ser assíncrona (o principal confirma a escrita sem esperar a réplica, mais rápido e com atraso) ou síncrona (espera pelo menos uma réplica confirmar, mais seguro e mais lento).'
    ],
    situacaoIdeal: 'Um portal de notícias ou um catálogo de produtos, onde milhares de pessoas leem e poucas escrevem. Também serve para relatórios pesados que não podem travar o banco de produção.',
    pros: [
      'Multiplica a capacidade de leitura sem mudar o modelo de dados',
      'Uma réplica pode virar a principal se a principal falhar (failover)',
      'Fácil de ativar em bancos gerenciados como Amazon RDS e Google Cloud SQL'
    ],
    contras: [
      'Atraso de replicação: o usuário salva o perfil e, ao recarregar, ainda vê o dado antigo vindo da réplica',
      'Não ajuda em nada com escritas, que continuam todas em um único banco',
      'Mais cópias do banco significam mais custo e mais coisas para monitorar'
    ],
    tradeOff: 'Muito mais leitura em troca de consistência eventual (a réplica pode estar alguns milissegundos ou segundos atrás).',
    exemplos: [
      'A Wikipedia serve bilhões de páginas com MySQL em um modelo de principal e várias réplicas, somado a cache pesado.',
      'O GitHub também documentou publicamente seu uso de MySQL com réplicas para leitura.'
    ],
    estudoDeCaso: {
      titulo: 'O relatório que travava as vendas',
      situacao: 'O relatório das 9h lia milhões de linhas no banco principal e as vendas ficavam lentas.',
      decisao: 'Criar uma réplica só para relatórios e limitar o atraso aceito para as telas do cliente.',
      resultado: 'As vendas pararam de sentir o relatório, que passou a rodar com dados de poucos segundos atrás.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Read-your-writes (ler o que escreveu)', explicacao: 'Depois que o usuário escreve, as leituras dele vão ao principal por alguns segundos, ou a aplicação guarda a posição do log da escrita e só lê de réplicas que já chegaram nela.' },
        { nome: 'Replicação por log (binlog/WAL)', explicacao: 'O principal grava cada mudança num log sequencial; as réplicas leem e aplicam esse log na mesma ordem. O atraso é a distância entre o fim do log do principal e o ponto aplicado na réplica.' },
        { nome: 'Failover com quórum', explicacao: 'Só se promove uma réplica quando a maioria dos observadores concorda que o principal caiu, para evitar dois principais ao mesmo tempo (split brain).' },
        { nome: 'Replicação síncrona e assíncrona', explicacao: 'Na síncrona, a escrita só é confirmada quando a réplica gravou. Na assíncrona, confirma logo e a réplica alcança depois.' },
        { nome: 'Roteamento de leituras por atraso', explicacao: 'O sistema só envia leituras a réplicas cujo atraso está dentro do limite; as outras ficam de fora até alcançar.' }
      ],
      metricas: [
        { nome: 'Atraso de replicação (replication lag)', explicacao: 'Segundos ou bytes de log atrás do principal. Alerta típico: acima de 1 a 5 s, retirar a réplica do balanceamento.' },
        { nome: 'Proporção leitura/escrita', explicacao: 'Com 90% de leitura, réplicas resolvem; com 50%, o gargalo de escrita continua e o caminho é fila ou sharding.' },
        { nome: 'RPO e RTO', explicacao: 'RPO: quanto dado se aceita perder num failover (replicação assíncrona pode perder os últimos segundos). RTO: quanto tempo para voltar a aceitar escritas.' },
        { nome: 'Uso de CPU e I/O por réplica', explicacao: 'Mostra se o número de réplicas acompanha o volume de leitura.' },
        { nome: 'Leituras por réplica', explicacao: 'Quanto cada réplica atende. Ajuda a saber quantas são precisas e se uma está recebendo demais.' },
        { nome: 'Tempo de failover', explicacao: 'Tempo entre a queda do líder e a volta das escritas. Inclui detectar, eleger e redirecionar.' }
      ],
      modosDeFalha: [
        { falha: 'Usuário não vê o que acabou de salvar por causa do atraso.', mitigacao: 'Read-your-writes: ler do principal logo após a escrita do próprio usuário.' },
        { falha: 'Réplica muito atrasada responde dados velhos sem ninguém perceber.', mitigacao: 'Monitorar o atraso e tirar a réplica do grupo acima de um limite.' },
        { falha: 'Failover assíncrono perde as últimas escritas confirmadas.', mitigacao: 'Replicação semissíncrona para dados críticos e reconciliação após o failover.' },
        { falha: 'Split brain: dois nós aceitam escrita ao mesmo tempo.', mitigacao: 'Eleição com quórum e cercamento (fencing) do principal antigo.' }
      ],
      capacidade: {
        enunciado: 'Um catálogo recebe 30.000 consultas/s, sendo 92% leitura. Cada nó do banco aguenta 5.000 consultas/s com ' +
          'folga.',
        dados: [
          { valor: '30.000 consultas/s, 92% leitura',
            origem: 'Vem do enunciado. Se 92% é leitura, o restante (8%) é escrita.' },
          { valor: '5.000 consultas/s por nó',
            origem: 'Vem do enunciado, já com folga.' },
          { valor: '+1 réplica de reserva',
            origem: 'Regra N + 1: uma a mais do que o necessário, para uma cair ou entrar em manutenção sem faltar capacidade.' },
          { valor: 'cache com 80% de acerto',
            origem: 'Premissa para comparar: de cada 100 leituras, 80 são resolvidas pelo cache e só 20 chegam ao banco.' }
        ],
        passos: [
          { objetivo: 'Escritas por segundo, que vão todas ao principal',
            conta: '30.000 × 0,08 = 2.400 escritas/s',
            porque: '8% do total. Cabem num nó de 5.000.' },
          { objetivo: 'Leituras por segundo',
            conta: '30.000 × 0,92 = 27.600 leituras/s',
            porque: '92% do total.' },
          { objetivo: 'Réplicas para essas leituras',
            conta: '27.600 ÷ 5.000 ≈ 5,5 réplicas',
            porque: 'Arredondando para cima, 6. Com 1 de reserva, 7.' },
          { objetivo: 'Leituras que chegam ao banco se houver cache',
            conta: '27.600 × 0,2 = 5.520 leituras/s',
            porque: 'Só os 20% que o cache não resolve.' },
          { objetivo: 'Réplicas nesse caso',
            conta: '5.520 ÷ 5.000 ≈ 1,1 réplicas',
            porque: 'Arredondando para cima, 2. Com 1 de reserva, 3.' }
        ],
        resultado: '1 principal e 7 réplicas sem cache, ou 1 principal e 3 réplicas com cache de 80% de acerto. Cache e réplicas ' +
          'se somam.'
      }
    },
    errosEntrevista: [
      'Usar réplicas para resolver excesso de escrita.',
      'Não tratar o atraso de replicação na experiência do usuário (salvar e não ver).',
      'Falar de failover sem mencionar perda de dados na replicação assíncrona.'
    ],
    laboratorio: 'replicas',
    questoes: ['replicas-leitura-q1', 'replicas-leitura-q2', 'replicas-leitura-q3', 'replicas-leitura-q4', 'replicas-leitura-q5', 'replicas-leitura-q6', 'replicas-leitura-q7', 'replicas-leitura-q8', 'replicas-leitura-q9', 'replicas-leitura-q10']
  };
});
