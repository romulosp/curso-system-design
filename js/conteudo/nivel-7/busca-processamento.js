/* Padrão 14 · Busca e processamento de dados (Nível 7). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'busca-processamento', nivel: 7, ordem: 2, numero: 14,
    desde: '1.6.0',
    titulo: 'Busca e processamento de dados',
    resumo: 'Achar texto em milhões de registros e transformar grandes volumes em respostas, em lote ou em fluxo.',
    oQueE: [
      'Busca usa um índice invertido: para cada palavra, a lista de documentos onde ela aparece. Assim não é preciso ler tudo a cada pesquisa.',
      'Processamento em lote calcula sobre um conjunto fechado de dados, de tempos em tempos. Processamento em fluxo calcula sobre cada evento assim que ele chega.',
      'O índice e os relatórios são cópias derivadas do banco principal: podem ser reconstruídos e ficam um pouco atrasados.'
    ],
    situacaoIdeal: 'Uma loja com milhões de produtos: a busca por texto vai para um motor de busca alimentado por eventos, o relatório do dia roda em lote e o alerta de fraude roda em fluxo.',
    pros: [
      'Busca por palavra em milissegundos, com ordenação por relevância',
      'O lote é simples e refaz o resultado do zero quando há erro',
      'O fluxo reage em segundos'
    ],
    contras: [
      'O índice fica atrasado em relação ao banco',
      'São mais cópias dos dados para guardar e manter',
      'O fluxo exige tratar eventos atrasados e repetidos'
    ],
    tradeOff: 'Consultas rápidas e análises em troca de cópias derivadas, atraso e mais infraestrutura.',
    exemplos: [
      'Elasticsearch e OpenSearch são motores de busca construídos sobre o Apache Lucene.',
      'O Google descreveu o MapReduce em 2004; hoje Apache Spark e Apache Flink são comuns para lote e fluxo.'
    ],
    estudoDeCaso: {
      titulo: 'A busca que derrubava o banco',
      situacao: 'A pesquisa de produtos usava LIKE no banco principal e, nas campanhas, as consultas lentas travavam o checkout.',
      decisao: 'Publicar as mudanças do catálogo como eventos e manter um índice de busca separado.',
      resultado: 'A busca passou a responder rápido e a falha nela deixou de afetar a compra.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Índice invertido', explicacao: 'O texto é quebrado em termos normalizados; cada termo aponta para os documentos que o contêm. A busca cruza essas listas.' },
        { nome: 'Partições e espalhar e juntar', explicacao: 'O índice é dividido em partes. A consulta vai a todas, cada uma devolve os melhores e um coordenador junta. A parte mais lenta define o tempo.' },
        { nome: 'Mapear e reduzir', explicacao: 'O lote divide os dados entre máquinas, cada uma transforma a sua parte e os resultados são agrupados por chave e somados.' },
        { nome: 'Janelas e marca d\'água no fluxo', explicacao: 'O fluxo soma eventos por janelas de tempo. A marca d\'água diz até quando esperar atrasados antes de fechar a janela.' }
      ],
      metricas: [
        { nome: 'Latência de busca (p99)', explicacao: 'Tempo para 99% das buscas. Cresce com o número de partes consultadas.' },
        { nome: 'Atraso de indexação', explicacao: 'Tempo entre gravar no banco e o item aparecer na busca.' },
        { nome: 'Vazão do processamento', explicacao: 'Registros processados por segundo, comparados com os que chegam. Se for menor, o atraso só aumenta.' },
        { nome: 'Tempo do lote e janela disponível', explicacao: 'O lote precisa terminar antes de o resultado ser usado e antes do próximo começar.' }
      ],
      modosDeFalha: [
        { falha: 'O índice fica diferente do banco.', mitigacao: 'Alimentar por eventos confiáveis (outbox) e reindexar periodicamente.' },
        { falha: 'Uma parte lenta atrasa toda busca.', mitigacao: 'Réplicas das partes, timeout e resultado parcial quando aceitável.' },
        { falha: 'O lote falha no meio e duplica valores.', mitigacao: 'Saída idempotente: gravar em área nova e trocar no fim.' },
        { falha: 'Evento atrasado altera um total já publicado.', mitigacao: 'Marca d\'água com tolerância e correção posterior explícita.' }
      ],
      capacidade: {
        enunciado: 'Um catálogo de 50 milhões de produtos, 2 KB de texto cada, com índice de tamanho igual ao texto e 1 réplica.',
        dados: [
          { valor: '50 milhões de produtos de 2 KB',
            origem: 'Vêm do enunciado.' },
          { valor: 'índice do tamanho do texto',
            origem: 'Do enunciado: o índice invertido ocupa mais ou menos o mesmo que o texto indexado.' },
          { valor: '1 réplica',
            origem: 'Do enunciado: uma segunda cópia do índice.' },
          { valor: 'partes de 25 GB e 3 máquinas',
            origem: 'Premissas: partes (shards) de algumas dezenas de GB são fáceis de mover; 3 máquinas é o mínimo confortável.' }
        ],
        passos: [
          { objetivo: 'Tamanho do texto',
            conta: '50.000.000 × 2 = 100.000.000 KB',
            porque: 'Cerca de 100 GB. O índice tem o mesmo tamanho, 100 GB.' },
          { objetivo: 'Índice com a réplica',
            conta: '100 × 2 = 200 GB',
            porque: 'A cópia original e a réplica.' },
          { objetivo: 'Partes principais',
            conta: '100 ÷ 25 = 4 partes',
            porque: 'E mais 4 réplicas, uma de cada.' },
          { objetivo: 'Quanto cada máquina guarda',
            conta: '200 ÷ 3 ≈ 67 GB',
            porque: 'Se uma máquina cair, cada parte dela ainda tem a outra cópia nas duas restantes.' }
        ],
        resultado: '4 partes, cada uma com 1 réplica, em 3 máquinas: cobrem o volume e sobra espaço para crescer.'
      }
    },
    errosEntrevista: [
      'Fazer busca por texto com LIKE \'%palavra%\' no banco principal.',
      'Tratar o índice como fonte da verdade.',
      'Escolher fluxo quando um lote diário resolve.'
    ],
    laboratorio: null,
    questoes: ['busca-processamento-q1', 'busca-processamento-q2', 'busca-processamento-q3', 'busca-processamento-q4', 'busca-processamento-q5']
  };
});
