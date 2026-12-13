/* Questões do módulo "microsservicos" (ids microsservicos-q1 a microsservicos-qN). Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'microsservicos-q' + n, modulo: 'microsservicos', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['quiz/microsservicos-q1', ['Cada serviço deve ter seu banco; gateway não guarda dados.', 'É a entrada única que autentica, limita e encaminha.', 'Fila entrega mensagens entre serviços, não é a porta de entrada.', 'Cache guarda cópias; o gateway roteia.']],
    2: ['quiz/microsservicos-q2', ['Com time pequeno, o custo de operar muitos serviços supera o ganho de autonomia.', 'Seria falso se microsserviços fossem sempre melhores; eles resolvem problema de times grandes.']],
    3: ['microsservicos/alg-0', ['Não há transação única confiável entre bancos de serviços diferentes.', 'A saga desfaz o passo anterior, liberando o estoque.', 'Ignorar deixa o estoque preso.', 'Juntar os bancos desfaz a separação dos serviços.']],
    4: ['microsservicos/met-2', ['99,9% é a de um serviço só; em série elas se multiplicam.', '0,999 elevado a 5 é cerca de 0,995.', '95% seria perder 1% por serviço, não 0,1%.', 'Em série a disponibilidade cai, não sobe.']],
    5: ['quiz/microsservicos-q5', ['Muitos bancos é consequência; o erro é dividir cedo.', 'Com 6 pessoas e um MVP, 12 serviços trazem custo sem retorno.', 'Gateway é normal em microsserviços.', 'Escrever testes não é erro.']],
    6: ['microsservicos/alg-4', ['Risco alto e demorado.', 'É o padrão de estrangulamento.', 'O sistema pararia.', 'Criaria dados divergentes.']],
    7: ['microsservicos/alg-5', ['Não protege o formato.', 'Pega a incompatibilidade cedo.', 'Só esconderia por um tempo.', 'O campo continuaria faltando.']],
    8: ['microsservicos/met-4', ['Somam tempo e risco.', 'Só seria falso se chamadas fossem de graça.']],
    9: ['microsservicos/met-5', ['O ganho não veio.', 'É o sintoma clássico.', 'Não tem relação.', 'Não é a causa.']],
    10: ['microsservicos/met-5', ['Mede a autonomia.', 'Não mede entrega.', 'É indireta e ruidosa.', 'Não mede entrega.']]
  };
  return [
    q(1, 'multipla', 'O que é o API Gateway?', ['Um banco de dados compartilhado', 'A porta única que autentica, aplica rate limit e encaminha para o serviço certo', 'Uma fila de mensagens', 'Um tipo de cache'], 1, 'o-que-e',
      'O gateway fica na frente de todos os serviços e cuida de autenticação, limites e roteamento.'),
    q(2, 'vf', 'Antes de cerca de 20 a 30 engenheiros, um monolito bem organizado normalmente vence.', V, 0, 'trade-off',
      'Verdadeiro. Para times pequenos o custo operacional costuma ser maior que o ganho. A autonomia compensa com muitos times.'),
    q(3, 'cenario', 'Uma operação envolve três serviços, cada um com seu banco, e o pagamento falha depois da reserva do estoque. Qual técnica ajuda?', ['Transação única entre os três bancos', 'Saga com compensação que libera o estoque', 'Ignorar o erro', 'Juntar os bancos num só'], 1, 'aprofundamento',
      'Dados espalhados não têm transação simples. A saga executa passos locais e, na falha, passos de compensação.'),
    q(4, 'multipla', 'Cinco serviços em série, cada um com 99,9% de disponibilidade, dão aproximadamente qual disponibilidade total?', ['99,9%', '99,5%', '95%', '99,99%'], 1, 'aprofundamento',
      '0,999^5 ≈ 0,995. Dividir em serviços cobra em disponibilidade e latência.'),
    q(5, 'cenario', 'Um time de 6 pessoas, com um MVP, propõe dividir o sistema em 12 microsserviços. Qual é o erro comum?', ['Usar muitos bancos', 'Adotar microsserviços cedo demais, trocando simplicidade por custo operacional', 'Usar um gateway', 'Escrever testes'], 1, 'erros',
      'Para times pequenos e MVPs, o monolito organizado costuma vencer. A Segment voltou ao monolito em 2018.'),
    q(6, 'multipla', 'Qual a forma de baixo risco de sair de um monolito?', ['Reescrever tudo de uma vez', 'Desviar uma função de cada vez para um serviço novo', 'Desligar o monolito primeiro', 'Copiar o banco para cada time'], 1, 'aprofundamento',
      'Cada passo é pequeno e reversível.'),
    q(7, 'cenario', 'Um serviço removeu um campo e derrubou outro em produção. O que evitaria?', ['Mais servidores', 'Teste de contrato entre consumidor e fornecedor', 'Cache', 'Timeout maior'], 1, 'aprofundamento',
      'O contrato falha antes da publicação.'),
    q(8, 'vf', 'Muitas chamadas em série entre serviços somam latência e multiplicam os pontos de falha.', V, 0, 'aprofundamento',
      'Verdadeiro. Cada salto acrescenta tempo e uma chance de falhar.'),
    q(9, 'cenario', 'Depois de dividir, os serviços só podem ser publicados juntos. O que isso indica?', ['Sucesso', 'Fronteiras mal definidas: é um monolito distribuído', 'Falta de CDN', 'Banco grande'], 1, 'aprofundamento',
      'Sem publicação independente, ficou só o custo.'),
    q(10, 'multipla', 'Que métrica mostra se os times ganharam independência?', ['Tempo para uma mudança chegar à produção', 'Número de linhas', 'Número de reuniões', 'Espaço em disco'], 0, 'aprofundamento',
      'É o efeito prometido pela divisão.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
