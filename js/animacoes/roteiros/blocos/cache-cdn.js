/* Nível 1 · cache e CDN: animações dos algoritmos e métricas (Change 15). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var app = [n('app', 'Aplicação', 14, 50), n('cache', 'Cache', 50, 50), n('banco', 'Banco', 86, 50)];
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'LRU: sai o que ficou mais tempo sem leitura', nos: [n('c', 'Cache cheio', 50, 30), n('novo', 'Item D', 14, 80), n('fora', 'Descartado', 86, 80)],
      passos: [
        { legenda: 'O cache cheio guarda A, B e C. A foi lido há 1 minuto, B há 10 s e C há 2 s.', notas: { c: 'A, B, C' }, ocultos: ['fora'] },
        { legenda: 'Chega o item D e não há espaço. A é o que ficou mais tempo sem ser lido.', ativos: ['novo'], notas: { c: 'A, B, C' }, ocultos: ['fora'] },
        { legenda: 'A sai e D entra. Bom quando a "moda" do tráfego muda com o tempo.', ativos: ['c'], notas: { c: 'B, C, D', fora: 'A' },
          pacotes: [{ de: 'novo', para: 'c' }, { de: 'c', para: 'fora' }] }
      ] },
    { id: P + 'alg-1', tipo: 'grafico', titulo: 'LFU: sai o que foi lido menos vezes', max: 1000, unidade: 'leituras',
      passos: [
        { legenda: 'A página inicial foi lida 900 vezes, o produto X 300 e o Y 5.', barras: [b('Página inicial', 900), b('Produto X', 300), b('Produto Y', 5)] },
        { legenda: 'Uma varredura lê mil itens únicos uma vez só. No LRU, eles expulsariam a página inicial.',
          barras: [b('Página inicial', 900, { destaque: true }), b('Produto X', 300), b('Produto Y', 5, { alerta: true }), b('Varredura', 1)] },
        { legenda: 'No LFU, sai o item lido menos vezes (Y). A página inicial, sempre popular, fica protegida.',
          barras: [b('Página inicial', 900, { destaque: true }), b('Produto X', 300), b('Varredura', 1)] }
      ] },
    { id: P + 'alg-2', tipo: 'grafico', titulo: 'TTL com variação aleatória (jitter)', max: 10000, unidade: 'chaves',
      passos: [
        { legenda: 'Dez mil chaves foram criadas juntas com TTL fixo de 300 s.', barras: [b('270 s', 0), b('300 s', 10000, { alerta: true }), b('330 s', 0)] },
        { legenda: 'Todas expiram no mesmo segundo, e o banco recebe dez mil leituras de uma vez.', barras: [b('270 s', 0), b('300 s', 10000, { alerta: true, texto: '10.000 ao banco' }), b('330 s', 0)] },
        { legenda: 'Com 300 s ± 10%, as expirações se espalham entre 270 s e 330 s, e o banco aguenta.',
          barras: [b('270 s', 3300, { destaque: true }), b('300 s', 3400, { destaque: true }), b('330 s', 3300, { destaque: true })] }
      ] },
    { id: P + 'alg-3', titulo: 'Coalescência de requisições (single flight)', nos: [n('u1', 'Pedido 1', 14, 18), n('u2', 'Pedido 2', 14, 50),
      n('u3', 'Pedido 3', 14, 82), n('cache', 'Cache', 50, 50), n('banco', 'Banco', 86, 50)],
      passos: [
        { legenda: 'A chave expirou e três pedidos chegam ao mesmo tempo procurando por ela.', ativos: ['u1', 'u2', 'u3'],
          pacotes: [{ de: 'u1', para: 'cache' }, { de: 'u2', para: 'cache' }, { de: 'u3', para: 'cache' }] },
        { legenda: 'Só um pedido vai ao banco. Os outros dois esperam o mesmo resultado.', ativos: ['banco'], notas: { cache: '2 esperando' },
          pacotes: [{ de: 'cache', para: 'banco' }] },
        { legenda: 'A resposta volta, preenche o cache e atende os três. O banco recebeu uma leitura, não três (sem stampede).',
          ativos: ['u1', 'u2', 'u3'], pacotes: [{ de: 'banco', para: 'cache' }, { de: 'cache', para: 'u1' }, { de: 'cache', para: 'u2' }, { de: 'cache', para: 'u3' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Taxa de acerto: cada ponto conta', max: 12, unidade: '% ao banco',
      passos: [
        { legenda: 'Com 95% de acerto, só 5% das leituras chegam ao banco.', barras: [b('95% de acerto', 5, { destaque: true })] },
        { legenda: 'Caindo para 90% de acerto, 10% chegam ao banco: a carga no banco dobra.', barras: [b('95% de acerto', 5), b('90% de acerto', 10, { alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Taxa de despejo (evictions)', max: 3000, unidade: 'por min',
      passos: [
        { legenda: 'Com 2 GB de cache, poucos itens precisam ser despejados.', barras: [b('2 GB', 200, { destaque: true })] },
        { legenda: 'O conjunto quente cresce e os despejos sobem para 2.500 por minuto: o cache ficou pequeno.',
          barras: [b('2 GB', 2500, { alerta: true })] },
        { legenda: 'Aumentando para 8 GB, os despejos voltam a cair.', barras: [b('2 GB', 2500), b('8 GB', 150, { destaque: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Idade dos dados define o TTL', max: 3600, unidade: 's',
      passos: [
        { legenda: 'Preço muda e precisa aparecer certo: no máximo 30 s de dado velho.', barras: [b('Preço', 30, { destaque: true, texto: '30 s' })] },
        { legenda: 'Foto de perfil quase não muda: pode ficar horas no cache.',
          barras: [b('Preço', 30, { texto: '30 s' }), b('Foto de perfil', 3600, { destaque: true, texto: '1 h ou mais' })] }
      ] },
    { id: P + 'met-3', titulo: 'Offload da CDN', nos: [n('u', 'Usuários', 14, 50), n('cdn', 'CDN perto do usuário', 50, 50), n('origem', 'Origem', 86, 50)],
      passos: [
        { legenda: 'Os usuários pedem imagens e vídeos. A CDN guarda cópias perto deles.', ativos: ['u', 'cdn'], pacotes: [{ de: 'u', para: 'cdn' }] },
        { legenda: 'A maior parte volta direto da CDN, sem chegar à origem.', ativos: ['cdn'], notas: { cdn: '92% dos bytes' }, pacotes: [{ de: 'cdn', para: 'u' }] },
        { legenda: 'Só 8% dos bytes chegam à origem. Em sites de mídia, o offload passa de 90%.', ativos: ['origem'],
          notas: { cdn: '92% dos bytes', origem: '8%' }, pacotes: [{ de: 'cdn', para: 'origem' }] }
      ] },
    { id: 'cache-cdn/alg-4', titulo: 'Cache-aside, write-through e write-behind',
      nos: [n('a', 'Aplicação', 14, 50), n('c', 'Cache', 50, 18), n('d', 'Banco', 86, 50)],
      passos: [
        { legenda: 'Cache-aside: faltou no cache, a aplicação lê o banco.', ativos: ['a', 'd'], pacotes: [{ de: 'a', para: 'c' }, { de: 'a', para: 'd' }] },
        { legenda: 'E guarda a resposta para a próxima.', ativos: ['c'], notas: { c: 'guardado' }, pacotes: [{ de: 'a', para: 'c' }] },
        { legenda: 'Write-through: a escrita vai ao cache e ao banco antes de responder.', ativos: ['c', 'd'], pacotes: [{ de: 'a', para: 'c' }, { de: 'c', para: 'd' }] },
        { legenda: 'Write-behind: responde após o cache e grava no banco depois.', ativos: ['c'], notas: { c: 'pendente' }, pacotes: [{ de: 'c', para: 'd' }] }
      ] },
    { id: 'cache-cdn/alg-5', titulo: 'Invalidação por evento',
      nos: [n('p', 'Painel de preços', 14, 50), n('d', 'Banco', 38, 18), n('e', 'Evento', 62, 82), n('c', 'Cache', 86, 50)],
      passos: [
        { legenda: 'O preço muda no banco.', ativos: ['d'], pacotes: [{ de: 'p', para: 'd' }] },
        { legenda: 'Um evento avisa da mudança.', ativos: ['e'], pacotes: [{ de: 'd', para: 'e' }] },
        { legenda: 'A chave do produto é apagada do cache.', ativos: ['c'], notas: { c: 'apagado' }, pacotes: [{ de: 'e', para: 'c' }] },
        { legenda: 'A próxima leitura busca o preço novo.', ativos: ['c', 'd'], notas: { c: 'preço novo' }, pacotes: [{ de: 'd', para: 'c' }] }
      ] },
    { id: 'cache-cdn/met-4', tipo: 'grafico', titulo: 'Latência de acerto e de falta', max: 100, unidade: 'ms',
      passos: [
        { legenda: 'Acerto: 2 ms. Falta: 80 ms.',
          barras: [b('Acerto', 2, { destaque: true }), b('Falta', 80)] },
        { legenda: 'Com 90% de acerto, a média fica em cerca de 10 ms.',
          barras: [b('Acerto', 2), b('Falta', 80), b('Média', 10, { destaque: true })] },
        { legenda: 'Com 50%, sobe para 41 ms.',
          barras: [b('Acerto', 2), b('Falta', 80), b('Média', 41, { alerta: true })] }
      ] },
    { id: 'cache-cdn/met-5', tipo: 'grafico', titulo: 'Memória usada pelo cache', max: 100, unidade: '% da memória',
      passos: [
        { legenda: 'Sobra espaço: nada é despejado.',
          barras: [b('Uso', 60, { destaque: true })] },
        { legenda: 'Cheio: cada item novo expulsa outro.',
          barras: [b('Uso', 100, { alerta: true })] }
      ] }
  ]);
});
