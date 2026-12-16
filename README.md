# Estudia

Aplicação web client-side para praticar simulados de concurso. O projeto usa JavaScript nativo com módulos ES, Tailwind CSS e arquitetura MVVM, sem framework JavaScript.

## Funcionalidades

- **Simulado completo:** 50 questões em 180 minutos, distribuídas conforme a prova: 10 de Língua Portuguesa, 10 de Matemática, 5 de Raciocínio Lógico e 25 de Conhecimentos Específicos.
- **Simulado personalizado:** seleção de disciplina, conteúdos, quantidade de questões e opção de usar cronômetro.
- **Modo treino:** sem cronômetro, com feedback e explicação assim que cada resposta é escolhida. As respostas ficam salvas para retomar uma sessão interrompida.
- **Navegação e revisão:** painel de questões, marcação para revisão, respostas alteráveis antes da finalização e gabarito comentado depois.
- **Desempenho:** resultados gerais e por disciplina e conteúdo.
- **Histórico local:** resultados e simulados em andamento são salvos no `localStorage` do navegador. O histórico mantém até 30 sessões e recomenda conteúdos de treino com menor aproveitamento acumulado.
- **Banco de Conhecimentos Específicos:** 2.375 questões distribuídas pelos 14 tópicos do edital. As questões são geradas a partir de conceitos, definições e cenários em diferentes formatos; algumas variações avaliam o mesmo conceito. Revise as respostas com materiais oficiais.

Não há backend: os dados ficam no navegador utilizado e não são sincronizados entre dispositivos.

## Requisitos

- Node.js e npm. Recomenda-se Node.js 20 ou superior.
- Um navegador moderno.

## Instalação e execução

Na raiz do projeto, no PowerShell do Windows:

```powershell
npm.cmd install
npm.cmd run build:css
npm.cmd start
```

Abra [http://localhost:5173](http://localhost:5173).

O CSS é gerado pelo Tailwind e ignorado pelo Git. Por isso, execute `npm.cmd run build:css` após clonar o projeto e sempre que alterar classes ou estilos que precisem entrar no CSS compilado.

Para recompilar o CSS automaticamente durante o desenvolvimento:

```powershell
npm.cmd run watch:css
```

Em outros terminais, como Git Bash, os comandos podem ser executados sem o sufixo `.cmd` (por exemplo, `npm install`).

## Testes

Execute na raiz do projeto:

```powershell
npm.cmd test
```

Os testes validam a cobertura do banco, a quantidade e unicidade das questões de Conhecimentos Específicos, a distribuição da prova completa, os filtros e os resultados.

## Estrutura do projeto

```text
index.html
src/
├── core/                 # EventEmitter, helpers de DOM e formatação
├── data/                 # Edital e questões por disciplina
├── models/               # Banco de questões, simulado e histórico
├── viewmodels/           # Estado observável e comandos da aplicação
├── views/                # Renderização e interação com a interface
└── styles/               # Tokens, entrada e CSS gerado pelo Tailwind
tests/
└── app.test.js
```

### Questões

- Questões individuais ficam em `src/data/questions.*.js`, usando a fábrica `q` de `src/data/questionFactory.js`.
- O banco ampliado de Conhecimentos Específicos e seus formatos de pergunta ficam em `src/data/questions.esp.pool.js`.
- Os tópicos e a quantidade oficial por disciplina são definidos em `src/data/syllabus.js`.
- `src/data/questions.js` combina os bancos e atribui os identificadores utilizados pelos simulados.

As respostas são embaralhadas durante a montagem de cada simulado. Não altere a ordem de referência no banco sem atualizar também o índice da resposta correta.

### Estilos

- Edite os tokens de cores, fontes e bordas em `src/styles/theme.css`.
- Edite as diretivas Tailwind em `src/styles/input.css`.
- `src/styles/output.css` é um arquivo gerado; não o edite manualmente.
