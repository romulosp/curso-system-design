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
    1: ['celular-multirregiao/alg-0', ['Não é cache.', 'Cada célula tem tudo para atender os seus usuários, sem depender das outras.', 'Não é fila.', 'É o sistema inteiro, não só o banco.']],
    2: ['celular-multirregiao/met-0', ['1 ÷ 20 = 5% dos usuários estão na célula que caiu.', 'Seria falso se as células compartilhassem algo que derrubasse todas.']],
    3: ['quiz/celular-multirregiao-q3', ['A nuvem oferece regiões para qualquer tamanho.', 'Dobra custo e traz conflitos de escrita para um ganho pequeno.', 'Segurança não é o problema.', 'Poucos dados não impedem; o que pesa é o custo.']],
    4: ['quiz/celular-multirregiao-q4', ['As leis afetam onde guardar dados pessoais.', 'Alguns dados precisam ficar em certas regiões, o que limita a replicação.', 'É possível usar várias regiões respeitando as regras.', 'Células podem até ajudar a manter cada dado na sua região.']],
    5: ['celular-multirregiao/met-3', ['Sem folga, a região que sobrou cai também.', 'Cada região precisa aguentar o tráfego da que foi perdida.', 'Sem balanceador, o tráfego não migra.', 'Menos cache aumenta a carga.']],
    6: ['celular-multirregiao/alg-5', ['Não é backup.', 'É a primeira onda.', 'Não é o objetivo.', 'Isso é papel da CDN.']],
    7: ['celular-multirregiao/alg-6', ['Criar na hora pode falhar junto.', 'A folga existe antes.']],
    8: ['celular-multirregiao/alg-6', ['Com uma fora, sobrariam 66%.', 'Duas somam o necessário.', 'Sobraria muito.', 'Não cobriria nada.']],
    9: ['celular-multirregiao/met-4', ['Foge do tamanho testado.', 'Mantém cada célula previsível.', 'Afeta os usuários.', 'Esconde o risco.']],
    10: ['celular-multirregiao/met-5', ['Tem efeito prático.', 'Reduz o tempo e as surpresas.', 'Não é o fim.', 'Não é o fim.']]
  };
  return [
    q(1, 'multipla', 'O que é uma célula na arquitetura celular?', ['Um tipo de cache', 'Uma cópia independente e completa do sistema, à qual cada usuário pertence', 'Uma fila de eventos', 'Um servidor de banco'], 1, 'o-que-e',
      'Cada célula tem seus servidores, filas e bancos. Uma falha atinge só a fração de usuários daquela célula.'),
    q(2, 'vf', 'Com 20 células iguais, uma falha de célula atinge cerca de 5% dos usuários.', V, 0, 'pros',
      'Verdadeiro. O raio de explosão é 1 dividido pelo número de células.'),
    q(3, 'cenario', 'Um serviço pequeno, com 5 mil usuários, quer adotar multi-região ativo-ativo. Qual é o problema?', ['Falta de nuvem', 'Custo e complexidade desproporcionais: só compensa em escala muito grande', 'Excesso de segurança', 'Poucos dados'], 1, 'contras',
      'Antes de escala muito grande, o padrão é excesso: infraestrutura duplicada e operação complexa.'),
    q(4, 'multipla', 'Qual é uma implicação de leis como LGPD e GDPR para multi-região?', ['Nenhuma', 'Podem limitar em que região cada dado pode morar', 'Obrigam a usar uma só região', 'Proíbem células'], 1, 'contras',
      'Dados pessoais podem ter restrição de localização, o que complica replicar tudo em todo lugar.'),
    q(5, 'cenario', 'Uma região inteira cai e a outra, que atendia metade do tráfego, recebe tudo. O que precisa ter sido planejado?', ['Nada', 'Folga de capacidade em cada região para absorver o tráfego da região perdida', 'Desligar o balanceador', 'Reduzir o cache'], 1, 'aprofundamento',
      'Para sobreviver à perda de uma região, cada uma precisa aguentar o pico inteiro. É o custo em dobro da sobrevivência regional.'),
    q(6, 'multipla', 'Para que serve a célula canário?', ['Guardar backups', 'Expor uma mudança a poucos usuários antes de todos', 'Reduzir o custo', 'Servir imagens'], 1, 'aprofundamento',
      'Limita o raio de explosão de uma mudança ruim.'),
    q(7, 'vf', 'Um sistema com estabilidade estática depende de criar máquinas novas no momento da falha.', V, 1, 'aprofundamento',
      'Falso. A capacidade para aguentar a falha já está ligada.'),
    q(8, 'cenario', 'Três zonas precisam aguentar a perda de uma. Quanto da carga cada zona deve suportar?', ['33%', '50%', '100%', '10%'], 1, 'aprofundamento',
      'Com uma fora, duas dividem 100%: 50% cada.'),
    q(9, 'cenario', 'Uma célula chegou a 92% do limite testado. O que fazer?', ['Aumentar a célula sem limite', 'Criar outra célula e mover parte dos usuários', 'Esperar cair', 'Desligar os alertas'], 1, 'aprofundamento',
      'Células têm tamanho máximo conhecido.'),
    q(10, 'multipla', 'Por que ensaiar a retirada de uma região?', ['Por formalidade', 'Para saber que funciona e quanto demora antes do incidente real', 'Para gastar orçamento', 'Para aumentar a latência'], 1, 'aprofundamento',
      'Procedimento não testado costuma falhar na hora.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
