/* Cache e CDN, parte 05. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '05.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "cache-cdn-q101", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-age-em-resposta-de-borda", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Qual campo HTTP informa uma estimativa da idade de uma resposta recebida por meio de um cache compartilhado?",
      explicacao: "O cabeçalho Age é expresso em segundos. Ele ajuda a avaliar a idade da representação no caminho de cache.",
      alternativas: ["ETag","Vary","Location","Age"],
      porque: ["Esse campo identifica uma representação para validação.","Esse campo indica dimensões da seleção da representação.","Esse campo aponta para um endereço.","O campo expressa a idade estimada."],
      correta: 3
    },
    {
      id: "cache-cdn-q102", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-armazenamento", grupo: "cache-cdn-camada-em-memoria-de-um-processo", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Uma regra fixa é guardada em uma variável do serviço. Apenas o processo que atribuiu a variável pode lê-la de forma direta. Qual tipo de cache foi usado?",
      explicacao: "Esse armazenamento pertence ao processo da aplicação. Cada instância pode ter uma cópia independente.",
      alternativas: ["Cache de borda HTTP","Banco primário","Cache local no processo","Cache DNS"],
      porque: ["Esse tipo é compartilhado na infraestrutura de entrega.","Essa é a fonte persistente de dados do serviço.","A variável fica na memória privada de uma instância.","Esse tipo guarda respostas de resolução."],
      correta: 2
    },
    {
      id: "cache-cdn-q103", modulo: "cache-cdn", tipo: "multipla", secao: "exemplos",
      tema: "cache-cdn-camadas", grupo: "cache-cdn-metadados-de-um-documento-em-cache", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Um leitor abre o mesmo documento e a aplicação precisa consultar título e autor a cada abertura. O que o cache de metadados guarda nesse caso?",
      explicacao: "O título e o autor descrevem o arquivo. O corpo do documento pode ficar em um armazenamento diferente.",
      alternativas: ["O certificado TLS da origem","O título e o autor","O volume completo do leitor","A fila de uploads"],
      porque: ["O certificado pertence ao estabelecimento de conexão.","Esses campos descrevem o documento.","A memória do dispositivo não é o objeto solicitado.","A fila descreve trabalho em espera."],
      correta: 1
    },
    {
      id: "cache-cdn-q104", modulo: "cache-cdn", tipo: "multipla", secao: "pros",
      tema: "cache-cdn-latencia", grupo: "cache-cdn-proximidade-logica-em-um-portal", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Um ponto de entrega atende páginas estáticas a 12 ms da audiência, contra 90 ms até a origem. Em um acerto, qual trecho determina o tempo de ida e volta dessas duas opções?",
      explicacao: "O acerto dispensa visitar a origem para obter a página. O pedido e a resposta passam pelo trecho entre cliente e ponto de entrega.",
      alternativas: ["O trecho de 12 ms até o ponto de entrega","O trecho de 90 ms até a origem","A soma das duas rotas","A conexão interna do banco"],
      porque: ["O servidor próximo responde com a cópia.","Esse trecho seria necessário em um pedido direto.","O acerto não precisa percorrer as duas etapas.","A consulta não alcança o banco."],
      correta: 0
    },
    {
      id: "cache-cdn-q105", modulo: "cache-cdn", tipo: "multipla", secao: "caso",
      tema: "cache-cdn-chaves", grupo: "cache-cdn-representacao-compactada-e-padrao", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um servidor entrega páginas HTML com dois esquemas de compactação e declara Vary: Accept-Encoding. O proxy precisa reutilizar os corpos nas duas modalidades. Qual dimensão entra na escolha da variante?",
      explicacao: "A aceitação de codificação seleciona uma representação apropriada ao cliente. Ignorar essa dimensão pode entregar um corpo que o cliente não sabe interpretar.",
      alternativas: ["Data da primeira instalação do proxy","Número de acessos ao arquivo","Ordem de chegada de outros clientes","Codificações aceitas no pedido"],
      porque: ["A data não indica capacidade do cliente.","O volume não descreve as codificações disponíveis.","A seleção depende do pedido que está sendo atendido.","O campo participa da escolha conforme a regra Vary."],
      correta: 3
    },
    {
      id: "cache-cdn-q106", modulo: "cache-cdn", tipo: "multipla", secao: "situacao-ideal",
      tema: "cache-cdn-localidade", grupo: "cache-cdn-eleger-documentos-pelo-volume-regional", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "A borda carrega um acervo universitário de outro continente. Dois arquivos geram cem leituras na semana: A recebe quase todas na região Norte e B recebe uma leitura em cada região de uma rede com cem regiões. Qual tende a justificar cópia na região Norte?",
      explicacao: "O benefício depende da concentração de reutilizações no mesmo ponto. Na região Norte, A tem releitura muito maior do que B.",
      alternativas: ["Os dois igualmente pelo mesmo total global","Nenhum, porque o acervo está fora do continente","O arquivo A diante da concentração regional","O arquivo B diante da dispersão global"],
      porque: ["O ponto local observa perfis diferentes.","A distância pode reforçar a economia de uma cópia.","A cópia pode atender muitos clientes locais.","A contagem global esconde baixa reutilização na região Norte."],
      correta: 2
    },
    {
      id: "cache-cdn-q107", modulo: "cache-cdn", tipo: "multipla", secao: "contras",
      tema: "cache-cdn-memoria", grupo: "cache-cdn-espaco-dividido-por-isolamento", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Uma aplicação divide 1 GB de cache igualmente entre relatórios e buscas. Os relatórios usam 100 MB e as buscas despejam a 500 MB. Que observação explica por que as buscas não usam o espaço restante?",
      explicacao: "As duas partes têm cotas independentes. A capacidade ociosa dos relatórios fica fora do limite permitido à busca.",
      alternativas: ["O cache expira ao atingir 1 GB de tráfego","A busca esgotou sua própria cota","O TTL dos relatórios deve ser zero","A busca evita gravar objetos populares"],
      porque: ["A capacidade de armazenamento não mede volume da rede.","A divisão é independente do espaço ocioso da outra rota.","O uso dos relatórios ainda cabe na cota informada.","A informação disponível indica o limite de espaço, sem indicar sua admissão."],
      correta: 1
    },
    {
      id: "cache-cdn-q108", modulo: "cache-cdn", tipo: "varias", secao: "pros",
      tema: "cache-cdn-offload", grupo: "cache-cdn-cdn-do-boletim-meteorologico", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Uma CDN serve o mesmo mapa meteorológico estático a várias cidades. Que mudanças a proposta procura medir no primeiro mês?",
      explicacao: "O ponto próximo pode reduzir tempo de entrega nas leituras em cache. A origem pode transmitir menos dados se a borda reutilizar a cópia entre diferentes clientes.",
      alternativas: ["Cair o tempo medido no navegador para mapas em cache","Cair o volume de bytes enviados pela origem","Subir a frequência de atualização do modelo de previsão","Substituir a persistência do histórico de previsões"],
      porque: ["Esse indicador registra a expectativa de entrega próxima.","A cópia serve pedidos repetidos a partir da borda.","A CDN distribui os arquivos que foram produzidos.","A origem preserva os dados necessários à publicação."],
      corretas: [0,1]
    },
    {
      id: "cache-cdn-q109", modulo: "cache-cdn", tipo: "varias", secao: "trade-off",
      tema: "cache-cdn-admissao", grupo: "cache-cdn-colecao-com-expiracao-curta", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Uma aplicação calcula resumos caros que expiram a cada dez minutos. Antes de ampliar a memória do cache, quais informações ajudam a decidir se é melhor ajustar o padrão de acesso?",
      explicacao: "O benefício depende de o mesmo resumo ser visto durante sua validade. A taxa de criação de chaves e o custo de uma falta revelam se existe pressão real sobre o serviço.",
      alternativas: ["Tempo de cálculo do resumo em uma falta","Quantidade de interfaces do roteador da empresa","Nome dos arquivos do executável","Releituras dentro do prazo de cada chave"],
      porque: ["A medida dá escala ao ganho por acerto.","A quantidade de interfaces não caracteriza a carga do resumo.","O nome dos arquivos não mede reutilização.","O segundo uso é a oportunidade de economia."],
      corretas: [0,3]
    },
    {
      id: "cache-cdn-q110", modulo: "cache-cdn", tipo: "varias", secao: "casos",
      tema: "cache-cdn-cache-frio", grupo: "cache-cdn-manter-capacidade-com-arranque-parcial", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Uma troca de instâncias quebra a afinidade do cache local. Os relatórios podem atrasar, mas a busca rápida precisa continuar e a origem já está perto do limite. Quais medidas reduzem a transição de carga?",
      explicacao: "Trocar processos gradualmente preserva cópias quentes enquanto as novas instâncias ganham tráfego. A cota por classe protege capacidade para a busca mais importante.",
      alternativas: ["Verificar taxa de falta nas instâncias novas antes de avançar","Remover toda a frota no mesmo instante","Rodar lotes pequenos de substituição","Limitar concorrência de relatórios no preenchimento"],
      porque: ["A etapa seguinte depende do aquecimento observado.","O padrão reinicia igualmente todas as cópias locais.","As cópias antigas continuam servindo parte da demanda.","A origem mantém capacidade separada para a busca."],
      corretas: [0,2,3]
    },
    {
      id: "cache-cdn-q111", modulo: "cache-cdn", tipo: "varias", secao: "caso",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-cliente-invalida-header-controle-campanha", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "A campanha entrega um manual com versão HTTP e edições imutáveis no armazenamento. Quais medidas verificam se a transição realmente preserva navegadores com links antigos e mostra o novo conteúdo quando o índice muda?",
      explicacao: "As URLs antigas e novas possuem ciclos próprios. Validar ambas no mesmo teste revela erros de referência e de política de reutilização.",
      alternativas: ["Aumentar o TTL de todas as URLs antes de qualquer teste","Consultar a página que lista a edição e inspecionar a referência produzida","Baixar uma URL antiga e comparar com a edição imutável correspondente","Conferir se uma URL nova aponta para conteúdo já disponível"],
      porque: ["O ajuste pode prolongar uma configuração defeituosa.","A referência mostra qual corpo será pedido a seguir.","O teste verifica que leitores antigos ainda encontram o corpo correto.","A referência pública precisa ter destino funcional."],
      corretas: [1,2,3]
    },
    {
      id: "cache-cdn-q112", modulo: "cache-cdn", tipo: "varias", secao: "erros",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-efeito-rebalanceamento-em-cache-compartilhado", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Depois de dividir o cache, o volume médio de falta fica igual, mas a latência do banco piora na única janela em que os dados quentes são movidos. O que medir para identificar aumento breve que uma média diária não mostra?",
      explicacao: "Uma rajada curta pode deixar a média praticamente igual e ainda saturar o banco. Séries de granularidade menor, alinhadas ao movimento de chaves, tornam o efeito observável.",
      alternativas: ["Faltas por intervalo curto e por partição","Fila e latência no banco na janela de movimento","Somente o total mensal de consultas","Somente versões do navegador da audiência"],
      porque: ["A dimensão local mostra pressões escondidas pela média.","O alinhamento temporal relaciona o movimento à saturação.","O agregado dissolve uma rajada breve.","As versões não descrevem o rebalanceamento interno."],
      corretas: [0,1]
    },
    {
      id: "cache-cdn-q113", modulo: "cache-cdn", tipo: "vf", secao: "contras",
      tema: "cache-cdn-idade-do-dado", grupo: "cache-cdn-sonda-de-validade-por-idade-http", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "A resposta de um painel é marcada com Age de 5 segundos. Sem outra informação, esse campo comprova que o dado do painel foi atualizado na fonte há 5 segundos.",
      explicacao: "Age descreve a geração ou validação da resposta HTTP ao longo do caminho de cache. O dado representado pode ser mais antigo, conforme a origem o produziu.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["O campo não informa quando o dado de negócio mudou.","A idade do dado exige seu próprio relógio ou versão."]
    },
    {
      id: "cache-cdn-q114", modulo: "cache-cdn", tipo: "ordenar", secao: "caso",
      tema: "cache-cdn-cache-frio", grupo: "cache-cdn-instaladores-com-limite-no-lancamento", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Uma escola anuncia pelo portal um instalador novo. O arquivo só pode sair a público após conferência de integridade. A operação precisa deixar um conjunto de PoPs pronto antes de anunciar e conservar a origem dentro de cota. Ordene a preparação.",
      explicacao: "O objeto precisa existir e ser conferido antes do pré-posicionamento. O anúncio vem após a preparação do caminho de entrega planejado.",
      itens: ["Publicar o arquivo de instalação num endereço de versão","Verificar o arquivo pelo checksum esperado","Preencher de forma limitada os PoPs selecionados","Tornar o link visível no portal"],
      porque: ["O ativo fica disponível para conferência e entrega.","A validação confirma que a edição em preparo é a correta.","As cópias são montadas dentro da cota disponível.","O tráfego aberto começa após a preparação."]
    },
    {
      id: "cache-cdn-q115", modulo: "cache-cdn", tipo: "ordenar", secao: "aprofundamento",
      tema: "cache-cdn-despejo", grupo: "cache-cdn-comparar-politicas-no-mesmo-traco", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Uma equipe tem um traço fixo de acessos e quer comparar duas políticas com espaço e admissão iguais. As duas precisam começar vazias e as fases quentes precisam ser analisadas separadamente. Ordene o teste.",
      explicacao: "A reexecução do mesmo traço controla a carga. A separação entre aquecimento e regime estável impede que misturas de fase distorçam a comparação.",
      itens: ["Configurar duas instâncias vazias de mesma capacidade e admissão","Reproduzir o mesmo traço nas duas instâncias","Separar as métricas por fase de aquecimento e de regime","Comparar desperdício, acertos e volume de faltas em cada fase"],
      porque: ["A configuração deixa a política de despejo como variável principal.","As políticas são expostas aos mesmos eventos.","A separação usa os eventos que acabaram de ocorrer.","As medidas mostram quais trocas favorecem cada política."]
    },
    {
      id: "cache-cdn-q116", modulo: "cache-cdn", tipo: "associar", secao: "casos",
      tema: "cache-cdn-camadas", grupo: "cache-cdn-falhas-telemetria-de-um-colegio", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Associe cada efeito na entrega escolar à camada a investigar primeiro. O arquivo na origem tem checksum confirmado após a publicação.",
      explicacao: "A telemetria por camada localiza onde a representação se perde ou muda. A conferência da origem permite concentrar a análise no resto do caminho.",
      pares: [{"de":"O cliente carrega a edição antiga mesmo em modo desconectado","para":"Cache local do navegador"},{"de":"Só um ponto de entrega devolve a edição anterior","para":"Cache daquele ponto de presença"},{"de":"O corpo está certo, porém o portal gera a referência errada","para":"Camada de publicação das referências"}],
      distratores: ["Camada de escrita do banco fiscal"],
      porque: ["A cópia é usada mesmo sem rede.","O sintoma acompanha a localização da borda.","A escolha do endereço ocorre antes do download."]
    },
    {
      id: "cache-cdn-q117", modulo: "cache-cdn", tipo: "associar", secao: "trade-off",
      tema: "cache-cdn-latencia", grupo: "cache-cdn-atrelar-cdn-a-resultados-de-mosaico", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Associe cada objetivo de um serviço de mapas à medida que pode verificar o efeito da CDN. Uma das metas existe para proteger a origem no horário de pico.",
      explicacao: "Um teste deve usar métricas ligadas ao objetivo de negócio. O ganho para o cliente e a folga no servidor precisam de observações diferentes.",
      pares: [{"de":"Exibir o primeiro mosaico mais cedo","para":"Tempo do navegador até o primeiro mosaico visível"},{"de":"Manter a linha da origem abaixo do teto","para":"Pico de bytes por segundo enviados pela origem"},{"de":"Preservar desempenho nos bairros mais distantes","para":"Percentis da latência agrupados por rede local"}],
      distratores: ["Total de ícones no aplicativo"],
      porque: ["Essa medida termina no instante percebido pelo usuário.","O indicador mede a capacidade protegida.","A dimensão regional impede que o total esconda esses bairros."]
    },
    {
      id: "cache-cdn-q118", modulo: "cache-cdn", tipo: "associar", secao: "aprofundamento",
      tema: "cache-cdn-chaves", grupo: "cache-cdn-chaves-para-agentes-e-versoes", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Bitly — cache de redirecionamentos em escala"},
      enunciado: "Uma plataforma oferece links públicos fixos, redirecionamentos que dependem da edição selecionada e páginas de preferências pessoais. Associe cada rota ao controle necessário.",
      explicacao: "O que muda a representação precisa fazer parte da seleção da variante. Conteúdo pessoal requer uma regra que impeça compartilhamento indiscriminado.",
      pares: [{"de":"Destino público fixo pelo código curto","para":"Chave baseada no código"},{"de":"Destino público que muda conforme o idioma efetivamente solicitado","para":"Chave por código e idioma"},{"de":"Página que contém preferência de conta","para":"Cache privado ou bypass da borda"}],
      distratores: ["Usar o IP como prazo de validade"],
      porque: ["O código basta para identificar a representação pública.","A escolha de variante precisa distinguir idiomas.","As preferências não devem ir para uma cópia compartilhada."]
    },
    {
      id: "cache-cdn-q119", modulo: "cache-cdn", tipo: "lacunas", secao: "contras",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-fila-de-origem-e-ram-cache", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Complete a investigação de um serviço em que o volume de faltas sobe imediatamente depois que objetos entram e saem depressa, mesmo longe da expiração.",
      explicacao: "Despejos sob pressão podem elevar faltas antes da validade acabar. A atividade no backend mostra se essas faltas de fato viraram mais trabalho.",
      texto: "Compare a série de {1} com a de {2} em intervalos curtos.",
      respostas: ["despejos por capacidade","consultas na origem"],
      banco: ["despejos por capacidade","consultas na origem","respostas do DNS","arquivos publicados"],
      porque: ["A remoção antes do prazo precisa ser medida como despejo.","A segunda série quantifica o efeito no backend."]
    },
    {
      id: "cache-cdn-q120", modulo: "cache-cdn", tipo: "lacunas", secao: "trade-off",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-uso-da-copia-apos-prazo-em-falha", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Complete uma escolha para uma agenda cultural. A regra autoriza cinco segundos extras durante revalidação de fundo e veta manter a cópia além do teto absoluto.",
      explicacao: "Revalidação em segundo plano combina disponibilidade breve com atualização. O prazo absoluto ainda precisa impedir reutilização após a janela aprovada.",
      texto: "Sirva a cópia durante a {1} de revalidação. Ao atingir o {2}, espere confirmação ou use a falha prevista no contrato.",
      respostas: ["janela de tolerância","limite absoluto de frescor"],
      banco: ["janela de tolerância","limite absoluto de frescor","janela de upload","limite de cardinalidade"],
      porque: ["A tolerância governa a extensão da cópia anterior.","O teto final impede idade acima do contrato."]
    },
    {
      id: "cache-cdn-q121", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-carga-origem", grupo: "cache-cdn-cercar-consulta-cara-com-preenchimento", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Uma busca atende 780 req/s, com 80% de acertos. Trinta das faltas por segundo compartilham um único resultado e são atendidas com um preenchimento. Quantas consultas por segundo a origem atende, considerando que as demais faltas são independentes?",
      explicacao: "Antes de unir pedidos, chegam 156 faltas por segundo. Vinte e nove consultas são evitadas quando trinta pedidos aguardam um único preenchimento.",
      resposta: 127,
      unidade: "consultas/s",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular faltas por segundo","operacao":"multiplicacao","operandos":[780,0.2]},{"rotulo":"Descontar faltas do grupo","operacao":"subtracao","operandos":[{"etapa":1},30]},{"rotulo":"Somar o preenchimento único","operacao":"soma","operandos":[{"etapa":2},1]}]
    },
    {
      id: "cache-cdn-q122", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-memoria", grupo: "cache-cdn-espaco-em-dois-pontos-de-entrega", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Dois PoPs reservam 75 GB cada para uma estreia que requer 120 GB em segmentos. A política conserva exatamente 50% dos bytes da estreia nos dois lugares. Quantos GB faltam no total para guardar todo o conjunto conforme a política?",
      explicacao: "A primeira cópia completa ocupa 120 GB e a sobreposição repete 60 GB. Os dois pontos juntos só oferecem 150 GB, uma falta de 30 GB.",
      resposta: 30,
      unidade: "GB",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular bytes repetidos","operacao":"multiplicacao","operandos":[120,0.5]},{"rotulo":"Determinar espaço total necessário","operacao":"soma","operandos":[120,{"etapa":1}]},{"rotulo":"Somar capacidade dos dois PoPs","operacao":"multiplicacao","operandos":[75,2]},{"rotulo":"Subtrair a capacidade","operacao":"subtracao","operandos":[{"etapa":2},{"etapa":3}]}]
    },
    {
      id: "cache-cdn-q123", modulo: "cache-cdn", tipo: "curta", secao: "aprofundamento",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-navegador-pergunta-se-a-edicao-permanece", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Um navegador tem o corpo da edição v3 e o respectivo ETag. Ele quer confirmar o corpo sem fazer transferência completa quando a edição permanecer igual. Qual cabeçalho do pedido leva aquele validador?",
      explicacao: "If-None-Match permite ao servidor comparar o ETag guardado com a representação vigente. Quando a condição falha num GET porque o corpo é o mesmo, o servidor pode confirmar com 304.",
      aceitas: ["If-None-Match"]
    },
    {
      id: "cache-cdn-q124", modulo: "cache-cdn", tipo: "curta", secao: "casos",
      tema: "cache-cdn-hot-key", grupo: "cache-cdn-cache-do-metadado-no-processo", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Uma única consulta de metadados de um festival alcança dezenas de processos de aplicação. Todos pedem a mesma chave para um nó remoto que satura. A idade máxima aceita é curta. Qual camada adicional evita que cada consulta repita a ida ao mesmo nó?",
      explicacao: "Cada processo pode atender muitas leituras em sua cópia pequena e temporária. Uma política de prazo compatível com a idade máxima preserva o limite de uso.",
      aceitas: ["cache local no processo","cache em processo","in-process cache"]
    },
    {
      id: "cache-cdn-q125", modulo: "cache-cdn", tipo: "curta", secao: "erros",
      tema: "cache-cdn-chaves", grupo: "cache-cdn-separar-campanhas-que-mudam-rotas", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Bitly — cache de redirecionamentos em escala"},
      enunciado: "Dois portais de parceiros usam o mesmo código curto com destinos distintos, mas o cache compartilhado devolve o mesmo destino para ambos. Que dimensão deve distinguir as entradas, além do código?",
      explicacao: "O mesmo código não tem significado global nesse sistema. O domínio parceiro faz parte da identidade do redirecionamento e precisa separar os valores.",
      aceitas: ["domínio do parceiro","domínio","host","hostname"]
    }
]);
