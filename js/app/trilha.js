/* SD.app.trilha: modelo puro da trilha de níveis 0 a 8 (6 a 8 entraram depois do guia da fase 1).
 * Fonte dos textos: tabela "Como usar" do Guia dos 10 padrões de System Design (fase 1).
 * Desde a Change 2 todos os níveis têm conteúdo (estado "liberado"); a Change 7 passa a calcular o estado pelo progresso. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.app = root.SD.app || {};
    root.SD.app.trilha = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ESTADOS = {
    'em-breve': { rotulo: 'Em breve', icone: '◷' },
    bloqueado: { rotulo: 'Bloqueado', icone: '🔒' },
    liberado: { rotulo: 'Liberado', icone: '▶' },
    concluido: { rotulo: 'Concluído', icone: '✔' }
  };

  var NIVEIS = [
    { numero: 0, titulo: 'Zero absoluto',
      padroes: ['Conceitos básicos: servidor, requisição, banco, latência'],
      quando: 'Nunca estudou arquitetura de sistemas' },
    { numero: 1, titulo: 'Fundamentos',
      padroes: ['Load balancer e escala horizontal', 'Cache e CDN'],
      quando: 'Um servidor só não aguenta mais o tráfego' },
    { numero: 2, titulo: 'Proteção',
      padroes: ['Réplicas de leitura', 'Rate limiting e sala de espera'],
      quando: 'O banco virou gargalo ou picos derrubam o site' },
    { numero: 3, titulo: 'Desacoplamento',
      padroes: ['Filas assíncronas', 'Sharding'],
      quando: 'Escritas demais para um único banco ou para responder na hora' },
    { numero: 4, titulo: 'Organização',
      padroes: ['Microsserviços e API Gateway', 'Circuit breaker'],
      quando: 'Muitos times e muitas partes que falham sozinhas' },
    { numero: 5, titulo: 'Expert: escala global',
      padroes: ['Event-driven e CQRS', 'Arquitetura celular e multi-região'],
      quando: 'Milhões de usuários simultâneos em vários países' },
    { numero: 6, titulo: 'Operar em produção',
      padroes: ['Observabilidade e SLO', 'Segurança no design'],
      quando: 'O sistema já está no ar e precisa ser entendido e protegido' },
    { numero: 7, titulo: 'Dados em escala',
      padroes: ['Consistência e consenso', 'Busca e processamento de dados'],
      quando: 'Os dados precisam ser consistentes, pesquisáveis e processados em grande volume' },
    { numero: 8, titulo: 'Sistemas com IA',
      padroes: ['Servir modelos de linguagem', 'Busca com contexto (RAG)'],
      quando: 'O produto usa modelos de linguagem em produção' }
  ];

  function niveis(estadoDe) {
    return NIVEIS.map(function (n) {
      var estado = typeof estadoDe === 'function' ? estadoDe(n.numero) : 'em-breve';
      if (!ESTADOS[estado]) { throw new RangeError('trilha: estado desconhecido "' + estado + '"'); }
      return {
        numero: n.numero,
        titulo: n.titulo,
        padroes: n.padroes.slice(),
        quando: n.quando,
        modulos: [],
        estado: estado
      };
    });
  }

  function rotuloEstado(estado) {
    var info = ESTADOS[estado];
    if (!info) { throw new RangeError('trilha: estado desconhecido "' + estado + '"'); }
    return { rotulo: info.rotulo, icone: info.icone };
  }

  return { niveis: niveis, rotuloEstado: rotuloEstado, ESTADOS: Object.keys(ESTADOS) };
});
