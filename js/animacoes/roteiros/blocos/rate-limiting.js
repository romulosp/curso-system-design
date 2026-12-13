/* Nível 2 · rate limiting: animações dos algoritmos e métricas (Change 16). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'rate-limiting/';
  return m.registrarTodos([
    { id: P + 'alg-0', tipo: 'grafico', titulo: 'Token bucket (balde de fichas)', max: 10, unidade: 'fichas',
      passos: [
        { legenda: 'O balde guarda até B = 10 fichas e ganha R = 2 fichas por segundo.', barras: [b('Fichas no balde', 10, { destaque: true })] },
        { legenda: 'Chega uma rajada de 8 requisições: cada uma gasta uma ficha e todas passam.', barras: [b('Fichas no balde', 2), b('Passaram', 8, { destaque: true })] },
        { legenda: 'Mais 5 chegam logo em seguida: só 2 fichas restam, 2 passam e 3 recebem 429.',
          barras: [b('Fichas no balde', 0), b('Passaram', 2, { destaque: true }), b('Recusadas (429)', 3, { alerta: true })] },
        { legenda: 'Em 3 segundos o balde ganha 6 fichas. Na média, passam R por segundo; em rajada, até B.', barras: [b('Fichas no balde', 6, { destaque: true })] }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'Janela fixa e a virada do minuto', max: 200, unidade: 'req',
      passos: [
        { legenda: 'Limite: 100 requisições por minuto cheio.', barras: [b('Limite', 100), b('12:00:59', 0), b('12:01:00', 0)] },
        { legenda: 'Um cliente manda 100 no último segundo da janela 12:00. Dentro do limite.', barras: [b('Limite', 100), b('12:00:59', 100, { destaque: true }), b('12:01:00', 0)] },
        { legenda: 'E mais 100 no primeiro segundo da janela 12:01. Também dentro do limite.',
          barras: [b('Limite', 100), b('12:00:59', 100), b('12:01:00', 100, { destaque: true })] },
        { legenda: 'Resultado: 200 requisições em 2 segundos, o dobro do limite, por causa da virada.',
          barras: [b('Limite', 100), b('Em 2 s', 200, { alerta: true })] }
      ] },
    { id: P + 'alg-2', tipo: 'grafico', titulo: 'Janela deslizante', max: 200, unidade: 'req',
      passos: [
        { legenda: 'A janela deslizante sempre olha os últimos 60 s a partir de agora.', barras: [b('Limite', 100), b('Últimos 60 s', 100, { destaque: true })] },
        { legenda: 'No primeiro segundo da janela seguinte, as 100 de antes ainda contam: as novas são recusadas.',
          barras: [b('Limite', 100), b('Últimos 60 s', 100), b('Recusadas', 100, { alerta: true })] },
        { legenda: 'Sem o pico da virada: mais justo, ao custo de guardar horários ou calcular uma média ponderada.',
          barras: [b('Limite', 100), b('Em 2 s', 100, { destaque: true })] }
      ] },
    { id: P + 'alg-3', titulo: 'Leaky bucket (balde furado)', nos: [n('chegada', 'Chegada em rajada', 14, 50), n('fila', 'Fila (balde)', 50, 50),
      n('saida', 'Saída constante', 86, 50)],
      passos: [
        { legenda: 'Chega uma rajada de pedidos de uma vez.', ativos: ['chegada'], pacotes: [{ de: 'chegada', para: 'fila' }, { de: 'chegada', para: 'fila' }, { de: 'chegada', para: 'fila' }] },
        { legenda: 'Eles entram numa fila: o balde.', ativos: ['fila'], notas: { fila: '30 esperando' } },
        { legenda: 'O furo esvazia sempre no mesmo ritmo, por exemplo 10 por segundo.', ativos: ['saida'], notas: { fila: '20 esperando', saida: '10/s' },
          pacotes: [{ de: 'fila', para: 'saida' }] },
        { legenda: 'A saída fica suave, sem picos. É a ideia por trás da sala de espera virtual.', ativos: ['saida'], notas: { fila: '10 esperando', saida: '10/s' },
          pacotes: [{ de: 'fila', para: 'saida' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Taxa de 429 por cliente', max: 40, unidade: '%',
      passos: [
        { legenda: 'Um robô abusivo recebe muitos 429; os clientes legítimos quase nenhum. O limite está certo.',
          barras: [b('Robô', 35, { destaque: true }), b('App oficial', 0.5), b('Parceiro', 1)] },
        { legenda: 'Se o app oficial também passa a receber 20% de 429, o limite ficou baixo demais.',
          barras: [b('Robô', 35), b('App oficial', 20, { alerta: true }), b('Parceiro', 18, { alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Vazão de liberação da sala de espera', max: 1500, unidade: 'pessoas/min',
      passos: [
        { legenda: 'O checkout aguenta 1.000 pessoas por minuto, medido em teste.', barras: [b('Capacidade', 1000), b('Liberação', 600, { destaque: true })] },
        { legenda: 'Liberando 600, sobra capacidade e a fila anda devagar à toa.', barras: [b('Capacidade', 1000), b('Liberação', 600, { alerta: true })] },
        { legenda: 'Liberando 1.400, o checkout cai. O certo é igualar: 1.000 por minuto.',
          barras: [b('Capacidade', 1000), b('Liberação', 1400, { alerta: true })] },
        { legenda: 'Ajustada para 1.000, a vazão casa com a capacidade.', barras: [b('Capacidade', 1000), b('Liberação', 1000, { destaque: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Tempo estimado e abandono', max: 50, unidade: '%',
      passos: [
        { legenda: 'Fila sem informação: 40% das pessoas desistem.', barras: [b('Sem posição', 40, { alerta: true })] },
        { legenda: 'Mostrando posição e tempo estimado, o abandono cai para 15%.', barras: [b('Sem posição', 40), b('Com posição', 15, { destaque: true })] }
      ] },
    { id: P + 'met-3', titulo: 'Latência do contador compartilhado', nos: [n('req', 'Requisição', 14, 50), n('redis', 'Contador (Redis)', 50, 50), n('app', 'Aplicação', 86, 50)],
      passos: [
        { legenda: 'Toda requisição consulta o contador antes de seguir.', ativos: ['redis'], pacotes: [{ de: 'req', para: 'redis' }] },
        { legenda: 'Com o contador respondendo em 0,5 ms, o custo some no tempo total.', ativos: ['redis'], notas: { redis: '0,5 ms' },
          pacotes: [{ de: 'redis', para: 'app' }] },
        { legenda: 'Se o contador passa para 20 ms, todas as requisições ficam 20 ms mais lentas. Meta: menos de 1 ms.',
          caidos: [], ativos: ['redis'], notas: { redis: '20 ms ⚠' }, pacotes: [{ de: 'redis', para: 'app' }] }
      ] },
    { id: 'rate-limiting/alg-4', titulo: 'Limite distribuído com contador central',
      nos: [n('a', 'Servidor A', 14, 18), n('c', 'Servidor B', 14, 82), n('r', 'Contador', 55, 50), n('x', 'API', 86, 50)],
      passos: [
        { legenda: 'Os dois recebem pedidos do mesmo cliente.', ativos: ['a', 'c'] },
        { legenda: 'Cada um incrementa o mesmo contador.', ativos: ['r'], notas: { r: '99 de 100' }, pacotes: [{ de: 'a', para: 'r' }, { de: 'c', para: 'r' }] },
        { legenda: 'O pedido 100 ainda passa.', ativos: ['x'], notas: { r: '100' }, pacotes: [{ de: 'a', para: 'x' }] },
        { legenda: 'O 101 é recusado, venha de qual servidor vier.', ativos: ['r'], notas: { r: 'recusa' }, pacotes: [{ de: 'c', para: 'r' }] }
      ] },
    { id: 'rate-limiting/alg-5', titulo: 'Prioridade sob sobrecarga',
      nos: [n('e', 'Entrada', 14, 50), n('p', 'Pagamento', 80, 18), n('s', 'Sugestões', 80, 82)],
      passos: [
        { legenda: 'Há capacidade para os dois.', ativos: ['p', 's'], pacotes: [{ de: 'e', para: 'p' }, { de: 'e', para: 's' }] },
        { legenda: 'O tráfego passa do limite.', ativos: ['e'], notas: { e: 'sobrecarga' } },
        { legenda: 'As sugestões são recusadas primeiro.', ativos: ['e'], caidos: ['s'], notas: { s: 'descartado' } },
        { legenda: 'O pagamento continua atendido.', ativos: ['p'], caidos: ['s'], pacotes: [{ de: 'e', para: 'p' }] }
      ] },
    { id: 'rate-limiting/met-4', tipo: 'grafico', titulo: 'Proporção de pedidos recusados', max: 100, unidade: '% recusados',
      passos: [
        { legenda: 'Dia normal: menos de 1%.',
          barras: [b('Recusados', 1, { texto: '1%', destaque: true })] },
        { legenda: 'Limite mal calibrado barra clientes legítimos.',
          barras: [b('Recusados', 25, { alerta: true })] }
      ] },
    { id: 'rate-limiting/met-5', tipo: 'grafico', titulo: 'Uso do limite por cliente', max: 100, unidade: '% da cota',
      passos: [
        { legenda: 'A maioria usa pouco da cota.',
          barras: [b('Cliente comum', 20), b('Parceiro', 70)] },
        { legenda: 'Um robô fica grudado no teto.',
          barras: [b('Cliente comum', 20), b('Parceiro', 70), b('Robô', 100, { alerta: true })] }
      ] }
  ]);
});
