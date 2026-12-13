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
    1: ['quiz/sharding-q1', ['Leituras se resolvem antes com cache e réplicas.', 'Certo: dividir os dados divide as escritas e o armazenamento.', 'Cache lento se resolve no próprio cache.', 'Com poucos usuários, só traz complexidade.']],
    2: ['quiz/sharding-q2', ['É preciso consultar vários bancos e juntar, o que é mais lento e complexo.', 'Certo: cruzar shards custa várias idas e junção na aplicação.']],
    3: ['quiz/sharding-q3', ['Muda quase tudo, porque a conta passa de mod 10 para mod 11.', 'Certo: cerca de 91% das chaves mudam.', 'Com mod N muda muito mais; hash consistente moveria só cerca de 1 em 11 (9%).', 'Shards não se fundem; muda o destino das chaves.']],
    4: ['sharding/met-0', ['Split brain é haver dois principais ao mesmo tempo.', 'Certo: uma chave quente sobrecarrega o shard dela.', 'Stampede é muitos pedidos indo ao banco quando o cache vence.', 'Backoff é esperar entre tentativas.']],
    5: ['quiz/sharding-q5', ['12 atende a escrita, mas não guarda 400 TB.', '60 guardariam só 60 × 4 = 240 TB.', 'Certo: o armazenamento exige 100.', '400 seria um shard por TB, sendo que cada um guarda 4 TB.']],
    6: ['sharding/alg-4', ['Há até uma consulta a mais.', 'Certo: dá controle fino sobre onde cada chave fica.', 'Os bancos continuam existindo.', 'Junções entre shards continuam caras.']],
    7: ['sharding/alg-5', ['Desligar para o sistema.', 'Certo: migra sem parar e sem perder dados.', 'Leria dados que ainda não foram copiados.', 'Apagar e recriar perde dados.']],
    8: ['sharding/met-4', ['Certo: o trabalho não está repartido.', 'Só seria falso se todos recebessem o mesmo.']],
    9: ['sharding/met-5', ['Serviria dados errados.', 'Certo: só se troca com os lados iguais.', 'Apagar o antigo perde a referência para conferir e voltar.', 'O erro chegaria ao usuário.']],
    10: ['sharding/alg-5', ['Manter os dois custa mais, não menos.', 'Certo: é o plano de volta.', 'O objetivo não é duplicar tráfego.', 'Há um motivo claro: poder voltar.']]
  };
  return [
    q(1, 'multipla', 'Quando o sharding é indicado?', ['Quando o problema são as leituras', 'Quando as escritas e o volume de dados passam do que um banco aguenta', 'Quando o cache está lento', 'Quando há poucos usuários'], 1, 'situacao-ideal',
      'Cache e réplicas resolvem excesso de leitura, porque copiam dados. Escrita não se resolve copiando: cada cópia precisa gravar tudo. Quando as escritas ou o volume passam do que um banco aguenta, os dados são divididos entre vários bancos (shards), cada um com uma parte.'),
    q(2, 'vf', 'Com sharding, consultas que cruzam vários shards continuam simples e rápidas.', V, 1, 'contras',
      'Falso. Se os posts estão espalhados em vários shards, um "top 10 do Brasil" precisa perguntar a todos, juntar e ordenar na aplicação. São várias idas pela rede, e a mais lenta define o tempo. Transações entre shards são ainda mais difíceis.'),
    q(3, 'cenario', 'Um banco com hash simples (chave mod N) passa de 10 para 11 shards. O que acontece?', ['Quase nada muda', 'Quase todas as chaves mudam de shard', 'Só 1% das chaves muda', 'Os shards se fundem'], 1, 'aprofundamento',
      'Com "chave mod N", o shard é o resto da divisão da chave pelo número de shards. A chave 25 fica em 25 mod 10 = 5; com 11 shards, 25 mod 11 = 3. Isso acontece com quase todas: só cerca de 1 em cada 11 fica onde estava, ou seja, cerca de 10 ÷ 11 = 91% mudam.'),
    q(4, 'multipla', 'Um perfil famoso concentra tráfego em um único shard. Como se chama o problema?', ['Split brain', 'Hot key (hot spot)', 'Cache stampede', 'Backoff'], 1, 'contras',
      'Uma chave muito acessada (o perfil famoso) manda quase todo o tráfego para o mesmo shard, que fica sobrecarregado enquanto os outros sobram. É a hot key. Ajudam: cache, réplicas para esse shard ou separar a chave em várias.'),
    q(5, 'cenario', 'Uma rede grava 60.000 escritas/s e guarda 400 TB; cada shard aguenta 5.000 escritas/s e 4 TB. Quantos shards físicos?', ['12', '60', '100', '400'], 2, 'aprofundamento',
      'É preciso cumprir as duas exigências. Escrita: 60.000 ÷ 5.000 = 12 shards. Armazenamento: 400 TB ÷ 4 TB = 100 shards. Com 12, cada um teria que guardar 33 TB, oito vezes o que aguenta. Vale o maior número: 100.'),
    q(6, 'multipla', 'Qual a vantagem de um diretório de shards sobre hash simples?', ['Não precisa de rede', 'Permite mover chaves específicas sem mudar a fórmula', 'Elimina o banco', 'Faz junções entre shards de graça'], 1, 'aprofundamento',
      'No hash, o lugar da chave é calculado por uma fórmula. No diretório, uma tabela diz onde cada chave está. Para mover um cliente grande basta mudar a linha dele, sem mexer nos outros. O preço é consultar essa tabela.'),
    q(7, 'cenario', 'É preciso mover um shard sem parar o sistema. Qual a ordem?', ['Desligar, copiar e ligar', 'Escrita dupla, copiar o histórico, conferir e trocar a leitura', 'Trocar a leitura e copiar depois', 'Apagar e recriar'], 1, 'aprofundamento',
      'Ordem: 1) passar a gravar nos dois lugares (escrita dupla), para nada novo se perder; 2) copiar o histórico; 3) conferir se os dois lados batem; 4) só então trocar a leitura. Cada etapa pode ser desfeita.'),
    q(8, 'vf', 'Um shard com muito mais operações que os outros indica um ponto quente.', V, 0, 'aprofundamento',
      'Verdadeiro. Se a chave divide bem, os shards recebem quantidades parecidas. Um shard com, por exemplo, mais de 1,5 vez a média indica que a chave escolhida concentra tráfego nele.'),
    q(9, 'cenario', 'A cópia está em 100%, mas há diferenças entre os lados. O que fazer?', ['Trocar mesmo assim', 'Corrigir e conferir de novo antes de trocar', 'Apagar o antigo', 'Ignorar'], 1, 'aprofundamento',
      'Copiar 100% não basta se os valores diferem. Trocar agora entregaria dados errados. Corrige-se a causa, recopia o que diverge, confere de novo e só então se troca a leitura.'),
    q(10, 'multipla', 'Durante a escrita dupla, para que manter o shard antigo?', ['Para economizar', 'Para poder voltar atrás se algo der errado', 'Para duplicar o tráfego', 'Não há motivo'], 1, 'aprofundamento',
      'Enquanto a troca não está confirmada, o shard antigo continua recebendo tudo e atualizado. Se aparecer um problema no novo, basta voltar a ler do antigo, sem perder nada.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
