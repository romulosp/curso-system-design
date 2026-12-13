/* Roteiro piloto: load balancer e escala horizontal (nível 1). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (motor) {
  'use strict';
  return motor.registrar({
    id: 'load-balancer',
    titulo: 'O balanceador distribuindo pedidos',
    nos: [
      { id: 'clientes', rotulo: 'Clientes', x: 14, y: 50 },
      { id: 'lb', rotulo: 'Load balancer', x: 42, y: 50 },
      { id: 's1', rotulo: 'Servidor 1', x: 78, y: 12 },
      { id: 's2', rotulo: 'Servidor 2', x: 78, y: 37 },
      { id: 's3', rotulo: 'Servidor 3', x: 78, y: 62 },
      { id: 's4', rotulo: 'Servidor 4', x: 78, y: 87 }
    ],
    passos: [
      { legenda: 'Três servidores iguais esperam atrás de um balanceador.', ocultos: ['s4'] },
      { legenda: 'Os clientes mandam pedidos para um endereço só: o do balanceador.', ocultos: ['s4'], ativos: ['clientes', 'lb'],
        pacotes: [{ de: 'clientes', para: 'lb' }] },
      { legenda: 'No round robin, o primeiro pedido vai para o servidor 1.', ocultos: ['s4'], ativos: ['lb', 's1'], pacotes: [{ de: 'lb', para: 's1' }] },
      { legenda: 'O seguinte vai para o servidor 2.', ocultos: ['s4'], ativos: ['lb', 's2'], pacotes: [{ de: 'lb', para: 's2' }] },
      { legenda: 'E o terceiro para o servidor 3. Depois a fila volta ao 1.', ocultos: ['s4'], ativos: ['lb', 's3'], pacotes: [{ de: 'lb', para: 's3' }] },
      { legenda: 'O servidor 2 cai. O health check do balanceador percebe a falha.', ocultos: ['s4'], caidos: ['s2'], ativos: ['lb'] },
      { legenda: 'Os pedidos passam a ir só para os servidores saudáveis. Ninguém precisa mudar de endereço.', ocultos: ['s4'], caidos: ['s2'],
        ativos: ['s1', 's3'], pacotes: [{ de: 'lb', para: 's1' }, { de: 'lb', para: 's3' }] },
      { legenda: 'O tráfego cresce e o autoscaling liga o servidor 4, que entra na distribuição.', caidos: ['s2'], ativos: ['s1', 's3', 's4'],
        pacotes: [{ de: 'lb', para: 's1' }, { de: 'lb', para: 's3' }, { de: 'lb', para: 's4' }] }
    ]
  });
});
