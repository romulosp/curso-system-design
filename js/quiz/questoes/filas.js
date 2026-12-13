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
    1: ['quiz/filas-q1', ['Isso é a chamada síncrona, que a fila substitui.', 'Certo: grava, responde e processa depois.', 'A fila absorve o pico em vez de recusar.', 'Dividir o banco é sharding.']],
    2: ['filas/alg-0', ['Certo: a chave única impede cobrar duas vezes.', 'Sem idempotência, a repetição causaria efeito em dobro.']],
    3: ['filas/alg-1', ['Tentar para sempre mantém o consumidor preso.', 'Certo: depois de N tentativas ela sai para a DLQ.', 'Apagar a fila perde as mensagens boas.', 'Outros consumidores falhariam na mesma mensagem.']],
    4: ['quiz/filas-q4', ['8 fariam só 8 × 2,5 = 20 por segundo.', '40 fariam 100 por segundo, e a fila cresceria 100 por segundo.', 'Certo: 80 × 2,5 = 200 por segundo.', '200 fariam 500 por segundo, muito além do necessário.']],
    5: ['quiz/filas-q5', ['Pode ser processado depois: a fila serve bem.', 'Certo: a resposta final é necessária na hora.', 'E-mail pode esperar alguns segundos.', 'A baixa de estoque pode ser feita logo em seguida.']],
    6: ['filas/alg-4', ['É o que causa o atraso.', 'Certo: a urgente anda sozinha.', 'Apagar o lote perde trabalho.', 'Timeout não muda a ordem de atendimento.']],
    7: ['filas/alg-5', ['Há limite de espaço e o trabalho perde utilidade com o atraso.', 'Certo: por isso existe a contrapressão.']],
    8: ['filas/met-4', ['O processamento são só 2 s.', 'Certo: 45 s esperando na fila.', 'A tela não explica 45 s.', 'DNS não explica 45 s.']],
    9: ['filas/met-5', ['Certo: é a causa mais direta.', 'O logotipo não influi.', 'O tamanho da tela não influi.', 'O preço do domínio não influi.']],
    10: ['filas/alg-5', ['Comprimir é outra coisa.', 'Certo: evita o acúmulo sem fim.', 'Duplicar a fila não reduz a chegada.', 'Criptografia é segurança, não ritmo.']]
  };
  return [
    q(1, 'multipla', 'O que acontece no checkout quando se usa fila assíncrona?', ['O usuário espera o pagamento terminar para ver a resposta', 'O pedido é gravado na fila e o sistema responde "recebemos"', 'O pedido é recusado se houver pico', 'O banco é dividido em shards'], 1, 'o-que-e',
      'Sem fila, o usuário espera o pagamento terminar. Com fila, o sistema só anota o pedido (rápido), responde "recebemos" e trabalhadores em segundo plano cobram depois, no ritmo que aguentam. Um pico vira uma fila que esvazia nos minutos seguintes em vez de derrubar o pagamento.'),
    q(2, 'vf', 'Como a entrega "pelo menos uma vez" pode repetir mensagens, o consumidor precisa ser idempotente.', V, 0, 'contras',
      'Verdadeiro. Se o consumidor processa e cai antes de confirmar, a fila não sabe que deu certo e entrega a mensagem de novo ("pelo menos uma vez"). Idempotente quer dizer que processar duas vezes dá o mesmo resultado: o consumidor grava a chave única do pedido e ignora a repetição.'),
    q(3, 'cenario', 'Uma mensagem sempre falha e trava o consumidor em loop. O que fazer?', ['Tentar para sempre', 'Limitar as tentativas, com backoff, e enviar à fila de mensagens mortas (DLQ)', 'Apagar a fila inteira', 'Dobrar o número de consumidores'], 1, 'aprofundamento',
      'Uma mensagem com defeito falha toda vez. Se é tentada para sempre, o consumidor nunca avança. Limita-se o número de tentativas, com espera crescente entre elas (1 s, 2 s, 4 s...), e depois a mensagem vai para a fila de mensagens mortas (DLQ), onde alguém analisa. A fila principal segue.'),
    q(4, 'multipla', 'Chegam 200 pedidos por segundo e cada consumidor processa 2,5 por segundo. Quantos consumidores acompanham a chegada?', ['8', '40', '80', '200'], 2, 'aprofundamento',
      'Para não acumular, os consumidores juntos precisam processar pelo menos o que chega: 200 por segundo. Cada um faz 2,5 por segundo (um pagamento de 0,4 s por vez). Então 200 ÷ 2,5 = 80 consumidores.'),
    q(5, 'cenario', 'Em qual caso a fila NÃO é a melhor escolha?', ['Registrar apostas que serão processadas depois', 'Autorização do cartão no caixa, em que o cliente precisa da resposta final na hora', 'Enviar e-mails de confirmação', 'Baixar o estoque após a venda'], 1, 'erros',
      'A fila serve quando o trabalho pode terminar depois. No caixa, o vendedor só entrega o produto se o cartão for aprovado agora: a pessoa precisa do "sim ou não" na mesma hora. Isso pede chamada síncrona.'),
    q(6, 'multipla', 'Como evitar que um lote enorme atrase mensagens urgentes?', ['Uma fila só, por ordem de chegada', 'Fila separada com consumidores reservados', 'Apagar o lote', 'Aumentar o timeout'], 1, 'aprofundamento',
      'Numa fila única, a mensagem urgente fica atrás de todas as do lote. Criando outra fila com consumidores próprios, a urgente não espera o lote: cada grupo trabalha no seu.'),
    q(7, 'vf', 'Deixar a fila crescer sem limite é sempre seguro, porque nada se perde.', V, 1, 'aprofundamento',
      'Falso. A fila ocupa disco e memória, que acabam. E trabalho atrasado perde valor: um código de login que chega 10 minutos depois não serve. Por isso há limite e contrapressão: quando passa do limite, o produtor reduz o ritmo ou recusa.'),
    q(8, 'cenario', 'O processamento leva 2 s, mas o usuário recebe o resultado em 47 s. Onde está o tempo?', ['No processamento', 'Na espera dentro da fila', 'Na tela', 'No DNS'], 1, 'aprofundamento',
      'O tempo de ponta a ponta é espera na fila + processamento. Se o processamento é 2 s e o total é 47 s, então 47 − 2 = 45 s são espera: há mais mensagens do que consumidores dando conta.'),
    q(9, 'cenario', 'A fila começou a crescer sem o tráfego mudar. O que verificar primeiro?', ['Os consumidores ativos', 'O logotipo', 'O tamanho da tela', 'O preço do domínio'], 0, 'aprofundamento',
      'A fila cresce quando chega mais do que sai. Se a chegada não mudou, o que sai diminuiu: consumidores que caíram, travaram ou ficaram lentos. É a primeira coisa a olhar.'),
    q(10, 'multipla', 'O que é contrapressão?', ['Comprimir mensagens', 'Fazer o produtor reduzir o ritmo quando o consumo não acompanha', 'Duplicar a fila', 'Criptografar a fila'], 1, 'aprofundamento',
      'Contrapressão é o sistema avisar "devagar": quando quem consome não acompanha, quem produz reduz o ritmo, espera ou recusa novos pedidos, em vez de acumular sem fim.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
