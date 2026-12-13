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
    1: ['quiz/microsservicos-q1', ['Cada serviço tem o próprio banco; o gateway não guarda dados.', 'Certo: entrada única que autentica, limita e encaminha.', 'Fila entrega mensagens; não é a porta de entrada.', 'Cache guarda cópias; o gateway encaminha.']],
    2: ['quiz/microsservicos-q2', ['Certo: com time pequeno, o custo supera o ganho.', 'Seria falso se microsserviços fossem sempre melhores; eles resolvem problema de muitos times.']],
    3: ['microsservicos/alg-0', ['Não há transação única confiável entre bancos de serviços diferentes.', 'Certo: a compensação desfaz o passo anterior.', 'Ignorar deixa o estoque preso.', 'Juntar os bancos desfaz a separação dos serviços.']],
    4: ['microsservicos/met-2', ['99,9% é a de um serviço só.', 'Certo: 0,999 multiplicado 5 vezes dá cerca de 0,995.', '95% seria perder 1% por serviço, não 0,1%.', 'Em série a disponibilidade cai, não sobe.']],
    5: ['quiz/microsservicos-q5', ['Muitos bancos é consequência; o erro é dividir cedo.', 'Certo: troca simplicidade por custo operacional sem retorno.', 'Gateway é normal em microsserviços.', 'Escrever testes não é erro.']],
    6: ['microsservicos/alg-4', ['Risco alto e demorado.', 'Certo: passos pequenos e reversíveis.', 'O sistema pararia.', 'Cópias separadas dos dados ficariam divergentes.']],
    7: ['microsservicos/alg-5', ['Mais servidores não protegem o formato.', 'Certo: a incompatibilidade aparece antes de publicar.', 'Cache só esconderia por um tempo.', 'Com timeout maior o campo continuaria faltando.']],
    8: ['microsservicos/met-4', ['Certo: somam tempo e risco.', 'Só seria falso se chamadas fossem instantâneas e nunca falhassem.']],
    9: ['microsservicos/met-5', ['O ganho não veio.', 'Certo: é o sintoma clássico.', 'CDN não tem relação.', 'O tamanho do banco não causa isso.']],
    10: ['microsservicos/met-5', ['Certo: mede a autonomia na prática.', 'Número de linhas não mede entrega.', 'Reuniões são um sinal indireto.', 'Espaço em disco não mede entrega.']]
  };
  return [
    q(1, 'multipla', 'O que é o API Gateway?', ['Um banco de dados compartilhado', 'A porta única que autentica, aplica rate limit e encaminha para o serviço certo', 'Uma fila de mensagens', 'Um tipo de cache'], 1, 'o-que-e',
      'Com vários serviços, o cliente não deveria conhecer o endereço de cada um. O gateway é a porta única: confere quem é (autenticação), limita a quantidade de pedidos e encaminha para o serviço certo.'),
    q(2, 'vf', 'Antes de cerca de 20 a 30 engenheiros, um monolito bem organizado normalmente vence.', V, 0, 'trade-off',
      'Verdadeiro. Separar em serviços traz custos fixos: publicar, monitorar e depurar muitos programas que conversam pela rede. Com poucos times, ninguém ganha autonomia e todos pagam o custo. A faixa de 20 a 30 engenheiros é uma referência prática, não uma lei.'),
    q(3, 'cenario', 'Uma operação envolve três serviços, cada um com seu banco, e o pagamento falha depois da reserva do estoque. Qual técnica ajuda?', ['Transação única entre os três bancos', 'Saga com compensação que libera o estoque', 'Ignorar o erro', 'Juntar os bancos num só'], 1, 'aprofundamento',
      'Cada serviço tem seu banco, então não dá para desfazer tudo com um único "rollback". A saga divide em passos; cada passo tem um passo de compensação. Se o pagamento falha, executa-se "liberar estoque", que desfaz a reserva.'),
    q(4, 'multipla', 'Cinco serviços em série, cada um com 99,9% de disponibilidade, dão aproximadamente qual disponibilidade total?', ['99,9%', '99,5%', '95%', '99,99%'], 1, 'aprofundamento',
      'Em série, a operação só funciona se os cinco funcionarem, então as chances se multiplicam: 0,999 × 0,999 × 0,999 × 0,999 × 0,999 ≈ 0,995, ou 99,5%. No mês, isso é sair de 43 para 216 minutos fora do ar.'),
    q(5, 'cenario', 'Um time de 6 pessoas, com um MVP, propõe dividir o sistema em 12 microsserviços. Qual é o erro comum?', ['Usar muitos bancos', 'Adotar microsserviços cedo demais, trocando simplicidade por custo operacional', 'Usar um gateway', 'Escrever testes'], 1, 'erros',
      'São 6 pessoas para cuidar de 12 serviços: 2 por pessoa, com deploy, banco, alertas e erros de rede de cada um. Um MVP precisa mudar rápido, e um monolito organizado permite isso. Divide-se depois, quando houver motivo.'),
    q(6, 'multipla', 'Qual a forma de baixo risco de sair de um monolito?', ['Reescrever tudo de uma vez', 'Desviar uma função de cada vez para um serviço novo', 'Desligar o monolito primeiro', 'Copiar o banco para cada time'], 1, 'aprofundamento',
      'Trocar tudo de uma vez leva meses e só se descobre o problema no fim. No "estrangulamento", um roteador manda uma função por vez para o serviço novo. Se der errado, volta-se só aquela função.'),
    q(7, 'cenario', 'Um serviço removeu um campo e derrubou outro em produção. O que evitaria?', ['Mais servidores', 'Teste de contrato entre consumidor e fornecedor', 'Cache', 'Timeout maior'], 1, 'aprofundamento',
      'Quem consome a resposta descreve o que espera dela (o contrato). Antes de publicar, o fornecedor roda esse teste. Ao remover o campo, o teste falha na hora, e não em produção.'),
    q(8, 'vf', 'Muitas chamadas em série entre serviços somam latência e multiplicam os pontos de falha.', V, 0, 'aprofundamento',
      'Verdadeiro. Cada chamada pela rede soma tempo (6 chamadas de 30 ms já são 180 ms) e é mais uma chance de falhar, que se multiplica na disponibilidade.'),
    q(9, 'cenario', 'Depois de dividir, os serviços só podem ser publicados juntos. O que isso indica?', ['Sucesso', 'Fronteiras mal definidas: é um monolito distribuído', 'Falta de CDN', 'Banco grande'], 1, 'aprofundamento',
      'O ganho de microsserviços é publicar cada um sozinho. Se precisam subir juntos, eles continuam acoplados, agora com rede no meio: um "monolito distribuído". As fronteiras foram cortadas no lugar errado.'),
    q(10, 'multipla', 'Que métrica mostra se os times ganharam independência?', ['Tempo para uma mudança chegar à produção', 'Número de linhas', 'Número de reuniões', 'Espaço em disco'], 0, 'aprofundamento',
      'Se a divisão deu independência, cada time leva suas mudanças à produção sem esperar os outros, e o tempo entre o código pronto e o usuário cai. Se não caiu, os serviços ainda dependem uns dos outros.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
