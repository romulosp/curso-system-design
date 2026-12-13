/* Padrão 12 · Segurança no design (Nível 6). */
(function (root, factory) {
  var item = factory();
  if (typeof module === 'object' && module.exports) { module.exports = item; }
  else { root.SD.conteudo.registro.registrar(item); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    tipo: 'padrao', id: 'seguranca', nivel: 6, ordem: 2, numero: 12,
    desde: '1.2.0',
    titulo: 'Segurança no design',
    resumo: 'Decidir quem pode fazer o quê, proteger dados e segredos e limitar o estrago quando algo vaza.',
    oQueE: [
      'Autenticação confirma quem é você (senha, chave de acesso, segundo fator). Autorização decide o que essa identidade pode fazer. São passos diferentes, e o segundo precisa acontecer em todo pedido.',
      'Depois do login, o cliente apresenta uma prova: uma sessão guardada no servidor ou um token assinado (como o JWT) que os serviços verificam sem consultar o banco.',
      'Confiança zero quer dizer não presumir que a rede interna é segura: cada serviço se identifica, o tráfego é criptografado e cada um recebe só o acesso de que precisa.'
    ],
    situacaoIdeal: 'Uma fintech com vários serviços: o gateway autentica o cliente, cada serviço confere se aquele cliente pode ver aquela conta, os segredos ficam num cofre e todo tráfego usa TLS.',
    pros: [
      'Um vazamento fica limitado ao que aquela credencial alcança',
      'Tokens de vida curta perdem o valor rapidamente se forem roubados',
      'Trilha de auditoria mostra quem fez o quê'
    ],
    contras: [
      'Mais passos no login e na integração entre serviços',
      'Token assinado é difícil de revogar antes de expirar',
      'Rotacionar chaves e segredos exige automação'
    ],
    tradeOff: 'Menor risco e menor estrago em troca de mais fricção, latência e operação.',
    exemplos: [
      'O Google descreve no modelo BeyondCorp o acesso sem confiar na rede interna.',
      'Cofres como HashiCorp Vault e AWS Secrets Manager entregam segredos por identidade e permitem rotação.'
    ],
    estudoDeCaso: {
      titulo: 'A chave no repositório',
      situacao: 'Uma equipe deixou a senha do banco no código. O repositório vazou e a senha ainda era a mesma de dois anos antes.',
      decisao: 'Mover os segredos para um cofre, entregar credenciais curtas por serviço e rotacionar automaticamente.',
      resultado: 'Um vazamento passou a expor só uma credencial que expira em horas e que pode ser revogada sem novo deploy.'
    },
    aprofundamento: {
      algoritmos: [
        { nome: 'Token assinado (JWT)', explicacao: 'O servidor de identidade assina o token; os serviços verificam a assinatura com a chave pública, sem consultar o banco. O token expira rápido e é renovado com outro, mais protegido.' },
        { nome: 'Senha com hash lento e sal', explicacao: 'Nunca guarde a senha. Guarde o resultado de uma função lenta (Argon2id, bcrypt) com um sal diferente por usuário, para que testar milhões de senhas fique caro.' },
        { nome: 'Autorização por papel e por dono', explicacao: 'Conferir o papel (RBAC) não basta: é preciso conferir se o recurso é daquela pessoa. Sem isso, trocar o número na URL mostra a conta de outro.' },
        { nome: 'TLS entre serviços (mTLS)', explicacao: 'Com TLS mútuo, os dois lados apresentam certificado. O tráfego é criptografado e um intruso na rede não consegue se passar por um serviço.' }
      ],
      metricas: [
        { nome: 'Vida útil das credenciais', explicacao: 'Quanto tempo uma credencial roubada continua valendo. Quanto menor, menor o estrago.' },
        { nome: 'Tempo para corrigir vulnerabilidades', explicacao: 'Dias entre saber de uma falha numa biblioteca e publicar a correção. Falhas críticas pedem prazo de horas ou poucos dias.' },
        { nome: 'Tentativas de login com falha', explicacao: 'Um salto indica força bruta ou senhas vazadas sendo testadas. Vale limitar por conta e por origem.' },
        { nome: 'Cobertura de acesso mínimo', explicacao: 'Parcela dos serviços que têm só as permissões que usam. Permissão sobrando é caminho para o atacante.' }
      ],
      modosDeFalha: [
        { falha: 'Trocar o ID na URL mostra dados de outra pessoa.', mitigacao: 'Conferir o dono do recurso no servidor em todo pedido.' },
        { falha: 'Segredo no código ou no log vaza.', mitigacao: 'Cofre de segredos, varredura no repositório e mascaramento nos logs.' },
        { falha: 'Token roubado vale por dias.', mitigacao: 'Vida curta, renovação rotativa e lista de revogação para casos graves.' },
        { falha: 'Biblioteca com falha conhecida fica em produção.', mitigacao: 'Varredura de dependências com prazo por gravidade.' }
      ],
      capacidade: {
        enunciado: 'Um sistema tem 2 milhões de logins por dia e o hash de senha leva 100 ms de um núcleo.',
        passos: [
          'Média: 2.000.000 ÷ 86.400 = cerca de 23 logins por segundo.',
          'No pico (10 vezes a média): 230 logins por segundo.',
          'Cada núcleo faz 10 hashes por segundo: 230 ÷ 10 = 23 núcleos.',
          'Com tokens de 15 minutos, os outros pedidos só verificam assinatura, em menos de 1 ms.'
        ],
        resultado: 'O hash lento pede cerca de 23 núcleos no pico, só para login; o restante do tráfego usa o token.'
      }
    },
    errosEntrevista: [
      'Confundir autenticação com autorização.',
      'Guardar senha com hash rápido, como MD5 ou SHA-256 sem sal.',
      'Confiar em qualquer chamada que venha da rede interna.'
    ],
    laboratorio: null,
    questoes: ['seguranca-q1', 'seguranca-q2', 'seguranca-q3', 'seguranca-q4', 'seguranca-q5']
  };
});
