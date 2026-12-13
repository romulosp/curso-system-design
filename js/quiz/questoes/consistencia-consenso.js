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
    1: ['consistencia-consenso/met-2', ['Aguenta mais que uma.', 'Certo: restam 3, que são maioria.', 'Restariam 2, sem maioria.', 'Um nó sozinho não é maioria.']],
    2: ['consistencia-consenso/alg-1', ['Certo: os dois grupos sempre se cruzam em pelo menos uma cópia.', 'Só seria falso se R + W não passasse de N.']],
    3: ['consistencia-consenso/alg-0', ['Duas regiões poderiam vender o mesmo antes de se sincronizar.', 'Certo: só uma das vendas é confirmada.', 'O cache mostraria estoque antigo.', 'O mesmo ingresso seria vendido várias vezes.']],
    4: ['consistencia-consenso/alg-0', ['Isso é priorizar disponibilidade.', 'Certo: prefere recusar a divergir.', 'Nada é apagado.', 'Sem maioria não consegue votos para liderar.']],
    5: ['consistencia-consenso/alg-3', ['Sem validade, um processo morto travaria tudo.', 'Certo: o número antigo é recusado.', 'Memória não muda a ordem dos fatos.', 'A pausa pode acontecer mesmo com relógio preciso.']]
  };
  return [
    q(1, 'multipla', 'Num grupo de consenso com 5 nós, quantas quedas ele suporta continuando a escrever?', ['1', '2', '3', '4'], 1, 'aprofundamento',
      'O consenso só confirma uma escrita com a maioria, que é mais da metade: de 5 nós, 3. Podem cair 5 − 3 = 2 e ainda sobra maioria. Por isso se usam números ímpares.'),
    q(2, 'vf', 'Com N = 3, escrever em 2 cópias e ler de 2 garante que a leitura encontra a versão nova.', V, 0, 'aprofundamento',
      'Verdadeiro. N é o número de cópias (3), W quantas confirmam a escrita (2) e R quantas são lidas (2). Como R + W = 4 é maior que 3, pelo menos uma cópia lida participou da última escrita e tem o valor novo.'),
    q(3, 'cenario', 'Para vender o último ingresso sem vender duas vezes, o que usar?', ['Consistência eventual entre regiões', 'Escrita com consistência forte, confirmada pela maioria', 'Cache com TTL longo', 'Cada região com o seu estoque igual'], 1, 'situacao-ideal',
      'O último ingresso é uma decisão única. Com consistência forte, a venda só é confirmada depois que a maioria gravou, então a segunda tentativa já encontra o estoque zerado.'),
    q(4, 'multipla', 'Durante uma partição de rede, um sistema que prioriza consistência faz o quê no lado sem maioria?', ['Aceita escritas e junta depois', 'Recusa escritas', 'Apaga os dados', 'Vira líder'], 1, 'o-que-e',
      'Na partição, o lado com menos da metade dos nós não sabe o que o outro lado está gravando. Priorizando consistência, ele recusa escritas para não criar duas versões diferentes.'),
    q(5, 'cenario', 'Um processo pausado perde a trava e depois volta a gravar. O que impede o estrago?', ['Trava sem validade', 'Fencing token conferido pelo recurso', 'Mais memória', 'Relógio mais preciso'], 1, 'aprofundamento',
      'A trava expira se o dono some. Um processo que ficou pausado pode voltar achando que ainda a tem. Cada trava vem com um número crescente (fencing token): o recurso guarda o último que viu e recusa números menores.')
  ].map(function (x, i) {
    x.animacao = E[i + 1][0];
    x.porque = E[i + 1][1];
    return x;
  });
});
