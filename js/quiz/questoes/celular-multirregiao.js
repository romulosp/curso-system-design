/* Questões do módulo "celular-multirregiao" (ids celular-multirregiao-q1 a celular-multirregiao-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'celular-multirregiao-q' + n, modulo: 'celular-multirregiao', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['celular-multirregiao/alg-0', ['Não é um cache.', 'Certo: cópia independente com tudo para atender seus usuários.', 'Não é uma fila.', 'É o sistema inteiro, não só o banco.']],
    2: ['celular-multirregiao/met-0', ['Certo: 1 ÷ 20 = 5%.', 'Seria falso se as células compartilhassem algo capaz de derrubar todas.']],
    3: ['quiz/celular-multirregiao-q3', ['A nuvem oferece regiões para qualquer tamanho.', 'Certo: custo e complexidade desproporcionais.', 'Segurança não é o problema.', 'Ter poucos dados não é o que pesa; o custo é.']],
    4: ['quiz/celular-multirregiao-q4', ['Afetam onde guardar e transferir dados pessoais.', 'Certo: podem limitar a região de cada dado.', 'Várias regiões são possíveis, respeitando as regras.', 'Células podem até ajudar a manter cada dado na sua região.']],
    5: ['celular-multirregiao/met-3', ['Sem folga, a região que sobrou cai também.', 'Certo: cada região aguenta o tráfego da outra.', 'Sem balanceador o tráfego não migra.', 'Menos cache aumentaria a carga.']],
    6: ['celular-multirregiao/alg-5', ['Não é backup.', 'Certo: é a primeira onda, com poucos usuários.', 'O objetivo não é reduzir custo.', 'Servir imagens é papel da CDN.']],
    7: ['celular-multirregiao/alg-6', ['Criar na hora pode falhar junto com o resto.', 'Certo: a capacidade já existe antes.']],
    8: ['celular-multirregiao/alg-6', ['Com 33% cada, as duas restantes fariam só 66%.', 'Certo: 2 × 50% = 100%.', 'Funcionaria, mas é o dobro do necessário.', '10% não cobriria nada.']],
    9: ['celular-multirregiao/met-4', ['Passaria do tamanho testado.', 'Certo: mantém cada célula previsível.', 'Os usuários seriam afetados.', 'Só esconderia o risco.']],
    10: ['celular-multirregiao/met-5', ['Tem efeito prático.', 'Certo: reduz o tempo e as surpresas no incidente.', 'Não é para gastar orçamento.', 'Não é para aumentar a latência.']]
  };
  return [
    q(1, 'multipla', 'O que é uma célula na arquitetura celular?', ['Um tipo de cache', 'Uma cópia independente e completa do sistema, à qual cada usuário pertence', 'Uma fila de eventos', 'Um servidor de banco'], 1, 'o-que-e',
      'Célula é uma cópia completa do sistema (servidores, filas e bancos) que atende um grupo fixo de usuários. Como as células não dependem umas das outras, um defeito numa delas atinge só o grupo dela.'),
    q(2, 'vf', 'Com 20 células iguais, uma falha de célula atinge cerca de 5% dos usuários.', V, 0, 'pros',
      'Verdadeiro. Se os usuários estão divididos por igual em 20 células, cada uma tem 1 ÷ 20 = 0,05, ou 5% deles. Caindo uma, só esses 5% sentem. Esse alcance da falha se chama raio de explosão.'),
    q(3, 'cenario', 'Um serviço pequeno, com 5 mil usuários, quer adotar multi-região ativo-ativo. Qual é o problema?', ['Falta de nuvem', 'Custo e complexidade desproporcionais: só compensa em escala muito grande', 'Excesso de segurança', 'Poucos dados'], 1, 'contras',
      'Ativo-ativo em várias regiões duplica a infraestrutura e exige resolver escritas simultâneas em lugares distantes. Para 5 mil usuários, um servidor bem cuidado, com backup, dá conta. O custo não se paga.'),
    q(4, 'multipla', 'Qual é uma implicação de leis como LGPD e GDPR para multi-região?', ['Nenhuma', 'Podem limitar em que região cada dado pode morar', 'Obrigam a usar uma só região', 'Proíbem células'], 1, 'contras',
      'Leis de proteção de dados podem exigir condições para levar dados pessoais a outro país. Então nem tudo pode ser replicado em todas as regiões, e o desenho precisa saber onde cada dado mora.'),
    q(5, 'cenario', 'Uma região inteira cai e a outra, que atendia metade do tráfego, recebe tudo. O que precisa ter sido planejado?', ['Nada', 'Folga de capacidade em cada região para absorver o tráfego da região perdida', 'Desligar o balanceador', 'Reduzir o cache'], 1, 'aprofundamento',
      'Cada região atendia metade. Se uma cai, a outra recebe o dobro do que recebia. Ela precisa ter capacidade ligada para 100% do pico, ou seja, no normal trabalha com no máximo metade do que aguenta.'),
    q(6, 'multipla', 'Para que serve a célula canário?', ['Guardar backups', 'Expor uma mudança a poucos usuários antes de todos', 'Reduzir o custo', 'Servir imagens'], 1, 'aprofundamento',
      'A célula canário recebe a mudança primeiro. Se os erros sobem, desfaz-se ali, e só os usuários dela sentiram. Se vai bem, segue para as demais em ondas.'),
    q(7, 'vf', 'Um sistema com estabilidade estática depende de criar máquinas novas no momento da falha.', V, 1, 'aprofundamento',
      'Falso. Estabilidade estática é continuar funcionando na falha sem precisar fazer nada novo. Criar máquinas na hora da crise pode falhar justamente por causa da crise; a folga precisa estar ligada antes.'),
    q(8, 'cenario', 'Três zonas precisam aguentar a perda de uma. Quanto da carga cada zona deve suportar?', ['33%', '50%', '100%', '10%'], 1, 'aprofundamento',
      'Com 3 zonas e 1 perdida, sobram 2, que precisam dar conta de 100% da carga: 100% ÷ 2 = 50% cada. Então cada zona precisa suportar metade do total, e no normal usa só um terço (33%).'),
    q(9, 'cenario', 'Uma célula chegou a 92% do limite testado. O que fazer?', ['Aumentar a célula sem limite', 'Criar outra célula e mover parte dos usuários', 'Esperar cair', 'Desligar os alertas'], 1, 'aprofundamento',
      'Cada célula tem um tamanho máximo já testado. A 92% dele, o caminho é criar outra célula igual e mover parte dos usuários, mantendo todas dentro do que se conhece.'),
    q(10, 'multipla', 'Por que ensaiar a retirada de uma região?', ['Por formalidade', 'Para saber que funciona e quanto demora antes do incidente real', 'Para gastar orçamento', 'Para aumentar a latência'], 1, 'aprofundamento',
      'Um plano nunca executado costuma ter passos errados ou demorar mais que o esperado. O ensaio mostra se funciona e quantos minutos leva (o tempo de recuperação), antes de ser necessário.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
