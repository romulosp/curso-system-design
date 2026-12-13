/* Quiz · eventos-cqrs: animações que demonstram a resposta (Change 20 a 22). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  return m.registrarTodos([
    { id: 'quiz/eventos-cqrs-q1', titulo: 'Um modelo para gravar, outro para ler', nos: [n('u', 'Usuário', 14, 50), n('e', 'Modelo de escrita', 50, 18), n('l', 'Modelo de leitura', 50, 82), n('ev', 'Eventos', 84, 50)],
      passos: [
        { legenda: 'O comando grava no modelo de escrita.', ativos: ['e'], pacotes: [{ de: 'u', para: 'e' }] },
        { legenda: 'A mudança vira um evento que atualiza o modelo de leitura.', ativos: ['ev', 'l'], pacotes: [{ de: 'e', para: 'ev' }, { de: 'ev', para: 'l' }] },
        { legenda: 'A consulta lê do modelo próprio para leitura.', ativos: ['l', 'u'], pacotes: [{ de: 'l', para: 'u' }] }
      ] },
    { id: 'quiz/eventos-cqrs-q2', titulo: 'Novo consumidor, mesmo produtor', nos: [n('p', 'Pedidos (publica)', 16, 50), n('f', 'Eventos', 50, 50), n('e', 'E-mail', 84, 18), n('a', 'Antifraude (novo)', 84, 82)],
      passos: [
        { legenda: 'O serviço de pedidos publica o evento; o e-mail consome.', ocultos: ['a'], ativos: ['e'], pacotes: [{ de: 'p', para: 'f' }, { de: 'f', para: 'e' }] },
        { legenda: 'O antifraude entra e apenas assina o mesmo fluxo.', ativos: ['a'] },
        { legenda: 'Passa a receber os eventos sem mudar nada em quem publica.', ativos: ['e', 'a'], pacotes: [{ de: 'p', para: 'f' }, { de: 'f', para: 'e' }, { de: 'f', para: 'a' }] }
      ] }
  ]);
});
