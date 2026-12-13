/* Questões do módulo "filas" (ids filas-q1 a filas-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'filas-q' + n, modulo: 'filas', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['quiz/filas-q1', ['Isso é a chamada síncrona, que a fila substitui.', 'O sistema grava, responde na hora e processa depois.', 'A fila absorve o pico em vez de recusar.', 'Dividir o banco é sharding.']],
    2: ['filas/alg-0', ['A mesma mensagem pode chegar duas vezes; a chave única impede cobrar duas vezes.', 'Sem idempotência, a repetição causaria efeito duplicado.']],
    3: ['filas/alg-1', ['Tentar para sempre mantém o consumidor preso.', 'Depois de N tentativas a mensagem sai para a DLQ e a fila segue.', 'Apagar perde todas as mensagens boas.', 'Mais consumidores também falhariam na mesma mensagem.']],
    4: ['quiz/filas-q4', ['8 consumidores fariam só 20 por segundo.', '40 fariam 100 por segundo: a fila cresce 100 por segundo.', '200 ÷ 2,5 = 80.', '200 fariam 500 por segundo, muito além do necessário.']],
    5: ['quiz/filas-q5', ['Pode ser processado depois: a fila serve bem.', 'O cliente precisa do sim ou não agora; a chamada tem de ser síncrona.', 'E-mail pode esperar alguns segundos.', 'A baixa de estoque pode ser feita em seguida por um consumidor.']],
    6: ['filas/alg-4', ['É o que causa o atraso.', 'A urgente anda sozinha.', 'Perde trabalho.', 'Não muda a ordem.']],
    7: ['filas/alg-5', ['Há limite de espaço e de utilidade.', 'A contrapressão existe por isso.']],
    8: ['filas/met-4', ['São só 2 s.', 'É o acúmulo.', 'Não explica 45 s.', 'Não explica 45 s.']],
    9: ['filas/met-5', ['É a causa mais direta.', 'Não influi.', 'Não influi.', 'Não influi.']],
    10: ['filas/alg-5', ['É outra coisa.', 'Evita acúmulo sem fim.', 'Não reduz a chegada.', 'É segurança, não ritmo.']]
  };
  return [
    q(1, 'multipla', 'O que acontece no checkout quando se usa fila assíncrona?', ['O usuário espera o pagamento terminar para ver a resposta', 'O pedido é gravado na fila e o sistema responde "recebemos"', 'O pedido é recusado se houver pico', 'O banco é dividido em shards'], 1, 'o-que-e',
      'O sistema grava o pedido, responde na hora e trabalhadores processam em segundo plano, no ritmo que aguentam.'),
    q(2, 'vf', 'Como a entrega "pelo menos uma vez" pode repetir mensagens, o consumidor precisa ser idempotente.', V, 0, 'contras',
      'Verdadeiro. Sem idempotência, uma mensagem repetida pode cobrar duas vezes. Uma chave única por pedido resolve.'),
    q(3, 'cenario', 'Uma mensagem sempre falha e trava o consumidor em loop. O que fazer?', ['Tentar para sempre', 'Limitar as tentativas, com backoff, e enviar à fila de mensagens mortas (DLQ)', 'Apagar a fila inteira', 'Dobrar o número de consumidores'], 1, 'aprofundamento',
      'Depois de N tentativas a mensagem vai para a DLQ para análise, sem travar a fila principal. Qualquer valor acima de zero na DLQ pede alerta.'),
    q(4, 'multipla', 'Chegam 200 pedidos por segundo e cada consumidor processa 2,5 por segundo. Quantos consumidores acompanham a chegada?', ['8', '40', '80', '200'], 2, 'aprofundamento',
      '200 ÷ 2,5 = 80 consumidores. Com 40, a fila acumula pedidos e esvazia só depois do pico.'),
    q(5, 'cenario', 'Em qual caso a fila NÃO é a melhor escolha?', ['Registrar apostas que serão processadas depois', 'Autorização do cartão no caixa, em que o cliente precisa da resposta final na hora', 'Enviar e-mails de confirmação', 'Baixar o estoque após a venda'], 1, 'erros',
      'Fila atrasa a resposta final. Onde o usuário precisa do resultado imediato, a chamada precisa ser síncrona.'),
    q(6, 'multipla', 'Como evitar que um lote enorme atrase mensagens urgentes?', ['Uma fila só, por ordem de chegada', 'Fila separada com consumidores reservados', 'Apagar o lote', 'Aumentar o timeout'], 1, 'aprofundamento',
      'Isolar as filas evita que uma bloqueie a outra.'),
    q(7, 'vf', 'Deixar a fila crescer sem limite é sempre seguro, porque nada se perde.', V, 1, 'aprofundamento',
      'Falso. Ela pode encher o disco, e um trabalho que espera horas já não serve.'),
    q(8, 'cenario', 'O processamento leva 2 s, mas o usuário recebe o resultado em 47 s. Onde está o tempo?', ['No processamento', 'Na espera dentro da fila', 'Na tela', 'No DNS'], 1, 'aprofundamento',
      'O tempo de ponta a ponta soma espera e processamento.'),
    q(9, 'cenario', 'A fila começou a crescer sem o tráfego mudar. O que verificar primeiro?', ['Os consumidores ativos', 'O logotipo', 'O tamanho da tela', 'O preço do domínio'], 0, 'aprofundamento',
      'Menos consumidores, mesma chegada: acumula.'),
    q(10, 'multipla', 'O que é contrapressão?', ['Comprimir mensagens', 'Fazer o produtor reduzir o ritmo quando o consumo não acompanha', 'Duplicar a fila', 'Criptografar a fila'], 1, 'aprofundamento',
      'É o aviso de que o sistema está no limite.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
