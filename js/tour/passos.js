/* SD.tour.passos: os 14 passos do tour guiado (tela, item destacado e texto). Só dados. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.tour = root.SD.tour || {};
    root.SD.tour.passos = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* alvo: id do elemento ou ".classe"; secao: destaca o bloco em volta do título.
   * semNuvem: texto e alvo usados onde o login com o Google não funciona. */
  var LISTA = [
    { pagina: 'index.html', alvo: '.abertura-trilha', titulo: 'Bem-vindo', texto: 'Aqui começa o curso. São 9 níveis, cada um resolve o que o anterior não aguenta.' },
    { pagina: 'index.html', alvo: 'trilha', titulo: 'A trilha', texto: 'O cartão mostra o que está liberado. Passe nas avaliações para abrir o próximo.' },
    { pagina: 'nivel.html', consulta: 'n=0', alvo: 'nivel', titulo: 'Os módulos', texto: 'Leia, abra as animações e marque "Concluí a leitura" para ganhar XP.' },
    { pagina: 'quiz.html', alvo: 'quiz', titulo: 'Avaliações', texto: 'Teste o que aprendeu. Errou? A explicação aparece e você refaz.' },
    { pagina: 'caderno.html', alvo: 'caderno', titulo: 'Caderno de erros', texto: 'Suas questões erradas ficam aqui para revisão.' },
    { pagina: 'guia.html', alvo: 'guia', titulo: 'Que padrão usar?', texto: 'Tem um problema? Encontre o padrão que resolve.' },
    { pagina: 'simulador.html', alvo: 'simulador', titulo: 'Simulador', texto: 'Aumente o tráfego e veja onde o sistema quebra.' },
    { pagina: 'lab.html', alvo: 'lab', titulo: 'Laboratórios', texto: 'Mexa nos parâmetros de um padrão por vez.' },
    { pagina: 'desafio.html', alvo: 'desafio', titulo: 'Desafios', texto: 'Monte uma arquitetura para um caso real e compare.' },
    { pagina: 'progresso.html', alvo: 'sec-xp', secao: true, titulo: 'XP e certificado', texto: 'Aqui ficam seu XP, as conquistas, os panoramas e o certificado. Os próximos passos mostram como não perder nada.' },
    { pagina: 'progresso.html', alvo: 'nuvem', titulo: 'Salvar no Google',
      texto: 'O botão "Entrar com Google" leva seu progresso para outro computador. A cópia fica numa pasta oculta do seu Drive e sincroniza sozinha; depois de cerca de 1 hora, "Reconectar" renova o acesso.',
      semNuvem: { alvo: 'sec-backup', secao: true, texto: 'O login com o Google funciona no site publicado. Aqui, use o arquivo JSON dos próximos passos.' } },
    { pagina: 'progresso.html', alvo: 'btn-exportar', titulo: 'Salvar em arquivo', texto: '"Exportar progresso" baixa um arquivo JSON. Guarde como cópia sua e exporte de novo quando avançar.' },
    { pagina: 'progresso.html', alvo: 'sec-backup', secao: true, titulo: 'Restaurar e apagar',
      texto: '"Importar progresso de um arquivo" restaura aqui ou em outra máquina e sobrescreve os itens do arquivo. Quem entrou com o Google pode usar "Apagar da nuvem".',
      semNuvem: { texto: '"Importar progresso de um arquivo" restaura aqui ou em outra máquina e sobrescreve os itens do arquivo.' } },
    { pagina: 'progresso.html', alvo: 'cabecalho', titulo: 'Pronto', texto: 'Escolha o tema no alto da tela. Para rever, use "Fazer o tour". Bom estudo!' }
  ];

  return { LISTA: LISTA, SALVAR: { primeiro: 10, ultimo: 13 } };
});
