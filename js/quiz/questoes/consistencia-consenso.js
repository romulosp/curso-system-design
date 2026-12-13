/* Questões do módulo "consistencia-consenso". Fonte: conteúdo do módulo em js/conteudo/. */
(function (root, factory) {
  var lista = factory();
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.banco.registrarLista(lista); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = ['Verdadeiro', 'Falso'];
  function q(n, tipo, enunciado, alternativas, correta, secao, explicacao) {
    return { id: 'consistencia-consenso-q' + n, modulo: 'consistencia-consenso', tipo: tipo, enunciado: enunciado, alternativas: alternativas,
      correta: correta, secao: secao, explicacao: explicacao };
  }
  /* Por número da questão: [animação da resposta, por que cada alternativa está certa ou errada]. */
  var E = {
    1: ['consistencia-consenso/met-2', ['Suporta mais que uma.', 'Restam 3, que são maioria.', 'Restariam 2, sem maioria.', 'Um nó sozinho não é maioria.']],
    2: ['consistencia-consenso/alg-1', ['Ao menos uma cópia lida participou da escrita.', 'Só seria falso se R + W não passasse de N.']],
    3: ['consistencia-consenso/alg-0', ['Duas regiões podem vender o mesmo antes de convergir.', 'Só uma das vendas é confirmada.', 'O cache mostraria estoque antigo.', 'O mesmo ingresso seria vendido várias vezes.']],
    4: ['consistencia-consenso/alg-0', ['Isso prioriza disponibilidade.', 'Prefere recusar a divergir.', 'Nada é apagado.', 'Não consegue votos para isso.']],
    5: ['consistencia-consenso/alg-3', ['Sem validade, um processo morto trava tudo.', 'O número antigo é recusado.', 'Não muda a ordem dos fatos.', 'A pausa continua podendo acontecer.']]
  };
  return [
    q(1, 'multipla', 'Num grupo de consenso com 5 nós, quantas quedas ele suporta continuando a escrever?', ['1', '2', '3', '4'], 1, 'aprofundamento',
      'A maioria é 3, então 2 podem cair.'),
    q(2, 'vf', 'Com N = 3, escrever em 2 cópias e ler de 2 garante que a leitura encontra a versão nova.', V, 0, 'aprofundamento',
      'Verdadeiro. R + W = 4 é maior que N = 3, então os conjuntos se cruzam.'),
    q(3, 'cenario', 'Para vender o último ingresso sem vender duas vezes, o que usar?', ['Consistência eventual entre regiões', 'Escrita com consistência forte, confirmada pela maioria', 'Cache com TTL longo', 'Cada região com o seu estoque igual'], 1, 'situacao-ideal',
      'O estoque é uma decisão única e precisa de acordo antes de confirmar.'),
    q(4, 'multipla', 'Durante uma partição de rede, um sistema que prioriza consistência faz o quê no lado sem maioria?', ['Aceita escritas e junta depois', 'Recusa escritas', 'Apaga os dados', 'Vira líder'], 1, 'o-que-e',
      'Sem maioria não há como confirmar sem risco de divergir.'),
    q(5, 'cenario', 'Um processo pausado perde a trava e depois volta a gravar. O que impede o estrago?', ['Trava sem validade', 'Fencing token conferido pelo recurso', 'Mais memória', 'Relógio mais preciso'], 1, 'aprofundamento',
      'O recurso recusa números menores que o último que viu.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
