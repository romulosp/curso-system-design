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
    1: ['quiz/eventos-cqrs-q1', ['Essa é a divisão cliente-servidor.', 'Certo: um modelo grava e outro atende a leitura.', 'Cache é uma otimização, não o que o CQRS separa.', 'É assunto de hardware.']],
    2: ['quiz/eventos-cqrs-q2', ['O produtor não conhece os consumidores.', 'Certo: o novo consumidor apenas passa a escutar.']],
    3: ['eventos-cqrs/alg-1', ['São 50 milhões de cópias a cada post.', 'Certo: o post dela é juntado só na leitura.', 'Proibir posts não é solução de arquitetura.', 'Um só shard viraria um ponto quente.']],
    4: ['eventos-cqrs/met-0', ['As visões não são atualizadas no mesmo instante.', 'Certo: cada consumidor processa no seu ritmo.', 'Eventos podem chegar repetidos.', 'O padrão costuma gerar mais eventos.']],
    5: ['eventos-cqrs/alg-4', ['Quem procura o nome antigo quebra.', 'Certo: o código antigo continua entendendo.', 'Apagar o histórico destrói a fonte da verdade.', 'Um aviso não impede o código antigo de quebrar.']],
    6: ['eventos-cqrs/alg-5', ['No mesmo grupo eles dividiriam os eventos.', 'Certo: cada grupo lê o fluxo inteiro.', 'Não é preciso outro produtor.', 'Partição não muda a regra dos grupos.']],
    7: ['eventos-cqrs/alg-6', ['Certo: a repetição é detectada.', 'Seria falso se o ID fosse gravado separado, pois poderia faltar.']],
    8: ['eventos-cqrs/met-4', ['Disco não mostra o atraso.', 'Certo: mede o que o usuário sente.', 'Número de usuários não mostra o atraso.', 'Temperatura da sala não tem relação.']],
    9: ['eventos-cqrs/met-5', ['Parar tudo atrasa os eventos bons.', 'Certo: isola o problema sem perder o evento.', 'Apagar o tópico perde a história.', 'A leitura ficaria errada para sempre.']],
    10: ['eventos-cqrs/alg-5', ['Cópias completas acontecem entre grupos diferentes.', 'Certo: as partições são redistribuídas.', 'Nada é apagado.', 'A ordem só é garantida dentro de cada partição.']]
  };
  return [
    q(1, 'multipla', 'O que o CQRS separa?', ['Servidores e clientes', 'O modelo que recebe escritas do modelo que atende leituras', 'Cache e banco', 'Rede e disco'], 1, 'o-que-e',
      'CQRS significa separar comandos (escrever) de consultas (ler). A escrita vai para um modelo pensado para gravar certo; a leitura vem de outro, já montado do jeito que a tela precisa. Cada um é ajustado e escalado à parte.'),
    q(2, 'vf', 'Numa arquitetura orientada a eventos, adicionar um novo consumidor, como antifraude, exige mudar quem publica o evento.', V, 1, 'pros',
      'Falso. O produtor só anuncia o fato ("pedido criado") no barramento e não sabe quem escuta. O antifraude passa a ler o mesmo fluxo, sem mudar uma linha do produtor. Isso é desacoplamento.'),
    q(3, 'cenario', 'Uma celebridade com 50 milhões de seguidores posta. Como evitar 50 milhões de escritas?', ['Fan-out on write para todos', 'Modelo híbrido: mesclar o post dela na hora da leitura (fan-out on read)', 'Proibir posts', 'Gravar tudo em um só shard'], 1, 'aprofundamento',
      'No fan-out na escrita, cada post é copiado para a timeline de cada seguidor: 50 milhões de cópias por post. No modelo híbrido, contas gigantes ficam de fora: o post é gravado uma vez e juntado à timeline na hora em que o seguidor abre o app.'),
    q(4, 'multipla', 'Qual é a principal consequência do padrão?', ['Consistência forte em todo lugar', 'Consistência eventual: a curtida aparece para uns antes que para outros', 'Nenhuma duplicata possível', 'Menos eventos'], 1, 'contras',
      'As visões de leitura são atualizadas por consumidores, depois do evento. Por alguns instantes (ou mais, se houver atraso) uma pessoa já vê a curtida e outra ainda não. Com o tempo todas convergem: é a consistência eventual.'),
    q(5, 'cenario', 'Como mudar o formato de um evento sem quebrar consumidores antigos?', ['Renomear os campos', 'Versionar: só adicionar campos, e criar um novo tipo (v2) para mudanças grandes', 'Apagar o histórico', 'Avisar por e-mail'], 1, 'contras',
      'Consumidores antigos procuram os campos que conhecem. Se você só adiciona campos, eles ignoram o novo e continuam funcionando. Se a mudança é grande, cria-se outro tipo de evento (v2) e os dois convivem até todos migrarem.'),
    q(6, 'multipla', 'Dois serviços diferentes precisam receber todos os eventos. O que fazer?', ['Colocá-los no mesmo grupo', 'Dar um grupo de consumidores a cada um', 'Duplicar o produtor', 'Usar uma partição só'], 1, 'aprofundamento',
      'Dentro de um grupo, os consumidores dividem os eventos entre si. Grupos diferentes recebem, cada um, todos os eventos. Então cada serviço (por exemplo e-mail e antifraude) precisa do próprio grupo.'),
    q(7, 'vf', 'Gravar o ID do evento na mesma transação do efeito evita processar duas vezes.', V, 0, 'aprofundamento',
      'Verdadeiro. Se o efeito (somar o saldo) e o registro "já processei o evento X" são gravados juntos na mesma transação, ou os dois acontecem ou nenhum. Quando o evento repetir, o ID já está lá e ele é ignorado.'),
    q(8, 'cenario', 'A tela de leitura está velha há horas e ninguém notou. Que alerta criar?', ['Espaço em disco', 'Idade do último evento aplicado', 'Número de usuários', 'Temperatura da sala'], 1, 'aprofundamento',
      'A tela mostra o que o consumidor já aplicou. Se ele para, nada quebra à vista, só fica velho. Medir a idade do último evento aplicado ("faz 2 horas") avisa exatamente esse sintoma.'),
    q(9, 'cenario', 'Um evento com formato inesperado trava o consumidor. O que fazer?', ['Parar todos os eventos', 'Mandá-lo à fila de erro, alertar e reprocessar depois', 'Apagar o tópico', 'Ignorar para sempre'], 1, 'aprofundamento',
      'Um evento que o consumidor não entende é tentado, separado numa fila de erro com alerta, e o consumidor segue para os próximos. Depois de corrigir o código, o evento é reprocessado e nada se perde.'),
    q(10, 'multipla', 'Dentro de um grupo, o que acontece ao adicionar um consumidor?', ['Todos recebem cópias', 'As partições são redistribuídas entre eles', 'Os eventos antigos somem', 'A ordem vale entre partições'], 1, 'aprofundamento',
      'O fluxo é dividido em partições. Ao entrar um consumidor no grupo, as partições são redistribuídas para dividir o trabalho (rebalanceamento). Com 6 partições, 2 consumidores pegam 3 cada; 3 pegam 2 cada.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
