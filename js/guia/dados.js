/* SD.guia.dados: do sintoma ao padrão. Cada entrada aponta para um módulo do curso e para uma animação dele. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else {
    root.SD = root.SD || {};
    root.SD.guia = root.SD.guia || {};
    root.SD.guia.dados = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var GRUPOS = ['Leitura', 'Escrita', 'Pico', 'Falhas', 'Crescimento'];

  function e(id, grupo, sintoma, modulo, porque, custo, antes, animacao) {
    return { id: id, grupo: grupo, sintoma: sintoma, modulo: modulo, porque: porque, custo: custo, antes: antes, animacao: animacao };
  }

  var ENTRADAS = [
    e('mesmas-leituras', 'Leitura', 'O banco responde as mesmas consultas o tempo todo', 'cache-cdn',
      'Guardar a resposta em memória tira a maior parte das leituras do banco.', 'Dados podem ficar desatualizados até expirar.',
      'Conferir índices e consultas lentas.', 'cache-cdn/met-0'),
    e('arquivos-longe', 'Leitura', 'Imagens e vídeos demoram para quem está longe', 'cache-cdn',
      'A CDN entrega cópias perto do usuário e alivia a origem.', 'Trocar um arquivo exige invalidar ou versionar.',
      'Comprimir e redimensionar os arquivos.', 'cache-cdn/met-3'),
    e('expiram-juntas', 'Leitura', 'O banco recebe uma enxurrada quando o cache expira', 'cache-cdn',
      'Variar o TTL e deixar um só pedido buscar o dado evita que todos batam juntos.', 'Um pouco mais de código no acesso ao cache.',
      'Ver quais chaves expiram no mesmo instante.', 'cache-cdn/alg-3'),
    e('leitura-satura', 'Leitura', 'O banco satura em leituras variadas, que o cache não pega', 'replicas-leitura',
      'Cópias do banco dividem as consultas.', 'Atraso de replicação: quem acabou de escrever pode ler o dado antigo.',
      'Índices, consultas melhores e cache.', 'replicas-leitura/alg-1'),
    e('escrita-pico', 'Escrita', 'Os pedidos chegam mais rápido do que o banco consegue gravar', 'filas',
      'A fila segura o pico e os trabalhadores gravam no ritmo do banco.', 'A confirmação final passa a ser assíncrona e é preciso idempotência.',
      'Confirmar se o usuário pode esperar pelo resultado.', 'filas/met-0'),
    e('tarefa-lenta', 'Escrita', 'A requisição demora porque faz tarefas que o usuário não precisa esperar', 'filas',
      'E-mail, nota fiscal e afins vão para a fila e a resposta sai na hora.', 'Falhas precisam de retry e fila de mensagens mortas.',
      'Medir qual passo consome o tempo.', 'filas/alg-1'),
    e('nao-cabe', 'Crescimento', 'As escritas ou o volume de dados já não cabem num banco só', 'sharding',
      'Dividir os dados entre bancos multiplica escrita e armazenamento.', 'Consultas entre shards ficam caras e rebalancear dá trabalho.',
      'Máquina maior, arquivar dados antigos, réplicas e cache.', 'sharding/alg-2'),
    e('um-servidor', 'Crescimento', 'Um servidor de aplicação não dá conta, ou é um ponto único de falha', 'load-balancer',
      'Vários servidores iguais atrás de um balanceador dividem a carga e cobrem a queda de um.', 'A sessão precisa sair da memória do servidor.',
      'Ver se o gargalo não é o banco.', 'load-balancer/alg-1'),
    e('times-travados', 'Crescimento', 'Vários times se atrapalham para publicar o mesmo sistema', 'microsservicos',
      'Serviços separados permitem cada time publicar quando quiser.', 'Rede, observabilidade e consistência entre serviços.',
      'Um monolito modular com fronteiras claras.', 'microsservicos/met-3'),
    e('telas-pesadas', 'Leitura', 'Montar telas e relatórios exige junções cada vez mais lentas', 'eventos-cqrs',
      'Um modelo de leitura pronto, atualizado por eventos, responde direto.', 'A leitura fica alguns instantes atrás da escrita.',
      'Índices, visões materializadas e réplica para relatórios.', 'eventos-cqrs/alg-2'),
    e('pico-conhecido', 'Pico', 'Uma venda com hora marcada traz um pico que o autoscaling não acompanha', 'load-balancer',
      'Ligar as máquinas antes do horário deixa a capacidade pronta.', 'Pagar por máquinas ociosas por algum tempo.',
      'Medir quanto cada instância aguenta.', 'load-balancer/met-2'),
    e('mais-que-aguenta', 'Pico', 'Chega muito mais gente do que o sistema aguenta', 'rate-limiting',
      'Sala de espera e limites deixam entrar só o que o sistema suporta.', 'Parte das pessoas espera ou recebe recusa.',
      'Cache das páginas públicas e capacidade medida.', 'rate-limiting/met-1'),
    e('cliente-abusivo', 'Pico', 'Um cliente ou robô consome os recursos de todos', 'rate-limiting',
      'Um limite por cliente contém o abuso.', 'Limite baixo demais barra gente legítima.',
      'Olhar quem mais chama e com que frequência.', 'rate-limiting/alg-0'),
    e('dependencia-lenta', 'Falhas', 'Um serviço externo lento faz o seu sistema travar junto', 'circuit-breaker',
      'Timeout e disjuntor param de chamar quem não responde e usam uma resposta substituta.', 'É preciso definir o que mostrar no lugar.',
      'Definir um timeout: sem ele nada funciona.', 'circuit-breaker/alg-0'),
    e('retry-derruba', 'Falhas', 'As novas tentativas derrubam o serviço que estava voltando', 'circuit-breaker',
      'Espera crescente com sorteio espalha as tentativas.', 'Algumas respostas demoram mais.',
      'Limitar as tentativas a uma única camada.', 'circuit-breaker/alg-2'),
    e('falha-geral', 'Falhas', 'Uma única falha derruba todos os usuários', 'celular-multirregiao',
      'Células independentes limitam o estrago a uma fração deles.', 'Mais infraestrutura e automação para operar.',
      'Várias zonas, deploy gradual e rollback rápido.', 'celular-multirregiao/met-0'),
    e('lento-sem-causa', 'Falhas', 'O sistema fica lento e ninguém sabe em qual serviço', 'observabilidade',
      'Rastreamento e métricas por serviço mostram onde o tempo é gasto.', 'Instrumentar e armazenar os dados tem custo.',
      'Ter ao menos logs com o mesmo identificador por pedido.', 'observabilidade/alg-2'),
    e('alarme-demais', 'Falhas', 'O time descobre a falha pelo cliente, apesar de receber muitos alertas', 'observabilidade',
      'Alertas sobre o SLO avisam só quando o usuário é afetado.', 'É preciso escolher e acompanhar os SLIs.',
      'Revisar quais alertas geraram alguma ação.', 'observabilidade/alg-1'),
    e('ve-dado-alheio', 'Falhas', 'Um cliente consegue ver dados de outro mudando o endereço', 'seguranca',
      'A autorização por dono em cada pedido fecha a brecha.', 'Toda rota precisa fazer e testar a checagem.',
      'Revisar as rotas que recebem um identificador.', 'seguranca/alg-2'),
    e('segredo-vazado', 'Falhas', 'Senhas e chaves ficam no código ou em arquivos copiados', 'seguranca',
      'Um cofre entrega segredos curtos por serviço e permite rotação.', 'Mais uma peça crítica para operar.',
      'Trocar as credenciais expostas e varrer o repositório.', 'seguranca/met-0'),
    e('venda-duplicada', 'Escrita', 'O mesmo item é vendido ou reservado duas vezes', 'consistencia-consenso',
      'Confirmar a escrita por maioria dá uma única ordem para a decisão.', 'Mais latência e recusa quando falta maioria.',
      'Uma restrição de unicidade ou transação num banco só.', 'consistencia-consenso/alg-0'),
    e('leu-antigo', 'Leitura', 'A pessoa salva algo e, ao recarregar, vê o valor antigo', 'consistencia-consenso',
      'Quóruns ou leitura no líder garantem ler o que foi escrito.', 'Leituras mais lentas ou concentradas.',
      'Ler do líder logo após a escrita daquele usuário.', 'consistencia-consenso/alg-1'),
    e('busca-lenta', 'Leitura', 'A pesquisa por texto está lenta e pesa no banco principal', 'busca-processamento',
      'Um índice invertido separado responde por palavra e ordena por relevância.', 'O índice fica alguns segundos atrás.',
      'Índice de texto do próprio banco.', 'busca-processamento/alg-0'),
    e('relatorio-pesado', 'Crescimento', 'Relatórios sobre todo o histórico não terminam mais no banco', 'busca-processamento',
      'O processamento em lote distribui o cálculo fora do banco.', 'O resultado sai com horas de atraso.',
      'Réplica para relatórios e tabelas de resumo.', 'busca-processamento/alg-2'),
    e('ia-lenta', 'Pico', 'A resposta do assistente demora e a tela parece travada', 'servir-modelos',
      'Transmitir tokens e usar fila e lote dá retorno cedo.', 'Cliente e servidor precisam suportar conexão aberta.',
      'Reduzir o tamanho da entrada e da resposta.', 'servir-modelos/alg-1'),
    e('ia-cara', 'Crescimento', 'A conta do modelo cresce mais rápido que o uso', 'servir-modelos',
      'Roteamento e cache mandam cada pedido ao recurso mais barato que resolve.', 'É preciso medir a qualidade de cada rota.',
      'Limitar o contexto e a resposta.', 'servir-modelos/alg-2'),
    e('ia-nao-sabe', 'Leitura', 'O assistente não conhece os documentos da empresa e inventa', 'busca-contexto',
      'Buscar os trechos e pedir citação fundamenta a resposta.', 'Manter ingestão, índice e avaliação.',
      'Uma busca comum com link para o documento.', 'busca-contexto/alg-1'),
    e('ia-antiga', 'Falhas', 'O assistente cita informação desatualizada', 'busca-contexto',
      'Reindexar por evento mantém o índice igual à fonte.', 'Mais uma integração para monitorar.',
      'Conferir quando o índice foi atualizado pela última vez.', 'busca-contexto/alg-0')
  ];

  return { GRUPOS: GRUPOS, ENTRADAS: ENTRADAS };
});
