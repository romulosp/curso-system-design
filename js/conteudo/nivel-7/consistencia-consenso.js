/* Padrão 13 · Consistência e consenso (Nível 7). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'consistencia-consenso', nivel: 7, ordem: 1, numero: 13,
    desde: '1.6.0',
    titulo: 'Consistência e consenso',
    resumo: 'Fazer cópias em máquinas diferentes concordarem sobre os dados, mesmo com falhas de rede.',
    oQueE: [
      'Com várias cópias, é preciso decidir o que cada leitura pode ver. Consistência forte: toda leitura vê a última escrita. Consistência eventual: as cópias convergem depois de um tempo.',
      'O teorema CAP diz que, quando a rede se parte, o sistema distribuído precisa escolher entre responder com o que tem (disponibilidade) ou recusar para não divergir (consistência).',
      'Consenso é o acordo entre máquinas sobre uma sequência de decisões. Algoritmos como Raft e Paxos elegem um líder e só confirmam uma escrita quando a maioria a gravou.'
    ],
    situacaoIdeal: 'O estoque do último ingresso e o saldo de uma conta pedem consistência forte. O contador de curtidas e a foto de perfil podem ser eventuais.',
    pros: [
      'Consistência forte evita vender o mesmo item duas vezes',
      'O consenso mantém o sistema certo com a queda de uma minoria das máquinas',
      'Consistência eventual dá leituras rápidas e perto do usuário'
    ],
    contras: [
      'Esperar a maioria aumenta a latência, sobretudo entre regiões',
      'Sem maioria, o grupo para de aceitar escritas',
      'Consistência eventual obriga a tratar dados antigos e conflitos'
    ],
    tradeOff: 'Garantias mais fortes em troca de mais latência e menos disponibilidade durante falhas.',
    exemplos: [
      'O etcd, base do Kubernetes, usa Raft para guardar o estado do cluster.',
      'O Amazon Dynamo, descrito em artigo de 2007, usa quóruns ajustáveis e aceita consistência eventual para manter o carrinho sempre gravável.'
    ],
    estudoDeCaso: {
      titulo: 'Dois líderes ao mesmo tempo',
      situacao: 'Um banco com líder e réplica promovia a réplica quando o líder não respondia. Uma falha só de rede deixou os dois aceitando escritas e os dados divergiram.',
      decisao: 'Usar três nós com consenso por maioria e um número de mandato que invalida o líder antigo.',
      resultado: 'Numa partição, só o lado com dois nós escreve. O outro recusa, e não há mais dados divergentes para juntar à mão.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Raft: eleição e maioria', explicacao: 'Os nós elegem um líder por mandato. O líder replica cada entrada e só a confirma depois que a maioria gravou. Se o líder some, há nova eleição.' },
        { nome: 'Quórum de leitura e escrita', explicacao: 'Com N cópias, escrever em W e ler de R. Se R + W for maior que N, os dois grupos têm ao menos uma cópia em comum, que está atualizada. Exemplo: N = 3, W = 2, R = 2, e 2 + 2 = 4 é maior que 3.' },
        { nome: 'Relógios lógicos e versões', explicacao: 'Relógios de máquinas diferentes não batem. Contadores de versão (ou vetoriais) mostram se uma escrita veio depois de outra ou se as duas foram simultâneas.' },
        { nome: 'Trava distribuída com validade e senha crescente', explicacao: 'Uma trava precisa expirar sozinha e entregar um número crescente (fencing token), para o recurso recusar quem acordou atrasado.' }
      ],
      metricas: [
        { nome: 'Latência de confirmação', explicacao: 'Tempo até a maioria gravar. Entre regiões, a distância manda: cada ida e volta custa dezenas ou centenas de milissegundos.' },
        { nome: 'Atraso de convergência', explicacao: 'Quanto tempo até todas as cópias terem a última escrita. É a janela em que uma leitura pode vir antiga.' },
        { nome: 'Falhas toleradas pela maioria', explicacao: 'O grupo precisa da maioria viva, então com N nós aguenta perder (N − 1) ÷ 2, arredondando para baixo: 3 nós toleram 1, 5 toleram 2. Com 4 continua tolerando 1, por isso se usam números ímpares.' },
        { nome: 'Trocas de líder por hora', explicacao: 'Eleições frequentes indicam rede instável ou máquina sobrecarregada. Durante a eleição não há escrita.' }
      ],
      modosDeFalha: [
        { falha: 'Partição de rede deixa dois líderes.', mitigacao: 'Exigir maioria e usar número de mandato para rejeitar o líder antigo.' },
        { falha: 'Usuário grava e não vê o que gravou.', mitigacao: 'Ler do líder, ou da réplica que já alcançou a escrita dele.' },
        { falha: 'Trava fica presa porque o dono morreu.', mitigacao: 'Validade na trava e fencing token no recurso.' },
        { falha: 'Relógios desajustados fazem a escrita antiga vencer.', mitigacao: 'Ordenar por versão, não por hora da máquina.' }
      ],
      capacidade: {
        enunciado: 'Um grupo de 5 nós em uma região faz 4.000 escritas por segundo de 1 KB.',
        dados: [
          { valor: '5 nós, 4.000 escritas/s de 1 KB',
            origem: 'Vêm do enunciado.' },
          { valor: 'maioria = 3 de 5',
            origem: 'Maioria é mais da metade. O consenso só confirma uma escrita quando a maioria gravou.' },
          { valor: '86.400 segundos',
            origem: 'É um dia inteiro: 24 horas × 60 minutos × 60 segundos. Dividir o total do dia por ele dá a média por segundo.' },
          { valor: 'lotes de 100 escritas',
            origem: 'Premissa: gravar no disco (sincronizar) várias escritas de uma vez.' }
        ],
        passos: [
          { objetivo: 'Quantos nós podem cair',
            conta: '5 − 3 = 2 nós',
            porque: 'Sobrando 3, ainda há maioria.' },
          { objetivo: 'Tráfego de saída do líder',
            conta: '4.000 × 1 × 4 = 16.000 KB/s',
            porque: 'O líder envia cada escrita de 1 KB aos 4 seguidores: cerca de 16 MB/s.' },
          { objetivo: 'Quanto cada nó grava por segundo',
            conta: '4.000 × 1 = 4.000 KB/s',
            porque: 'Cerca de 4 MB/s.' },
          { objetivo: 'Quanto cada nó grava por dia',
            conta: '4 × 86.400 = 345.600 MB',
            porque: 'Cerca de 345 GB por dia.' },
          { objetivo: 'Sincronizações de disco por segundo com lotes',
            conta: '4.000 ÷ 100 = 40 sincronizações/s',
            porque: 'Sem lotes seriam 4.000 por segundo.' }
        ],
        resultado: 'A rede do líder e a compactação do log (apagar o que já foi aplicado) são os pontos a vigiar.'
      }
    },
    errosEntrevista: [
      'Dizer que um sistema é "CA" ignorando que a rede falha.',
      'Usar 2 ou 4 nós esperando tolerar mais falhas.',
      'Confiar no relógio para decidir qual escrita é a mais nova.'
    ],
    laboratorio: null,
    questoes: ['consistencia-consenso-q1', 'consistencia-consenso-q2', 'consistencia-consenso-q3', 'consistencia-consenso-q4', 'consistencia-consenso-q5']
  };
});
