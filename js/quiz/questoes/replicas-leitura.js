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
    1: ['quiz/replicas-leitura-q1', ['Toda escrita continua indo ao principal.', 'Certo: cada réplica soma capacidade de leitura.', 'As réplicas copiam as mesmas tabelas.', 'Réplica não é controle de segurança.']],
    2: ['quiz/replicas-leitura-q2', ['A escrita vai ao principal e é repetida em cada réplica; nada é dividido.', 'Certo: réplica só soma leitura.']],
    3: ['replicas-leitura/alg-0', ['O dado antigo veio de uma réplica atrasada, não do cache.', 'Certo: a réplica está atrasada; ler do principal logo após escrever mostra o novo.', 'O navegador só mostra o que o servidor respondeu.', 'Mais réplicas não eliminam o atraso.']],
    4: ['replicas-leitura/alg-2', ['Esperar acordo não deixa nada mais rápido.', 'Certo: só com maioria se promove uma réplica.', 'Precisa de mais observadores, o que não reduz custo.', 'Não tem relação com leituras.']],
    5: ['quiz/replicas-leitura-q5', ['Sharding ajuda escrita e volume; aqui o problema é leitura.', 'Certo: muita leitura e pouca escrita.', 'Event sourcing muda como se guardam os fatos; não resolve sozinho.', 'Células servem para isolar falhas em grande escala.']],
    6: ['replicas-leitura/alg-3', ['É o contrário: ela evita a perda.', 'Certo: cada escrita espera a réplica.', 'As réplicas continuam atendendo leituras.', 'A capacidade de escrita não aumenta.']],
    7: ['replicas-leitura/alg-4', ['Espalharia dado velho.', 'Certo: protege o usuário até ela alcançar.', 'Apagar o banco não resolve.', 'Parar escritas prejudica o serviço sem necessidade.']],
    8: ['replicas-leitura/alg-3', ['Certo: existe uma janela entre confirmar e copiar.', 'Só a replicação síncrona fecha essa janela.']],
    9: ['replicas-leitura/met-4', ['2 réplicas fazem 5.000, faltam 1.000.', 'Certo: 2,4 arredondado para cima.', '6 é mais que o dobro do necessário.', '1 faz só 2.500.']],
    10: ['replicas-leitura/met-5', ['Mais réplicas não aceleram a promoção.', 'Certo: encurta a volta sem criar dois líderes.', 'Cache não recebe escritas.', 'Restaurar backup é ainda mais lento.']]
  };
  return [
    q(1, 'multipla', 'O que as réplicas de leitura multiplicam?', ['A capacidade de escrita', 'A capacidade de leitura', 'O número de tabelas', 'A segurança dos dados'], 1, 'o-que-e',
      'Todas as escritas vão para um banco só, o principal, que copia as mudanças para as réplicas. As leituras podem ser divididas entre elas: com 1 nó que faz 5.000 leituras por segundo, 4 réplicas fazem cerca de 4 × 5.000 = 20.000. A escrita não aumenta.'),
    q(2, 'vf', 'Réplicas de leitura ajudam a aumentar a capacidade de escrita do banco.', V, 1, 'contras',
      'Falso. Cada réplica precisa repetir todas as escritas do principal para ficar igual. Então adicionar réplicas não divide o trabalho de gravar: o principal continua recebendo tudo, e ainda envia cópias. Para gravar mais, o caminho é fila (para suavizar picos) ou sharding (dividir os dados).'),
    q(3, 'cenario', 'O usuário salva o perfil, a página recarrega e ainda mostra o dado antigo. Qual é a causa e uma solução?', ['Falha do cache; apagar o cache', 'Atraso de replicação; ler do principal por alguns segundos após a escrita (read-your-writes)', 'Bug no navegador; trocar de navegador', 'Falta de réplicas; criar mais 10'], 1, 'aprofundamento',
      'O principal confirmou a escrita, mas a réplica ainda não a aplicou (atraso de replicação). A página leu da réplica e viu o valor antigo. "Read-your-writes" (ler o que escreveu) manda as leituras daquele usuário ao principal por alguns segundos depois que ele grava.'),
    q(4, 'multipla', 'Por que o failover usa quórum?', ['Para ficar mais rápido', 'Para evitar dois principais ao mesmo tempo (split brain)', 'Para reduzir custo', 'Para duplicar as leituras'], 1, 'aprofundamento',
      'Se a rede falha, um observador pode achar que o principal caiu quando ele continua funcionando. Se esse observador sozinho promovesse uma réplica, haveria dois principais aceitando escritas diferentes (split brain). Exigir a maioria (por exemplo, 2 de 3) garante que só um lado consegue decidir.'),
    q(5, 'cenario', 'Um portal de notícias tem milhares de leitores e poucas publicações, e o banco satura nas leituras. Qual padrão se encaixa?', ['Sharding por usuário', 'Réplicas de leitura', 'Event sourcing', 'Arquitetura celular'], 1, 'situacao-ideal',
      'Um portal tem muitíssimas leituras e poucas publicações. Como as réplicas multiplicam justamente a leitura e a escrita é pequena, o padrão encaixa. O atraso de alguns segundos para uma notícia aparecer costuma ser aceitável.'),
    q(6, 'multipla', 'Qual o custo da replicação síncrona?', ['Perde dados na queda', 'Cada escrita espera a réplica e fica mais lenta', 'Não permite leituras', 'Dobra a capacidade de escrita'], 1, 'aprofundamento',
      'Na replicação síncrona, o principal só responde "gravado" depois que a réplica também gravou. Isso protege o dado, mas soma a ida e volta até a réplica em toda escrita: se são 2 ms na mesma região ou 120 ms entre continentes, a escrita fica esse tanto mais lenta.'),
    q(7, 'cenario', 'Uma réplica está 8 segundos atrasada. O que fazer com as leituras?', ['Mandar todas para ela', 'Tirá-la das leituras até alcançar', 'Apagar o banco', 'Parar as escritas'], 1, 'aprofundamento',
      'Uma réplica 8 segundos atrasada mostra um mundo de 8 segundos atrás. O sistema a retira do rodízio de leitura até ela alcançar o principal; as outras réplicas (ou o principal) atendem enquanto isso. O limite aceitável depende da tela.'),
    q(8, 'vf', 'Com replicação assíncrona, uma escrita confirmada pode se perder se o líder cair logo depois.', V, 0, 'aprofundamento',
      'Verdadeiro. Na replicação assíncrona o principal responde "gravado" antes de a réplica receber a mudança. Se ele cair nesse intervalo (milissegundos a segundos), a réplica promovida não tem aquela escrita.'),
    q(9, 'multipla', '6.000 leituras por segundo e cada réplica aguenta 2.500. Quantas réplicas, no mínimo?', ['2', '3', '6', '1'], 1, 'aprofundamento',
      'Divida o que precisa pelo que cada réplica faz: 6.000 ÷ 2.500 = 2,4. Não existe 0,4 réplica, e 2 réplicas fariam só 5.000; então são 3. Em produção se somaria mais uma de reserva.'),
    q(10, 'cenario', 'A promoção manual da réplica leva 5 minutos e a meta é voltar em 1. O que muda?', ['Mais réplicas de leitura', 'Failover automático com quórum', 'Cache maior', 'Backup diário'], 1, 'aprofundamento',
      'A promoção manual depende de alguém ver o alerta, decidir e executar. O failover automático detecta a queda e promove a réplica sozinho, em segundos. O quórum (acordo da maioria) evita promover por engano e criar dois principais.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
