/* Questões do módulo "sharding" (ids sharding-q1 a sharding-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'sharding-q' + n, modulo: 'sharding', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['quiz/sharding-q1', ['Leituras se resolvem antes com cache e réplicas.', 'Quando um banco não aguenta gravar ou guardar, divide-se os dados.', 'Cache lento se resolve no cache.', 'Com poucos usuários, só traz complexidade.']],
    2: ['quiz/sharding-q2', ['É preciso consultar vários bancos e juntar os resultados, o que é mais lento e complexo.', 'Cruzar shards custa várias idas e junção na aplicação.']],
    3: ['quiz/sharding-q3', ['A conta muda de mod 10 para mod 11 e quase toda chave cai em outro lugar.', 'Cerca de 10/11 (91%) das chaves mudam.', 'Perto de 9% mudariam com hash consistente, não com mod N.', 'Shards não se fundem; o que muda é o destino das chaves.']],
    4: ['sharding/met-0', ['Split brain é haver dois principais ao mesmo tempo.', 'Uma chave muito acessada sobrecarrega o shard dela.', 'Stampede é muitos pedidos indo ao banco quando o cache expira.', 'Backoff é esperar entre tentativas.']],
    5: ['quiz/sharding-q5', ['12 atende as escritas (60.000 ÷ 5.000), mas não os 400 TB.', '60 não cobre os dados: seriam 240 TB.', 'Vale o maior: 12 pelas escritas e 400 ÷ 4 = 100 pelos dados.', '400 seria um shard por TB, sendo que cada um guarda 4 TB.']],
    6: ['sharding/alg-4', ['Há uma consulta a mais.', 'Dá controle fino sobre a posição.', 'Os bancos continuam.', 'Junções continuam caras.']],
    7: ['sharding/alg-5', ['Para o sistema.', 'É a migração segura.', 'Leria dados que ainda não existem.', 'Perde dados.']],
    8: ['sharding/met-4', ['O trabalho não está repartido.', 'Só seria falso se todos fossem iguais.']],
    9: ['sharding/met-5', ['Serviria dados errados.', 'Mantém a segurança da volta.', 'Perde a referência.', 'O erro chega ao usuário.']],
    10: ['sharding/alg-5', ['Custa mais, não menos.', 'Garante a volta.', 'Não é objetivo.', 'Há um motivo claro.']]
  };
  return [
    q(1, 'multipla', 'Quando o sharding é indicado?', ['Quando o problema são as leituras', 'Quando as escritas e o volume de dados passam do que um banco aguenta', 'Quando o cache está lento', 'Quando há poucos usuários'], 1, 'situacao-ideal',
      'Sharding divide os dados em bancos independentes e é para escala de escrita e armazenamento, depois de esgotar cache e réplicas.'),
    q(2, 'vf', 'Com sharding, consultas que cruzam vários shards continuam simples e rápidas.', V, 1, 'contras',
      'Falso. Consultas como "top 10 posts do Brasil" cruzam shards e ficam lentas e complexas. Transações entre shards também.'),
    q(3, 'cenario', 'Um banco com hash simples (chave mod N) passa de 10 para 11 shards. O que acontece?', ['Quase nada muda', 'Quase todas as chaves mudam de shard', 'Só 1% das chaves muda', 'Os shards se fundem'], 1, 'aprofundamento',
      'Com mod N, quase todas as chaves mudam de lugar. Hash consistente ou shards lógicos movem só uma pequena fração.'),
    q(4, 'multipla', 'Um perfil famoso concentra tráfego em um único shard. Como se chama o problema?', ['Split brain', 'Hot key (hot spot)', 'Cache stampede', 'Backoff'], 1, 'contras',
      'Hot spots concentram carga. Mitigações: separar chaves quentes, réplicas dedicadas e cache.'),
    q(5, 'cenario', 'Uma rede grava 60.000 escritas/s e guarda 400 TB; cada shard aguenta 5.000 escritas/s e 4 TB. Quantos shards físicos?', ['12', '60', '100', '400'], 2, 'aprofundamento',
      'Por escrita: 12. Por armazenamento: 100. Vale o maior: 100 shards, e aqui o volume de dados define o tamanho.'),
    q(6, 'multipla', 'Qual a vantagem de um diretório de shards sobre hash simples?', ['Não precisa de rede', 'Permite mover chaves específicas sem mudar a fórmula', 'Elimina o banco', 'Faz junções entre shards de graça'], 1, 'aprofundamento',
      'O mapa é alterado só para quem vai mudar.'),
    q(7, 'cenario', 'É preciso mover um shard sem parar o sistema. Qual a ordem?', ['Desligar, copiar e ligar', 'Escrita dupla, copiar o histórico, conferir e trocar a leitura', 'Trocar a leitura e copiar depois', 'Apagar e recriar'], 1, 'aprofundamento',
      'Assim nenhum dado novo fica de fora.'),
    q(8, 'vf', 'Um shard com muito mais operações que os outros indica um ponto quente.', V, 0, 'aprofundamento',
      'Verdadeiro. A chave escolhida concentra o tráfego.'),
    q(9, 'cenario', 'A cópia está em 100%, mas há diferenças entre os lados. O que fazer?', ['Trocar mesmo assim', 'Corrigir e conferir de novo antes de trocar', 'Apagar o antigo', 'Ignorar'], 1, 'aprofundamento',
      'Só se troca quando os lados conferem.'),
    q(10, 'multipla', 'Durante a escrita dupla, para que manter o shard antigo?', ['Para economizar', 'Para poder voltar atrás se algo der errado', 'Para duplicar o tráfego', 'Não há motivo'], 1, 'aprofundamento',
      'Ele é o plano de retorno até a troca estar confirmada.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
