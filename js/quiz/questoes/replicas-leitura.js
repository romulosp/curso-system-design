/* Questões do módulo "replicas-leitura" (ids replicas-leitura-q1 a replicas-leitura-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'replicas-leitura-q' + n, modulo: 'replicas-leitura', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['quiz/replicas-leitura-q1', ['Toda escrita continua indo ao principal.', 'Cada réplica atende leituras, multiplicando essa capacidade.', 'As réplicas copiam as mesmas tabelas.', 'Réplica não é controle de segurança.']],
    2: ['quiz/replicas-leitura-q2', ['Toda escrita vai ao principal e ainda é repetida em cada réplica.', 'Réplica só soma leitura; para escrever mais é preciso fila ou sharding.']],
    3: ['replicas-leitura/alg-0', ['O dado antigo veio de uma réplica atrasada, não do cache.', 'A réplica ainda não recebeu a escrita; ler do principal logo após escrever mostra o dado novo.', 'O navegador mostra o que o servidor respondeu.', 'Mais réplicas não eliminam o atraso.']],
    4: ['replicas-leitura/alg-2', ['Quórum exige acordo, o que não acelera nada.', 'Só com maioria se promove uma réplica, evitando dois principais aceitando escritas.', 'Precisa de mais observadores, não de menos.', 'Não tem relação com leituras.']],
    5: ['quiz/replicas-leitura-q5', ['Sharding ajuda escritas e volume; aqui o problema são leituras.', 'Muita leitura e pouca escrita: réplicas dividem as leituras.', 'Event sourcing muda como se guardam os fatos; não resolve a saturação de leitura sozinho.', 'Células são para isolar falhas em grande escala.']],
    6: ['replicas-leitura/alg-3', ['É o contrário: protege os dados.', 'Soma a ida e volta até a réplica.', 'Réplicas continuam lendo.', 'A escrita não ganha capacidade.']],
    7: ['replicas-leitura/alg-4', ['Espalha dado velho.', 'Protege o usuário.', 'Não resolve.', 'Prejudica o serviço sem necessidade.']],
    8: ['replicas-leitura/alg-3', ['É a janela da assíncrona.', 'Só a síncrona fecha essa janela.']],
    9: ['replicas-leitura/met-4', ['Fariam só 5.000.', 'Cobre com folga.', 'Mais que o necessário.', 'Não chega perto.']],
    10: ['replicas-leitura/met-5', ['Não acelera a promoção.', 'Reduz o tempo sem criar dois líderes.', 'Não recebe escritas.', 'Restaurar backup é ainda mais lento.']]
  };
  return [
    q(1, 'multipla', 'O que as réplicas de leitura multiplicam?', ['A capacidade de escrita', 'A capacidade de leitura', 'O número de tabelas', 'A segurança dos dados'], 1, 'o-que-e',
      'As escritas continuam no banco principal; as leituras se espalham pelas réplicas.'),
    q(2, 'vf', 'Réplicas de leitura ajudam a aumentar a capacidade de escrita do banco.', V, 1, 'contras',
      'Falso. Todas as escritas continuam em um único banco. Para escrita é preciso outro padrão, como o sharding.'),
    q(3, 'cenario', 'O usuário salva o perfil, a página recarrega e ainda mostra o dado antigo. Qual é a causa e uma solução?', ['Falha do cache; apagar o cache', 'Atraso de replicação; ler do principal por alguns segundos após a escrita (read-your-writes)', 'Bug no navegador; trocar de navegador', 'Falta de réplicas; criar mais 10'], 1, 'aprofundamento',
      'A réplica ainda não aplicou a escrita. Read-your-writes manda as leituras do próprio usuário ao principal por um tempo.'),
    q(4, 'multipla', 'Por que o failover usa quórum?', ['Para ficar mais rápido', 'Para evitar dois principais ao mesmo tempo (split brain)', 'Para reduzir custo', 'Para duplicar as leituras'], 1, 'aprofundamento',
      'Só se promove uma réplica quando a maioria dos observadores concorda que o principal caiu.'),
    q(5, 'cenario', 'Um portal de notícias tem milhares de leitores e poucas publicações, e o banco satura nas leituras. Qual padrão se encaixa?', ['Sharding por usuário', 'Réplicas de leitura', 'Event sourcing', 'Arquitetura celular'], 1, 'situacao-ideal',
      'Muita leitura e pouca escrita é o caso ideal das réplicas, também úteis para relatórios pesados.'),
    q(6, 'multipla', 'Qual o custo da replicação síncrona?', ['Perde dados na queda', 'Cada escrita espera a réplica e fica mais lenta', 'Não permite leituras', 'Dobra a capacidade de escrita'], 1, 'aprofundamento',
      'A garantia vem com a espera.'),
    q(7, 'cenario', 'Uma réplica está 8 segundos atrasada. O que fazer com as leituras?', ['Mandar todas para ela', 'Tirá-la das leituras até alcançar', 'Apagar o banco', 'Parar as escritas'], 1, 'aprofundamento',
      'Evita mostrar dado muito antigo.'),
    q(8, 'vf', 'Com replicação assíncrona, uma escrita confirmada pode se perder se o líder cair logo depois.', V, 0, 'aprofundamento',
      'Verdadeiro. A réplica talvez não a tenha recebido.'),
    q(9, 'multipla', '6.000 leituras por segundo e cada réplica aguenta 2.500. Quantas réplicas, no mínimo?', ['2', '3', '6', '1'], 1, 'aprofundamento',
      '6.000 ÷ 2.500 = 2,4: são 3.'),
    q(10, 'cenario', 'A promoção manual da réplica leva 5 minutos e a meta é voltar em 1. O que muda?', ['Mais réplicas de leitura', 'Failover automático com quórum', 'Cache maior', 'Backup diário'], 1, 'aprofundamento',
      'Automatizar detecção e eleição encurta a volta.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
