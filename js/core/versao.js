/* SD.core.versao: número da versão, autoria e o que mudou. Único lugar do número; o CHANGELOG.md repete a lista e um
 * teste compara os dois. MAIOR muda progresso salvo ou aprovação; MENOR traz conteúdo ou função; CORREÇÃO ajusta. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.versao = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var NOVIDADES = [
    { versao: '1.16.0', data: '2026-12-14', itens: [
      'Animações mais fluidas: o caminho de cada pacote aparece tracejado, as caixas brilham ao receber e tremem ao cair, a legenda surge a cada passo, as barras crescem e uma barra de progresso mostra quanto da animação já passou.',
      'Com o foco na animação, as setas, o espaço e a tecla Home controlam os passos, e a velocidade escolhida também acelera os movimentos. Com "reduzir movimento" ligado no sistema, tudo continua passo a passo, sem deslocamento.'] },
    { versao: '1.15.0', data: '2026-12-14', itens: [
      'Cada conteúdo da trilha mostra o tempo previsto de leitura, e cada nível mostra o total.',
      'As avaliações têm cronômetro com o tempo médio de entrevista para cada tipo de questão; se o tempo acabar, a prova é encerrada e corrigida (há opção de tempo estendido, +20%).',
      'O simulador ganhou 6 casos: dia inteiro, ataque de bots, banco fora do ar, chave quente, sensores e cache que expira de uma vez.',
      'Seis desafios interativos inspirados em casos reais: celebridade postou (Twitter/X), final da Copa no delivery, fábrica de vídeos (YouTube), show do ano, estreia mundial (Netflix) e final ao vivo (Twitch/YouTube Live).',
      'Os níveis e os laboratórios só abrem depois de aprovados os testes anteriores, mesmo que o número seja trocado no endereço (por exemplo nivel.html?n=5); no site, o endereço também não aceita mais um pacote de progresso (sd=).'] },
    { versao: '1.14.0', data: '2026-12-14', itens: [
      'Cada um dos 17 módulos ganhou um banco de 200 questões, e cada teste sorteia 15 delas (35% fáceis ou médias, 65% difíceis).',
      'Oito formatos de questão: escolha única, verdadeiro ou falso, várias corretas, ordenar, associar, completar lacunas, cálculo e resposta curta.'] },
    { versao: '1.13.1', data: '2026-12-13', itens: [
      'O enunciado das questões (e o título dos cartões de laboratórios, desafios e simulador) voltou para dentro do cartão.'] },
    { versao: '1.13.0', data: '2026-12-13', itens: [
      'Cada conteúdo ganhou a seção "Casos na prática", com 3 animações de situações diferentes (51 no total).'] },
    { versao: '1.12.0', data: '2026-12-13', itens: [
      'O tour do primeiro acesso ganhou o botão "Ver depois".'] },
    { versao: '1.11.0', data: '2026-12-13', itens: [
      'Explicações revisadas: todo cálculo diz de onde vem cada número, e todas as questões explicam cada alternativa.'] },
    { versao: '1.10.0', data: '2026-12-13', itens: [
      'No primeiro acesso o tour vai até o fim; depois, é opcional pelo botão "Fazer o tour".'] },
    { versao: '1.9.0', data: '2026-12-13', itens: [
      'Tour guiado pelas telas do curso, com atalho para aprender a salvar o progresso no Google ou em arquivo.'] },
    { versao: '1.8.0', data: '2026-12-13', itens: [
      'Sincronização opcional do progresso com a conta Google, pela página Progresso, e página de privacidade.'] },
    { versao: '1.7.0', data: '2026-12-13', itens: [
      'Nível 8, sistemas com IA: Servir modelos de linguagem; Busca com contexto (RAG).'] },
    { versao: '1.6.0', data: '2026-12-13', itens: [
      'Nível 7, dados em escala: Consistência e consenso; Busca e processamento de dados.'] },
    { versao: '1.5.0', data: '2026-12-13', itens: [
      'Microsserviços, circuit breaker, eventos e células aprofundados: novos algoritmos, métricas, estudo de caso e 5 questões cada.'] },
    { versao: '1.4.0', data: '2026-12-13', itens: [
      'Réplicas, rate limiting, filas e sharding aprofundados: novos algoritmos, métricas, estudo de caso e 5 questões cada.'] },
    { versao: '1.3.0', data: '2026-12-13', itens: [
      'Fundamentos, load balancer e cache aprofundados: novos algoritmos, métricas, estudo de caso e 5 questões cada.'] },
    { versao: '1.2.0', data: '2026-12-13', itens: [
      'Nível 6, operar em produção: Observabilidade e SLO; Segurança no design.'] },
    { versao: '1.1.0', data: '2026-12-13', itens: [
      'Número de versão e crédito do autor em todas as páginas.',
      'Página "O que há de novo" e backup com a versão do curso.'] },
    { versao: '1.0.0', data: '2026-12-12', itens: [
      'Trilha do Nível 0 ao 5, laboratórios, simulador, desafios, avaliações e certificado.',
      'Animações em cada bloco, retorno explicado ao errar, Caderno de erros e "Que padrão usar?".'] }
  ];
  var AUTOR = 'Rômulo Penha';

  return { NUMERO: NOVIDADES[0].versao, AUTOR: AUTOR, CREDITO: 'Desenvolvido por: ' + AUTOR, NOVIDADES: NOVIDADES };
});
