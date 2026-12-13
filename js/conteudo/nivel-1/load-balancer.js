/* Padrão 1 · Load balancer e escala horizontal (fonte: Guia dos 10 padrões, nível 1). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'load-balancer', nivel: 1, ordem: 1, numero: 1,
    titulo: 'Load balancer e escala horizontal',
    resumo: 'Vários servidores iguais lado a lado e um balanceador que distribui as requisições entre eles.',
    oQueE: [
      'Em vez de comprar um servidor cada vez maior (escala vertical), você coloca vários servidores iguais lado a lado e um balanceador de carga distribui as requisições entre eles.',
      'Com autoscaling, novos servidores sobem sozinhos quando a CPU ou o número de requisições passa de um limite.',
      'O balanceador pode trabalhar na camada 4 (TCP, olha só IP e porta, muito rápido) ou na camada 7 (HTTP, olha URL, cabeçalhos e cookies, e pode rotear /api para um grupo e /imagens para outro).'
    ],
    situacaoIdeal: 'Uma loja virtual que recebe 10 vezes mais visitas na Black Friday. O balanceador espalha o tráfego e o autoscaling liga mais máquinas só durante o pico.',
    pros: [
      'Aguenta mais carga só adicionando máquinas, sem reescrever o sistema',
      'Se um servidor cai, o balanceador para de mandar tráfego para ele (health check)',
      'Paga-se pelo pico só enquanto ele dura, quando combinado com autoscaling na nuvem'
    ],
    contras: [
      'A aplicação precisa ser stateless: sessão do usuário não pode ficar na memória de um servidor só',
      'Não resolve gargalos no banco de dados, que costuma ser o próximo a cair',
      'Autoscaling leva minutos para subir máquinas; um pico súbito (abertura de vendas às 00h00) chega antes delas'
    ],
    tradeOff: 'Capacidade quase ilimitada em troca de exigir uma aplicação sem estado e de mover o problema para o banco.',
    exemplos: [
      'O Google usa o Maglev, um balanceador de rede próprio, na frente dos seus serviços.',
      'Grandes varejistas pré-escalam servidores antes de datas como Black Friday justamente porque o autoscaling sozinho não reage a tempo.'
    ],
    estudoDeCaso: {
      titulo: 'O deploy que gerava erro',
      situacao: 'A cada publicação, centenas de pessoas viam erro por alguns segundos.',
      decisao: 'Ativar a drenagem de conexões e só colocar a instância nova quando o health check passar.',
      resultado: 'As publicações passaram a acontecer em horário comercial sem erro visível.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Round robin e round robin com pesos', explicacao: 'Manda cada requisição para o próximo servidor da lista. Com pesos, uma máquina com o dobro de CPU recebe o dobro de requisições. Simples e bom quando as requisições custam parecido.' },
        { nome: 'Least connections', explicacao: 'Escolhe o servidor com menos conexões abertas. Melhor quando as requisições têm duração muito variável (upload, relatório), porque evita empilhar trabalho num servidor já ocupado.' },
        { nome: 'Power of two choices', explicacao: 'Sorteia dois servidores e manda para o menos ocupado. Quase tão bom quanto olhar todos, sem precisar de estado global; usado por balanceadores modernos.' },
        { nome: 'Hash consistente (afinidade)', explicacao: 'O mesmo cliente ou chave cai sempre no mesmo servidor, e adicionar uma máquina move só uma fração das chaves. Útil para caches locais; o Maglev do Google usa uma variante.' },
        { nome: 'Health check com histerese', explicacao: 'O servidor só sai depois de algumas falhas seguidas e só volta depois de alguns sucessos, para não entrar e sair sem parar.' },
        { nome: 'Drenagem de conexões', explicacao: 'Antes de desligar um servidor, o balanceador para de mandar pedidos novos e espera os que estão em andamento terminarem.' }
      ],
      metricas: [
        { nome: 'Uso de CPU e req/s por instância', explicacao: 'Gatilhos típicos de autoscaling: CPU média acima de 60% a 70% ou req/s acima do medido em teste de carga.' },
        { nome: 'Latência p99 por instância', explicacao: 'Uma instância com p99 muito pior que as outras indica máquina doente ou desbalanceamento.' },
        { nome: 'Tempo de subida de uma instância', explicacao: 'Se uma máquina leva 4 minutos para ficar pronta e o pico cresce em 1 minuto, o autoscaling sozinho não salva: é preciso pré-escalar.' },
        { nome: 'Taxa de erro do health check', explicacao: 'Quantas instâncias estão fora do grupo saudável. Se muitas saem ao mesmo tempo, a carga das restantes dispara.' },
        { nome: 'Distribuição de carga entre instâncias', explicacao: 'Compara a instância mais carregada com a média. Uma muito acima indica afinidade ou algoritmo inadequado.' },
        { nome: 'Conexões ativas', explicacao: 'Quantas conexões cada instância mantém. Importa quando há pedidos longos ou conexões persistentes.' }
      ],
      modosDeFalha: [
        { falha: 'Sessão guardada na memória de um servidor: ao trocar de instância o usuário perde o carrinho.', mitigacao: 'Aplicação stateless com sessão em Redis ou token assinado; sticky session só como paliativo.' },
        { falha: 'Health check raso (só "o processo está de pé") manda tráfego para instância sem acesso ao banco.', mitigacao: 'Health check de prontidão que testa dependências essenciais, com limite para não derrubar todas de uma vez.' },
        { falha: 'Efeito manada no autoscaling: novas instâncias aquecendo caches derrubam o banco.', mitigacao: 'Aquecimento gradual (slow start), pré-escalonamento e limite de conexões por instância.' },
        { falha: 'O próprio balanceador vira ponto único de falha.', mitigacao: 'Balanceadores em par ativo-ativo ou serviço gerenciado multi-zona, com DNS apontando para mais de um.' }
      ],
      capacidade: {
        enunciado: 'O teste de carga mostra que uma instância atende 400 req/s com p99 de 200 ms. O pico previsto é 9.000 req/s e uma zona de disponibilidade inteira pode cair.',
        passos: [
          'Instâncias para o pico: 9.000 ÷ 400 = 22,5, ou seja, 23.',
          'Folga para trabalhar a 70%: 23 ÷ 0,7 ≈ 33 instâncias.',
          'Distribuídas em 3 zonas: 11 por zona. Se uma zona cai, sobram 22 instâncias, que ainda atendem 22 × 400 = 8.800 req/s, perto do pico.',
          'Para sobreviver à perda de uma zona sem degradar, use 12 por zona (36 no total): sobram 24 × 400 = 9.600 req/s.'
        ],
        resultado: '36 instâncias em 3 zonas, pré-escaladas antes do pico, com autoscaling como reserva.'
      }
    },
    errosEntrevista: [
      'Propor load balancer sem tornar a aplicação stateless.',
      'Confiar só no autoscaling para um pico que começa num horário marcado.',
      'Esquecer que o banco continua único atrás dos servidores.',
      'Não dizer qual algoritmo de balanceamento usar e por quê.'
    ],
    laboratorio: 'load-balancer',
    questoes: ['load-balancer-q1', 'load-balancer-q2', 'load-balancer-q3', 'load-balancer-q4', 'load-balancer-q5', 'load-balancer-q6', 'load-balancer-q7', 'load-balancer-q8', 'load-balancer-q9', 'load-balancer-q10']
  };
});
