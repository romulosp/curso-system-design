/* Questões do módulo "eventos-cqrs" (ids eventos-cqrs-q1 a eventos-cqrs-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'eventos-cqrs-q' + n, modulo: 'eventos-cqrs', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['quiz/eventos-cqrs-q1', ['Essa é a divisão cliente-servidor.', 'Comandos gravam num modelo e consultas leem de outro, próprio para leitura.', 'Cache é uma otimização, não o que o CQRS separa.', 'É nível de hardware.']],
    2: ['quiz/eventos-cqrs-q2', ['O produtor só publica o evento; ele não conhece quem consome.', 'O antifraude assina o fluxo de eventos sem mudar o produtor.']],
    3: ['eventos-cqrs/alg-1', ['São 50 milhões de cópias a cada post.', 'O post dela entra na timeline só quando alguém lê.', 'Proibir não é solução de arquitetura.', 'Um só shard viraria hot spot.']],
    4: ['eventos-cqrs/met-0', ['As visões são atualizadas depois; não é instantâneo.', 'Cada consumidor processa no seu ritmo, e leitores veem a mudança em momentos diferentes.', 'Eventos podem ser entregues mais de uma vez.', 'O padrão costuma gerar mais eventos.']],
    5: ['eventos-cqrs/alg-4', ['Consumidores antigos procuram o nome antigo e quebram.', 'Quem não conhece o campo novo o ignora e segue funcionando.', 'Apagar o histórico destrói a fonte da verdade.', 'Aviso não impede o código antigo de quebrar.']],
    6: ['eventos-cqrs/alg-5', ['Dividiriam os eventos entre si.', 'Cada um lê o fluxo inteiro.', 'Não é necessário.', 'Não muda a divisão por grupo.']],
    7: ['eventos-cqrs/alg-6', ['A repetição é detectada.', 'Seria falso se o ID fosse gravado à parte.']],
    8: ['eventos-cqrs/met-4', ['Não mostra o atraso.', 'É o sintoma que importa.', 'Não mostra o atraso.', 'Não tem relação.']],
    9: ['eventos-cqrs/met-5', ['Atrasa tudo.', 'Isola o problema.', 'Perde a história.', 'A leitura fica errada.']],
    10: ['eventos-cqrs/alg-5', ['Cópias são entre grupos.', 'É o rebalanceamento.', 'Nada é apagado.', 'A ordem vale só dentro da partição.']]
  };
  return [
    q(1, 'multipla', 'O que o CQRS separa?', ['Servidores e clientes', 'O modelo que recebe escritas do modelo que atende leituras', 'Cache e banco', 'Rede e disco'], 1, 'o-que-e',
      'Cada modelo é otimizado para sua tarefa: escrever ou ler. Event sourcing guarda a sequência de eventos como fonte da verdade.'),
    q(2, 'vf', 'Numa arquitetura orientada a eventos, adicionar um novo consumidor, como antifraude, exige mudar quem publica o evento.', V, 1, 'pros',
      'Falso. O desacoplamento é total: o novo consumidor só passa a escutar os eventos.'),
    q(3, 'cenario', 'Uma celebridade com 50 milhões de seguidores posta. Como evitar 50 milhões de escritas?', ['Fan-out on write para todos', 'Modelo híbrido: mesclar o post dela na hora da leitura (fan-out on read)', 'Proibir posts', 'Gravar tudo em um só shard'], 1, 'aprofundamento',
      'O X descreveu essa exceção: contas gigantes são mescladas na leitura, e as comuns usam fan-out on write.'),
    q(4, 'multipla', 'Qual é a principal consequência do padrão?', ['Consistência forte em todo lugar', 'Consistência eventual: a curtida aparece para uns antes que para outros', 'Nenhuma duplicata possível', 'Menos eventos'], 1, 'contras',
      'Escala e flexibilidade máximas em troca de consistência eventual e de uma arquitetura mais difícil de entender.'),
    q(5, 'cenario', 'Como mudar o formato de um evento sem quebrar consumidores antigos?', ['Renomear os campos', 'Versionar: só adicionar campos, e criar um novo tipo (v2) para mudanças grandes', 'Apagar o histórico', 'Avisar por e-mail'], 1, 'contras',
      'Versionamento cuidadoso e um registro de esquemas protegem os consumidores. Mudar o formato sem isso quebra quem escuta.'),
    q(6, 'multipla', 'Dois serviços diferentes precisam receber todos os eventos. O que fazer?', ['Colocá-los no mesmo grupo', 'Dar um grupo de consumidores a cada um', 'Duplicar o produtor', 'Usar uma partição só'], 1, 'aprofundamento',
      'Cada grupo tem a sua posição e recebe tudo.'),
    q(7, 'vf', 'Gravar o ID do evento na mesma transação do efeito evita processar duas vezes.', V, 0, 'aprofundamento',
      'Verdadeiro. Ou os dois são gravados, ou nenhum.'),
    q(8, 'cenario', 'A tela de leitura está velha há horas e ninguém notou. Que alerta criar?', ['Espaço em disco', 'Idade do último evento aplicado', 'Número de usuários', 'Temperatura da sala'], 1, 'aprofundamento',
      'Mede diretamente o atraso da leitura.'),
    q(9, 'cenario', 'Um evento com formato inesperado trava o consumidor. O que fazer?', ['Parar todos os eventos', 'Mandá-lo à fila de erro, alertar e reprocessar depois', 'Apagar o tópico', 'Ignorar para sempre'], 1, 'aprofundamento',
      'Os demais continuam e nada é perdido.'),
    q(10, 'multipla', 'Dentro de um grupo, o que acontece ao adicionar um consumidor?', ['Todos recebem cópias', 'As partições são redistribuídas entre eles', 'Os eventos antigos somem', 'A ordem vale entre partições'], 1, 'aprofundamento',
      'O grupo divide o trabalho por partição.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
