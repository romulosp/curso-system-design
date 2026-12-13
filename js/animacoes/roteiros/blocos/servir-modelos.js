/* Nível 8 · servir-modelos: animações dos algoritmos e métricas. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'servir-modelos/';
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Lote contínuo',
      nos: [n('f', 'Fila', 14, 50), n('g', 'GPU', 50, 50), n('r', 'Respostas', 86, 50)],
      passos: [
        { legenda: 'Três pedidos entram juntos na GPU.', ativos: ['g'], notas: { g: 'A B C' }, pacotes: [{ de: 'f', para: 'g' }] },
        { legenda: 'A termina primeiro e sai.', ativos: ['r'], notas: { g: 'B C' }, pacotes: [{ de: 'g', para: 'r' }] },
        { legenda: 'D entra na vaga sem esperar B e C.', ativos: ['g'], notas: { g: 'D B C' }, pacotes: [{ de: 'f', para: 'g' }] },
        { legenda: 'A máquina fica sempre ocupada.', ativos: ['g'], notas: { g: 'cheia' } }
      ] },
    { id: P + 'alg-1', titulo: 'Transmissão dos tokens',
      nos: [n('u', 'Usuário', 14, 50), n('s', 'Servidor', 50, 50), n('m', 'Modelo', 86, 50)],
      passos: [
        { legenda: 'O pedido chega ao modelo.', ativos: ['s', 'm'], pacotes: [{ de: 'u', para: 's' }, { de: 's', para: 'm' }] },
        { legenda: 'O primeiro trecho volta logo e já aparece.', ativos: ['u'], notas: { u: 'Olá' }, pacotes: [{ de: 'm', para: 's' }, { de: 's', para: 'u' }] },
        { legenda: 'Os próximos chegam um a um.', ativos: ['u'], notas: { u: 'Olá, posso' }, pacotes: [{ de: 'm', para: 's' }, { de: 's', para: 'u' }] },
        { legenda: 'Se a pessoa fechar a tela, o servidor cancela e para de gastar.', ativos: ['s'], notas: { u: 'fechou', s: 'cancela' } }
      ] },
    { id: P + 'alg-2', titulo: 'Roteamento por tamanho e dificuldade',
      nos: [n('u', 'Pedido', 14, 50), n('r', 'Roteador', 45, 50), n('p', 'Modelo pequeno', 84, 18), n('g', 'Modelo grande', 84, 82)],
      passos: [
        { legenda: 'Classificar um e-mail é simples: vai ao pequeno.', ativos: ['r', 'p'], pacotes: [{ de: 'u', para: 'r' }, { de: 'r', para: 'p' }] },
        { legenda: 'Analisar um contrato longo vai ao grande.', ativos: ['r', 'g'], pacotes: [{ de: 'u', para: 'r' }, { de: 'r', para: 'g' }] },
        { legenda: 'O grande atinge o limite de uso.', ativos: ['r'], caidos: ['g'], notas: { g: 'limite' } },
        { legenda: 'O roteador usa o substituto ou põe na fila.', ativos: ['p'], caidos: ['g'], notas: { r: 'substituto' }, pacotes: [{ de: 'r', para: 'p' }] }
      ] },
    { id: P + 'alg-3', titulo: 'Cache de resposta e de prefixo',
      nos: [n('u', 'Usuário', 14, 50), n('c', 'Cache', 50, 18), n('m', 'Modelo', 86, 50)],
      passos: [
        { legenda: 'Primeira pergunta: não está no cache.', ativos: ['c'], pacotes: [{ de: 'u', para: 'c' }] },
        { legenda: 'O modelo responde e a resposta é guardada.', ativos: ['m', 'c'], pacotes: [{ de: 'c', para: 'm' }, { de: 'm', para: 'c' }] },
        { legenda: 'A mesma pergunta chega de novo.', ativos: ['c'], pacotes: [{ de: 'u', para: 'c' }] },
        { legenda: 'O cache responde sem usar GPU.', ativos: ['c'], notas: { c: 'acerto' }, pacotes: [{ de: 'c', para: 'u' }] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Tempo até o primeiro token', max: 10, unidade: 'segundos',
      passos: [
        { legenda: 'Sem transmissão, a pessoa espera a resposta inteira.',
          barras: [b('Resposta inteira', 8, { alerta: true })] },
        { legenda: 'Transmitindo, o primeiro trecho aparece em menos de 1 segundo.',
          barras: [b('Resposta inteira', 8), b('Primeiro token', 1, { destaque: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Tokens por segundo', max: 3000, unidade: 'tokens/s',
      passos: [
        { legenda: 'Um pedido por vez: 50 tokens por segundo.',
          barras: [b('Total', 50, { alerta: true })] },
        { legenda: 'Lote de 32: cada um recebe 40, e o total passa de 1.200.',
          barras: [b('Total', 1280, { destaque: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Custo por pedido', max: 100, unidade: 'custo relativo',
      passos: [
        { legenda: 'Tudo no modelo grande.',
          barras: [b('Grande', 100, { alerta: true })] },
        { legenda: 'Com roteamento, a maioria vai ao pequeno.',
          barras: [b('Grande', 100), b('Roteado', 30, { destaque: true })] },
        { legenda: 'Com cache, cai mais.',
          barras: [b('Grande', 100), b('Roteado', 30), b('Com cache', 22, { destaque: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Taxa de acerto do cache', max: 100, unidade: '% de acertos',
      passos: [
        { legenda: 'Sem cache: 0%.',
          barras: [b('Acertos', 0, { texto: '0%', alerta: true })] },
        { legenda: 'Perguntas frequentes em cache: 30%.',
          barras: [b('Acertos', 30, { destaque: true })] }
      ] }
  ]);
});
