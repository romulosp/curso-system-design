/* Questões do módulo "load-balancer" (ids load-balancer-q1 a load-balancer-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'load-balancer-q' + n, modulo: 'load-balancer', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['load-balancer', ['Guardar cópias é papel do cache ou da CDN.', 'Certo: divide os pedidos entre servidores iguais.', 'Separar o banco em partes é sharding.', 'Recusar o excesso é rate limiting.']],
    2: ['quiz/load-balancer-q2', ['O próximo pedido pode cair em outro servidor, que não tem a sessão.', 'Certo: com a sessão num lugar comum ou no token, qualquer servidor atende.']],
    3: ['load-balancer/met-2', ['Máquinas novas levam minutos; o pico chega antes.', 'Certo: as máquinas já estão prontas na hora, e o autoscaling cobre o excesso.', 'Sem health check, o balanceador mandaria pedidos a servidores quebrados.', 'Um só servidor cairia na hora com o pico inteiro.']],
    4: ['load-balancer/alg-1', ['Com pedidos de custo igual, o rodízio já divide bem.', 'Certo: contar conexões abertas evita sobrecarregar quem está preso em pedidos longos.', 'Com um servidor não há escolha.', 'Sem tráfego não há o que distribuir.']],
    5: ['quiz/load-balancer-q5', ['O balanceador está distribuindo; quem chegou ao limite é o banco.', 'Certo: o limite agora é o banco.', 'Mais balanceadores não reduzem a carga do banco.', 'O health check não causa CPU alta no banco.']],
    6: ['load-balancer/alg-4', ['O ganho não é de rede.', 'Certo: uma falha isolada não tira nem devolve o servidor sem parar.', 'Não é obrigação de protocolo; é configuração.', 'O objetivo não é aumentar latência.']],
    7: ['load-balancer/alg-5', ['Mais memória não evita o corte.', 'Certo: a instância termina o que recebeu antes de sair.', 'Cache não muda pedidos em andamento.', 'DNS não tem relação com o corte.']],
    8: ['load-balancer/met-4', ['Certo: a afinidade prende usuários a uma instância e a carga deixa de se repartir.', 'Seria falso se a afinidade não influenciasse para onde o pedido vai.']],
    9: ['load-balancer/met-5', ['Ordem alfabética não mede carga.', 'Certo: a nova conexão vai para quem tem menos abertas.', 'Disco não influi em quantas conexões cabem.', 'Data de criação não mede carga.']],
    10: ['load-balancer/alg-4', ['A porta pode estar aberta com a aplicação travada.', 'Certo: é o que importa para quem usa.', 'O relógio não diz se a instância atende.', 'A velocidade do disco não diz se ela atende.']]
  };
  return [
    q(1, 'multipla', 'O que o load balancer faz?', ['Guarda cópias das páginas', 'Espalha as requisições entre vários servidores iguais', 'Separa o banco em partes', 'Recusa o excesso de requisições'], 1, 'o-que-e',
      'O balanceador fica na frente de vários servidores iguais e escolhe para qual deles vai cada pedido. Assim a carga se divide: com 9.000 pedidos por segundo e 36 servidores, cada um recebe cerca de 9.000 ÷ 36 = 250. Com autoscaling, a quantidade de servidores acompanha a demanda.'),
    q(2, 'vf', 'Para usar load balancer, a aplicação pode guardar a sessão do usuário na memória de um único servidor.', V, 1, 'contras',
      'Falso. O balanceador pode mandar o segundo pedido da mesma pessoa para outro servidor. Se o login está só na memória do primeiro, o segundo não o conhece e a pessoa é deslogada. Por isso a aplicação precisa ser stateless (sem estado próprio): a sessão fica num lugar comum, como Redis ou banco, ou viaja num token assinado.'),
    q(3, 'cenario', 'Uma loja vai abrir vendas às 00h00 e espera pico instantâneo. O autoscaling leva minutos para ligar máquinas. O que fazer?', ['Confiar só no autoscaling', 'Pré-escalar antes do pico e deixar o autoscaling como reserva', 'Desligar o health check', 'Colocar todos os usuários num único servidor'], 1, 'contras',
      'O autoscaling só reage depois que a carga sobe, e uma máquina nova leva alguns minutos para ligar. Se o pico chega inteiro em segundos, às 00h00, ele chega antes das máquinas. Como o horário é conhecido, liga-se a capacidade antes (pré-escalar) e o autoscaling fica para o que passar do previsto.'),
    q(4, 'multipla', 'Em qual situação "least connections" é melhor que round robin?', ['Quando todas as requisições custam igual', 'Quando a duração das requisições varia muito', 'Quando há apenas um servidor', 'Quando o tráfego é zero'], 1, 'aprofundamento',
      'Round robin distribui um pedido para cada servidor, em rodízio, sem olhar o que cada um está fazendo. Se alguns pedidos levam 50 ms e outros 30 segundos, um servidor pode acumular vários lentos. "Least connections" manda o pedido a quem tem menos conexões abertas naquele momento, evitando empilhar trabalho em quem já está ocupado.'),
    q(5, 'cenario', 'Depois de colocar o balanceador e dez servidores, o site continua caindo e o banco está com a CPU em 100%. Qual é a conclusão?', ['O balanceador está com defeito', 'O gargalo passou para o banco, o próximo a cair', 'Faltam mais balanceadores', 'O health check está ligado'], 1, 'contras',
      'Os dez servidores dividem bem os pedidos, mas todos consultam o mesmo banco. Mais servidores significam mais consultas chegando nele. Com a CPU em 100%, o banco virou o gargalo: a parte mais lenta que limita o todo. O próximo passo costuma ser cache e réplicas de leitura.'),
    q(6, 'multipla', 'Por que exigir várias falhas seguidas antes de tirar um servidor?', ['Para economizar rede', 'Para uma falha isolada não tirar e devolver o servidor sem parar', 'Porque o protocolo obriga', 'Para aumentar a latência'], 1, 'aprofundamento',
      'Um único erro pode ser passageiro (uma queda de rede de 1 segundo). Se o servidor saísse e voltasse a cada erro, o tráfego ficaria pulando de um lado para outro. Exigir, por exemplo, 3 falhas seguidas para tirar e 2 sucessos para voltar dá estabilidade; isso se chama histerese.'),
    q(7, 'cenario', 'Ao publicar, pedidos em andamento são cortados. O que falta?', ['Mais memória', 'Drenagem de conexões antes de desligar', 'Cache maior', 'Outro DNS'], 1, 'aprofundamento',
      'Ao publicar uma versão, instâncias antigas são desligadas. Se desligam na hora, os pedidos que estavam nelas morrem no meio. Na drenagem, o balanceador para de mandar pedidos novos para a instância e espera os que já estão lá terminarem; só então ela é desligada.'),
    q(8, 'vf', 'Uma instância com CPU muito acima das outras pode indicar afinidade de sessão concentrando usuários.', V, 0, 'aprofundamento',
      'Verdadeiro. Com afinidade (sticky session), os pedidos de um usuário vão sempre para a mesma instância. Se um deles é muito pesado, ou muitos caem no mesmo lugar, essa instância trabalha muito mais que as outras e a divisão deixa de ser equilibrada.'),
    q(9, 'cenario', 'Há muitas conexões longas, como as de um chat. Qual critério de balanceamento olhar?', ['Ordem alfabética', 'Conexões ativas em cada instância', 'Tamanho do disco', 'Data de criação'], 1, 'aprofundamento',
      'Num chat a conexão fica aberta por minutos ou horas. Contar pedidos novos engana, porque o que ocupa o servidor são as conexões que continuam abertas. Mandar cada nova conexão para a instância com menos conexões ativas reflete a carga real.'),
    q(10, 'multipla', 'O que um health check deve testar?', ['Só se a porta abre', 'Se a instância consegue de fato atender', 'O relógio da máquina', 'A velocidade do disco'], 1, 'aprofundamento',
      'O health check é a pergunta que o balanceador faz para saber se pode mandar pedidos. Porta aberta só mostra que o processo existe; ele pode estar travado ou sem acesso ao banco. Um bom teste faz a instância provar que consegue atender de verdade.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
