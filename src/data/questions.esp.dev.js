import { q } from "./questionFactory.js";

export const especificosDev = [
  // Programação orientada a objetos
  q("poo", "O polimorfismo, em orientação a objetos, é a capacidade de:", "objetos de classes diferentes responderem à mesma mensagem (método) de formas distintas.", ["ocultar atributos privados de uma classe.", "criar vários objetos a partir de uma mesma classe.", "converter classes em tabelas relacionais."], "O método invocado depende do tipo real do objeto."),
  q("poo", "A sobrecarga (overload) de métodos ocorre quando:", "métodos de uma mesma classe têm o mesmo nome, mas assinaturas (parâmetros) diferentes.", ["a subclasse redefine um método da superclasse com a mesma assinatura.", "uma classe herda de duas superclasses.", "um método é declarado como privado."], "Redefinir na subclasse é sobrescrita (override)."),
  q("poo", "Uma interface, em linguagens como Java e C#, representa:", "um contrato com métodos que as classes que a implementam devem fornecer.", ["uma classe concreta com construtor.", "um arquivo de configuração.", "um tipo primitivo numérico."], "A interface define o que deve ser feito, não como."),
  q("poo", "O encapsulamento consiste em:", "ocultar o estado interno do objeto, expondo-o apenas por meio de métodos.", ["permitir acesso direto a todos os atributos.", "converter objetos em texto.", "executar métodos em paralelo."], "Protege a integridade do objeto e reduz o acoplamento."),
  q("poo", "No tratamento de exceções em Java ou C#, o bloco «finally»:", "é executado independentemente de ocorrer ou não uma exceção.", ["é executado somente se ocorrer exceção.", "substitui o bloco try.", "só é executado se nenhuma exceção ocorrer."], "É usado para liberar recursos, como conexões e arquivos."),
  q("poo", "Uma classe abstrata:", "não pode ser instanciada diretamente e pode conter métodos abstratos.", ["só pode conter atributos estáticos.", "não pode ser herdada.", "é sempre equivalente a uma interface."], "Serve como base para subclasses concretas."),

  // Programação web, linguagens e web services
  q("web", "Em uma API REST, o método HTTP normalmente utilizado para criar um novo recurso é o:", "POST", ["GET", "DELETE", "HEAD"], "GET lê, POST cria, PUT/PATCH atualiza e DELETE remove."),
  q("web", "As mensagens trocadas em web services SOAP são formatadas em:", "XML.", ["CSV.", "YAML obrigatoriamente.", "binário proprietário."], "O SOAP usa envelopes XML, e o contrato é descrito em WSDL."),
  q("web", "O código de status HTTP que indica que um recurso foi criado com sucesso é:", "201", ["200", "301", "404"], "201 Created; 404 é não encontrado e 301 é redirecionamento permanente."),
  q("web", "Em jQuery, o comando $(\"#menu\") seleciona:", "o elemento cujo id é «menu».", ["todos os elementos da classe «menu».", "todas as tags <menu>.", "o primeiro filho de body."], "O prefixo # indica seletor por id; . indica classe."),
  q("web", "Os Servlets em Java são:", "classes Java executadas no servidor para processar requisições HTTP.", ["scripts executados no navegador.", "bibliotecas CSS.", "bancos de dados embarcados."], "O JSP é compilado para um servlet."),
  q("web", "PHP é uma linguagem:", "executada no lado do servidor (back-end).", ["executada somente no navegador.", "de marcação, como HTML.", "exclusiva de bancos de dados."], "O servidor processa o PHP e envia HTML ao cliente."),
  q("web", "No padrão de projeto MVC, a camada responsável pelos dados e pelas regras de negócio é:", "o Model.", ["a View.", "o Controller.", "o Router."], "A View apresenta, o Controller coordena e o Model concentra o domínio."),
  q("web", "O PL/SQL é:", "a extensão procedural da linguagem SQL utilizada pelo banco de dados Oracle.", ["um framework JavaScript.", "uma linguagem de marcação.", "um protocolo de rede."], "Permite criar procedimentos, funções, gatilhos e pacotes no banco."),

  // Modelagem
  q("modelagem", "O diagrama UML que representa as interações entre atores e funcionalidades do sistema é o diagrama de:", "casos de uso.", ["classes.", "implantação.", "estados."], "Os casos de uso descrevem requisitos funcionais da perspectiva dos usuários."),
  q("modelagem", "O diagrama UML que mostra a troca de mensagens entre objetos ao longo do tempo é o diagrama de:", "sequência.", ["componentes.", "pacotes.", "classes."], "O eixo vertical representa o tempo."),
  q("modelagem", "O diagrama de classes UML representa:", "a estrutura estática do sistema: classes, atributos, métodos e relacionamentos.", ["o fluxo temporal de mensagens.", "a infraestrutura física de servidores.", "os estados de um único objeto."], "É o diagrama estrutural mais usado em projetos orientados a objetos."),
  q("modelagem", "No modelo entidade-relacionamento (E-R), o atributo que identifica unicamente cada ocorrência de uma entidade é a:", "chave primária.", ["chave estrangeira.", "cardinalidade.", "visão."], "Pode ser simples ou composta."),
  q("modelagem", "Na notação BPMN 2.0, o elemento utilizado para representar desvios e decisões no fluxo do processo é o:", "gateway.", ["evento de início.", "pool.", "artefato de anotação."], "Os gateways dividem ou unem fluxos."),

  // Gestão de TI e ITIL v3
  q("itil", "No ITIL v3, o estágio do ciclo de vida que abrange o gerenciamento de incidentes, eventos e cumprimento de requisições é:", "Operação de Serviço.", ["Estratégia de Serviço.", "Desenho de Serviço.", "Transição de Serviço."], "Os demais estágios são Estratégia, Desenho, Transição e Melhoria Contínua de Serviço."),
  q("itil", "No ITIL, um «problema» é definido como:", "a causa raiz desconhecida de um ou mais incidentes.", ["qualquer interrupção de serviço.", "uma solicitação de acesso.", "uma mudança emergencial."], "O gerenciamento de problemas investiga a causa para evitar recorrências."),
  q("itil", "No ITIL v3, o Service Desk é classificado como:", "uma função, ponto único de contato entre usuários e a TI.", ["um processo de Desenho de Serviço.", "um estágio do ciclo de vida.", "um documento de contrato."], "Funções são unidades organizacionais; processos são conjuntos de atividades."),
  q("itil", "Qual dos processos abaixo pertence ao estágio de Transição de Serviço?", "Gerenciamento de mudanças.", ["Gerenciamento de incidentes.", "Gerenciamento do catálogo de serviços.", "Gerenciamento da demanda."], "Gerenciamento de mudanças controla o ciclo de vida de todas as mudanças."),

  // PMBOK 6
  q("pmbok", "Os grupos de processos do PMBOK 6ª edição são:", "Iniciação, Planejamento, Execução, Monitoramento e Controle, Encerramento.", ["Concepção, Análise, Projeto, Teste, Implantação.", "Planejar, Fazer, Checar, Agir, Melhorar.", "Estratégia, Desenho, Transição, Operação, Melhoria."], "São cinco grupos de processos."),
  q("pmbok", "O PMBOK 6ª edição define quantas áreas de conhecimento?", "10", ["5", "8", "12"], "Integração, escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições e partes interessadas."),
  q("pmbok", "O Termo de Abertura do Projeto (TAP) é elaborado no grupo de processos de:", "Iniciação.", ["Planejamento.", "Execução.", "Encerramento."], "Ele autoriza formalmente o projeto e o gerente a usar recursos."),
  q("pmbok", "Segundo o PMBOK, um projeto é:", "um esforço temporário empreendido para criar um produto, serviço ou resultado único.", ["uma atividade contínua e repetitiva.", "um conjunto permanente de operações.", "um portfólio de programas."], "Operações são contínuas; projetos têm início e fim definidos."),
  q("pmbok", "O escritório de projetos (PMO) tem como uma de suas funções:", "padronizar processos de governança e compartilhar recursos, metodologias e ferramentas.", ["substituir os gerentes de projeto em todas as decisões.", "atuar exclusivamente como área financeira.", "executar todos os projetos da organização."], "Pode ser de suporte, de controle ou diretivo."),
  q("pmbok", "No gerenciamento do cronograma, o caminho crítico é:", "a sequência mais longa de atividades, que determina a menor duração possível do projeto.", ["o conjunto de atividades mais caras.", "a sequência de atividades com maior folga.", "a lista de riscos de maior impacto."], "Atrasos em atividades críticas atrasam o projeto como um todo."),

  // Metodologias ágeis
  q("ageis", "No Scrum, o responsável por maximizar o valor do produto e gerenciar o Product Backlog é o:", "Product Owner.", ["Scrum Master.", "Desenvolvedor.", "Patrocinador."], "O Scrum Master promove o Scrum; os desenvolvedores constroem o incremento."),
  q("ageis", "No Scrum, a Sprint tem duração (timebox) de:", "no máximo um mês.", ["obrigatoriamente 15 minutos.", "no mínimo seis meses.", "variável a cada dia."], "É comum adotar de uma a quatro semanas."),
  q("ageis", "No Kanban, o conceito de limite de trabalho em progresso (WIP) serve para:", "reduzir o acúmulo de tarefas simultâneas e evidenciar gargalos.", ["aumentar o número de tarefas simultâneas.", "eliminar o quadro visual.", "definir prazos fixos de sprint."], "O fluxo é puxado e limitado por coluna."),
  q("ageis", "O timebox máximo da Daily Scrum é de:", "15 minutos.", ["1 hora.", "4 horas.", "8 horas."], "É um evento curto para sincronizar o trabalho e planejar o dia."),

  // Bancos de dados
  q("bd", "Em uma transferência bancária, ou o débito e o crédito ocorrem ambos, ou nenhum deles ocorre. Essa propriedade ACID é a:", "Atomicidade.", ["Consistência.", "Isolamento.", "Durabilidade."], "A transação é tratada como uma unidade indivisível."),
  q("bd", "Em SQL, a cláusula utilizada para filtrar grupos formados por GROUP BY é:", "HAVING", ["WHERE", "ORDER BY", "DISTINCT"], "WHERE filtra linhas antes do agrupamento; HAVING filtra grupos."),
  q("bd", "Uma tabela está na Primeira Forma Normal (1FN) quando:", "todos os atributos contêm valores atômicos, sem grupos repetidos.", ["não há dependências parciais da chave.", "não há dependências transitivas.", "possui apenas uma coluna."], "2FN trata de dependências parciais; 3FN, de transitivas."),
  q("bd", "A chave estrangeira serve para:", "garantir a integridade referencial entre tabelas.", ["aumentar o tamanho dos índices.", "criptografar colunas.", "identificar unicamente linhas da própria tabela."], "Ela referencia a chave primária de outra tabela."),
  q("bd", "O modelo de banco de dados que organiza os dados em estrutura de árvore, com relações pai-filho, é o:", "hierárquico.", ["relacional.", "em rede.", "orientado a objetos."], "O modelo em rede permite múltiplos pais; o relacional usa tabelas."),
  q("bd", "Em SQL, o INNER JOIN retorna:", "apenas as linhas que têm correspondência em ambas as tabelas.", ["todas as linhas da tabela da esquerda.", "o produto cartesiano das tabelas.", "somente as linhas sem correspondência."], "LEFT JOIN preserva todas as linhas da esquerda."),
];
