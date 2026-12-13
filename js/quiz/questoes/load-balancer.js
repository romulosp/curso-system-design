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
    1: ['load-balancer', ['Guardar cópias é papel do cache ou da CDN.', 'Ele divide os pedidos entre servidores iguais.', 'Separar o banco em partes é sharding.', 'Recusar o excesso é rate limiting.']],
    2: ['quiz/load-balancer-q2', ['O próximo pedido pode cair em outro servidor, que não tem a sessão.', 'A sessão precisa ficar num lugar comum (Redis, banco) ou no token; assim qualquer servidor atende.']],
    3: ['load-balancer/met-2', ['Máquinas novas levam minutos; o pico chega antes.', 'As máquinas já estão prontas quando o pico chega, e o autoscaling cobre o resto.', 'Sem health check, o balanceador manda pedidos a servidores quebrados.', 'Um só servidor cai na hora com todo o pico.']],
    4: ['load-balancer/alg-1', ['Com pedidos iguais, round robin já divide bem.', 'Ele manda ao servidor com menos conexões abertas, evitando empilhar em quem está preso em pedidos longos.', 'Com um servidor não há escolha a fazer.', 'Sem tráfego, não há o que distribuir.']],
    5: ['quiz/load-balancer-q5', ['O balanceador distribuiu certo; quem está no limite é o banco.', 'Mais servidores de aplicação fazem mais consultas: o limite agora é o banco.', 'Mais balanceadores não reduzem a carga do banco.', 'O health check não causa CPU alta no banco.']],
    6: ['load-balancer/alg-4', ['O ganho não é de rede.', 'Falha única pode ser passageira.', 'É uma escolha de configuração.', 'Não é esse o objetivo.']],
    7: ['load-balancer/alg-5', ['Não evita o corte.', 'Resolve a causa.', 'Não afeta pedidos em andamento.', 'Não tem relação.']],
    8: ['load-balancer/met-4', ['A carga deixa de ser repartida.', 'Seria falso se a afinidade não influenciasse o destino.']],
    9: ['load-balancer/met-5', ['Não mede carga.', 'Manda o novo para quem tem menos.', 'Não influi nas conexões.', 'Não mede carga.']],
    10: ['load-balancer/alg-4', ['A aplicação pode estar travada com a porta aberta.', 'É o que importa para o usuário.', 'Não diz se atende.', 'Não diz se atende.']]
  };
  return [
    q(1, 'multipla', 'O que o load balancer faz?', ['Guarda cópias das páginas', 'Espalha as requisições entre vários servidores iguais', 'Separa o banco em partes', 'Recusa o excesso de requisições'], 1, 'o-que-e',
      'Ele distribui o tráfego entre servidores equivalentes, e com autoscaling a quantidade de máquinas acompanha a demanda.'),
    q(2, 'vf', 'Para usar load balancer, a aplicação pode guardar a sessão do usuário na memória de um único servidor.', V, 1, 'contras',
      'Falso. A aplicação precisa ser stateless: se a sessão ficar na memória de um servidor, o usuário perde o login quando o balanceador o enviar para outro.'),
    q(3, 'cenario', 'Uma loja vai abrir vendas às 00h00 e espera pico instantâneo. O autoscaling leva minutos para ligar máquinas. O que fazer?', ['Confiar só no autoscaling', 'Pré-escalar antes do pico e deixar o autoscaling como reserva', 'Desligar o health check', 'Colocar todos os usuários num único servidor'], 1, 'contras',
      'Um pico súbito chega antes das máquinas novas. A prática é pré-escalar antes do horário esperado.'),
    q(4, 'multipla', 'Em qual situação "least connections" é melhor que round robin?', ['Quando todas as requisições custam igual', 'Quando a duração das requisições varia muito', 'Quando há apenas um servidor', 'Quando o tráfego é zero'], 1, 'aprofundamento',
      'Com durações muito variáveis (upload, relatório), contar conexões abertas evita empilhar trabalho num servidor já ocupado.'),
    q(5, 'cenario', 'Depois de colocar o balanceador e dez servidores, o site continua caindo e o banco está com a CPU em 100%. Qual é a conclusão?', ['O balanceador está com defeito', 'O gargalo passou para o banco, o próximo a cair', 'Faltam mais balanceadores', 'O health check está ligado'], 1, 'contras',
      'Balanceador não resolve o gargalo no banco de dados. O próximo passo costuma ser cache e réplicas de leitura.'),
    q(6, 'multipla', 'Por que exigir várias falhas seguidas antes de tirar um servidor?', ['Para economizar rede', 'Para uma falha isolada não tirar e devolver o servidor sem parar', 'Porque o protocolo obriga', 'Para aumentar a latência'], 1, 'aprofundamento',
      'A histerese evita oscilação.'),
    q(7, 'cenario', 'Ao publicar, pedidos em andamento são cortados. O que falta?', ['Mais memória', 'Drenagem de conexões antes de desligar', 'Cache maior', 'Outro DNS'], 1, 'aprofundamento',
      'A instância deve terminar o que recebeu antes de sair.'),
    q(8, 'vf', 'Uma instância com CPU muito acima das outras pode indicar afinidade de sessão concentrando usuários.', V, 0, 'aprofundamento',
      'Verdadeiro. A afinidade prende o usuário a uma instância, e um usuário pesado desequilibra.'),
    q(9, 'cenario', 'Há muitas conexões longas, como as de um chat. Qual critério de balanceamento olhar?', ['Ordem alfabética', 'Conexões ativas em cada instância', 'Tamanho do disco', 'Data de criação'], 1, 'aprofundamento',
      'Com conexões longas, contar as ativas reflete a carga real.'),
    q(10, 'multipla', 'O que um health check deve testar?', ['Só se a porta abre', 'Se a instância consegue de fato atender', 'O relógio da máquina', 'A velocidade do disco'], 1, 'aprofundamento',
      'Porta aberta não garante que o serviço responde.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
