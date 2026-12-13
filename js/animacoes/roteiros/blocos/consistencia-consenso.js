/* Nível 7 · consistencia-consenso: animações dos algoritmos e métricas. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'consistencia-consenso/';
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Raft: eleição e maioria',
      nos: [n('l', 'Líder', 50, 18), n('a', 'Nó A', 14, 82), n('b', 'Nó B', 86, 82)],
      passos: [
        { legenda: 'O líder recebe uma escrita e a envia aos outros.', ativos: ['l'], pacotes: [{ de: 'l', para: 'a' }, { de: 'l', para: 'b' }] },
        { legenda: 'Com a confirmação de um deles, há maioria (2 de 3): a escrita é confirmada.', ativos: ['l', 'a'], notas: { l: 'confirmado' }, pacotes: [{ de: 'a', para: 'l' }] },
        { legenda: 'O líder cai.', ativos: ['a', 'b'], caidos: ['l'] },
        { legenda: 'A e B elegem um novo líder no mandato seguinte, sem perder o que foi confirmado.', ativos: ['a'], caidos: ['l'], notas: { a: 'líder, mandato 2' }, pacotes: [{ de: 'a', para: 'b' }] }
      ] },
    { id: P + 'alg-1', titulo: 'Quórum de leitura e escrita',
      nos: [n('c', 'Cliente', 14, 50), n('a', 'Cópia 1', 70, 18), n('b', 'Cópia 2', 70, 50), n('d', 'Cópia 3', 70, 82)],
      passos: [
        { legenda: 'N = 3. A escrita espera 2 cópias (W = 2).', ativos: ['a', 'b'], notas: { a: 'v2', b: 'v2', d: 'v1' }, pacotes: [{ de: 'c', para: 'a' }, { de: 'c', para: 'b' }] },
        { legenda: 'A leitura consulta 2 cópias (R = 2).', ativos: ['b', 'd'], notas: { a: 'v2', b: 'v2', d: 'v1' }, pacotes: [{ de: 'b', para: 'c' }, { de: 'd', para: 'c' }] },
        { legenda: 'Uma delas sempre tem a versão nova: 2 + 2 > 3.', ativos: ['b'], notas: { b: 'v2 ✔', d: 'v1' } }
      ] },
    { id: P + 'alg-2', titulo: 'Relógios lógicos e versões',
      nos: [n('a', 'Celular', 14, 50), n('s', 'Servidor', 50, 50), n('b', 'Notebook', 86, 50)],
      passos: [
        { legenda: 'Os dois aparelhos leem a lista na versão 1.', ativos: ['s'], notas: { a: 'v1', b: 'v1' }, pacotes: [{ de: 's', para: 'a' }, { de: 's', para: 'b' }] },
        { legenda: 'O celular grava sobre a versão 1: passa a valer a versão 2.', ativos: ['a'], notas: { s: 'v2' }, pacotes: [{ de: 'a', para: 's' }] },
        { legenda: 'O notebook tenta gravar ainda sobre a versão 1.', ativos: ['b'], notas: { s: 'v2' }, pacotes: [{ de: 'b', para: 's' }] },
        { legenda: 'O servidor detecta o conflito e pede para juntar, sem sobrescrever em silêncio.', ativos: ['s'], notas: { b: 'conflito' }, pacotes: [{ de: 's', para: 'b' }] }
      ] },
    { id: P + 'alg-3', titulo: 'Trava distribuída com validade e senha crescente',
      nos: [n('a', 'Processo A', 14, 18), n('t', 'Trava', 50, 50), n('b', 'Processo B', 14, 82), n('r', 'Recurso', 86, 50)],
      passos: [
        { legenda: 'A pega a trava e recebe o número 33.', ativos: ['t', 'a'], notas: { a: '33' }, pacotes: [{ de: 't', para: 'a' }] },
        { legenda: 'A trava por uma pausa longa; a trava expira.', ativos: ['t'], notas: { a: 'pausado' } },
        { legenda: 'B pega a trava com o número 34 e grava.', ativos: ['b', 'r'], notas: { b: '34', r: 'viu 34' }, pacotes: [{ de: 'b', para: 'r' }] },
        { legenda: 'A acorda e tenta gravar com 33: o recurso recusa.', ativos: ['r'], notas: { a: 'recusado', r: '33 < 34' }, pacotes: [{ de: 'a', para: 'r' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Latência de confirmação', max: 200, unidade: 'ms',
      passos: [
        { legenda: 'Três nós na mesma região: poucos milissegundos.',
          barras: [b('Mesma região', 3, { destaque: true })] },
        { legenda: 'Em três regiões distantes, a confirmação espera a segunda mais rápida.',
          barras: [b('Mesma região', 3), b('Três regiões', 150, { alerta: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Atraso de convergência', max: 5000, unidade: 'ms',
      passos: [
        { legenda: 'Normal: as cópias alcançam em 50 ms.',
          barras: [b('Atraso', 50, { destaque: true })] },
        { legenda: 'Sob carga ou rede ruim, o atraso passa de segundos.',
          barras: [b('Atraso', 4000, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Falhas toleradas pela maioria', max: 5, unidade: 'nós',
      passos: [
        { legenda: '3 nós toleram 1 queda.',
          barras: [b('Nós', 3), b('Toleradas', 1, { destaque: true })] },
        { legenda: '4 nós continuam tolerando só 1.',
          barras: [b('Nós', 4), b('Toleradas', 1, { alerta: true })] },
        { legenda: '5 nós toleram 2.',
          barras: [b('Nós', 5), b('Toleradas', 2, { destaque: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Trocas de líder por hora', max: 60, unidade: 'eleições/h',
      passos: [
        { legenda: 'Saudável: nenhuma eleição.',
          barras: [b('Eleições', 0, { texto: '0', destaque: true })] },
        { legenda: 'Disco lento no líder provoca uma eleição por minuto.',
          barras: [b('Eleições', 60, { alerta: true })] }
      ] }
  ]);
});
