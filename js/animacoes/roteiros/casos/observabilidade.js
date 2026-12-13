/* Nível 6 · Observabilidade: três casos na prática (Change 40). Ordem: situação, problema, solução e resultado. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { factory(require('../../caso.js')); }
  else { factory(root.SD.animacoes.caso); }
})(typeof self !== 'undefined' ? self : this, function (caso) {
  'use strict';
  caso.registrar('observabilidade', [

    { titulo: 'O cliente reclama, o gráfico confirma',
      nos: [['u', 'Cliente', 0, 1], ['a', 'App', 1, 1], ['m', 'Métricas', 2, 0], ['l', 'Alerta', 2, 2]],
      passos: [
        ['Situação: a aplicação conta quantos pedidos deram erro a cada minuto.', 'u>a a>m', { ocultos: 'l' }],
        ['Problema: os erros sobem de madrugada e ninguém está olhando o gráfico.', 'a>m', { ocultos: 'l', notas: { m: 'erro subindo' } }],
        ['Solução: criar um alerta que chama o plantão quando os erros passam do limite combinado.', 'm>l', { notas: { l: 'chama' } }],
        ['Resultado: a equipe age antes de muita gente reclamar. O alerta fala do que o cliente sente.', 'l>a', { notas: { a: 'corrigido' } }]
      ] },
    { titulo: 'Achando o pedido que falhou',
      nos: [['s', 'Suporte', 0, 1], ['l', 'Logs', 1, 1], ['a', 'Loja', 2, 0], ['p', 'Pagamento', 2, 2]],
      passos: [
        ['Situação: a loja e o pagamento registram o que fazem num lugar central de logs.', 'a>l p>l'],
        ['Problema: um cliente diz que a compra 123 falhou, e há milhões de linhas de registro.', 's>l', { notas: { s: 'compra 123' } }],
        ['Solução: toda linha leva o código da compra, e basta filtrar por 123.', 's>l l>s', { notas: { l: 'filtra 123' } }],
        ['Resultado: aparece o caminho inteiro daquela compra, até o erro no pagamento.', 'l>s', { notas: { p: 'erro aqui' } }]
      ] },
    { titulo: 'Quanto erro ainda cabe',
      nos: [['t', 'Time', 0, 1], ['m', 'Meta 99,9%', 1, 1], ['n', 'Novidade', 2, 0], ['c', 'Correções', 2, 2]],
      passos: [
        ['Situação: a meta é 99,9% de sucesso. Sobra 0,1% para erro: 1 falha a cada 1.000 pedidos.', 't>m', { ocultos: 'n c' }],
        ['No começo do mês quase nada falhou, então o time publica novidades à vontade.', 'm>n', { ocultos: 'c', notas: { m: 'sobra erro' } }],
        ['Problema: uma falha grande gasta todo o 0,1% do mês antes da hora.', 'm>t', { ocultos: 'c', notas: { m: 'acabou' } }],
        ['Solução e resultado: o time pausa as novidades e cuida da estabilidade até a meta voltar a ter folga.', 't>c', { notas: { n: 'pausada' } }]
      ] }
  ]);
});
