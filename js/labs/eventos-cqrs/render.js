/* Definição do laboratório Eventos e CQRS. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica['eventos-cqrs']));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  var NOMES = { push: 'Push (fan-out na escrita)', pull: 'Pull (fan-out na leitura)', hibrido: 'Híbrido' };
  var milhar = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };

  return {
    id: 'eventos-cqrs', titulo: 'Laboratório: Eventos e CQRS',
    objetivo: 'Publicar um post e acompanhar o fan-out para as timelines dos seguidores, comparando push, pull e híbrido.',
    passos: [
      'Publique como uma pessoa comum (200 seguidores): push custa 200 escritas e leitura barata.',
      'Publique como famoso (5 milhões de seguidores): push vira milhões de escritas; pull escreve 1, mas cada leitura consulta quem a pessoa segue.',
      'Mude o limiar de fama no híbrido e veja a decisão mudar para o mesmo autor.',
      'Veja a projeção: reenviar o mesmo evento não duplica o post na timeline do seguidor.'
    ],
    controles: [
      { id: 'tipoAutor', rotulo: 'Quem publica', tipo: 'opcoes', padrao: 'comum', opcoes: [{ valor: 'comum', rotulo: 'Pessoa comum' }, { valor: 'famoso', rotulo: 'Famoso' }] },
      { id: 'seguidoresComum', rotulo: 'Seguidores da pessoa comum', tipo: 'numero', min: 1, max: 100000, padrao: 200 },
      { id: 'seguidoresFamoso', rotulo: 'Seguidores do famoso', tipo: 'numero', min: 1, max: 100000000, padrao: 5000000 },
      { id: 'seguindo', rotulo: 'Quantas pessoas cada leitor segue', tipo: 'numero', min: 1, max: 5000, padrao: 300 },
      { id: 'limiarFamoso', rotulo: 'Limiar de fama do híbrido (seguidores)', tipo: 'numero', min: 1, max: 100000000, padrao: 100000 }
    ],
    executar: function (v) {
      var seguidores = v.tipoAutor === 'famoso' ? v.seguidoresFamoso : v.seguidoresComum;
      var linhas = logica.ESTRATEGIAS.map(function (e) {
        var r = logica.fanout({ estrategia: e, seguidores: seguidores, seguindo: v.seguindo, limiarFamoso: v.limiarFamoso });
        return [NOMES[e], r.modo, milhar(r.escritas), milhar(r.consultasNaLeitura)];
      });
      var evento = { id: 'e1', autor: 'ana', t: 1, texto: 'olá' };
      var tl = logica.projetar([evento, evento], { ana: ['bia'] });
      return { colunas: ['Estratégia', 'Modo usado', 'Escritas por post', 'Consultas por abertura da timeline'], linhas: linhas,
        resumo: 'Um post com ' + milhar(seguidores) + ' seguidores custa ' + linhas[0][2] + ' escritas no push e ' + linhas[1][2] +
          ' no pull. Projeção: o evento enviado 2 vezes aparece ' + tl.bia.length + ' vez na timeline.' };
    },
    pergunta: {
      enunciado: 'Por que o modelo híbrido usa pull para autores muito famosos?',
      alternativas: ['Para não gerar milhões de escritas a cada post.', 'Para apagar posts antigos.', 'Porque famosos não têm seguidores.'],
      correta: 0,
      explicacao: 'O push de um famoso gera uma escrita por seguidor. No híbrido, os posts dele são buscados na leitura, e os autores comuns continuam com timeline pronta.'
    }
  };
});
