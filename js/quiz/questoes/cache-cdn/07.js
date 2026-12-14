/* Cache e CDN, parte 07. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '07.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "cache-cdn-q151", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-negativo", grupo: "cache-cdn-guardar-ausencia-em-um-index", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Bitly — cache de redirecionamentos em escala"},
      enunciado: "Um encurtador guarda por alguns segundos a informação de que um código não existe. Que tipo de cache foi usado para essa informação?",
      explicacao: "A aplicação armazena o resultado de ausência. Assim as repetições de uma consulta que já falhou não precisam chegar imediatamente ao armazenamento.",
      alternativas: ["Cache de arquivos estáticos","Cache negativo","Cache de escrita posterior","Cache de sessão"],
      porque: ["O conteúdo representa um resultado da busca.","A entrada representa ausência confirmada.","A ausência não foi armazenada para persistência no futuro.","A entrada não descreve um login."],
      correta: 1
    },
    {
      id: "cache-cdn-q152", modulo: "cache-cdn", tipo: "multipla", secao: "pros",
      tema: "cache-cdn-carga-origem", grupo: "cache-cdn-reduzir-processamento-de-galerias", dificuldade: "facil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "A origem decodifica a mesma foto sempre que gera uma miniatura. O que cachear para economizar diretamente esse processamento?",
      explicacao: "A miniatura é o resultado do trabalho de decodificar e renderizar. Armazenar esse resultado evita repetir o cálculo enquanto ele puder ser usado.",
      alternativas: ["O corpo da miniatura gerada","Uma cópia do contador de filas","Um carimbo do início do pedido","A lista de servidores de DNS"],
      porque: ["Ele permite atender sem refazer o cálculo.","O contador não contém a imagem.","A métrica não substitui a imagem.","A descoberta da rede não substitui processamento."],
      correta: 0
    },
    {
      id: "cache-cdn-q153", modulo: "cache-cdn", tipo: "multipla", secao: "exemplos",
      tema: "cache-cdn-roteamento-de-borda", grupo: "cache-cdn-resolvedor-na-entrada-cdn", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Uma CDN atribui um servidor regional quando o navegador resolve o nome público. Qual componente participa dessa fase de descoberta antes do pedido HTTP?",
      explicacao: "A resolução DNS produz um endereço ou encaminha a pesquisa para outro nome. Essa etapa pode participar da escolha da região que vai atender.",
      alternativas: ["Despejo LRU","Escrita posterior","Validador ETag","DNS"],
      porque: ["O despejo escolhe qual objeto fica na memória.","A estratégia controla quando dados são persistidos.","O validador participa da troca HTTP após identificar o servidor.","A pesquisa por nome ocorre antes de falar com o destino HTTP."],
      correta: 3
    },
    {
      id: "cache-cdn-q154", modulo: "cache-cdn", tipo: "multipla", secao: "situacao-ideal",
      tema: "cache-cdn-topologia-cdn", grupo: "cache-cdn-regiao-sem-demandas-repetidas", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Um inventário público tem apenas doze downloads anuais em um continente remoto, de doze arquivos distintos. Implantar um PoP dedicado exige custos fixos. Qual aspecto pesa mais contra essa escolha?",
      explicacao: "A implantação local exige capacidade fixa e operação. Como não há segunda leitura da mesma chave na região, o volume atual oferece pouca reutilização.",
      alternativas: ["A distância da origem","O conjunto de arquivos ter nomes diferentes","Ausência de releituras dos arquivos naquela região","A presença de um endereço público"],
      porque: ["Esse aspecto favorece proximidade, mas não cria repetição.","O fator econômico é a ausência de repetição, independentemente dos nomes.","Poucas faltas podem se transformar em acertos.","O endereço pode servir tanto entrega direta como borda."],
      correta: 2
    },
    {
      id: "cache-cdn-q155", modulo: "cache-cdn", tipo: "multipla", secao: "contras",
      tema: "cache-cdn-validade", grupo: "cache-cdn-medir-tempo-longo-apos-editar-rss", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um feed público muda quatro vezes por minuto. O cache do agregador entrega por dez minutos sem revalidar, mesmo após alteração. Qual modificação reduz o atraso possível, mantendo reutilização parcial?",
      explicacao: "Um prazo mais curto força verificação ou renovação mais cedo. Como ainda existe uma janela de uso, a origem pode continuar poupando parte das consultas.",
      alternativas: ["Duplicar a cópia sem alterar o prazo","Reduzir a validade efetiva da cópia","Aumentar a memória do agregador","Trocar o armazenamento de imagens"],
      porque: ["As cópias podem envelhecer no mesmo ritmo.","A janela mais curta limita quanto tempo a edição anterior permanece elegível.","Todas as cópias poderiam permanecer desatualizadas pelo mesmo prazo.","A mudança não altera a validade do feed."],
      correta: 1
    },
    {
      id: "cache-cdn-q156", modulo: "cache-cdn", tipo: "multipla", secao: "caso",
      tema: "cache-cdn-chaves", grupo: "cache-cdn-renomear-fontes-sem-copiar-requisicao", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um site reorganiza arquivos de fontes. Dois atalhos apontam para os mesmos bytes imutáveis, e a CDN usa somente o endereço como chave. O que impede duplicar o objeto em cache daqui em diante?",
      explicacao: "A configuração atual trata cada caminho como objeto independente. Adotar uma referência única para as duas páginas permite compartilhar a cópia.",
      alternativas: ["Publicar em ambas as páginas uma URL canônica da fonte","Dar TTL diferente a cada atalho","Escolher aleatoriamente um atalho por dispositivo","Preencher a mesma fonte em ambas as chaves"],
      porque: ["Os pedidos convergem para a mesma chave prevista.","Os dois endereços ainda criam chaves distintas.","A população segue usando duas chaves.","Isso consome espaço duas vezes."],
      correta: 0
    },
    {
      id: "cache-cdn-q157", modulo: "cache-cdn", tipo: "multipla", secao: "erros",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-classificar-respostas-miss-sem-body", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "O painel compara chamadas a um cache de objetos e acompanha somente bytes de resposta. Uma classe de pedidos origina respostas sem corpo. Qual medição adicional quantifica o número de faltas dessa classe?",
      explicacao: "Faltas sem corpo podem gerar trabalho mesmo sem transmitir bytes úteis. Contadores de resultado por classe registram esse volume.",
      alternativas: ["Tamanho médio do corpo em MB","Capacidade alocada por arquivo","Latência do catálogo de imagens","Contagem de faltas por tipo de pedido"],
      porque: ["Um corpo vazio não aparece como transferência útil.","O espaço mede objetos retidos, não consultas.","A rota indicada pertence a outro fluxo.","O contador mede eventos independentemente do corpo."],
      correta: 3
    },
    {
      id: "cache-cdn-q158", modulo: "cache-cdn", tipo: "varias", secao: "casos",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-condicao-do-manifesto-e-corpo-necessario", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Uma plataforma transmite aulas usando manifestos que podem mudar e segmentos imutáveis. Alguns players já têm um manifesto anterior, mas outros nunca abriram a aula. Quais regras atendem a ambos os grupos sem reenviar manifestos prontos quando a versão permaneceu igual?",
      explicacao: "Jogadores com cópia podem confirmar sua versão, enquanto leitores novos precisam de corpo. O endereço versionado dos segmentos sustenta o reaproveitamento mesmo quando a listagem evolui.",
      alternativas: ["Manter endereços imutáveis para segmentos prontos","Responder somente com 304 para todo player","Aceitar consulta condicional de players com validador","Enviar o corpo do manifesto a quem não tem uma cópia atual"],
      porque: ["A identidade do segmento independe da renovação do manifesto.","Jogadores novos teriam confirmação sem o corpo necessário.","O mecanismo permite confirmar sem corpo repetido.","O player precisa dos apontamentos para iniciar."],
      corretas: [0,2,3]
    },
    {
      id: "cache-cdn-q159", modulo: "cache-cdn", tipo: "varias", secao: "situacao-ideal",
      tema: "cache-cdn-admissao", grupo: "cache-cdn-conservar-cache-para-curadorias-populares", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Um museu faz auditoria com leitura única de todo o acervo e recebe curadorias públicas repetidas ao mesmo tempo. O conjunto da auditoria é maior que o cache. Quais mudanças preservam a latência da curadoria sem bloquear a auditoria?",
      explicacao: "Separar a admissão da auditoria impede que chaves descartáveis ocupem cache. Um limite na origem protege a busca pública enquanto o lote segue com menor concorrência.",
      alternativas: ["Incluir todas as chaves da auditoria na admissão permanente","Ignorar no cache principal os objetos que só a auditoria lê","Limitar concorrência da auditoria na origem","Acompanhar despejos e latência pública durante a auditoria"],
      porque: ["O conjunto supera a capacidade de retenção.","As curadorias retêm o espaço que consegue gerar reutilização.","A leitura em lote deixa capacidade para o fluxo público.","A medida verifica que o isolamento atingiu o objetivo."],
      corretas: [1,2,3]
    },
    {
      id: "cache-cdn-q160", modulo: "cache-cdn", tipo: "varias", secao: "trade-off",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-retentar-remocao-de-copia-em-pagamento", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um portal exige que o estado de pagamento seja verificado na fonte, mas permite que o texto promocional associado atrase até um minuto. O processo de invalidação pode falhar temporariamente após o commit. Quais proteções cabem?",
      explicacao: "A decisão de pagamento exige leitura independente da cópia de marketing. Persistir a intenção de invalidar e limitar a validade do texto cobre atraso de comunicação.",
      alternativas: ["Retirar da decisão de pagamento qualquer cache que não garanta leitura atual","Persistir um evento de invalidação com o commit","Limitar o texto promocional à idade contratada","Confirmar pagamento usando o texto publicado mais recentemente"],
      porque: ["A regra de negócio opera sobre o estado confirmado.","O serviço pode retomar o envio mesmo depois de cair.","Um evento atrasado não autoriza uso indefinido.","A descrição promocional não comprova estado de pagamento."],
      corretas: [0,1,2]
    },
    {
      id: "cache-cdn-q161", modulo: "cache-cdn", tipo: "varias", secao: "caso",
      tema: "cache-cdn-negativo", grupo: "cache-cdn-esconder-ausencia-temporaria-de-autorizacao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Uma plataforma de arquivos responde ausência pública para documentos inéditos e nega acesso a arquivos pessoais existentes. Quer guardar a ausência pública por pouco tempo e manter criação visível logo depois da gravação. Quais medidas protegem esses contratos?",
      explicacao: "A ausência pública e a decisão pessoal de acesso possuem escopos diferentes. Expiração limitada e invalidação durante criação reduzem a persistência de um resultado negativo antigo.",
      alternativas: ["Limitar o prazo do cache negativo da ausência confirmada","Remover a ausência quando o documento público é criado","Armazenar toda negativa em uma chave pública por documento","Distinguir ausência pública da decisão dependente de credenciais"],
      porque: ["O erro antigo não continua após a janela definida.","A criação torna a antiga conclusão inválida.","A chave misturaria ausência com a permissão de um usuário.","A negativa de um usuário não deve valer para os demais."],
      corretas: [0,1,3]
    },
    {
      id: "cache-cdn-q162", modulo: "cache-cdn", tipo: "varias", secao: "contras",
      tema: "cache-cdn-capacidade", grupo: "cache-cdn-manter-dois-cohortes-com-borda-fria", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Um PoP recebe excesso de tráfego em um festival e a região vizinha está fria. A origem está protegida por uma cota fixa. Quais medidas permitem deslocar parte da demanda e detectar se a solução está funcionando?",
      explicacao: "Deslocar demandas gradualmente reduz a onda de faltas no destino frio. O volume de origem e os tempos do grupo deslocado verificam se a proteção e a experiência foram conservadas.",
      alternativas: ["Preparar primeiro os itens de alta demanda dentro da capacidade","Aumentar tráfego desviado até saturar a origem e só depois medir","Enviar um grupo pequeno ao PoP novo antes da transferência ampla","Medir separadamente faltas novas e volume na origem"],
      porque: ["O preenchimento antecede a maior parte dos acessos.","Ultrapassar a cota já rompe a restrição.","A primeira etapa reduz o risco de um preenchimento generalizado.","Esses valores mostram se o desvio está gastando a cota."],
      corretas: [0,2,3]
    },
    {
      id: "cache-cdn-q163", modulo: "cache-cdn", tipo: "vf", secao: "aprofundamento",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-distincao-no-cache-no-store", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Uma resposta com Cache-Control: no-cache pode ser armazenada por um cache HTTP que cumpre o protocolo, desde que esse cache a revalide antes de reutilizá-la conforme a diretiva.",
      explicacao: "No-cache exige validação antes da reutilização. A diretiva no-store é a que instrui o cache a não guardar o conteúdo.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 0,
      porque: ["A regra preserva a possibilidade de guardar uma cópia que precisa ser confirmada.","Interpretar no-cache como proibição total de guarda confunde duas diretivas."]
    },
    {
      id: "cache-cdn-q164", modulo: "cache-cdn", tipo: "ordenar", secao: "caso",
      tema: "cache-cdn-invalidacao", grupo: "cache-cdn-atualizar-os-banners-da-rua", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Uma prefeitura publica um banner cujo caminho é referenciado por cartazes digitais. A substituição precisa ocorrer no mesmo endereço. A equipe exige que a versão vigente esteja na origem antes da purga. Ordene a mudança.",
      explicacao: "Purgar antes de trocar pode repovoar a borda com a edição anterior. O teste por ponto de presença confirma o resultado depois da troca.",
      itens: ["Trocar a versão do banner na origem","Conferir a edição diretamente na origem","Invalidar as variantes nos pontos de entrega","Testar a edição devolvida nos PoPs observados"],
      porque: ["A origem passa a devolver a edição correta.","O teste evita purgar com o destino ainda antigo.","Faltas passam a consultar a nova edição.","A checagem confirma propagação após a operação."]
    },
    {
      id: "cache-cdn-q165", modulo: "cache-cdn", tipo: "ordenar", secao: "caso",
      tema: "cache-cdn-capacidade", grupo: "cache-cdn-selecionar-sobras-por-janela-predita", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Uma plataforma precisa carregar previamente um conjunto de vídeos. O lote deve caber na capacidade de cada PoP e no orçamento de origem restante. A abertura ao público depende de conferir as cópias. Ordene o planejamento.",
      explicacao: "Medir capacidade permite definir um lote compatível. Confirmar o preenchimento antes de anunciar evita oferecer uma rota fria como caminho preparado.",
      itens: ["Levantar espaço disponível e cota residual da origem","Selecionar um lote que caiba nos limites encontrados","Transferir e verificar as cópias do lote","Abrir o acesso previsto ao público"],
      porque: ["Medir os dois limites fornece parâmetros de planejamento.","A seleção usa as margens recém-estimadas.","A verificação prova que a preparação realmente aconteceu.","O anúncio utiliza o conjunto que já foi conferido."]
    },
    {
      id: "cache-cdn-q166", modulo: "cache-cdn", tipo: "associar", secao: "trade-off",
      tema: "cache-cdn-memoria", grupo: "cache-cdn-usar-gates-de-cada-objeto-em-cache", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Associe cada classe de objeto à decisão de capacidade. O pool pequeno é reservado para dados muito reutilizados e o disco temporário da borda tem outra cota.",
      explicacao: "Decisões de memória devem refletir tamanho e frequência. Colocar todos os objetos no mesmo pool muda o custo dos despejos.",
      pares: [{"de":"Contadores pequenos atualizados e lidos continuamente","para":"Pool quente em memória"},{"de":"Instaladores grandes repetidos em muitas escolas","para":"Área de disco do ponto de entrega"},{"de":"Exportações únicas que só um solicitante abre","para":"Entrega direta sem reserva no cache comum"}],
      distratores: ["Duplicar todo o catálogo em cada processo"],
      porque: ["O alto número de operações aproveita a proximidade do processo.","Cópias grandes podem reaproveitar capacidade fora do pool pequeno.","A falta de releitura reduz o benefício de ocupar o pool."]
    },
    {
      id: "cache-cdn-q167", modulo: "cache-cdn", tipo: "associar", secao: "erros",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-interpretar-queda-despesas-varias-cdn", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Associe cada resultado depois de alterar a CDN ao indicador que o verifica. A fatura distingue trânsito de origem, borda e operações do banco.",
      explicacao: "Cada componente tem custo e caminho próprios. Medir apenas o total ajuda no orçamento, mas não revela qual alteração produziu o efeito.",
      pares: [{"de":"Banda poupada na origem","para":"Bytes de saída da origem por janela"},{"de":"Melhor experiência em aparelhos do interior","para":"Percentil de início de download medido nesses aparelhos"},{"de":"Custo extra do novo PoP","para":"Gasto fixo de capacidade e gasto variável por entrega daquele nó"}],
      distratores: ["Contagem de tabelas na base de dados"],
      porque: ["O volume registra transferências evitadas na fonte.","A medição regional capta o resultado do usuário.","As duas parcelas aparecem na fatura da borda."]
    },
    {
      id: "cache-cdn-q168", modulo: "cache-cdn", tipo: "associar", secao: "aprofundamento",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-status-de-etapas-de-leitura", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Associe cada situação de um acervo HTTP ao comportamento esperado. O cliente já sabe se possui uma cópia e se a conexão interrompeu uma edição identificada.",
      explicacao: "A escolha precisa considerar o corpo existente no cliente. Validar uma cópia é distinto de transferir toda a edição ou apenas o intervalo que falta.",
      pares: [{"de":"Cópia completa foi validada e segue atual","para":"Reutilizar o corpo após 304"},{"de":"Cópia está incompleta e a edição foi confirmada com suporte a Range","para":"Transferir o intervalo que falta"},{"de":"Nenhum corpo existe no cliente","para":"Transferir a representação inteira"}],
      distratores: ["Guardar só a data do DNS"],
      porque: ["O cliente já tem a edição aprovada.","A mesma edição pode ser completada por partes.","Um identificador sozinho não permite abrir o documento."]
    },
    {
      id: "cache-cdn-q169", modulo: "cache-cdn", tipo: "lacunas", secao: "contras",
      tema: "cache-cdn-diagnostico", grupo: "cache-cdn-origem-livre-mas-borda-piora", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Complete a análise de uma cidade que relata downloads lentos mesmo com acertos. A origem está livre e a troca recente mudou a rede de entrega.",
      explicacao: "Sucesso no cache informa que a cópia existe na borda. A demora ainda pode estar no enlace que atende a cidade.",
      texto: "Separe a {1} do conteúdo do {2}. A origem tem folga e a cópia está disponível.",
      respostas: ["taxa de acertos","tempo entre cliente e borda"],
      banco: ["taxa de acertos","tempo entre cliente e borda","frequência de escrita","custo por tabela"],
      porque: ["O primeiro indicador confirma disponibilidade da cópia na camada.","A segunda medição verifica a qualidade do caminho que entrega a cópia."]
    },
    {
      id: "cache-cdn-q170", modulo: "cache-cdn", tipo: "lacunas", secao: "pratique",
      tema: "cache-cdn-capacidade", grupo: "cache-cdn-chave-popular-fragmentada-em-processos", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Complete o teste de mudança da camada local. O cache remoto ainda atende cada processo que começa frio. O objetivo é reduzir o pico no nó com a chave popular sem servir uma edição antiga demais.",
      explicacao: "A cópia local reduz o número de viagens repetidas ao cache remoto. A idade aceitável precisa limitar quando o processo pode continuar reutilizando o objeto.",
      texto: "Registre a {1} no nó remoto durante a abertura. Controle a validade local com a {2} prevista para o dado.",
      respostas: ["taxa de leituras da chave popular","idade máxima permitida"],
      banco: ["taxa de leituras da chave popular","idade máxima permitida","tamanho do endereço IP","hora de envio da primeira foto"],
      porque: ["A concentração por chave mostra se houve alívio no nó relevante.","O teto de idade preserva a garantia mesmo com uma segunda cópia."]
    },
    {
      id: "cache-cdn-q171", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-memoria", grupo: "cache-cdn-equilibrar-capacidade-com-sobrecusto-por-item", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um cache reserva 20% de 250 MB decimais para buffers. Cada item guardado consome 440 kB em valores e 60 kB em índices. Quantos itens cabem na memória restante?",
      explicacao: "A reserva deixa 200 MB para as entradas. A soma de valor e índice ocupa 500 kB por item, permitindo armazenar quatrocentos.",
      resposta: 400,
      unidade: "itens",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a memória reservada","operacao":"multiplicacao","operandos":[250,0.2]},{"rotulo":"Subtrair a reserva da capacidade","operacao":"subtracao","operandos":[250,{"etapa":1}]},{"rotulo":"Converter os MB restantes para kB","operacao":"multiplicacao","operandos":[{"etapa":2},1000]},{"rotulo":"Somar o consumo por item","operacao":"soma","operandos":[440,60]},{"rotulo":"Dividir área de dados pelo consumo","operacao":"divisao","operandos":[{"etapa":3},{"etapa":4}]}]
    },
    {
      id: "cache-cdn-q172", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-latencia", grupo: "cache-cdn-comparar-distribuicao-quente-e-fria", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Um player mede 10 ms para acertos locais e 110 ms quando percorre a origem. O PoP A tem 84% de acertos entre suas leituras. Qual latência média resulta para pedidos desse PoP, assumindo apenas os dois caminhos e os tempos constantes?",
      explicacao: "O produto da latência de acerto pela participação dos acertos dá 8,4 ms. A participação de 16% no caminho frio contribui com 17,6 ms, somando 26 ms.",
      resposta: 26,
      unidade: "ms",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a contribuição dos acertos","operacao":"multiplicacao","operandos":[10,0.84]},{"rotulo":"Calcular a contribuição das faltas","operacao":"multiplicacao","operandos":[110,0.16]},{"rotulo":"Somar tempos ponderados","operacao":"soma","operandos":[{"etapa":1},{"etapa":2}]}]
    },
    {
      id: "cache-cdn-q173", modulo: "cache-cdn", tipo: "curta", secao: "aprofundamento",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-idade-do-dado-ao-avaliar-teste", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Uma rede devolve em poucos milissegundos uma lista com carimbo de geração de 40 segundos atrás. Qual métrica do conteúdo deve acompanhar a latência de entrega para verificar um limite de 30 segundos desde a publicação?",
      explicacao: "O dado pode sair rápido e ainda estar defasado. Comparar a publicação ou geração da informação com o momento de uso mede a idade relevante.",
      aceitas: ["idade do dado","idade do conteúdo","defasagem do dado"]
    },
    {
      id: "cache-cdn-q174", modulo: "cache-cdn", tipo: "curta", secao: "situacao-ideal",
      tema: "cache-cdn-despejo", grupo: "cache-cdn-isolar-varredura-portaria", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Uma varredura administrativa lê um lote só uma vez. A política atual guarda toda primeira leitura e expulsa páginas da portaria lidas todo dia. Qual classe de decisão precisa mudar para barrar o lote antes que ele ocupe memória?",
      explicacao: "O problema começa quando leituras únicas entram no conjunto retido. Selecionar quais entradas merecem ser guardadas permite preservar as páginas de uso recorrente.",
      aceitas: ["política de admissão","admissão de cache"]
    },
    {
      id: "cache-cdn-q175", modulo: "cache-cdn", tipo: "curta", secao: "erros",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-coletar-inconsistencia-entre-copias-locais", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Após uma alteração no catálogo, cada processo guarda o preço em memória e alguns continuam exibindo a edição anterior. As cópias não compartilham estado e o prazo atual é longo. Qual etapa operacional precisa alcançar todas as instâncias para encerrar a divergência sem esperar o prazo?",
      explicacao: "Uma alteração posterior na origem não apaga automaticamente as cópias de cada processo. Distribuir a invalidação atualiza a elegibilidade dessas representações em todas as instâncias.",
      aceitas: ["propagação da invalidação","invalidação distribuída","difusão da invalidação"]
    }
]);
