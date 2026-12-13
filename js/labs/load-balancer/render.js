/* Definição do laboratório Load balancer. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./logica.js'));
  } else {
    root.SD.labs.registro.registrar(factory(root.SD.labs.logica['load-balancer']));
  }
})(typeof self !== 'undefined' ? self : this, function (logica) {
  'use strict';

  var pct = function (n, total) { return (100 * n / total).toFixed(1).replace('.', ',') + '%'; };

  return {
    id: 'load-balancer', titulo: 'Laboratório: Load balancer',
    objetivo: 'Comparar round robin, menos conexões e pesos, e ver o health check tirar um servidor que caiu.',
    passos: [
      'Execute com round robin e pesos iguais: cada servidor recebe a mesma parte.',
      'Troque para "Pesos" e dê peso 3 ao servidor A: ele recebe o triplo dos outros.',
      'Derrube o servidor B no meio do teste e aumente o intervalo do health check: veja quantas requisições falham até ele ser removido.',
      'Compare com "Menos conexões" quando as requisições demoram mais.'
    ],
    controles: [
      { id: 'algoritmo', rotulo: 'Algoritmo', tipo: 'opcoes', padrao: 'round-robin', opcoes: [
        { valor: 'round-robin', rotulo: 'Round robin' }, { valor: 'menos-conexoes', rotulo: 'Menos conexões' }, { valor: 'pesos', rotulo: 'Pesos' }] },
      { id: 'pesoA', rotulo: 'Peso do servidor A', tipo: 'numero', min: 1, max: 10, padrao: 1 },
      { id: 'pesoB', rotulo: 'Peso do servidor B', tipo: 'numero', min: 1, max: 10, padrao: 1 },
      { id: 'pesoC', rotulo: 'Peso do servidor C', tipo: 'numero', min: 1, max: 10, padrao: 1 },
      { id: 'requisicoes', rotulo: 'Requisições', tipo: 'numero', min: 50, max: 5000, padrao: 1000 },
      { id: 'duracaoMax', rotulo: 'Duração máxima de uma requisição (ticks)', tipo: 'numero', min: 1, max: 50, padrao: 5 },
      { id: 'cai', rotulo: 'Servidor que cai no meio do teste', tipo: 'opcoes', padrao: '', opcoes: [
        { valor: '', rotulo: 'Nenhum' }, { valor: 'A', rotulo: 'A' }, { valor: 'B', rotulo: 'B' }, { valor: 'C', rotulo: 'C' }] },
      { id: 'intervaloSaude', rotulo: 'Health check a cada (requisições)', tipo: 'numero', min: 1, max: 500, padrao: 20 },
      { id: 'limiteSaude', rotulo: 'Falhas seguidas para remover', tipo: 'numero', min: 1, max: 10, padrao: 3 },
      { id: 'semente', rotulo: 'Semente', tipo: 'numero', min: 0, max: 99999, padrao: 2026 }
    ],
    executar: function (v) {
      var meio = Math.floor(v.requisicoes / 2);
      var r = logica.simular({ algoritmo: v.algoritmo, requisicoes: v.requisicoes, duracaoMax: v.duracaoMax, semente: v.semente,
        servidores: [{ id: 'A', peso: v.pesoA }, { id: 'B', peso: v.pesoB }, { id: 'C', peso: v.pesoC }],
        caiServidor: v.cai, caiEm: meio, intervaloSaude: v.intervaloSaude, limiteSaude: v.limiteSaude });
      var linhas = ['A', 'B', 'C'].map(function (id) {
        return [id, v['peso' + id], r.porServidor[id], pct(r.porServidor[id], v.requisicoes)];
      });
      linhas.push(['Falharam', '–', r.falhas, pct(r.falhas, v.requisicoes)]);
      var resumo = 'Sem falhas: nenhuma requisição foi perdida.';
      if (v.cai && r.removidoEm === null) {
        resumo = 'O servidor ' + v.cai + ' caiu e o health check não chegou a removê-lo: ' + r.falhas + ' requisições falharam.';
      } else if (v.cai) {
        resumo = 'O servidor ' + v.cai + ' caiu na requisição ' + meio + ' e foi removido na ' + r.removidoEm + '. Até lá, ' + r.falhas + ' requisições falharam.';
      }
      return { colunas: ['Servidor', 'Peso', 'Requisições atendidas', 'Parte do total'], linhas: linhas, resumo: resumo };
    },
    pergunta: {
      enunciado: 'Por que um intervalo maior de health check aumenta as requisições que falham quando um servidor cai?',
      alternativas: ['Porque o balanceador continua enviando tráfego ao servidor morto até a detecção.', 'Porque o servidor morto fica mais lento.', 'Porque o round robin deixa de funcionar.'],
      correta: 0,
      explicacao: 'Enquanto o health check não remove o servidor, o balanceador ainda o escolhe e essas requisições falham. Verificações mais frequentes detectam mais cedo.'
    }
  };
});
