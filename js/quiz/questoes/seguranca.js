/* Questões do módulo "seguranca". Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'seguranca-q' + n, modulo: 'seguranca', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['seguranca/alg-2', ['Autenticação só confirma quem é.', 'Certo: diz o que essa identidade pode fazer.', 'Protege o conteúdo; não decide permissão.', 'Só distribui carga.']],
    2: ['seguranca/alg-3', ['Um intruso na rede teria acesso a tudo.', 'Certo: identidade e permissão são conferidas em cada chamada.']],
    3: ['seguranca/alg-1', ['SHA-256 é rápido demais para senhas.', 'Certo: cada tentativa custa caro e não há tabela pronta.', 'Quem leva o banco leva a chave junto.', 'Depois do vazamento, o firewall não ajuda.']],
    4: ['seguranca/alg-2', ['Dificulta adivinhar, mas quem descobrir o número ainda entra.', 'Certo: resolve a causa, que é a falta de autorização.', 'O número continua na requisição.', 'O atacante já está autenticado.']],
    5: ['seguranca/met-0', ['HTTPS continua obrigatório.', 'Certo: a janela de abuso fica pequena.', 'A renovação é automática.', 'A autorização continua em cada pedido.']]
  };
  return [
    q(1, 'multipla', 'Depois de saber quem é a pessoa, o que decide se ela pode ver a conta 123?', ['Autenticação', 'Autorização', 'Criptografia', 'Balanceamento'], 1, 'o-que-e',
      'São duas perguntas. "Quem é você?" é autenticação (senha, segundo fator). "Você pode ver a conta 123?" é autorização, e precisa ser conferida no servidor em todo pedido.'),
    q(2, 'vf', 'Estar na rede interna é prova suficiente de que um serviço pode acessar outro.', V, 1, 'o-que-e',
      'Falso. Se um invasor entra na rede interna e ela é tratada como confiável, ele acessa tudo. Em confiança zero, cada serviço prova quem é em cada chamada e recebe só o acesso de que precisa.'),
    q(3, 'cenario', 'O banco de dados com senhas vazou. O que mais protege os usuários?', ['Senhas com SHA-256 sem sal', 'Senhas com hash lento (Argon2id ou bcrypt) e sal por usuário', 'Senhas criptografadas com a chave no mesmo banco', 'Senhas em texto, num banco com firewall'], 1, 'aprofundamento',
      'Quem rouba o banco testa senhas até o resultado bater. SHA-256 é feito para ser rápido: permite bilhões de tentativas por segundo. Argon2id e bcrypt são lentos de propósito (cerca de 100 ms), e o sal (um valor diferente por usuário) obriga a atacar um por um.'),
    q(4, 'cenario', 'Trocando o número do pedido na URL, um cliente vê pedidos de outros. Qual a correção?', ['Usar números maiores e aleatórios', 'Conferir no servidor se o pedido pertence a quem pediu', 'Esconder o número na tela', 'Exigir senha mais forte'], 1, 'aprofundamento',
      'O servidor entrega o pedido sem conferir de quem ele é. A correção é verificar, em cada requisição, se o pedido pertence à pessoa logada. Trocar o número ou escondê-lo só dificulta achar, não impede.'),
    q(5, 'multipla', 'Qual a principal vantagem de um token de acesso que expira em 15 minutos?', ['O servidor não precisa de HTTPS', 'Se for roubado, serve por pouco tempo', 'O usuário digita a senha a cada 15 minutos', 'Elimina a necessidade de autorização'], 1, 'pros',
      'Se alguém rouba o token, pode usá-lo até ele vencer. Vencendo em 15 minutos, o estrago tem esse limite. O usuário não digita a senha de novo: um segundo token, mais protegido, pede a renovação sozinho.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
