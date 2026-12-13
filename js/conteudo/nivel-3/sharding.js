/* Padrão 6 · Sharding (fonte: Guia dos 10 padrões, nível 3). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'sharding', nivel: 3, ordem: 2, numero: 6,
    titulo: 'Sharding (particionamento de dados)',
    resumo: 'Dividir os dados em vários bancos independentes, escolhidos por uma chave.',
    oQueE: [
      'Quando nem as réplicas dão conta porque o problema são as escritas, os dados são divididos em vários bancos independentes (shards).',
      'Uma chave decide onde cada registro mora, por exemplo o ID do usuário: usuários 1 a 1 milhão no shard A, os seguintes no shard B, ou distribuídos por hash.',
      'A escolha da chave é a decisão mais importante: ela define quais consultas ficam rápidas (dentro de um shard) e quais ficam caras (entre shards).'
    ],
    situacaoIdeal: 'Uma rede social com bilhões de posts, curtidas e mensagens sendo gravados o tempo todo. Nenhum servidor sozinho guarda tudo isso ou aceita tantas escritas.',
    pros: [
      'Escala escrita e armazenamento quase sem limite, só adicionando shards',
      'Uma falha atinge apenas a fatia de usuários daquele shard',
      'Cada shard é menor, então consultas e backups ficam mais rápidos'
    ],
    contras: [
      'Consultas que cruzam shards ("top 10 posts do Brasil") ficam lentas e complexas',
      'Transações entre shards são muito difíceis',
      'Hot spots: um perfil famoso concentra tráfego demais em um único shard',
      'Redistribuir dados quando um shard enche é uma operação delicada'
    ],
    tradeOff: 'Escala de escrita quase ilimitada em troca de perder joins, transações globais e simplicidade.',
    exemplos: [
      'O Instagram descreveu como dividiu o PostgreSQL em milhares de shards lógicos e gera IDs que já carregam o número do shard.',
      'O Discord guarda trilhões de mensagens particionadas por canal e período, primeiro no Cassandra e depois no ScyllaDB.',
      'Bancos como MongoDB, Cassandra e DynamoDB fazem sharding automático.'
    ],
    estudoDeCaso: {
      titulo: 'O cliente maior que o shard',
      situacao: 'Um único cliente empresarial passou a ocupar 70% de um shard e afetava os vizinhos.',
      decisao: 'Usar um diretório para colocar esse cliente num shard próprio, migrando com escrita dupla.',
      resultado: 'Os outros clientes voltaram à latência normal e a mudança não exigiu parar o sistema.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Por faixa (range)', explicacao: 'Usuários 1 a 1M no shard A, 1M a 2M no B. Bom para consultas por intervalo, mas os IDs novos (mais ativos) caem todos no último shard.' },
        { nome: 'Hash simples (chave mod N)', explicacao: 'O shard é o resto da divisão da chave por N. Distribui bem, mas ao passar de N para N + 1 quase toda chave muda de lugar: cerca de N em cada N + 1. De 3 para 4 shards, 3 em cada 4, ou 75%.' },
        { nome: 'Hash consistente', explicacao: 'Shards e chaves ficam num anel; cada chave vai para o próximo shard no sentido horário. Adicionar um shard move só a parte que ele assume, cerca de 1 ÷ N das chaves (com 4 shards, um quarto). Nós virtuais equilibram a distribuição.' },
        { nome: 'Shards lógicos', explicacao: 'Cria-se de início muitos shards lógicos (ex.: 4.096) distribuídos em poucos servidores físicos. Crescer é mover shards lógicos inteiros, sem recalcular chaves (abordagem do Instagram).' },
        { nome: 'Tabela de diretório', explicacao: 'Um serviço guarda em qual shard está cada chave. Permite mover um cliente grande sem mudar uma fórmula.' },
        { nome: 'Migração com escrita dupla', explicacao: 'Para mover dados sem parar: gravar nos dois lugares, copiar o antigo, conferir e só então trocar a leitura.' }
      ],
      metricas: [
        { nome: 'Desbalanceamento entre shards', explicacao: 'Carga do shard mais cheio dividida pela média. Se a média é 1.000 req/s e um recebe 1.500, a razão é 1,5. Acima disso, a chave escolhida está concentrando tráfego (hot key).' },
        { nome: 'Fração de consultas entre shards', explicacao: 'Se mais de 10% das consultas precisam de vários shards, a chave escolhida não combina com o acesso.' },
        { nome: 'Ocupação por shard', explicacao: 'Disco e escrita por shard. Planeje a divisão ao passar de 60% a 70% da capacidade: mover dados leva dias e também consome o shard, então é preciso sobra.' },
        { nome: 'Chaves movidas por rebalanceamento', explicacao: 'Quanto dado precisa migrar ao adicionar capacidade; hash consistente e shards lógicos minimizam.' },
        { nome: 'Operações por shard', explicacao: 'Escritas e leituras por segundo em cada um. Um shard muito acima dos outros é um ponto quente.' },
        { nome: 'Progresso da migração', explicacao: 'Quanto já foi copiado e se os dois lados conferem. Só se troca a leitura com 100% e sem diferenças.' }
      ],
      modosDeFalha: [
        { falha: 'Hot key: uma celebridade concentra escrita e leitura num shard.', mitigacao: 'Separar chaves quentes (sufixo aleatório na chave, réplicas dedicadas, cache).' },
        { falha: 'Rebalanceamento derruba o banco por mover dados demais.', mitigacao: 'Shards lógicos ou hash consistente, migração em lotes com limite de banda.' },
        { falha: 'Consulta global (ranking) varre todos os shards a cada pedido.', mitigacao: 'Visão agregada pré-calculada por eventos (CQRS) em vez de scatter-gather.' },
        { falha: 'Transação que envolve dois shards fica pela metade.', mitigacao: 'Escolher a chave para manter dados da transação juntos, ou saga com compensação.' }
      ],
      capacidade: {
        enunciado: 'Uma rede social grava 60.000 escritas/s e guarda 400 TB. Cada shard aguenta 5.000 escritas/s e 4 TB com folga.',
        dados: [
          { valor: '60.000 escritas/s e 400 TB',
            origem: 'Vêm do enunciado.' },
          { valor: '5.000 escritas/s e 4 TB por shard',
            origem: 'Vêm do enunciado, já com folga.' },
          { valor: '1.024 shards lógicos',
            origem: 'Escolha de projeto: bem mais divisões do que servidores (é uma potência de 2, fácil de redistribuir). Cada ' +
              'servidor recebe várias.' },
          { valor: '101º servidor',
            origem: 'Cenário: o que acontece ao adicionar um servidor aos 100.' }
        ],
        passos: [
          { objetivo: 'Shards exigidos pela escrita',
            conta: '60.000 ÷ 5.000 = 12 shards',
            porque: 'Cada um aceita 5.000 escritas por segundo.' },
          { objetivo: 'Shards exigidos pelo volume guardado',
            conta: '400 ÷ 4 = 100 shards',
            porque: 'Cada um guarda 4 TB.' },
          { objetivo: 'Shards lógicos em cada servidor',
            conta: '1.024 ÷ 100 ≈ 10,2 shards lógicos',
            porque: 'Vale o maior número acima (100 servidores), senão falta disco. Cada um cuida de cerca de 10 lógicos.' },
          { objetivo: 'Chaves que mudam de lugar com hash simples ao ir de 100 para 101',
            conta: '100 ÷ 101 ≈ 0,99',
            porque: 'Ou seja, 99%: a conta "chave mod N" muda para quase toda chave quando N muda.' },
          { objetivo: 'Chaves que mudam com shards lógicos',
            conta: '10 ÷ 1.024 ≈ 0,0098',
            porque: 'Cerca de 1%: só os ~10 shards lógicos que vão para o servidor novo se movem.' }
        ],
        resultado: '100 servidores com 1.024 shards lógicos. Aqui o volume de dados, e não a escrita, define o tamanho.'
      }
    },
    errosEntrevista: [
      'Partir para sharding antes de esgotar cache, réplicas e otimização de consultas.',
      'Escolher a chave sem olhar os padrões de acesso.',
      'Usar hash mod N e ignorar o custo de adicionar shards.',
      'Esquecer o hot key das contas famosas.'
    ],
    laboratorio: 'sharding',
    questoes: ['sharding-q1', 'sharding-q2', 'sharding-q3', 'sharding-q4', 'sharding-q5', 'sharding-q6', 'sharding-q7', 'sharding-q8', 'sharding-q9', 'sharding-q10']
  };
});
