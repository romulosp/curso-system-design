/* Cache e CDN, parte 04. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '04.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "cache-cdn-q76", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-validador-de-fonte-do-arquivo", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "O cliente guardou uma edição de um manual PDF. Qual campo pode identificar a versão publicada para que ele pergunte se a cópia ainda está atual?",
      explicacao: "O ETag funciona como validador de uma representação. O cliente pode reenviá-lo em um pedido condicional para confirmar a cópia armazenada.",
      alternativas: ["ETag","Content-Type","Age","Content-Length"],
      porque: ["O identificador pode ser usado na revalidação.","O tipo descreve o formato do manual.","A idade sozinha não identifica a versão.","Edições de mesmo comprimento podem conter dados diferentes."],
      correta: 0
    },
    {
      id: "cache-cdn-q77", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-chaves", grupo: "cache-cdn-unidade-de-armazenamento-de-rotas", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Uma tabela de cache associa cada código curto ao endereço de destino. Qual informação identifica o registro solicitado?",
      explicacao: "A chave aponta para a entrada armazenada. O destino é o valor que a leitura devolve.",
      alternativas: ["Endereço de destino","Tempo de expiração","Tamanho da tabela","Código curto"],
      porque: ["O endereço é o conteúdo associado.","O tempo rege a validade da entrada.","O tamanho descreve o conjunto de entradas.","O código seleciona o registro."],
      correta: 3
    },
    {
      id: "cache-cdn-q78", modulo: "cache-cdn", tipo: "multipla", secao: "exemplos",
      tema: "cache-cdn-topologia-cdn", grupo: "cache-cdn-significado-pop-cdn", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "No mapa de uma CDN, uma cidade está marcada como PoP. O que essa marca representa no caminho de entrega?",
      explicacao: "Um ponto de presença reúne capacidade de atendimento em um lugar da rede. Ele pode devolver cópias mantidas perto do público.",
      alternativas: ["Fila de gravação diferida","Cabeçalho de validação","Ponto de presença","Política de objetos privados"],
      porque: ["A fila mantém trabalho de escrita pendente.","O cabeçalho controla o uso de uma resposta HTTP.","O termo identifica infraestrutura de atendimento regional.","A política trata da permissão de armazenamento."],
      correta: 2
    },
    {
      id: "cache-cdn-q79", modulo: "cache-cdn", tipo: "multipla", secao: "pros",
      tema: "cache-cdn-offload", grupo: "cache-cdn-largura-de-banda-na-origem", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Quando um vídeo público sai inteiramente de uma cópia na borda, qual tráfego a origem evita naquela entrega?",
      explicacao: "A borda transmite o corpo do vídeo para o usuário. A origem deixa de enviar esses bytes naquele pedido.",
      alternativas: ["Toda a conexão do dispositivo","Bytes do vídeo no enlace da origem","Bytes do vídeo entre borda e usuário","Tráfego do upload inicial"],
      porque: ["O dispositivo ainda mantém o caminho até a borda.","A cópia atende o usuário sem ler o vídeo novamente na fonte.","A borda ainda transmite o conteúdo pedido.","A entrega usa uma cópia preparada anteriormente."],
      correta: 1
    },
    {
      id: "cache-cdn-q80", modulo: "cache-cdn", tipo: "multipla", secao: "situacao-ideal",
      tema: "cache-cdn-localidade", grupo: "cache-cdn-consulta-tabela-larga-vs-leve", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Um escritório calcula repetidamente o mesmo índice mensal custoso. Outra rota consulta usuários únicos em uma tabela pequena e bem indexada. Qual rota testar primeiro com cache?",
      explicacao: "O índice combina alto custo de recomputação com releituras da mesma entrada. A consulta leve e pouco repetida oferece menor potencial de ganho.",
      alternativas: ["Cálculo do índice mensal","Busca de usuário único","As duas com a mesma prioridade","Somente a rota mais barata"],
      porque: ["As releituras podem evitar trabalho caro.","A chave raramente tem uma segunda leitura.","Os perfis de custo e repetição diferem.","A redução por acerto seria menor."],
      correta: 0
    },
    {
      id: "cache-cdn-q81", modulo: "cache-cdn", tipo: "multipla", secao: "casos",
      tema: "cache-cdn-carga-origem", grupo: "cache-cdn-origem-ocupada-mesmo-com-cdn", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Depois de ativar CDN para o portal, as imagens chegam mais rápido, mas as consultas SQL por segundo permanecem iguais. Os dados do painel continuam dinâmicos. Qual interpretação cabe?",
      explicacao: "A CDN reduziu o trabalho de entrega de imagens. As consultas do painel percorrem outro caminho e precisam de medição própria.",
      alternativas: ["As imagens ainda passam pelo banco","A CDN perdeu todos os objetos","A base de dados ficou obrigatoriamente mais lenta","A economia de arquivos não demonstra economia de consultas SQL"],
      porque: ["A vazão de SQL não localiza o trajeto dos arquivos.","A melhora observada nas imagens é compatível com uso das cópias.","A série fornecida mede volume, sem medir tempo de resposta.","As duas cargas vêm de caminhos distintos."],
      correta: 3
    },
    {
      id: "cache-cdn-q82", modulo: "cache-cdn", tipo: "multipla", secao: "trade-off",
      tema: "cache-cdn-chaves", grupo: "cache-cdn-fragmentacao-por-identificador-de-trace", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "A borda inclui o identificador exclusivo de rastreamento na chave de um ícone idêntico para todos. O acerto cai. Qual ajuste mantém observabilidade e reutilização?",
      explicacao: "O identificador pertence à telemetria e pode continuar nos registros. Excluir esse campo da chave permite reaproveitar a representação idêntica.",
      alternativas: ["Aumentar RAM mantendo a chave","Alternar entre PoPs","Registrar o identificador fora da chave de cache","Baixar o prazo da cópia"],
      porque: ["Cada identificador continua criando uma entrada sem releitura.","A geometria da entrega não resolve a cardinalidade da chave.","A telemetria permanece disponível e a variante continua única.","A fragmentação por pedido permaneceria."],
      correta: 2
    },
    {
      id: "cache-cdn-q83", modulo: "cache-cdn", tipo: "varias", secao: "o-que-e",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-metadados-de-resposta-condicional", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "O navegador repete uma consulta com If-None-Match. O servidor confirma que o artigo manteve a mesma edição e retorna 304. O que deve acontecer?",
      explicacao: "O código 304 permite reutilizar o corpo já guardado. Os campos aplicáveis da resposta 304 atualizam os metadados da cópia.",
      alternativas: ["Gravar outra versão do artigo na origem","Usar o corpo armazenado","Atualizar os metadados aplicáveis da entrada","Trocar o artigo por um corpo vazio"],
      porque: ["A validação é uma operação de leitura.","A cópia corresponde à representação validada.","O resultado da revalidação altera como a cópia é usada a seguir.","A resposta 304 confirma uso da representação anterior."],
      corretas: [1,2]
    },
    {
      id: "cache-cdn-q84", modulo: "cache-cdn", tipo: "varias", secao: "pros",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-comparacao-regional-de-transporte", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "A origem e a borda publicam o mesmo guia municipal. Para avaliar se a borda aproximou o conteúdo do interior, quais resultados devem ser comparados?",
      explicacao: "O tempo percebido deve vir de clientes da região. Separar o primeiro preenchimento dos acertos permite estimar o benefício de servir a cópia próxima.",
      alternativas: ["Tempos medidos desde redes daquela região","Resultados de acertos e de preenchimentos em séries separadas","Somente tempo de renderização do servidor central","Somente quantidade total de arquivos de todas as regiões"],
      porque: ["Esses tempos incluem o caminho do público escolhido.","Os dois grupos percorrem caminhos diferentes.","Essa métrica ignora a rede da região.","O total não mede o trajeto de entrega."],
      corretas: [0,1]
    },
    {
      id: "cache-cdn-q85", modulo: "cache-cdn", tipo: "varias", secao: "casos",
      tema: "cache-cdn-invalidacao", grupo: "cache-cdn-revogacao-de-calendario-com-alias", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Bitly — cache de redirecionamentos em escala"},
      enunciado: "Um calendário público mudou de endereço e alguns navegadores guardam o redirecionamento antigo. A borda já está atualizada. A operação precisa manter acesso sem assumir que controla o cache de todos os clientes. Quais medidas cabem?",
      explicacao: "O destino anterior precisa continuar conduzindo à edição vigente enquanto houver clientes com o redirecionamento antigo. Redirecionamentos temporários com prazos limitados reduzem a próxima janela de convergência.",
      alternativas: ["Usar para mudanças futuras redirecionamento temporário com validade limitada","Monitorar separadamente acessos ao destino antigo","Purgar a CDN e retirar a ponte de imediato","Manter uma ponte funcional no destino antigo"],
      porque: ["As cópias terão uma janela de reutilização deliberada.","A métrica sustenta a decisão de retirar a ponte.","Caches de navegador ainda podem encaminhar para o endereço antigo.","Clientes com cópias anteriores ainda chegam a um endereço operante."],
      corretas: [0,1,3]
    },
    {
      id: "cache-cdn-q86", modulo: "cache-cdn", tipo: "varias", secao: "trade-off",
      tema: "cache-cdn-camadas", grupo: "cache-cdn-separacao-de-falha-do-cache-e-da-origem", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Na troca de líder de um cache distribuído, as cópias locais podem servir um catálogo por 20 segundos. O estoque exige leitura atual. A origem tolera só metade do tráfego combinado. Quais escolhas atendem às restrições?",
      explicacao: "Limitar retorno para a origem impede que a troca de líder derrube o banco. As rotas devem seguir garantias diferentes para disponibilidade e idade.",
      alternativas: ["Rejeitar excesso de carga em vez de formar fila sem limite","Servir estoque antigo usando o mesmo prazo do catálogo","Usar por até 20 segundos as cópias locais do catálogo","Reservar capacidade de origem para a leitura atual de estoque"],
      porque: ["Uma fila crescente prolongaria a indisponibilidade.","O estoque exige leitura atual.","O contrato desse dado aceita uma janela explícita.","O limite de origem exige priorizar o caminho obrigatório."],
      corretas: [0,2,3]
    },
    {
      id: "cache-cdn-q87", modulo: "cache-cdn", tipo: "vf", secao: "contras",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-latencia-do-backbone-em-miss", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Ao aproximar a borda de um campus, toda falta de cache fica necessariamente mais rápida, mesmo que o trajeto da nova borda até a origem seja mais lento.",
      explicacao: "O caminho de uma falta inclui o acesso à origem antes da entrega. Uma piora nessa etapa pode superar a economia no trecho até o campus.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["A distância até o usuário é apenas um trecho da falta.","A latência de preenchimento pode aumentar o caminho total."]
    },
    {
      id: "cache-cdn-q88", modulo: "cache-cdn", tipo: "ordenar", secao: "caso",
      tema: "cache-cdn-invalidacao", grupo: "cache-cdn-publicacao-de-rotulo-versionado", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um portal troca a imagem de uma tarifa e publica endereços que carregam a versão. A operação só divulga um endereço após testar a imagem correspondente. Organize a publicação e a retirada.",
      explicacao: "A preparação precisa tornar a nova representação acessível antes do apontamento. A versão antiga permanece durante a transição para proteger referências já distribuídas.",
      itens: ["Publicar a nova imagem no endereço versionado","Conferir a integridade da imagem no endereço novo","Atualizar as referências públicas para o novo endereço","Retirar a edição anterior quando as referências antigas deixarem de ser aceitas"],
      porque: ["O novo destino precisa existir antes da verificação.","A conferência precede a divulgação.","Aparelhos passam a solicitar a edição publicada.","A janela de transição permite que clientes pendentes concluam a leitura."]
    },
    {
      id: "cache-cdn-q89", modulo: "cache-cdn", tipo: "ordenar", secao: "casos",
      tema: "cache-cdn-capacidade", grupo: "cache-cdn-volta-gradual-de-colecao-de-filmes", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Uma borda regional volta depois de perder o disco. O catálogo permite recuperar primeiro o conjunto que concentra a demanda e exige confirmar a margem da origem antes de voltar ao tráfego cheio. Ordene a recuperação.",
      explicacao: "Preparar os objetos dominantes reduz faltas no retorno. Um grupo pequeno de usuários permite testar a ocupação da origem antes da ampliação.",
      itens: ["Recuperar o conjunto prioritário sob uma cota","Habilitar um grupo pequeno de usuários","Conferir se a carga residual respeita a capacidade da origem","Repor o restante do tráfego regional"],
      porque: ["O primeiro preenchimento evita concorrer com todo o público.","A primeira exposição mede o caminho real.","A avaliação usa a canarização já ativa.","A expansão depende do resultado observado."]
    },
    {
      id: "cache-cdn-q90", modulo: "cache-cdn", tipo: "ordenar", secao: "aprofundamento",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-atualizar-controle-de-um-manual", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Uma CDN guarda um manual que perdeu frescor e tem validador. A regra mandou confirmar antes de responder e a origem devolveu 304. Ordene o caminho até a entrega.",
      explicacao: "O validador acompanha o pedido condicional. Um resultado favorável reaproveita o corpo e permite aplicar os novos metadados.",
      itens: ["Enviar à origem o pedido com o validador da entrada","Receber a confirmação de que o manual permanece igual","Atualizar os metadados aplicáveis da cópia","Entregar ao usuário o corpo anteriormente armazenado"],
      porque: ["A cópia existente informa qual versão deve ser confirmada.","O resultado estabelece que o corpo ainda vale.","A resposta da origem traz a informação a aplicar.","A versão confirmada pode ser reutilizada."]
    },
    {
      id: "cache-cdn-q91", modulo: "cache-cdn", tipo: "associar", secao: "trade-off",
      tema: "cache-cdn-topologia-cdn", grupo: "cache-cdn-comparacao-de-tres-fronteiras-cdn", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Associe cada condição de acesso à localização coerente com a restrição descrita. A operação consegue administrar todos os pontos citados.",
      explicacao: "Distribuir dentro de redes de acesso reduz determinados trechos. Concentrar cópias onde há interconexão pode atender várias redes com menos instalações.",
      pares: [{"de":"Predomínio de acesso em um provedor que oferece hospedagem interna","para":"Nó dentro da rede do provedor"},{"de":"Usuários em redes distintas que trocam tráfego no mesmo local","para":"Nó na interconexão compartilhada"},{"de":"Acervo esporádico e origem próxima da audiência","para":"Manter entrega direta desse acervo"}],
      distratores: ["Gravar a sessão no cache público"],
      porque: ["A instalação aproxima do maior grupo de clientes.","O local atende vários provedores de forma concentrada.","A baixa reutilização pode não justificar outra cópia."]
    },
    {
      id: "cache-cdn-q92", modulo: "cache-cdn", tipo: "associar", secao: "erros",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-diagnostico-de-bifurcacao-cache", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Uma equipe mudou cache do resultado e pool de conexões na mesma semana. Associe o efeito observado à verificação que pode sustentar a hipótese correspondente.",
      explicacao: "Taxa de acerto, saturação do pool e tempo do banco respondem a mecanismos distintos. Uma medição isolada não atribui causalidade a duas intervenções simultâneas.",
      pares: [{"de":"Aumento na latência apenas durante uma espera por conexão","para":"Tempo de fila do pool"},{"de":"Redução em execução do SQL com mesma quantidade de faltas","para":"Tempo de execução no banco por consulta"},{"de":"Redução no volume de SQL com mais acertos","para":"Consultas evitadas por rota"}],
      distratores: ["Número de ícones da interface"],
      porque: ["O tempo entre solicitar e obter conexão localiza a espera.","A série separa duração de quantidade de consultas.","A correlação por rota sustenta o efeito do cache de resultado."]
    },
    {
      id: "cache-cdn-q93", modulo: "cache-cdn", tipo: "associar", secao: "aprofundamento",
      tema: "cache-cdn-despejo", grupo: "cache-cdn-catalogo-limites-de-retencao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Associe cada necessidade do catálogo ao mecanismo adequado. A idade dos preços tem limite de negócio e o cache pode ficar cheio antes de qualquer TTL expirar.",
      explicacao: "Validade controla quando uma entrada deixa de ser reutilizável pelo prazo. O despejo e a admissão controlam como a memória é utilizada sob competição.",
      pares: [{"de":"Expirar um preço mesmo havendo memória sobrando","para":"TTL por entrada"},{"de":"Escolher a vítima quando a memória chegar ao limite","para":"Política de despejo"},{"de":"Evitar preencher com leituras únicas","para":"Política de admissão"}],
      distratores: ["Gravação do preço no log de auditoria"],
      porque: ["O prazo pode vencer mesmo sem pressão de espaço.","O mecanismo libera capacidade escolhendo uma entrada a remover.","A filtragem ocorre antes de ocupar memória."]
    },
    {
      id: "cache-cdn-q94", modulo: "cache-cdn", tipo: "lacunas", secao: "erros",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-regra-para-private-e-no-store", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Complete as regras para um painel de faturas e para um comprovante que o cliente pode consultar depois localmente. Os dois carregam dados individuais.",
      explicacao: "A diretiva no-store instrui o cache a não armazenar a resposta. A diretiva private restringe o armazenamento a caches privados, conforme as demais regras de validade.",
      texto: "A fatura deve sair com {1} para impedir armazenamento. O comprovante pode ficar no navegador, mas precisa da diretiva {2} para vetar armazenamento pelo cache compartilhado.",
      respostas: ["no-store","private"],
      banco: ["no-store","private","public","immutable"],
      porque: ["A primeira diretiva restringe ambos os caminhos de cache.","A segunda diretiva restringe o uso compartilhado."]
    },
    {
      id: "cache-cdn-q95", modulo: "cache-cdn", tipo: "lacunas", secao: "caso",
      tema: "cache-cdn-idade-do-dado", grupo: "cache-cdn-relacionar-volume-de-espera-e-frescor", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Bitly — cache de redirecionamentos em escala"},
      enunciado: "Complete a política de redirecionamento de links de um manual. A invalidação pode atrasar e a edição admite alguma defasagem, desde que conhecida.",
      explicacao: "O limite de validade delimita o período em que a cópia pode ser usada. Observar propagação da invalidação permite detectar se o caminho operacional excede o objetivo.",
      texto: "Estabeleça um {1} compatível com a idade máxima aceita. Valide o compromisso medindo o {2} da publicação até o último ponto monitorado.",
      respostas: ["prazo máximo de reutilização","atraso de propagação"],
      banco: ["prazo máximo de reutilização","atraso de propagação","tamanho da página","total de chaves cadastradas"],
      porque: ["O prazo limita a janela em que uma cópia antiga pode ser reutilizada.","O tempo ponta a ponta verifica se a publicação chegou à borda."]
    },
    {
      id: "cache-cdn-q96", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-carga-origem", grupo: "cache-cdn-orcar-streaming-em-falha-regional", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "O ponto sobrevivente de uma CDN recebe 90 MB/s adicionais quando o vizinho cai. Sua cópia local atende 70% desses bytes. Ele já envia 46 MB/s à origem, que oferece 80 MB/s para esse ponto. Qual folga fica, em MB/s?",
      explicacao: "Trinta por cento do tráfego transferido precisa subir à origem. Depois de somar essa parcela ao consumo anterior, sobram sete megabytes por segundo.",
      resposta: 7,
      unidade: "MB/s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular os bytes adicionais de falta","operacao":"multiplicacao","operandos":[90,0.3]},{"rotulo":"Somar carga atual e adicional","operacao":"soma","operandos":[46,{"etapa":1}]},{"rotulo":"Subtrair o uso da cota","operacao":"subtracao","operandos":[80,{"etapa":2}]}]
    },
    {
      id: "cache-cdn-q97", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-offload", grupo: "cache-cdn-taxa-reducao-de-tres-tamanhos", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Uma origem transmitiria 18 GB de clipes populares, 7 GB de episódios e 5 GB de itens únicos em uma hora. A CDN evita 15 GB nos clipes e 3 GB nos episódios. Qual percentual de bytes da origem foi economizado no total?",
      explicacao: "A economia observada soma 18 GB. O denominador inclui 30 GB de demanda original, inclusive os itens que não foram favorecidos.",
      resposta: 60,
      unidade: "%",
      tolerancia: 0,
      passos: [{"rotulo":"Somar clipes e episódios","operacao":"soma","operandos":[18,7]},{"rotulo":"Adicionar itens únicos","operacao":"soma","operandos":[{"etapa":1},5]},{"rotulo":"Somar bytes evitados","operacao":"soma","operandos":[15,3]},{"rotulo":"Dividir a economia pela demanda","operacao":"divisao","operandos":[{"etapa":3},{"etapa":2}]},{"rotulo":"Converter para percentual","operacao":"multiplicacao","operandos":[{"etapa":4},100]}]
    },
    {
      id: "cache-cdn-q98", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-memoria", grupo: "cache-cdn-capacidade-com-reserva-e-fragmentos", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um ponto da CDN tem 960 GB. A operação reserva 15% para trabalho temporário e guarda cada documentário em conjuntos de 6 GB. Qual é o número máximo de documentários completos na área restante?",
      explicacao: "A reserva ocupa 144 GB e restam 816 GB. Dividir pela capacidade consumida por documentário produz 136 conjuntos completos.",
      resposta: 136,
      unidade: "documentários",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a reserva","operacao":"multiplicacao","operandos":[960,0.15]},{"rotulo":"Determinar a área de dados","operacao":"subtracao","operandos":[960,{"etapa":1}]},{"rotulo":"Dividir por conjunto completo","operacao":"divisao","operandos":[{"etapa":2},6]}]
    },
    {
      id: "cache-cdn-q99", modulo: "cache-cdn", tipo: "curta", secao: "exemplos",
      tema: "cache-cdn-camadas", grupo: "cache-cdn-figurar-um-apoio-intermediario", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Filiais baixam a mesma edição de um instalador. Cada PoP ainda faria seu primeiro download da fonte, porém a empresa quer que as faltas regionais passem antes por uma única cópia intermediária compartilhada. Qual componente conceitual acrescentar?",
      explicacao: "O cache intermediário reúne faltas de vários pontos de presença. Quando um ponto não tem o instalador, essa camada pode responder antes da origem.",
      aceitas: ["cache intermediário","cache regional compartilhado","origin shield"]
    },
    {
      id: "cache-cdn-q100", modulo: "cache-cdn", tipo: "curta", secao: "aprofundamento",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-tornar-reenvio-inofensivo-em-write-behind", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Um cache com escrita posterior mantém um evento de avaliação em fila durável. Após confirmar na base, um processo pode cair antes de retirar o evento da fila. Qual propriedade do processamento impede que o reenvio produza duas avaliações?",
      explicacao: "Uma falha depois da gravação pode provocar nova tentativa com o mesmo evento. Um efeito idempotente conserva apenas uma avaliação para o identificador já aplicado.",
      aceitas: ["idempotência","processamento idempotente","escrita idempotente"]
    }
]);
