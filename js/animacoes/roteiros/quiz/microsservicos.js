/* Quiz · microsservicos: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/microsservicos-q1', titulo: 'A porta única', nos: [n('c', 'Cliente', 14, 50), n('g', 'API Gateway', 46, 50), n('p', 'Pedidos', 84, 18), n('g2', 'Pagamento', 84, 50), n('e', 'Estoque', 84, 82)],
      passos: [
        { legenda: 'Todo pedido entra pela mesma porta: o gateway.', ativos: ['g'], pacotes: [{ de: 'c', para: 'g' }] },
        { legenda: 'Ele autentica o usuário e aplica o rate limit.', ativos: ['g'], notas: { g: 'autentica e limita' } },
        { legenda: 'E encaminha para o serviço certo.', ativos: ['g2'], pacotes: [{ de: 'g', para: 'g2' }] }
      ] },
    { id: 'quiz/microsservicos-q2', tipo: 'grafico', titulo: 'Custo de operar com um time pequeno', max: 100, unidade: '% do tempo',
      passos: [
        { legenda: 'Time de 8 pessoas com um monolito bem organizado: a maior parte do tempo vai para o produto.', barras: [b('Produto', 85, { destaque: true }), b('Operação', 15)] },
        { legenda: 'O mesmo time com 12 microsserviços: deploys, redes e observabilidade consomem o tempo.', barras: [b('Produto', 45), b('Operação', 55, { alerta: true })] }
      ] },
    { id: 'quiz/microsservicos-q5', titulo: '6 pessoas, 12 serviços', nos: [n('t', 'Time de 6', 14, 50), n('m', 'Monolito (MVP)', 50, 18), n('s', '12 microsserviços', 50, 82), n('p', 'Produto', 86, 50)],
      passos: [
        { legenda: 'Com um monolito, o time entrega o MVP e aprende com os usuários.', ativos: ['m', 'p'], ocultos: ['s'], pacotes: [{ de: 't', para: 'm' }, { de: 'm', para: 'p' }] },
        { legenda: 'Com 12 serviços, são 2 por pessoa para publicar, monitorar e integrar.', ativos: ['s'], notas: { s: '2 por pessoa' }, pacotes: [{ de: 't', para: 's' }] },
        { legenda: 'Sobra pouco para o produto: é adotar cedo demais.', ativos: ['s'], notas: { p: 'atrasado' } }
      ] }
  ]);
});
