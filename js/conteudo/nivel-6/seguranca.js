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
        dados: [
          { valor: '2 milhões de logins por dia',
            origem: 'Vem do enunciado.' },
          { valor: '86.400 segundos',
            origem: 'É um dia inteiro: 24 horas × 60 minutos × 60 segundos. Dividir o total do dia por ele dá a média por segundo.' },
          { valor: 'pico = 10 vezes a média',
            origem: 'Premissa: login se concentra em poucos horários (manhã, campanhas), por isso usamos um fator alto.' },
          { valor: '100 ms = 0,1 s por hash',
            origem: 'Do enunciado. O hash de senha é lento de propósito, para dificultar quem tenta adivinhar senhas.' },
          { valor: '0,7 (trabalhar a 70%)',
          origem: 'Utilização alvo: planejamos cada núcleo ocupado em no máximo 70%, deixando 30% de folga.' },
        { valor: 'token de 15 minutos',
            origem: 'Premissa: depois do login o usuário recebe uma prova assinada que vale por esse tempo.' }
        ],
        passos: [
          { objetivo: 'Logins por segundo, em média',
            conta: '2.000.000 ÷ 86.400 ≈ 23 logins/s',
            porque: 'Total do dia dividido pelos segundos do dia.' },
          { objetivo: 'Logins por segundo no pico',
            conta: '23 × 10 = 230 logins/s',
            porque: 'Aplicando o fator de pico.' },
          { objetivo: 'Hashes que um núcleo faz por segundo',
            conta: '1 ÷ 0,1 = 10 hashes/s',
            porque: 'Um hash ocupa o núcleo inteiro por 0,1 s.' },
          { objetivo: 'Núcleos necessários no pico',
            conta: '230 ÷ 10 = 23 núcleos',
            porque: 'Esse é o mínimo, com os núcleos a 100%.' },
          { objetivo: 'Núcleos para trabalhar a 70%',
            conta: '23 ÷ 0,7 ≈ 33 núcleos',
            porque: 'A mesma margem de segurança usada para servidores.' }
        ],
        resultado: 'Cerca de 33 núcleos no pico só para o login (23 é o mínimo sem folga). Os outros pedidos só conferem a ' +
          'assinatura do token, em menos de 1 ms.'
      }
    },
    errosEntrevista: [
      'Confundir autenticação com autorização.',
      'Guardar senha com hash rápido, como MD5 ou SHA-256 sem sal.',
      'Confiar em qualquer chamada que venha da rede interna.'
    ],
    laboratorio: null,
    questoes: Array.from({ length: 200 }, function (_, i) { return 'seguranca-q' + (i + 1); })
  };
});
