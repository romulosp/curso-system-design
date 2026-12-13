/* SD.desafios.cenarios: os 4 desafios de arquitetura (metas, orçamento, pesos e solução de referência). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.desafios = root.SD.desafios || {};
    root.SD.desafios.cenarios = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PAGAMENTOS = {
    id: 'pagamentos', duracao: 600,
    taxa: function (t) { return t >= 200 && t < 260 ? 4000 : 2000; }
  };

  var DESAFIOS = [
    {
      id: 'black-friday', titulo: 'Black Friday',
      descricao: 'Uma loja tem 300 req/s e, à meia-noite, o tráfego salta para 12.000 req/s por 4 minutos. Mantenha o site no ar sem gastar além do orçamento.',
      motor: 'black-friday', fracaoLeitura: 0.9,
      metas: { disponibilidade: 0.99, p95: 500 }, orcamento: 15, pesos: { disponibilidade: 0.5, latencia: 0.3, custo: 0.2 }, proibidos: [],
      referencia: { padroes: ['load-balancer', 'cache', 'rate-limiting', 'fila'], passos: [
        { padrao: 'load-balancer', porque: 'Divide o tráfego entre vários servidores e cria mais quando o pico chega.', tradeoff: 'O autoscaling leva cerca de 60 s para entrar, então só ele não segura o salto à meia-noite.' },
        { padrao: 'cache', porque: 'A maior parte das leituras é de produtos repetidos; o cache tira 90% delas do banco.', tradeoff: 'Dados podem ficar desatualizados até o TTL.' },
        { padrao: 'rate-limiting', porque: 'A sala de espera absorve o salto enquanto os novos servidores sobem, trocando erro por espera.', tradeoff: 'Algumas pessoas esperam alguns instantes.' },
        { padrao: 'fila', porque: 'Os pedidos (escritas) entram numa fila e são gravados no ritmo do banco, sem perder nenhum.', tradeoff: 'A confirmação do pedido é assíncrona.' }
      ] }
    },
    {
      id: 'mega-da-virada', titulo: 'Mega da Virada',
      descricao: 'As apostas sobem sem parar até 100.000 req/s no encerramento. Disponibilidade quase perfeita e latência baixa, com um orçamento maior.',
      motor: 'mega-da-virada', fracaoLeitura: 0.9,
      metas: { disponibilidade: 0.999, p95: 500 }, orcamento: 40, pesos: { disponibilidade: 0.6, latencia: 0.25, custo: 0.15 }, proibidos: [],
      referencia: { padroes: ['load-balancer', 'cache', 'replicas', 'rate-limiting', 'fila'], passos: [
        { padrao: 'load-balancer', porque: 'Com a subida contínua, o autoscaling acompanha a curva e chega a centenas de servidores.', tradeoff: 'Custo cresce com a carga.' },
        { padrao: 'cache', porque: 'Consultas de resultados e regras se repetem; o cache protege o banco.', tradeoff: 'Dados com atraso curto.' },
        { padrao: 'replicas', porque: 'As leituras que passam do cache precisam de mais bancos de leitura em volumes desse tamanho.', tradeoff: 'Atraso de replicação e custo de mais nós.' },
        { padrao: 'rate-limiting', porque: 'Segura os picos curtos enquanto o autoscaling reage.', tradeoff: 'Espera na sala em instantes de pico.' },
        { padrao: 'fila', porque: 'Apostas viram escritas aceitas na hora e gravadas no ritmo do banco.', tradeoff: 'Confirmação assíncrona.' }
      ] }
    },
    {
      id: 'rede-social', titulo: 'Rede social: post que viraliza',
      descricao: 'Um post viraliza: o tráfego cresce de forma exponencial até 30.000 req/s, quase todo leitura (95%). Entregue a timeline rápido e barato.',
      motor: 'viral', fracaoLeitura: 0.95,
      metas: { disponibilidade: 0.99, p95: 500 }, orcamento: 24, pesos: { disponibilidade: 0.4, latencia: 0.4, custo: 0.2 }, proibidos: [],
      referencia: { padroes: ['load-balancer', 'cache', 'replicas', 'rate-limiting'], passos: [
        { padrao: 'load-balancer', porque: 'O crescimento exponencial exige servidores novos o tempo todo.', tradeoff: 'Atraso do autoscaling no início da subida.' },
        { padrao: 'cache', porque: 'Posts virais são lidos milhões de vezes; o cache serve quase tudo.', tradeoff: 'Contadores (curtidas) ficam levemente atrasados.' },
        { padrao: 'replicas', porque: 'O que não está no cache ainda é muita leitura; réplicas dão mais capacidade de leitura.', tradeoff: 'Leituras podem vir desatualizadas por instantes.' },
        { padrao: 'rate-limiting', porque: 'Protege o sistema no início da subida, antes de os servidores novos entrarem.', tradeoff: 'Espera curta na entrada.' }
      ] }
    },
    {
      id: 'pagamentos', titulo: 'Pagamentos instantâneos',
      descricao: 'Um sistema de pagamentos tem 2.000 req/s e salta para 4.000 req/s em dia de salário, com 60% de escritas. Aqui a fila assíncrona é proibida: o pagamento precisa de confirmação na hora.',
      motor: PAGAMENTOS, fracaoLeitura: 0.4,
      metas: { disponibilidade: 0.995, p95: 300 }, orcamento: 11, pesos: { disponibilidade: 0.5, latencia: 0.3, custo: 0.2 }, proibidos: ['fila'],
      referencia: { padroes: ['load-balancer', 'cache', 'rate-limiting', 'sharding'], passos: [
        { padrao: 'load-balancer', porque: 'Vários servidores de aplicação e capacidade extra no dia de salário.', tradeoff: 'O autoscaling demora para entrar.' },
        { padrao: 'sharding', porque: 'Com 60% de escritas, um banco primário só não aguenta; dividir por conta multiplica a capacidade de escrita.', tradeoff: 'Consultas entre contas ficam mais difíceis; hot keys precisam de atenção.' },
        { padrao: 'rate-limiting', porque: 'Absorve o salto enquanto o autoscaling levanta servidores, sem derrubar pagamentos.', tradeoff: 'Pequena espera no instante do salto.' },
        { padrao: 'cache', porque: 'Consultas de saldo, extrato e dados cadastrais se repetem e saem do banco.', tradeoff: 'Nunca cacheie o saldo que valida um pagamento: só dados de consulta.' }
      ] }
    }
  ];

  function lista() { return DESAFIOS.map(function (d) { return d; }); }

  function porId(id) {
    var d = DESAFIOS.filter(function (x) { return x.id === id; })[0];
    if (!d) { throw new RangeError('desafios: desafio desconhecido "' + id + '"'); }
    return d;
  }

  return { lista: lista, porId: porId };
});
