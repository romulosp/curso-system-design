/* Padrão 16 · Busca com contexto (RAG) (Nível 8). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'busca-contexto', nivel: 8, ordem: 2, numero: 16,
    desde: '1.7.0',
    titulo: 'Busca com contexto (RAG)',
    resumo: 'Buscar os trechos certos dos seus documentos e entregá-los ao modelo para ele responder com base neles.',
    oQueE: [
      'O modelo não conhece os seus documentos. Na busca com contexto, o sistema procura os trechos relevantes e os coloca no pedido junto com a pergunta.',
      'Os documentos são divididos em trechos, e cada trecho vira um vetor (embedding) que representa o significado. A pergunta vira um vetor e se buscam os mais próximos.',
      'A qualidade depende mais de achar os trechos certos do que do tamanho do modelo, e por isso a busca é avaliada à parte.'
    ],
    situacaoIdeal: 'Atendimento que responde com base nas políticas da empresa: cada resposta cita o documento, e cada pessoa só recebe trechos que tem permissão de ver.',
    pros: [
      'Responde com informação atual sem treinar o modelo de novo',
      'Permite mostrar a fonte para conferir',
      'Permissões podem ser aplicadas na busca'
    ],
    contras: [
      'Se a busca errar, a resposta erra',
      'Os documentos precisam ser reindexados quando mudam',
      'Mais contexto aumenta custo e latência'
    ],
    tradeOff: 'Respostas fundamentadas e atuais em troca de um pipeline de ingestão, índice e avaliação para manter.',
    exemplos: [
      'Bancos como PostgreSQL com a extensão pgvector guardam e buscam vetores junto dos dados.',
      'A técnica foi descrita em 2020 no artigo "Retrieval-Augmented Generation", de pesquisadores do Facebook AI.'
    ],
    estudoDeCaso: {
      titulo: 'O manual de dois anos atrás',
      situacao: 'O assistente citava uma política revogada, porque o índice só tinha sido criado uma vez.',
      decisao: 'Reindexar a cada mudança de documento, guardar a versão em cada trecho e testar com um conjunto de perguntas conhecidas.',
      resultado: 'As respostas passaram a citar a versão vigente, e uma queda de qualidade aparece nos testes antes de chegar ao cliente.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Ingestão: dividir, vetorizar e indexar', explicacao: 'Cada documento é quebrado em trechos com um pouco de sobreposição, vetorizado e gravado com origem, versão e permissão.' },
        { nome: 'Busca por proximidade de vetores', explicacao: 'A pergunta vira um vetor e um índice aproximado (como HNSW) encontra os trechos mais próximos sem comparar com todos.' },
        { nome: 'Busca híbrida e reordenação', explicacao: 'Juntar busca por palavras e por vetores pega nomes e códigos exatos e também sinônimos. Um modelo de reordenação escolhe os melhores.' },
        { nome: 'Resposta com citação e permissão', explicacao: 'O filtro de permissão é aplicado na busca, antes do modelo. A resposta cita os trechos usados e diz quando não achou.' }
      ],
      metricas: [
        { nome: 'Recuperação dos trechos certos (recall)', explicacao: 'Parcela das perguntas de teste em que o trecho correto aparece entre os recuperados.' },
        { nome: 'Fidelidade às fontes', explicacao: 'Parcela das respostas sustentadas pelos trechos fornecidos, sem informação inventada.' },
        { nome: 'Tokens de contexto por pedido', explicacao: 'Quanto texto recuperado vai ao modelo. Mais trechos ajudam até certo ponto e depois só custam.' },
        { nome: 'Atraso de atualização do índice', explicacao: 'Tempo entre mudar o documento e a resposta refletir a mudança.' }
      ],
      modosDeFalha: [
        { falha: 'O trecho certo não é recuperado.', mitigacao: 'Busca híbrida, revisar o tamanho dos trechos e medir o recall.' },
        { falha: 'Alguém recebe conteúdo que não podia ver.', mitigacao: 'Filtrar por permissão na busca, nunca depender do modelo.' },
        { falha: 'A resposta cita documento desatualizado.', mitigacao: 'Reindexar por evento e guardar versão por trecho.' },
        { falha: 'Um documento contém instruções maliciosas.', mitigacao: 'Tratar trechos como dado e restringir ações do modelo.' }
      ],
      capacidade: {
        enunciado: 'São 100 mil documentos com 20 trechos cada, vetores de 1.536 números de 4 bytes.',
        dados: [
          { valor: '100 mil documentos com 20 trechos cada',
            origem: 'Vem do enunciado. Trecho é um pedaço do documento.' },
          { valor: '1.536 números de 4 bytes',
            origem: 'Do enunciado: é o tamanho do vetor que representa o significado do trecho. Cada número decimal ocupa 4 bytes.' },
          { valor: 'o dobro para índice e texto',
            origem: 'Premissa: o índice de vetores e o texto original ocupam mais ou menos outro tanto.' }
        ],
        passos: [
          { objetivo: 'Quantos trechos existem',
            conta: '100.000 × 20 = 2.000.000 trechos',
            porque: 'Documentos × trechos.' },
          { objetivo: 'Tamanho de um vetor',
            conta: '1.536 × 4 = 6.144 bytes',
            porque: 'Cerca de 6 KB.' },
          { objetivo: 'Tamanho de todos os vetores',
            conta: '2.000.000 × 6 = 12.000.000 KB',
            porque: 'Cerca de 12 GB, sem o índice e o texto.' },
          { objetivo: 'Espaço a reservar',
            conta: '12 × 2 = 24 GB',
            porque: 'Perto de 25 GB de memória e disco, mais uma réplica.' }
        ],
        resultado: 'Um banco com extensão de vetores numa máquina de 64 GB comporta o volume, com réplica em outra máquina.'
      }
    },
    errosEntrevista: [
      'Colocar todos os documentos no pedido em vez de buscar.',
      'Aplicar permissão pedindo ao modelo que não conte.',
      'Não ter conjunto de perguntas para avaliar a busca.'
    ],
    laboratorio: null,
    questoes: ['busca-contexto-q1', 'busca-contexto-q2', 'busca-contexto-q3', 'busca-contexto-q4', 'busca-contexto-q5']
  };
});
