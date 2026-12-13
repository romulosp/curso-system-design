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
    1: ['seguranca/alg-2', ['Autenticação só confirma quem é.', 'É a autorização que diz o que pode.', 'Protege o conteúdo, não decide permissão.', 'Só distribui carga.']],
    2: ['seguranca/alg-3', ['Um intruso dentro da rede teria acesso a tudo.', 'Identidade e permissão são conferidas em cada chamada.']],
    3: ['seguranca/alg-1', ['SHA-256 é rápido: bilhões de tentativas por segundo.', 'Cada tentativa custa caro e não há tabela pronta.', 'Quem leva o banco leva a chave junto.', 'Vazou, o firewall não ajuda mais.']],
    4: ['seguranca/alg-2', ['Dificulta adivinhar, mas quem descobrir o número ainda entra.', 'Resolve a causa.', 'O número continua na requisição.', 'O atacante já está autenticado.']],
    5: ['seguranca/met-0', ['HTTPS continua obrigatório.', 'A janela de abuso fica pequena.', 'A renovação é automática.', 'A autorização continua em cada pedido.']]
  };
  return [
    q(1, 'multipla', 'Depois de saber quem é a pessoa, o que decide se ela pode ver a conta 123?', ['Autenticação', 'Autorização', 'Criptografia', 'Balanceamento'], 1, 'o-que-e',
      'Autorização confere o que aquela identidade pode fazer, em cada pedido.'),
    q(2, 'vf', 'Estar na rede interna é prova suficiente de que um serviço pode acessar outro.', V, 1, 'o-que-e',
      'Falso. Em confiança zero cada serviço se identifica e recebe só o acesso necessário.'),
    q(3, 'cenario', 'O banco de dados com senhas vazou. O que mais protege os usuários?', ['Senhas com SHA-256 sem sal', 'Senhas com hash lento (Argon2id ou bcrypt) e sal por usuário', 'Senhas criptografadas com a chave no mesmo banco', 'Senhas em texto, num banco com firewall'], 1, 'aprofundamento',
      'O custo de cada tentativa e o sal individual tornam a quebra em massa muito cara.'),
    q(4, 'cenario', 'Trocando o número do pedido na URL, um cliente vê pedidos de outros. Qual a correção?', ['Usar números maiores e aleatórios', 'Conferir no servidor se o pedido pertence a quem pediu', 'Esconder o número na tela', 'Exigir senha mais forte'], 1, 'aprofundamento',
      'A falha é de autorização: o servidor precisa conferir o dono.'),
    q(5, 'multipla', 'Qual a principal vantagem de um token de acesso que expira em 15 minutos?', ['O servidor não precisa de HTTPS', 'Se for roubado, serve por pouco tempo', 'O usuário digita a senha a cada 15 minutos', 'Elimina a necessidade de autorização'], 1, 'pros',
      'A vida curta limita a janela de uso; a renovação é feita com outro token mais protegido.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
