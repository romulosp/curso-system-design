/* Padrão 10 · Arquitetura celular e multi-região (fonte: Guia dos 10 padrões, nível 5). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'celular-multirregiao', nivel: 5, ordem: 2, numero: 10,
    titulo: 'Arquitetura celular e multi-região',
    resumo: 'Cópias completas e independentes do sistema, para que uma falha atinja só uma fração dos usuários.',
    oQueE: [
      'O sistema inteiro é copiado em várias unidades independentes, as células, e cada usuário pertence a uma delas. Cada célula tem seus próprios servidores, filas e bancos.',
      'Multi-região aplica a mesma ideia em escala geográfica: cópias completas em continentes diferentes, com o tráfego indo para a mais próxima ou para a que está saudável.',
      'Uma camada de roteamento fina, a mais simples possível, decide a célula de cada usuário.'
    ],
    situacaoIdeal: 'Um serviço que não pode parar e atende o mundo todo, como mensagens, pagamentos ou nuvem. Se uma célula ou uma região inteira cai por causa de um deploy ruim ou de um desastre, só uma fração dos usuários é afetada, e o tráfego pode migrar.',
    pros: [
      'Limita o raio de explosão: uma falha atinge 5% dos usuários, não 100%',
      'Escala adicionando células iguais e já testadas, não aumentando uma peça gigante',
      'Menor latência para quem está longe e sobrevivência a desastres regionais',
      'Deploys podem ir célula por célula, testando o risco aos poucos'
    ],
    contras: [
      'Custo alto: infraestrutura duplicada várias vezes',
      'Dados que precisam ser globais (login, saldo) exigem replicação entre regiões, lenta e cara',
      'Leis de proteção de dados como LGPD e GDPR podem limitar onde cada dado mora',
      'Só compensa em escala muito grande; antes disso é excesso'
    ],
    tradeOff: 'Máxima disponibilidade e isolamento de falhas em troca de custo e de uma operação muito mais complexa.',
    exemplos: [
      'A AWS usa arquitetura celular em serviços internos e publicou um guia sobre o padrão. O Slack contou em 2023 como migrou para células para que a falha de uma zona de disponibilidade não derrube o produto.',
      'A Netflix roda em várias regiões da AWS e testa a perda de uma região inteira de propósito. O Google Spanner replica dados entre continentes mantendo consistência forte.'
    ],
    estudoDeCaso: {
      titulo: 'A atualização que não derrubou todos',
      situacao: 'Uma mudança de configuração com erro teria afetado todos os clientes ao mesmo tempo.',
      decisao: 'Publicar por ondas, começando numa célula canário, com volta automática se os erros subirem.',
      resultado: 'O erro atingiu 2% dos usuários por poucos minutos e foi revertido antes da segunda onda.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Roteamento por partição', explicacao: 'Uma função estável (hash do ID do cliente ou tabela de mapeamento) envia cada usuário sempre à mesma célula. A tabela permite mover clientes grandes sem mudar o hash de todos.' },
        { nome: 'Shuffle sharding', explicacao: 'Cada cliente recebe uma combinação aleatória de poucos servidores. Um cliente que causa problema derruba só a sua combinação, e é improvável que outro cliente tenha exatamente a mesma.' },
        { nome: 'Ativo-passivo vs. ativo-ativo', explicacao: 'Ativo-passivo: uma região atende e outra espera (failover em minutos, RPO maior). Ativo-ativo: todas atendem ao mesmo tempo, com conflitos de escrita a resolver.' },
        { nome: 'Resolução de conflitos', explicacao: 'Escritas simultâneas em regiões diferentes: "última escrita vence" pelo relógio, CRDTs que fundem automaticamente, ou um dono único por registro (home region).' },
        { nome: 'Implantação por ondas', explicacao: 'Deploy numa célula canária, observa métricas, depois 10%, 50% e 100% das células, com rollback automático se algo piorar.' },
        { nome: 'Célula canário', explicacao: 'A mudança vai primeiro a uma célula pequena. Só segue para as outras se as métricas continuarem boas.' },
        { nome: 'Estabilidade estática', explicacao: 'O sistema deve continuar funcionando na falha sem precisar criar nada novo naquele momento: a folga já está ligada.' }
      ],
      metricas: [
        { nome: 'Raio de explosão', explicacao: '1 ÷ número de células, com os usuários divididos por igual: com 20 células, 1 ÷ 20 = 5% dos usuários.' },
        { nome: 'RPO e RTO', explicacao: 'RPO: quantos dados se pode perder (atraso da replicação entre regiões). RTO: quanto tempo leva para o tráfego migrar.' },
        { nome: 'Latência entre regiões', explicacao: 'São Paulo a Virgínia são cerca de 7.500 km, e o sinal na fibra ainda faz um caminho mais longo: ida e volta leva por volta de 110 a 130 ms. Consistência forte global paga esse tempo em cada escrita.' },
        { nome: 'Folga de capacidade por região', explicacao: 'Quanto cada região aguenta além do normal para absorver o tráfego de uma região perdida.' },
        { nome: 'Usuários por célula', explicacao: 'Quanto cada célula atende. Perto do limite, é hora de criar outra, e não de aumentar a célula.' },
        { nome: 'Tempo para esvaziar uma região', explicacao: 'Quanto demora para tirar o tráfego de uma região com problema. Precisa ser ensaiado.' }
      ],
      modosDeFalha: [
        { falha: 'Camada de roteamento compartilhada cai e leva todas as células junto.', mitigacao: 'Roteador mínimo, sem estado, com cache local do mapeamento e várias instâncias.' },
        { falha: 'Deploy ruim publicado em todas as células de uma vez.', mitigacao: 'Implantação por ondas, célula a célula, com rollback automático.' },
        { falha: 'Failover regional sobrecarrega a região que sobrou.', mitigacao: 'Reservar folga (N + 1), shedding de carga e degradar funções secundárias.' },
        { falha: 'Escritas conflitantes em duas regiões corrompem o dado.', mitigacao: 'Região dona por registro, CRDTs ou banco com consenso global (Spanner).' }
      ],
      capacidade: {
        enunciado: 'Um serviço de mensagens tem 40 milhões de usuários, pico de 400.000 req/s, e cada célula aguenta 25.000 req/s ' +
          'com folga. Ele roda em 2 regiões ativas.',
        dados: [
          { valor: '40 milhões de usuários e 400.000 req/s',
            origem: 'Vêm do enunciado.' },
          { valor: '25.000 req/s por célula',
            origem: 'Do enunciado, já com folga.' },
          { valor: '2 regiões ativas',
            origem: 'Do enunciado: as duas atendem ao mesmo tempo.' }
        ],
        passos: [
          { objetivo: 'Células para o pico',
            conta: '400.000 ÷ 25.000 = 16 células',
            porque: 'Cada célula aguenta 25.000.' },
          { objetivo: 'Usuários em cada célula',
            conta: '40.000.000 ÷ 16 = 2.500.000 usuários',
            porque: 'Dividindo os usuários por igual.' },
          { objetivo: 'Parte dos usuários atingida se uma célula cair',
            conta: '1 ÷ 16 ≈ 0,063',
            porque: 'Cerca de 6%. É o "raio de explosão".' },
          { objetivo: 'Células no total para sobreviver à perda de uma região',
            conta: '16 × 2 = 32 células',
            porque: 'Se uma região cai, a outra recebe tudo, então cada região precisa das 16.' }
        ],
        resultado: '32 células em 2 regiões: a falha de uma célula atinge cerca de 6%, e a de uma região não atinge ninguém ' +
          'depois da troca, ao custo do dobro de infraestrutura.'
      }
    },
    errosEntrevista: [
      'Propor multi-região ativo-ativo sem explicar como resolver conflitos de escrita.',
      'Esquecer que a camada de roteamento pode virar ponto único de falha.',
      'Ignorar LGPD e GDPR sobre onde cada dado mora.',
      'Usar o padrão em escala onde ele é excesso.'
    ],
    laboratorio: null,
    questoes: ['celular-multirregiao-q1', 'celular-multirregiao-q2', 'celular-multirregiao-q3', 'celular-multirregiao-q4', 'celular-multirregiao-q5', 'celular-multirregiao-q6', 'celular-multirregiao-q7', 'celular-multirregiao-q8', 'celular-multirregiao-q9', 'celular-multirregiao-q10']
  };
});
