/* Cache e CDN, parte 08. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '08.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "cache-cdn-q176", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-topologia-cdn", grupo: "cache-cdn-papel-da-origem-em-cdn", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "A borda procura uma imagem de aviso que ainda não está em seu disco. Qual componente é a fonte canônica para preencher essa cópia no cenário sem intermediários?",
      explicacao: "O servidor de origem mantém a edição que a aplicação publica. O ponto de entrega a busca para atender o pedido e pode preservar uma cópia conforme a política.",
      alternativas: ["Servidor de origem","Resolvedor recursivo","Cliente que acessou a CDN","Monitor de disponibilidade"],
      porque: ["A edição canônica está no servidor que publica o arquivo.","O resolvedor fornece o endereço de rede.","O usuário recebe o conteúdo e não é sua fonte.","O monitor observa o serviço e não publica a imagem."],
      correta: 0
    },
    {
      id: "cache-cdn-q177", modulo: "cache-cdn", tipo: "multipla", secao: "pros",
      tema: "cache-cdn-localidade", grupo: "cache-cdn-compartilhar-edicao-de-edital-na-borda", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Um edital idêntico é baixado durante o dia por várias pessoas em Santos. Qual propriedade permite que o mesmo nó de borda atenda muitas dessas requisições com uma só cópia?",
      explicacao: "A representação é igual e existe releitura no mesmo ponto de entrega. A cópia pode ser reutilizada por usuários diferentes enquanto continuar elegível.",
      alternativas: ["Cada pedido tem um usuário diferente","A origem está em outra localidade","Cada cliente usa uma aba separada","O conteúdo é compartilhável e repetidamente solicitado ali"],
      porque: ["A identidade do usuário não torna só por si uma cópia reutilizável.","A distância afeta o ganho, mas por si só não cria reaproveitamento.","A divisão da interface não determina a cópia na borda.","Pedidos equivalentes usam a mesma cópia."],
      correta: 3
    },
    {
      id: "cache-cdn-q178", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-despejo", grupo: "cache-cdn-abrir-espaco-para-proximo-objeto", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "A chegada de um mapa para cache ocupa a última parte livre do disco e o nó remove uma entrada válida para acomodá-lo. Como se chama essa remoção sob pressão?",
      explicacao: "A política de despejo libera espaço quando a capacidade foi atingida. Uma entrada pode ser removida mesmo que ainda esteja dentro de seu prazo.",
      alternativas: ["Cache hit","Invalidação de publicação","Despejo","Revalidação"],
      porque: ["O acerto descreve o uso de uma entrada.","Essa invalidação costuma acompanhar uma mudança na representação.","O evento remove uma entrada para liberar capacidade.","A revalidação confirma versões e não cria diretamente espaço."],
      correta: 2
    },
    {
      id: "cache-cdn-q179", modulo: "cache-cdn", tipo: "multipla", secao: "situacao-ideal",
      tema: "cache-cdn-localidade", grupo: "cache-cdn-documento-repetido-por-turno", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Uma central de atendimento usa a mesma tabela de códigos durante cada turno. A edição é publicada só no começo do dia e o acesso ao repositório é remoto. Que ajuste tende a economizar consultas com menor complexidade?",
      explicacao: "A tabela é pequena, tem muitas releituras e muda raramente. Uma cópia por edição permite amortizar a busca inicial sem guardar dados individuais dos atendentes.",
      alternativas: ["Desabilitar a cópia e aumentar o intervalo de conexão","Reutilizar localmente a tabela por edição do dia","Regravar a tabela no repositório sempre que houver leitura","Usar uma cópia diferente a cada atendimento"],
      porque: ["A consulta remota continua em cada leitura.","O acesso repetido dispensa uma viagem remota a cada consulta.","A operação cria carga extra para conteúdo estável.","O isolamento sem necessidade dispersa as releituras."],
      correta: 1
    },
    {
      id: "cache-cdn-q180", modulo: "cache-cdn", tipo: "multipla", secao: "exemplos",
      tema: "cache-cdn-chaves", grupo: "cache-cdn-proteger-distribuicao-de-livro-publico", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Uma plataforma distribui a mesma edição de um livro por região. A capa pode mudar, mas o PDF em endereço versionado é imutável. Qual item dá preferência a um prazo maior de cache?",
      explicacao: "O PDF versionado mantém os bytes da edição pelo tempo em que o endereço existe. Capas mutáveis precisam observar a política de atualização contratada.",
      alternativas: ["O PDF imutável no endereço de versão","A capa que muda sob o mesmo endereço","O painel autenticado da editora","O botão que altera a edição selecionada"],
      porque: ["A publicação de outra edição usa outro endereço.","A alteração sem versão exige controle de atualização mais estreito.","O painel pode conter dados específicos de conta.","A operação de escrita não é um ativo estático."],
      correta: 0
    },
    {
      id: "cache-cdn-q181", modulo: "cache-cdn", tipo: "multipla", secao: "contras",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-desviar-borda-sem-medir-falhas", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "O primeiro dia de um PoP mostra tempo de entrega pior que o roteiro direto para itens raros e melhor para o catálogo popular. Qual medida evita concluir que a localização piorou para todo objeto?",
      explicacao: "O cache beneficia acertos e pode adicionar um trecho quando tem de preencher. Separar as classes permite identificar um desempenho melhor para o que já está nos discos.",
      alternativas: ["Comparar somente o total de páginas por mês","Medir apenas a temperatura do equipamento","Excluir da análise os pedidos do catálogo popular","Comparar pedidos populares e raros com acerto e falta separados"],
      porque: ["O total não explica latência das classes.","A série não indica qual caminho o pedido percorreu.","A exclusão ignora a classe que já melhorou.","A divisão identifica quais pedidos usaram a cópia."],
      correta: 3
    },
    {
      id: "cache-cdn-q182", modulo: "cache-cdn", tipo: "multipla", secao: "erros",
      tema: "cache-cdn-capacidade", grupo: "cache-cdn-origem-e-limite-de-acesso-na-borda", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "O cache de resultados reduz consultas ao banco de 1.100 para 300 por segundo. Um nó de cache, porém, já está no limite de conexões. Qual medida faz sentido antes de ampliar o uso?",
      explicacao: "A origem ganhou folga, mas o limite de conexões indica gargalo na nova camada. Medir e tratar essa capacidade evita fixar a próxima decisão apenas no banco.",
      alternativas: ["Desconsiderar conexões por causa do ganho no banco","Aumentar só o prazo de objetos que nunca são relidos","Inspecionar concorrência, tempo de fila e distribuição no nó saturado","Reduzir a capacidade do banco às 300 consultas observadas"],
      porque: ["A nova camada ainda pode limitar a entrega.","A retenção sem releitura não alivia o limite de conexões.","As observações localizam a nova restrição.","Uma falha do cache pode exigir outra margem."],
      correta: 2
    },
    {
      id: "cache-cdn-q183", modulo: "cache-cdn", tipo: "varias", secao: "trade-off",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-classificar-os-quatro-pedidos-da-edicao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Um site editorial tem capas públicas, preços publicados com tolerância de cinco segundos e confirmação de crédito que exige informação atual. Quais regras podem coexistir para reduzir carga sem comprometer os contratos?",
      explicacao: "Objetos com limites distintos precisam de caminhos distintos. Um bom plano mantém reutilização onde o produto aceita cópia e verifica diretamente o dado crítico.",
      alternativas: ["Reutilizar o mesmo prazo das capas em toda confirmação de crédito","Reutilizar por mais tempo capas com endereço de edição","Combinar invalidação e teto de cinco segundos para os preços","Consultar uma fonte que comprove estado atual para confirmar crédito"],
      porque: ["O contrato de atualidade é outro.","A capa muda de identidade quando há nova edição.","O plano preserva a tolerância escolhida.","O dado crítico não pode depender de uma cópia possivelmente antiga."],
      corretas: [1,2,3]
    },
    {
      id: "cache-cdn-q184", modulo: "cache-cdn", tipo: "varias", secao: "casos",
      tema: "cache-cdn-camadas", grupo: "cache-cdn-modalidades-de-entrega-com-cota-de-origem", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Um curso mantém um vídeo popular e uma transmissão ao vivo. Os trechos prontos são imutáveis e o índice ao vivo muda continuamente. Quais decisões diminuem banda de origem sem atrasar a lista do evento?",
      explicacao: "As partes imutáveis podem permanecer reutilizáveis. A lista dinâmica precisa de política própria porque determina qual trecho o público vai abrir em seguida.",
      alternativas: ["Manter cópias de partes imutáveis nas regiões que as solicitam repetidamente","Dar ao manifesto dinâmico um prazo compatível com a frequência de publicação","Medir atraso da lista e bytes da origem separadamente","Usar o mesmo prazo longo para manifesto e partes imutáveis"],
      porque: ["A borda pode atender vários espectadores com os mesmos bytes.","A lista reflete a chegada de novos trechos.","Os indicadores verificam efeitos diferentes da política.","A lista atrasaria a descoberta dos trechos novos."],
      corretas: [0,1,2]
    },
    {
      id: "cache-cdn-q185", modulo: "cache-cdn", tipo: "varias", secao: "caso",
      tema: "cache-cdn-resiliencia", grupo: "cache-cdn-origem-isolada-em-boletim-de-falhas", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "A origem de um boletim fica inacessível durante a troca de provedor. A falha pode durar até seis minutos, o boletim comum aceita cópia por dois minutos e alertas urgentes exigem a origem atual. Quais respostas obedecem aos limites?",
      explicacao: "A cópia tolerada melhora disponibilidade durante parte do incidente. Ao exceder o tempo de validade ou quando a rota exige dados atuais, o serviço precisa informar indisponibilidade com clareza.",
      alternativas: ["Informar falha na consulta de alertas enquanto a origem atual estiver inacessível","Registrar quando a cópia sai da janela admitida","Prometer alertas atualizados usando a mesma versão guardada por seis minutos","Servir o boletim comum só dentro da tolerância de dois minutos"],
      porque: ["A resposta deixa explícito que a informação vigente não foi obtida.","O evento indica quando parar de usar o boletim antigo.","A política violaria tanto a atualidade quanto o prazo do boletim.","O conteúdo segue dentro do prazo aprovado."],
      corretas: [0,1,3]
    },
    {
      id: "cache-cdn-q186", modulo: "cache-cdn", tipo: "varias", secao: "aprofundamento",
      tema: "cache-cdn-admissao", grupo: "cache-cdn-aumentar-hits-em-catalogo-com-distribuicao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "A taxa de acerto baixa após dividir o cache por cidade. Os clientes continuam pedindo as mesmas chaves globais e pouquíssimas chaves municipais. O tráfego entre nós é caro. Quais verificações e mudanças justificam preservar as cópias globais sem apagar a separação local?",
      explicacao: "A perda de reaproveitamento pode resultar de fragmentar objetos globais por uma dimensão desnecessária. Identificar a representação e observar os grupos permite compartilhar o que é igual e preservar a variante local.",
      alternativas: ["Medir bytes entre nós e faltas por classe após a mudança","Remover cidade de todo conteúdo sem checar diferenças","Verificar se os bytes do catálogo global são idênticos entre as cidades","Preservar a cidade na chave dos itens que realmente variam"],
      porque: ["A medição verifica o resultado dentro do custo aceitável.","Objetos que variam podem se tornar intercambiáveis incorretamente.","A equivalência permite remover uma dimensão da chave com segurança.","A cópia local ainda seleciona a variante apropriada."],
      corretas: [0,2,3]
    },
    {
      id: "cache-cdn-q187", modulo: "cache-cdn", tipo: "vf", secao: "erros",
      tema: "cache-cdn-capacidade", grupo: "cache-cdn-cdn-duplicada-sem-autonomia-da-origem", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Dois fornecedores de CDN que dependem da mesma origem ainda podem apresentar uma falha simultânea em preenchimentos quando essa única origem fica indisponível.",
      explicacao: "Redundância de borda mantém caminhos de entrega diferentes. Ambos ainda dependem do mesmo componente para as faltas, e esse ponto comum pode derrubar preenchimentos dos dois caminhos.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 0,
      porque: ["Uma dependência compartilhada pode impedir a recomposição em ambos os caminhos.","Dois fornecedores não eliminam automaticamente a dependência da mesma origem."]
    },
    {
      id: "cache-cdn-q188", modulo: "cache-cdn", tipo: "ordenar", secao: "casos",
      tema: "cache-cdn-validade", grupo: "cache-cdn-confirmar-janela-antes-de-dependencia-de-feed", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Uma plataforma adota prazo curto em um feed público. O plano da mudança exige medir o limite de defasagem, testar numa cidade e só ampliar se idade e volume de origem ficarem dentro da meta. Ordene as etapas.",
      explicacao: "Uma política de reutilização precisa ser testada com tráfego pertinente antes de se tornar padrão. As duas métricas verificam atualidade e custo no mesmo teste.",
      itens: ["Definir limiares de idade e carga da origem","Ativar a política em um grupo isolado","Comparar as duas métricas com os limiares","Expandir se os limites forem respeitados"],
      porque: ["O teste precisa de critérios antes de produzir números.","O canário expõe o novo comportamento com alcance controlado.","A decisão usa os dados do canário.","O alcance maior depende de cumprir os dois requisitos."]
    },
    {
      id: "cache-cdn-q189", modulo: "cache-cdn", tipo: "ordenar", secao: "aprofundamento",
      tema: "cache-cdn-stampede", grupo: "cache-cdn-coordenar-preenchimento-em-memoria-local", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Vários trabalhadores detectam a mesma chave ausente. O cache possui exclusão mútua por chave e pode liberar resultados para todos depois de escrita válida. Ordene um preenchimento bem-sucedido sob uma única consulta.",
      explicacao: "A eleição do preenchedor precisa ocorrer antes da consulta compartilhada. Escrever o resultado antes de acordar os demais garante que a leitura imediatamente seguinte encontre a entrada.",
      itens: ["Eleger um único trabalhador para a chave","Consultar a origem nesse trabalhador","Guardar a resposta válida no cache","Liberar os pedidos que aguardavam a chave"],
      porque: ["A coordenação limita quantas consultas podem começar.","Uma única ida obtém o valor comum.","O preenchimento torna o valor disponível.","Os pedidos podem então ler a entrada recém-preenchida."]
    },
    {
      id: "cache-cdn-q190", modulo: "cache-cdn", tipo: "ordenar", secao: "caso",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-servir-ebook-com-range-validado", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "O navegador interrompeu o download de um e-book. Conserva a versão identificada e só pode concatenar o trecho faltante se receber confirmação dessa versão. Ordene a retomada bem-sucedida.",
      explicacao: "O intervalo precisa pertencer à mesma edição do prefixo. Validar o retorno antes de concatenar impede combinar bytes que nunca coexistiram.",
      itens: ["Enviar o intervalo pendente com o validador da edição","Verificar se a resposta parcial corresponde ao intervalo e à edição","Concatenar o intervalo ao prefixo guardado","Conferir a integridade do arquivo completo"],
      porque: ["O pedido informa os bytes faltantes e a versão inicial.","A checagem precede manipular a cópia local.","Os bytes confirmados podem completar o corpo.","O resultado final precisa pertencer a uma edição íntegra."]
    },
    {
      id: "cache-cdn-q191", modulo: "cache-cdn", tipo: "associar", secao: "erros",
      tema: "cache-cdn-diagnostico", grupo: "cache-cdn-agir-apos-tres-sinais-do-cache", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Associe cada observação ao passo seguinte de um incidente. A investigação precisa distinguir muitas requisições ao mesmo slot, poucos reaproveitamentos globais e demora de execução na origem.",
      explicacao: "Cada hipótese tem uma medida que pode ser observada diretamente. Fazer o recorte correto ajuda a evitar ajuste de capacidade que não altera o gargalo.",
      pares: [{"de":"Latência cresce só no nó associado a um resultado popular","para":"Inspecionar taxa por chave e saturação daquele nó"},{"de":"Taxa global de falta aumenta com volume novo de chaves únicas","para":"Medir releitura por chave durante o TTL"},{"de":"Cache responde no tempo usual, mas só as faltas ficaram lentas","para":"Inspecionar por onde a execução permanece na origem"}],
      distratores: ["Remapear todas as regiões para o PoP mais distante"],
      porque: ["O agregado pode esconder uma chave dominante.","O padrão confirma se as chaves se repetem no período.","A falta inclui trabalho que o acerto evita."]
    },
    {
      id: "cache-cdn-q192", modulo: "cache-cdn", tipo: "associar", secao: "trade-off",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-decidir-reuso-na-recuperacao-de-imagens", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Associe cada estado de uma foto a uma decisão de entrega. O produto tolera uso de versão antiga apenas enquanto a janela explícita permanecer aberta.",
      explicacao: "A escolha depende de frescor, possibilidade de revalidar e tolerância declarada. Preparar regras por estado evita tratar toda falha de origem como permissão para uma cópia indefinida.",
      pares: [{"de":"Cópia fresca e elegível","para":"Servir a representação guardada"},{"de":"Cópia vencida, origem operante e validador disponível","para":"Revalidar antes de usar"},{"de":"Origem fora e janela emergencial da cópia encerrada","para":"Sinalizar indisponibilidade prevista"}],
      distratores: ["Renovar o prazo de forma ilimitada"],
      porque: ["O contrato permite reutilização normal.","O servidor pode confirmar a edição existente.","A janela já não permite servir a imagem antiga."]
    },
    {
      id: "cache-cdn-q193", modulo: "cache-cdn", tipo: "lacunas", secao: "casos",
      tema: "cache-cdn-roteamento-de-borda", grupo: "cache-cdn-importancia-de-medidas-de-pico", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Complete a investigação em que um site melhora sua média após mover clientes, mas uma cidade piora. A equipe quer descobrir se a média esconde concentração de atraso.",
      explicacao: "O percentil mostra uma faixa de experiências lentas que a média esconde. Separar clientes por localização expõe o problema na cidade afetada.",
      texto: "Compare o {1} dos tempos de download em uma série com {2} dos clientes.",
      respostas: ["percentil de cauda","agrupamento por cidade"],
      banco: ["percentil de cauda","agrupamento por cidade","tamanho do corpo","agrupamento por cor da interface"],
      porque: ["O percentil foca as entregas lentas em vez de uma média única.","A dimensão geográfica distingue a cidade atingida."]
    },
    {
      id: "cache-cdn-q194", modulo: "cache-cdn", tipo: "lacunas", secao: "aprofundamento",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-desfazer-copia-apos-tercerteiro-reenvio", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Complete o controle após gravar um nome novo. Dois avisos da mesma edição podem chegar em duplicidade e o aviso da edição anterior também pode chegar atrasado.",
      explicacao: "Identidade do evento evita aplicar o mesmo aviso mais de uma vez. Comparar revisões impede que um evento atrasado desfaça mudanças já aplicadas.",
      texto: "Use um {1} para reconhecer duplicatas. Compare a {2} do aviso com a última já aplicada antes de agir.",
      respostas: ["identificador de evento","versão monotônica"],
      banco: ["identificador de evento","versão monotônica","nome do usuário da tela","quantidade de instâncias"],
      porque: ["O identificador acompanha de forma estável o mesmo aviso nos reenvios.","A versão permite ordenar revisões mesmo se a rede entregar fora de ordem."]
    },
    {
      id: "cache-cdn-q195", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-custo", grupo: "cache-cdn-calcular-custo-evitado-com-dois-instantes", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Uma CDN usa a borda para 300 GB pela manhã e 700 GB à tarde. Cada GB antes saía da origem a R$ 0,25. Agora a borda custa R$ 0,04/GB e uma parcela fixa de R$ 35 no dia. Qual é a economia líquida desse dia?",
      explicacao: "Foram entregues mil gigabytes pelos pontos de entrega. Cada um economiza R$ 0,21 antes da parcela fixa, resultando em R$ 175 após subtrair os R$ 35.",
      resposta: 175,
      unidade: "R$",
      tolerancia: 0,
      passos: [{"rotulo":"Somar gigabytes entregues","operacao":"soma","operandos":[300,700]},{"rotulo":"Calcular a economia variável por GB","operacao":"subtracao","operandos":[0.25,0.04]},{"rotulo":"Multiplicar pela transferência total","operacao":"multiplicacao","operandos":[{"etapa":1},{"etapa":2}]},{"rotulo":"Subtrair o valor fixo","operacao":"subtracao","operandos":[{"etapa":3},35]}]
    },
    {
      id: "cache-cdn-q196", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-resiliencia", grupo: "cache-cdn-orcamento-de-faltas-na-perda-da-borda", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Um PoP perde energia durante a estreia. O sobrevivente absorve 1.200 req/s que chegam com 55% de acertos, enquanto suas rotas usuais já geram 430 faltas/s. A origem aguenta 1.050 faltas/s. Qual a folga após a mudança?",
      explicacao: "O tráfego transferido produz 540 faltas por segundo. Somadas às 430 faltas usuais, elas deixam oitenta operações de folga na origem.",
      resposta: 80,
      unidade: "faltas/s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular as faltas do fluxo transferido","operacao":"multiplicacao","operandos":[1200,0.45]},{"rotulo":"Somar as faltas das rotas usuais","operacao":"soma","operandos":[{"etapa":1},430]},{"rotulo":"Subtrair o total do teto da origem","operacao":"subtracao","operandos":[1050,{"etapa":2}]}]
    },
    {
      id: "cache-cdn-q197", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-latencia", grupo: "cache-cdn-custo-comparar-cabecalho-com-corpo", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Uma cópia de 5 MB é validada por 150 pedidos com retorno de 0,02 MB cada no caminho da origem. Outros 20 pedidos precisam do corpo inteiro. Se todos os 170 pedissem o corpo completo, qual diferença de transferência a revalidação produz?",
      explicacao: "Todos os corpos completos consumiriam 850 MB. O fluxo condicional usa 3 MB de confirmações e 100 MB de corpos, economizando 747 MB.",
      resposta: 747,
      unidade: "MB",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular todos os corpos sem validação","operacao":"multiplicacao","operandos":[170,5]},{"rotulo":"Calcular os bytes de confirmação","operacao":"multiplicacao","operandos":[150,0.02]},{"rotulo":"Calcular os corpos necessários","operacao":"multiplicacao","operandos":[20,5]},{"rotulo":"Somar transferências do fluxo condicional","operacao":"soma","operandos":[{"etapa":2},{"etapa":3}]},{"rotulo":"Subtrair do cenário sem validação","operacao":"subtracao","operandos":[{"etapa":1},{"etapa":4}]}]
    },
    {
      id: "cache-cdn-q198", modulo: "cache-cdn", tipo: "curta", secao: "situacao-ideal",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-medir-peso-de-objetos-grandes-e-pequenos", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um cache atende muitos ícones pequenos, mas os poucos mapas grandes que faltam concentram quase toda a rede da origem. Qual métrica em volume revela melhor quanta transmissão foi evitada?",
      explicacao: "Contar pedidos tratados pela cópia pode superestimar o benefício para a rede. A participação dos bytes atendidos fora da origem reflete o peso dos objetos transferidos.",
      aceitas: ["offload por bytes","byte offload","economia de bytes da origem"]
    },
    {
      id: "cache-cdn-q199", modulo: "cache-cdn", tipo: "curta", secao: "exemplos",
      tema: "cache-cdn-topologia-cdn", grupo: "cache-cdn-evitar-percorrer-provedor-dedicado", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Uma CDN decide atender muitos provedores a partir de poucos pontos estratégicos de interconexão, em lugar de instalar servidores no interior de cada operadora. Como a taxonomia do curso chama essa estratégia?",
      explicacao: "A implantação concentra capacidade em pontos próximos às redes que se interligam ali. Isso reduz quantidade de locais operados, com uma troca em alcance até assinantes específicos.",
      aceitas: ["bring home"]
    },
    {
      id: "cache-cdn-q200", modulo: "cache-cdn", tipo: "curta", secao: "contras",
      tema: "cache-cdn-validade", grupo: "cache-cdn-validador-nao-prova-idade-global-de-cadastro", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Um portal tem o HTML atual e o mesmo ETag em todas as bordas. A origem montou o HTML com um resultado de estoque calculado há quatro minutos. Qual informação deve a origem incluir para verificar que esse resultado respeita uma janela de 30 segundos?",
      explicacao: "O ETag confirma a versão do HTML, não quando os valores internos foram obtidos. Um carimbo de geração do estoque permite medir a diferença entre cálculo e uso.",
      aceitas: ["horário de geração do estoque","carimbo de geração do dado","timestamp do estoque"]
    }
]);
