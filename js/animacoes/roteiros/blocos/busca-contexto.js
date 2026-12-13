/* Nível 8 · busca-contexto: animações dos algoritmos e métricas. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'busca-contexto/';
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Ingestão: dividir, vetorizar e indexar',
      nos: [n('d', 'Documento', 14, 50), n('t', 'Trechos', 38, 18), n('v', 'Vetorizador', 62, 82), n('i', 'Índice', 86, 50)],
      passos: [
        { legenda: 'O documento é dividido em trechos.', ativos: ['t'], pacotes: [{ de: 'd', para: 't' }] },
        { legenda: 'Cada trecho vira um vetor.', ativos: ['v'], pacotes: [{ de: 't', para: 'v' }] },
        { legenda: 'O índice guarda vetor, texto, versão e permissão.', ativos: ['i'], pacotes: [{ de: 'v', para: 'i' }] },
        { legenda: 'Documento alterado: os trechos antigos são substituídos.', ativos: ['i'], notas: { i: 'versão 2' }, pacotes: [{ de: 'd', para: 't' }, { de: 't', para: 'v' }, { de: 'v', para: 'i' }] }
      ] },
    { id: P + 'alg-1', titulo: 'Busca por proximidade de vetores',
      nos: [n('u', 'Pergunta', 14, 50), n('v', 'Vetorizador', 45, 50), n('i', 'Índice', 80, 50)],
      passos: [
        { legenda: '"Qual o prazo de troca?" chega.', ativos: ['v'], pacotes: [{ de: 'u', para: 'v' }] },
        { legenda: 'A pergunta vira um vetor.', ativos: ['v'], notas: { v: 'vetor' } },
        { legenda: 'O índice devolve os 5 trechos mais próximos.', ativos: ['i'], notas: { i: 'top 5' }, pacotes: [{ de: 'v', para: 'i' }] },
        { legenda: 'Fala de "devolução", sem a palavra "troca": o significado aproximou.', ativos: ['i'], notas: { i: 'devolução' } }
      ] },
    { id: P + 'alg-2', titulo: 'Busca híbrida e reordenação',
      nos: [n('q', 'Pergunta', 14, 50), n('p', 'Por palavras', 50, 18), n('s', 'Por vetores', 50, 82), n('r', 'Reordenação', 86, 50)],
      passos: [
        { legenda: 'A pergunta vai às duas buscas.', ativos: ['p', 's'], pacotes: [{ de: 'q', para: 'p' }, { de: 'q', para: 's' }] },
        { legenda: 'Palavras acham o código "XR-200".', ativos: ['p'], notas: { p: 'XR-200' } },
        { legenda: 'Vetores acham trechos sobre o mesmo assunto.', ativos: ['s'], notas: { s: 'sinônimos' } },
        { legenda: 'A reordenação junta e entrega os melhores.', ativos: ['r'], notas: { r: 'top 5' }, pacotes: [{ de: 'p', para: 'r' }, { de: 's', para: 'r' }] }
      ] },
    { id: P + 'alg-3', titulo: 'Resposta com citação e permissão',
      nos: [n('u', 'Ana', 14, 50), n('b', 'Busca', 45, 50), n('m', 'Modelo', 84, 50)],
      passos: [
        { legenda: 'Ana pergunta sobre salários.', ativos: ['b'], pacotes: [{ de: 'u', para: 'b' }] },
        { legenda: 'A busca só considera o que Ana pode ver.', ativos: ['b'], notas: { b: 'filtro: Ana' } },
        { legenda: 'Sem trecho permitido, nada sensível vai ao modelo.', ativos: ['m'], notas: { m: 'sem trechos' }, pacotes: [{ de: 'b', para: 'm' }] },
        { legenda: 'A resposta diz que não encontrou.', ativos: ['u'], notas: { u: 'não encontrei' }, pacotes: [{ de: 'm', para: 'u' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Recuperação dos trechos certos (recall)', max: 100, unidade: '% das perguntas',
      passos: [
        { legenda: 'Só por vetores: 70%.',
          barras: [b('Recall', 70)] },
        { legenda: 'Híbrida com reordenação: 90%.',
          barras: [b('Recall', 90, { destaque: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Fidelidade às fontes', max: 100, unidade: '% fiéis',
      passos: [
        { legenda: 'Sem instrução para citar, o modelo completa de memória.',
          barras: [b('Fiéis', 75, { alerta: true })] },
        { legenda: 'Exigindo citação e permitindo dizer "não sei".',
          barras: [b('Fiéis', 95, { destaque: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Tokens de contexto por pedido', max: 20000, unidade: 'tokens',
      passos: [
        { legenda: '3 trechos: 1.500 tokens.',
          barras: [b('3 trechos', 1500, { destaque: true })] },
        { legenda: '30 trechos: 15.000 tokens, mais caro e lento.',
          barras: [b('3 trechos', 1500), b('30 trechos', 15000, { alerta: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Atraso de atualização do índice', max: 24, unidade: 'horas',
      passos: [
        { legenda: 'Reindexação uma vez por dia.',
          barras: [b('Atraso', 24, { alerta: true })] },
        { legenda: 'Reindexação por evento.',
          barras: [b('Atraso', 1, { texto: 'minutos', destaque: true })] }
      ] }
  ]);
});
