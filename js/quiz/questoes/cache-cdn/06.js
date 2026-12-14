/* Cache e CDN, parte 06. Cenários autorais. */
(function (root, lista) {
  if (typeof module === 'object' && module.exports) { module.exports = lista; }
  else { root.SD.quiz.carregar.registrarParte('cache-cdn', '06.js', lista); }
})(typeof self !== 'undefined' ? self : this, [
    {
      id: "cache-cdn-q126", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-retorno-da-copia-em-cache-aside", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Uma aplicação busca um cadastro que já está disponível no cache-aside. De onde vem o resultado dessa leitura?",
      explicacao: "Um acerto pode ser atendido diretamente pela cópia do cache. A consulta ao banco só é necessária quando o fluxo não encontra uma entrada utilizável.",
      alternativas: ["Do DNS do cliente","Do arquivo da imagem de contêiner","Da cópia mantida no cache de aplicação","Da fila de entrada do banco"],
      porque: ["A resolução de rede não contém o cadastro.","A imagem descreve o programa, não seus dados.","O cadastro pedido já está disponível na camada rápida.","A leitura não chegou ao banco."],
      correta: 2
    },
    {
      id: "cache-cdn-q127", modulo: "cache-cdn", tipo: "multipla", secao: "pros",
      tema: "cache-cdn-latencia", grupo: "cache-cdn-menor-trajeto-de-uma-biblioteca", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Uma biblioteca copia apostilas para um servidor perto de um grupo de estudantes. Que benefício a proximidade facilita para as leituras atendidas pela cópia?",
      explicacao: "Uma rota mais próxima da audiência pode levar menos tempo para percorrer. A cópia permite evitar o trajeto até o repositório original.",
      alternativas: ["Menor tempo para editar cada apostila","Menor tempo de ida e volta de dados","Maior exatidão dos dados originais","Maior capacidade do banco de matrículas"],
      porque: ["A entrega não reduz tempo de produção do arquivo.","A entrega próxima reduz o trecho percorrido.","A distância não determina exatidão.","A cópia atende apostilas e não altera o banco de matrículas."],
      correta: 1
    },
    {
      id: "cache-cdn-q128", modulo: "cache-cdn", tipo: "multipla", secao: "exemplos",
      tema: "cache-cdn-camadas", grupo: "cache-cdn-local-de-cache-da-capa-do-filme", dificuldade: "facil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Em um serviço de vídeo, a borda armazena a capa e a mostra a vários espectadores próximos. Qual parte tem a cópia usada nesse exemplo?",
      explicacao: "O ponto de presença guarda a imagem da capa. A aplicação de catálogo pode continuar em outra região.",
      alternativas: ["O nó de borda","A fila de eventos de reprodução","O replicador do banco cadastral","O resolvedor de nomes"],
      porque: ["A descrição atribui a cópia a esse nó.","Essa fila registra ações e não guarda necessariamente a capa.","O replicador propaga dados persistentes.","O resolvedor descobre um endereço de rede."],
      correta: 0
    },
    {
      id: "cache-cdn-q129", modulo: "cache-cdn", tipo: "multipla", secao: "o-que-e",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-freshness-ante-expiracao", dificuldade: "facil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Qual propriedade HTTP indica que uma resposta armazenada ainda está dentro do seu intervalo normal de reutilização?",
      explicacao: "Uma resposta fresca tem idade dentro da vida útil aplicável. A política do cache usa esse estado para decidir se precisa confirmar com a origem.",
      alternativas: ["Compactação","Localização","Persistência","Frescor"],
      porque: ["A compactação altera a codificação do corpo.","A localização informa em qual nó está a cópia.","A persistência indica se os dados sobrevivem a certos reinícios.","O frescor compara idade e vida útil."],
      correta: 3
    },
    {
      id: "cache-cdn-q130", modulo: "cache-cdn", tipo: "multipla", secao: "trade-off",
      tema: "cache-cdn-latencia", grupo: "cache-cdn-comprimir-documento-uma-vez-na-origem", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Uma aplicação gera de forma cara a versão compactada de um folheto idêntico para todos. O custo se repete a cada descarga direta. Que decisão reduz o retrabalho e preserva clientes que esperam o folheto sem compactação?",
      explicacao: "A mesma edição pode ter variantes de representação. Armazenar cada uma de forma distinta permite reaproveitamento sem trocar uma variante pela outra.",
      alternativas: ["Alterar o arquivo original a cada pedido","Excluir o cache das duas variantes","Guardar separadamente as duas variantes de cada edição","Guardar uma variante única baseada no primeiro cliente"],
      porque: ["O procedimento repete o trabalho que se quer economizar.","A recompilação continuaria ocorrendo em cada entrega.","A representação continua adequada ao pedido.","O primeiro cliente passa a determinar a resposta dos demais."],
      correta: 2
    },
    {
      id: "cache-cdn-q131", modulo: "cache-cdn", tipo: "multipla", secao: "contras",
      tema: "cache-cdn-despejo", grupo: "cache-cdn-separar-restante-de-validade-e-despejo", dificuldade: "media",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Um item com dez minutos de TTL some após um minuto, imediatamente depois de grande crescimento de chaves e de despejos reportados. O relógio está correto. Qual causa é compatível com os registros?",
      explicacao: "A pressão de memória pode expulsar uma entrada antes de o TTL vencer. O aumento de despejos distingue o mecanismo de expiração normal.",
      alternativas: ["Publicação de outro idioma","Remoção pelo limite de memória","Expiração normal de dez minutos","Falta de capacidade do navegador"],
      porque: ["A mudança de idioma não explica a série de despejos.","A sequência mede ocupação e despejos.","O item sumiu antes do prazo declarado.","O evento foi registrado no cache distribuído."],
      correta: 1
    },
    {
      id: "cache-cdn-q132", modulo: "cache-cdn", tipo: "multipla", secao: "situacao-ideal",
      tema: "cache-cdn-localidade", grupo: "cache-cdn-agrupamento-de-conteudo-por-edicao", dificuldade: "media",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um arquivo anual tem onze edições distintas e cada cliente pede só uma. A edição corrente responde por quase todo o tráfego, repetindo sempre o corpo de hoje. Qual pré-carga começa com maior chance de uso?",
      explicacao: "A frequência observada favorece a edição atual. Pré-carregar preferencialmente essa cópia reserva memória para a maior demanda conhecida.",
      alternativas: ["Pré-carregar a edição mais consultada","Pré-carregar todas igualmente antes de medir","Pré-carregar apenas a data mais antiga","Pré-carregar o arquivo por sessão de navegador"],
      porque: ["O volume indica maior oportunidade de reaproveitamento.","O espaço fica ocupado com edições pouco demandadas.","A antiguidade não implica alta procura.","Segmentar clientes impediria reutilização de um corpo igual."],
      correta: 0
    },
    {
      id: "cache-cdn-q133", modulo: "cache-cdn", tipo: "varias", secao: "pros",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-validar-vazao-em-consultas-de-gabinete", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Um órgão coloca relatórios repetidos em cache distribuído. Que duas séries ajudam a comprovar redução de trabalho no banco durante as mesmas horas de atendimento?",
      explicacao: "A taxa de acerto por relatório registra o reaproveitamento. A atividade do banco na janela equivalente mostra se o benefício virou trabalho evitado.",
      alternativas: ["Execuções de consultas de relatório na origem","Downloads do instalador do navegador","Erros de atualização de senha","Acertos por tipo de relatório"],
      porque: ["A medida verifica o efeito sobre o banco.","O instalador não pertence ao caminho do relatório.","A série não mede o caminho que foi alterado.","A distribuição revela quais relatórios foram atendidos pela cópia."],
      corretas: [0,3]
    },
    {
      id: "cache-cdn-q134", modulo: "cache-cdn", tipo: "varias", secao: "exemplos",
      tema: "cache-cdn-topologia-cdn", grupo: "cache-cdn-planejar-borda-em-tres-campuses", dificuldade: "media",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Uma universidade estuda hospedar cópias de material didático em três campi. Quais informações ligam localização e resultado de forma mensurável?",
      explicacao: "A concentração de downloads indica onde pode haver releitura local. O trajeto de cada rede ao ponto permite comparar a qualidade de acesso antes da escolha.",
      alternativas: ["A ordem das letras dos nomes dos campi","A marca do projetor do campus","Distribuição de demanda por campus","Tempos entre usuários e nós candidatos"],
      porque: ["A ordem não descreve rede nem demanda.","O projetor não participa do caminho de download.","Essa distribuição indica quais cópias podem receber várias leituras.","As medidas testam se a proximidade se traduz em um caminho mais rápido."],
      corretas: [2,3]
    },
    {
      id: "cache-cdn-q135", modulo: "cache-cdn", tipo: "varias", secao: "casos",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-if-case-offline-write-behind", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Um leitor modifica anotações no modo offline. Dois aparelhos reconectam em ordem invertida e cada alteração pode expirar do cache a qualquer momento. Quais escolhas garantem replay seguro e permitem tratar conflitos?",
      explicacao: "Persistir a fila antes de confirmar mantém as operações após perdas locais. Identidade dos eventos e controle de versão permitem reconhecer reenvio e tratar ordenação entre dispositivos.",
      alternativas: ["Presumir que a ordem de reconexão representa a ordem de criação","Registrar alteração em armazenamento que sobreviva ao reinício antes da confirmação local","Deduplicar eventos pelo identificador de operação","Comparar a versão de base para detectar edições concorrentes"],
      porque: ["Relógios e redes diferentes invalidam essa hipótese.","O efeito pode ser reenviado após a perda da cópia eventual.","Reenviar não precisa gerar uma edição adicional.","A versão explicita qual revisão foi modificada."],
      corretas: [1,2,3]
    },
    {
      id: "cache-cdn-q136", modulo: "cache-cdn", tipo: "varias", secao: "erros",
      tema: "cache-cdn-roteamento-de-borda", grupo: "cache-cdn-manter-sla-por-pais-com-rede-lenta", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Um provedor encaminha clientes ao PoP geograficamente mais próximo. Uma região está mais lenta mesmo com acerto, e outro PoP tem espaço. Quais testes sustentam trocar parte do roteamento sem ocultar efeito nas demais classes?",
      explicacao: "Distância física e caminho da rede podem divergir. Medir um canário daquela região, com acertos e faltas discriminados, permite verificar o efeito de trocar o destino.",
      alternativas: ["Comparar latência de clientes reais nos dois PoPs","Separar acertos e faltas durante o desvio controlado","Verificar espaço e capacidade residual antes da ampliação","Escolher o PoP pela menor distância em um mapa"],
      porque: ["As medidas percorrem os trajetos observados.","Esse recorte impede que a fase fria distorça a decisão.","O PoP escolhido ainda precisa suportar a população transferida.","O mapa não descreve os caminhos e a carga atuais."],
      corretas: [0,1,2]
    },
    {
      id: "cache-cdn-q137", modulo: "cache-cdn", tipo: "vf", secao: "aprofundamento",
      tema: "cache-cdn-memoria", grupo: "cache-cdn-limite-da-ram-e-reserva-de-residente", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Um cache com limite de 800 MB para conteúdo pode chegar a mais de 800 MB de memória de processo, mesmo mantendo todos os valores abaixo da cota de conteúdo.",
      explicacao: "Buffers para trocas de dados e estruturas do processo também ocupam memória. Planejar o limite de conteúdo exige reservar espaço para essas outras parcelas.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 0,
      porque: ["O limite dos valores não inclui automaticamente todos os custos do processo.","Um limite por conteúdo e a memória residente podem medir universos diferentes."]
    },
    {
      id: "cache-cdn-q138", modulo: "cache-cdn", tipo: "vf", secao: "contras",
      tema: "cache-cdn-offload", grupo: "cache-cdn-acerto-global-implica-pico-da-origem", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "Se a taxa diária de acertos fica em 95%, a origem pode sempre ser dimensionada para apenas 5% do pico diário, mesmo quando a distribuição de faltas por hora é desigual.",
      explicacao: "A taxa agregada combina janelas com comportamentos diferentes. O dimensionamento de pico precisa refletir o volume residual nos períodos mais carregados.",
      alternativas: ["Verdadeiro","Falso"],
      correta: 1,
      porque: ["A média diária não limita a fração de faltas no pico.","A diferença entre agregado e janela pode esgotar a origem."]
    },
    {
      id: "cache-cdn-q139", modulo: "cache-cdn", tipo: "ordenar", secao: "casos",
      tema: "cache-cdn-stampede", grupo: "cache-cdn-bloquear-amplificacao-na-ressincronizacao", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Um cache perde suas cópias após manutenção. O plano exige limitar a origem antes de começar a recompor dados e só liberar novas consultas quando a fila voltar ao normal. Ordene a resposta.",
      explicacao: "O freio precisa estar ativo antes da primeira onda. A normalização da fila confirma que é possível retirar gradualmente a proteção.",
      itens: ["Ativar limite de preenchimentos concorrentes","Repor o subconjunto crítico dentro da capacidade","Examinar a fila e a latência residual da origem","Aumentar gradualmente a cota de consultas"],
      porque: ["O controle impede que a recomposição já comece sobrecarregando a origem.","A recuperação prioriza os itens que mais reduzem faltas.","A medição real orienta a liberação.","A capacidade normal só retorna após confirmar margem."]
    },
    {
      id: "cache-cdn-q140", modulo: "cache-cdn", tipo: "ordenar", secao: "caso",
      tema: "cache-cdn-invalidacao", grupo: "cache-cdn-mudar-json-catalogo-em-dois-estagios", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "O catálogo usa um ponteiro com prazo curto e arquivos JSON imutáveis. A edição só pode ficar visível depois que seus dados forem testados no destino. Ordene a mudança sem deixar URLs antigas inválidas.",
      explicacao: "A imutabilidade torna possível preparar a edição antes de expor o novo ponteiro. Manter arquivos antigos até acabar a janela evita falhas de leitores atrasados.",
      itens: ["Gravar o novo JSON em um endereço que inclui a edição","Validar corpo e endereço nos pontos previstos","Trocar o ponteiro curto para a nova edição","Remover o JSON anterior após a janela de retenção"],
      porque: ["A publicação prepara um arquivo independente.","A verificação confirma que o destino novo funciona.","Novos leitores passam a alcançar o arquivo validado.","Leitores com ponteiro antigo ainda podem concluir durante a transição."]
    },
    {
      id: "cache-cdn-q141", modulo: "cache-cdn", tipo: "ordenar", secao: "aprofundamento",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-rastrear-queda-de-acerto-apos-rebalancear", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"Cebraspe, MPCE 2025, caderno 055, item 107 — desempenho e cache distribuído"},
      enunciado: "O aumento de consultas à origem só dura durante uma troca de partições. A mudança será repetida em uma janela controlada. Ordene o experimento para separar o período de transferência da operação estável.",
      explicacao: "O nível anterior cria uma comparação temporal. Registrar a hora dos movimentos permite atribuir a concentração de faltas ao período apropriado.",
      itens: ["Registrar a taxa por partição antes da mudança","Marcar a movimentação e coletar faltas por partição durante o evento","Coletar o período seguinte após estabilizar o novo mapa","Comparar as três janelas junto com a carga da origem"],
      porque: ["A observação define a referência de regime estável.","A série identifica as chaves que perderam localidade.","O recorte distingue o transiente do efeito permanente.","A comparação só é possível quando os trechos foram coletados."]
    },
    {
      id: "cache-cdn-q142", modulo: "cache-cdn", tipo: "associar", secao: "casos",
      tema: "cache-cdn-admissao", grupo: "cache-cdn-delimitar-acoes-para-tres-filas-de-cache", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Distributed Cache — operação do cache distribuído"},
      enunciado: "Associe cada sintoma de memória ao primeiro controle útil. As leituras retornam ao padrão habitual quando o lote noturno termina.",
      explicacao: "Admissão, limite de recursos e prioridade de acesso atuam em pontos distintos. Identificar o mecanismo evita aumentar memória sem entender por que o cache perdeu eficácia.",
      pares: [{"de":"Varredura noturna ocupa memória com chaves lidas uma só vez","para":"Evitar admitir chaves únicas da varredura"},{"de":"Fila cresce porque diferentes pedidos esperam a mesma chave ausente","para":"Coalescer os preenchimentos daquela chave"},{"de":"Objetos grandes expulsam pequenos contadores reutilizados em alta frequência","para":"Definir orçamento de memória por classe"}],
      distratores: ["Trocar o formato da URL principal"],
      porque: ["O filtro impede a ocupação sem relevância de releitura.","Consolidar a busca evita repetição de trabalho.","As cotas protegem o espaço dos objetos pequenos."]
    },
    {
      id: "cache-cdn-q143", modulo: "cache-cdn", tipo: "associar", secao: "aprofundamento",
      tema: "cache-cdn-revalidacao-http", grupo: "cache-cdn-caminho-condicional-e-corpo-parcial", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Dropbox — distribuição de arquivos por CDN"},
      enunciado: "Associe o objetivo de transferência de uma escola ao pedido HTTP apropriado. O servidor oferece validador e suporta transferência parcial.",
      explicacao: "Transferir uma faixa e revalidar uma cópia tratam situações diferentes. Se o cliente não tem corpo armazenado, a solicitação precisa receber a versão apropriada por inteiro.",
      pares: [{"de":"Confirmar se o PDF completo já salvo continua igual","para":"Pedido condicional com o ETag conhecido"},{"de":"Retomar um trecho do arquivo após interrupção com a edição confirmada","para":"Pedido de faixa de bytes"},{"de":"Obter um arquivo que nunca foi salvo e precisa ser lido inteiro","para":"Pedido completo do corpo"}],
      distratores: ["Pedido para apagar o arquivo na origem"],
      porque: ["O validador permite pular a retransmissão do corpo inalterado.","O intervalo indica o trecho necessário da mesma edição.","Não há cópia que possa substituir a transferência."]
    },
    {
      id: "cache-cdn-q144", modulo: "cache-cdn", tipo: "lacunas", secao: "trade-off",
      tema: "cache-cdn-validade", grupo: "cache-cdn-separar-frescor-meta-dados-de-midias", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, YouTube — cache de mídia, manifestos e metadados"},
      enunciado: "Complete o projeto para um canal ao vivo. O manifesto muda quando está pronta a próxima publicação, mas cada pedaço de vídeo endereçado por versão é imutável.",
      explicacao: "O documento que aponta a próxima mídia precisa refletir a produção recente. As partes imutáveis podem permanecer armazenadas por períodos maiores sem virar versões contraditórias.",
      texto: "Aplique {1} ao manifesto para publicar entradas novas em tempo hábil. Aplique {2} aos segmentos com endereço versionado.",
      respostas: ["validade curta","validade longa"],
      banco: ["validade curta","validade longa","armazenamento de sessão","remoção de assinatura"],
      porque: ["O manifesto recebe novas referências durante a transmissão.","O corpo versionado permanece estável quando o manifesto evolui."]
    },
    {
      id: "cache-cdn-q145", modulo: "cache-cdn", tipo: "lacunas", secao: "erros",
      tema: "cache-cdn-escrita", grupo: "cache-cdn-evitar-recolocar-apos-excluir", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Complete a proteção contra leitura lenta que termina após uma edição de título. O sistema já remove a cópia no commit, mas a consulta antiga ainda pode terminar depois.",
      explicacao: "Exclusão isolada não impede que uma leitura iniciada antes da troca escreva a versão anterior. Comparar a revisão antes de preencher impede ressuscitar a cópia invalidada.",
      texto: "Registre a {1} da alteração no commit. Reaproveite o resultado antigo apenas se ele passar pela {2} com a revisão vigente.",
      respostas: ["versão do registro","comparação de versão"],
      banco: ["versão do registro","comparação de versão","idade da página HTML","compactação do cache"],
      porque: ["O commit fornece a referência atual para o conteúdo.","A comparação evita preencher com resultado de revisão anterior."]
    },
    {
      id: "cache-cdn-q146", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-custo", grupo: "cache-cdn-comparar-dois-planos-por-armazenamento", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 19 — cache e localização de borda"},
      enunciado: "Uma borda reduz tráfego de origem em 400 GB por dia a R$ 0,20/GB. Ela custa R$ 24 por dia de capacidade extra e R$ 0,05 por GB nos mesmos 400 GB. Qual é a economia diária líquida?",
      explicacao: "O transporte evitado vale R$ 80. A capacidade e o custo por volume somam R$ 44, deixando R$ 36 de economia líquida.",
      resposta: 36,
      unidade: "R$/dia",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular o transporte evitado","operacao":"multiplicacao","operandos":[400,0.2]},{"rotulo":"Calcular o custo variável da borda","operacao":"multiplicacao","operandos":[400,0.05]},{"rotulo":"Somar capacidade extra e volume","operacao":"soma","operandos":[24,{"etapa":2}]},{"rotulo":"Subtrair os custos da economia bruta","operacao":"subtracao","operandos":[{"etapa":1},{"etapa":3}]}]
    },
    {
      id: "cache-cdn-q147", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-medicao", grupo: "cache-cdn-agregar-cache-por-pedidos-e-nao-media", dificuldade: "dificil",
      fonte: {"tipo":"original","referencia":"Treinamento de System Design, módulo Cache e CDN — cenário autoral"},
      enunciado: "Um nó serve 300 pedidos com 90% de acertos. Outro serve 700 pedidos com 40% de acertos. Qual é a taxa agregada de acertos por pedido, em porcentagem?",
      explicacao: "O primeiro nó contribui com 270 acertos e o segundo com 280. Os 550 acertos se comparam aos mil pedidos dos dois nós.",
      resposta: 55,
      unidade: "%",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular acertos no primeiro nó","operacao":"multiplicacao","operandos":[300,0.9]},{"rotulo":"Calcular acertos no segundo nó","operacao":"multiplicacao","operandos":[700,0.4]},{"rotulo":"Somar acertos","operacao":"soma","operandos":[{"etapa":1},{"etapa":2}]},{"rotulo":"Somar pedidos","operacao":"soma","operandos":[300,700]},{"rotulo":"Dividir acertos pelo total","operacao":"divisao","operandos":[{"etapa":3},{"etapa":4}]},{"rotulo":"Converter para percentual","operacao":"multiplicacao","operandos":[{"etapa":5},100]}]
    },
    {
      id: "cache-cdn-q148", modulo: "cache-cdn", tipo: "numerica", secao: "pratique",
      tema: "cache-cdn-stampede", grupo: "cache-cdn-cota-apos-retirada-de-reserva", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Bitly — cache de redirecionamentos em escala"},
      enunciado: "Uma origem aceita 990 preenchedores por segundo. A equipe preserva 270 para tráfego crítico, e a manutenção só pode usar 25% da folga restante. Quantas chaves consegue preencher em oito segundos, com uma operação de origem por chave?",
      explicacao: "A cota disponível após reservar tráfego crítico é 720 operações por segundo. A manutenção usa 180 por segundo em oito segundos, totalizando 1.440 preenchimentos.",
      resposta: 1440,
      unidade: "chaves",
      tolerancia: 0,
      passos: [{"rotulo":"Calcular a folga não reservada","operacao":"subtracao","operandos":[990,270]},{"rotulo":"Aplicar a parcela destinada à manutenção","operacao":"multiplicacao","operandos":[{"etapa":1},0.25]},{"rotulo":"Multiplicar pela duração da janela","operacao":"multiplicacao","operandos":[{"etapa":2},8]}]
    },
    {
      id: "cache-cdn-q149", modulo: "cache-cdn", tipo: "curta", secao: "caso",
      tema: "cache-cdn-cache-frio", grupo: "cache-cdn-revalidar-sem-bloquear-se-contrato-permite", dificuldade: "dificil",
      fonte: {"tipo":"entrevista","referencia":"Hello Interview, Caching — estratégias e efeitos da reutilização"},
      enunciado: "Uma agenda pública pode servir uma edição antiga por até três segundos. Durante essa extensão deve iniciar a atualização em paralelo, sem esperar antes de responder. Qual mecanismo HTTP explicita esse desenho?",
      explicacao: "Stale-while-revalidate combina reutilização temporária e uma revalidação em segundo plano. A duração indicada precisa caber na tolerância do produto.",
      aceitas: ["stale-while-revalidate","revalidação em segundo plano"]
    },
    {
      id: "cache-cdn-q150", modulo: "cache-cdn", tipo: "curta", secao: "exemplos",
      tema: "cache-cdn-topologia-cdn", grupo: "cache-cdn-colocar-nos-junto-da-rede-de-acesso", dificuldade: "dificil",
      fonte: {"tipo":"concurso","referencia":"IFSul, edital 133/2024, área 21, questão 18 — implantação de CDN"},
      enunciado: "Uma CDN coloca seus nós dentro de vários provedores que concentram sua audiência. Em vez de concentrar servidores em poucos pontos de troca, ela prefere penetrar nas redes de acesso. Qual nome recebe essa estratégia de implantação?",
      explicacao: "A estratégia aproxima cópias dos assinantes de cada provedor. Seu ganho de proximidade vem com mais instalações para operar.",
      aceitas: ["enter deep"]
    }
]);
