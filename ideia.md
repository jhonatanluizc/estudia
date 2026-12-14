## Objetivo do Projeto
Construir uma aplicação web de simulados que permita:
1. Executar **simulados completos** no formato da prova (50 questões em 3h / 180 minutos).
2. Montar e executar **simulados modulares/personalizados** separando por **disciplina** e/ou **conteúdo específico** (com filtro dinâmico de tópicos conforme a disciplina escolhida e quantidade de questões configurável).
3. Navegar pelas questões, responder, finalizar e visualizar desempenho por disciplina e por conteúdo específico, gabarito/comentário e histórico local.

## Informações da Prova e Conteúdo Programático

Prova Objetiva (3hs) Composta por:
Língua Portuguesa...............10
Matemática......................10
Raciocínio Lógico...............05
Conhecimentos Específicos.......25

Língua Portuguesa: Leitura e interpretação de diversos tipos de textos (literários e não literários). Sinônimos e antônimos. Sentido próprio e figurado das palavras. Pontuação. Classes de palavras: substantivo, adjetivo, numeral, artigo, pronome, verbo, advérbio, preposição e conjunção – emprego e sentido que imprimem às relações que estabelecem. Concordância verbal e nominal. Regência verbal e nominal. Colocação pronominal. Crase.

Matemática: Situações-problema envolvendo: adição, subtração, multiplicação, divisão, potenciação e radiciação com números racionais nas suas representações fracionária ou decimal. Mínimo múltiplo comum. Máximo divisor comum. Porcentagem. Razão e proporção. Regra de três simples ou composta. Equações do 1º ou do 2º grau. Sistema de equações do 1o grau. Grandezas e medidas – quantidade, tempo, comprimento, superfície, capacidade e massa. Relação entre grandezas – tabela ou gráfico. Tratamento da informação – média aritmética simples. Noções de Geometria – forma, ângulos, área, perímetro, volume, teoremas de Pitágoras e de Tales.

Raciocínio Lógico: Relações reais ou fictícias entre pessoas, lugares ou objetos, abordando: Estruturas Lógicas – conceito de proposição, operações e seus valores lógicos (negação, conjunção, disjunção inclusiva, condicional e bicondicional), quantificadores universais, existenciais e negação de proposições com quantificadores. Lógica de Argumentação – conceito de argumento, argumentos válidos fundamentais e regras de inferência, dedução de informações a partir de afirmações fornecidas e utilizando-se as regras de inferência. Raciocínio Sequencial – resolução de situações envolvendo sequências numéricas ou figurais.

Conhecimentos Específicos: Sistemas Operacionais. Fundamentos de sistemas operacionais. Gerenciamento de processos e fluxos de execução (threads). Gerenciamento de memória. Sistemas de entrada e saída. Virtualização. Criação e gerenciamento de máquinas virtuais. Fundamentos, configuração e administração de máquinas virtuais. Conceitos básicos de Virtualização e de Cloud Computing. VMware vSphere 7.x e 8.x: fundamentos, configuração e administração. Ambiente Linux (Debian e Ubuntu) e Windows (11 e Server 2016, 2019, 2022 e 2025): gerenciamento de sistemas de arquivos. Instalação de programas. Administração de usuários. Grupos e permissões. Containers: conceitos básicos e Docker. Microsserviços: modelagem de ambiente Kubernetes, criação de Deployment, ReplicaSet, DaemonSet, Pods, Containers, Liveness Probe e Volumes. DevOps: Continuous Integration, Continuous Delivery, Pipeline, teste automatizado e Deploy da aplicação. Estrutura de dados e linguagens de programação. Algoritmos e estruturas de dados e objetos. Tipos de dados elementares e estruturados. Estruturas de controle de fluxo. Programação estruturada. Modularização. Acoplamento entre módulos e coesão de módulos. Procedimentos e sub-rotinas. Chamadas por referência e valor. Programação por eventos. Programação orientada a objetos: classes, objetos, métodos, mensagens, sobrecarga, herança, polimorfismo, interfaces e pacotes, tratamento de exceção. Acesso a banco de dados. Arquiteturas de componentes: Microsoft COM, .Net, J2EE. Linguagens: HTML, XML, DHTML, Javascript, JQuery, PHP, JSP, Servlets, PL/SQL, C#, ASP.Net. Core. Programação Web: conceitos fundamentais, persistência, camadas e design patterns. Programação de front-end e back-end. Web services usando REST, SOAP e WebApi: Modelagem UML e E-R e BPMN v2.0. Gestão de TI: conceitos básicos. Planejamento estratégico. Gerência de portfólio. Escritório de projetos: implantação, estrutura e funcionamento. ITIL v.3: conceitos básicos, estrutura e objetivos, processos e funções de estratégia, desenho, transição e operação de serviços. PMBOK 6a edição: conceitos básicos, estrutura e objetivos. Projetos e a organização. Ciclo de vida de projeto e de produto. Processos, grupos de processo e áreas de conhecimento. Metodologias Ágeis. Lean Kanban e Framework Scrum. Bancos de Dados: características de um SGBD. Modelo relacional, em rede, hierárquico, distribuído e orientado a objetos. Princípios sobre administração de bancos de dados.

# Definições gerais
O site deve em português-br, mas toda a lógica de programação e nomenclatura deve seguir o padrão em inglês.

# Arquitetura Padrão — Projeto Web Client-Side (MVVM)

Definição estrutural e contratual para aplicações web client-side construídas sem frameworks externos, priorizando separação de responsabilidades, previsibilidade de estado e identidade visual minimalista.

## Stack Tecnológica

* **HTML5:** Marcação semântica e acessível.
* **CSS3 & Tailwind CSS:** Estilização utilitária orientada a tokens semânticos (`@theme`).
* **JavaScript:** Lógica reativa nativa e modularização limpa.
* **Arquitetura:** MVVM (*Model-View-ViewModel*).

## Diretriz Visual

* **Estilo:** Moderno, minimalista e conciso.
* **Composição:** Superfícies limpas, tipografia clara, espaçamento consistente e paleta neutra de alto contraste com uma única cor de destaque (`brand`).
* **Consistência:** Nenhuma cor hexadecimal ou fonte avulsa deve ser declarada fora de `src/styles/theme.css`.

---

## Estrutura de Diretórios

```text
projeto/
├── index.html
├── src/
│   ├── main.js                  # Composição (instancia Model, ViewModel e View)
│   ├── core/
│   │   ├── EventEmitter.js      # Pub/Sub leve para notificar mudanças do ViewModel -> View
│   │   └── dom.js               # Helpers seguros de seleção, criação e delegação de eventos
│   ├── models/
│   │   └── ItemModel.js         # Estado, regras de domínio e integração com API/storage
│   ├── viewmodels/
│   │   └── ItemViewModel.js     # Estado observável, estados (loading, erro, vazio) e comandos
│   ├── views/
│   │   └── ItemView.js          # Renderização do DOM, bind de eventos e sincronia com ViewModel
│   └── styles/
│       ├── theme.css            # Tokens semânticos de cores, fontes e raio de borda
│       ├── input.css            # Importa o Tailwind + theme.css + regras pontuais
│       └── output.css           # Gerado pelo CLI do Tailwind
├── package.json
└── .gitignore