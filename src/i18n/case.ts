import type { Locale } from './locale';

// Estudos de caso (página /[lang]/<slug>/). back: âncora da home para onde o link de voltar aponta.
type Section = { title: string; paras?: string[]; steps?: string[]; list?: string[] };
type Case = { meta: string; title: string; context: string; back: string; backTo: string; sections: Section[]; stackLabel: string; stack: string[] };

const pt: Case = {
  meta: 'Estudo de caso: pipeline de planilhas na LW Tecnologia',
  title: 'Planilhas de 1.000 veículos sem prender o cliente na tela',
  context: 'LW Tecnologia, plataforma Consulta Fácil. Março e abril de 2024.',
  back: 'Voltar para a trajetória',
  backTo: 'journey',
  sections: [
    {
      title: 'O problema',
      paras: [
        'Para buscar débitos de uma frota, os clientes subiam uma planilha com os veículos: em média 200 linhas, as maiores com 1.000. Cada linha era validada (placa, Renavam, chassi e UF) e gerava de 2 a 4 inserções no banco. Uma planilha média virava de 400 a 800 gravações, todas disparadas a partir do navegador do cliente.',
        'Levava de 2 a 3 minutos, com a aba aberta o tempo todo. Uma queda de luz, de internet ou um F5 sem querer jogava o trabalho fora, e o cliente recomeçava do zero. Com cerca de 10 usuários por dia, isso virava chamado de “o sistema caiu” ou “está lento” com frequência.',
      ],
    },
    {
      title: 'A decisão',
      paras: [
        'O time concordou que o processamento precisava sair do navegador. Na mesa havia três caminhos: rodar direto no servidor, mandar para um processo em segundo plano ou usar Lambda.',
        'O que pesou foi uma exigência: o cliente tinha que continuar vendo o progresso ao vivo, linha a linha. Desenhei uma arquitetura orientada a eventos que mantinha esse retorno em tempo real; o time aprovou e implementamos juntos.',
      ],
    },
    {
      title: 'Como funciona',
      steps: [
        'O arquivo sobe direto para o S3.',
        'Um evento entra numa fila SQS.',
        'Um consumidor em Node.js, rodando em EC2, lê a planilha em streams, sem carregar o arquivo inteiro na memória, valida e grava linha a linha.',
        'O progresso chega ao navegador via WebSocket.',
        'No fim, as linhas com erro voltam num .xlsx com o motivo de cada uma, pronto para corrigir e reenviar. Os veículos válidos seguem direto para a busca de débitos.',
      ],
      paras: ['Se algo falha, a mensagem é reprocessada automaticamente. Se continuar falhando, vai para uma fila separada (DLQ): nenhuma planilha se perde em silêncio.'],
    },
    {
      title: 'A parte difícil',
      paras: [
        'Não foi a fila, foi a conversa entre as três pontas: a aplicação web, o WebSocket e o consumidor. Um usuário podia ter mais de um upload em andamento, e cada atualização de progresso tinha que chegar só para quem enviou aquela planilha, sem cruzar com a de outro cliente e sem se perder no caminho.',
        'Cada upload recebia um identificador idempotente, ligado ao ID do usuário logado, e cada usuário tinha a sua própria conexão WebSocket. Assim, toda atualização tinha um destino certo.',
      ],
    },
    {
      title: 'Resultado',
      list: [
        'O processamento caiu de 2 a 3 minutos para 30 a 90 segundos em média, com as gravações acontecendo perto do banco. O cliente fica livre para usar o sistema enquanto isso.',
        'Os chamados sobre queda e lentidão caíram drasticamente.',
        'Os clientes passaram a mandar planilhas maiores. A maior que processamos teve 5 mil registros, em cerca de 3 minutos.',
        'A migração levou duas sprints, uns 30 dias corridos, até ficar 100%, validada com uma bateria grande de testes manuais.',
      ],
    },
  ],
  stackLabel: 'Stack',
  stack: ['Node.js', 'AWS S3', 'SQS', 'EC2', 'WebSocket'],
};

const en: Case = {
  meta: 'Case study: spreadsheet pipeline at LW Tecnologia',
  title: '1,000-vehicle spreadsheets without keeping the customer stuck on the screen',
  context: 'LW Tecnologia, Consulta Fácil platform. March and April 2024.',
  back: 'Back to the journey',
  backTo: 'journey',
  sections: [
    {
      title: 'The problem',
      paras: [
        'To look up a fleet’s debts, customers uploaded a spreadsheet of vehicles: 200 rows on average, up to 1,000. Each row was validated (plate, Renavam, chassis number and state) and produced 2 to 4 database inserts. An average spreadsheet meant 400 to 800 writes, all fired from the customer’s browser.',
        'It took 2 to 3 minutes, with the tab open the whole time. A power cut, a dropped connection or an accidental refresh threw the work away, and the customer started over. With about 10 users a day, that often turned into “the system is down” or “it’s slow” tickets.',
      ],
    },
    {
      title: 'The decision',
      paras: [
        'The team agreed the processing had to leave the browser. There were three options on the table: run it straight on the server, hand it to a background job, or use Lambda.',
        'One requirement settled it: customers still had to see progress live, row by row. I designed an event-driven architecture that kept that real-time feedback; the team approved it and we built it together.',
      ],
    },
    {
      title: 'How it works',
      steps: [
        'The file goes straight to S3.',
        'An event lands in an SQS queue.',
        'A Node.js consumer on EC2 reads the spreadsheet as a stream, without loading the whole file into memory, and validates and writes row by row.',
        'Progress reaches the browser over WebSocket.',
        'At the end, rows with errors come back in an .xlsx with the reason for each one, ready to fix and resend. Valid vehicles go straight to the debt lookup.',
      ],
      paras: ['If something fails, the message is retried automatically. If it keeps failing, it goes to a separate queue (DLQ): no spreadsheet is lost silently.'],
    },
    {
      title: 'The hard part',
      paras: [
        'It wasn’t the queue, it was the conversation between three ends: the web app, the WebSocket and the consumer. A user could have more than one upload running, and every progress update had to reach only the person who sent that spreadsheet, without crossing into another customer’s and without getting lost on the way.',
        'Each upload got an idempotent identifier tied to the logged-in user’s ID, and each user had their own WebSocket connection. That gave every update a single destination.',
      ],
    },
    {
      title: 'Result',
      list: [
        'Processing dropped from 2–3 minutes to 30–90 seconds on average, with writes happening next to the database. Customers are free to keep using the system meanwhile.',
        'Tickets about downtime and slowness dropped sharply.',
        'Customers started sending bigger spreadsheets. The largest we processed had 5,000 records, in about 3 minutes.',
        'The migration took two sprints, about 30 calendar days, to be fully done, checked with a large round of manual testing.',
      ],
    },
  ],
  stackLabel: 'Stack',
  stack: ['Node.js', 'AWS S3', 'SQS', 'EC2', 'WebSocket'],
};

const devteamPt: Case = {
  meta: 'Estudo de caso: claude-devteam, um time de subagents especializados para o Claude Code',
  title: 'Um time de desenvolvimento dentro do terminal',
  context: 'Projeto pessoal, plugin open source para o Claude Code. Dezembro de 2026.',
  back: 'Voltar para os projetos',
  backTo: 'projects',
  sections: [
    {
      title: 'O problema',
      paras: [
        'Uso agentes de código no dia a dia, liderando o time e mantendo vários sistemas ao mesmo tempo. Com um único agente fazendo tudo, três coisas me incomodavam: o modelo mais caro gastava tempo com lint e typo, planejamento e execução se misturavam na mesma conversa, e quem escrevia o código era o mesmo que dizia que estava pronto.',
        'Faltava o que um time de verdade tem: papéis separados, alguém que revisa o trabalho do outro e um processo que não depende de boa vontade.',
      ],
    },
    {
      title: 'A ideia',
      paras: [
        'Montar um time de subagents especializados, cada um com instruções, ferramentas e modelo próprios, e uma sessão principal que funciona como tech lead: entende o pedido, planeja, delega para o especialista certo, integra os resultados e verifica o que foi entregue.',
        'O custo segue a dificuldade. Tarefas mecânicas (lint, renomes, documentação, busca de docs) vão para o Haiku; o trabalho do dia a dia (implementar, testar, desenhar telas, cuidar do backlog) vai para o Sonnet; e o modelo mais forte só entra em decisões de arquitetura e bugs que resistiram a uma primeira tentativa.',
      ],
    },
    {
      title: 'O time',
      list: [
        'Orchestrator: a sessão principal. Suas instruções são injetadas por um hook de SessionStart, então toda sessão já começa como tech lead.',
        'oracle: arquitetura, trade-offs difíceis de reverter e bugs teimosos. Só aconselha, não edita.',
        'po e qa: transformam pedidos em histórias com critérios de aceite e derivam deles os casos de teste e os quality gates, antes de qualquer código.',
        'implementer e designer: código e interface, a partir de um plano claro. Vários implementers podem rodar em paralelo, desde que em arquivos diferentes.',
        'fixer, docs e librarian: ajustes mecânicos, mensagens de commit e changelog, e documentação de bibliotecas (context7 primeiro, web depois).',
        'observer e transcriber: leem screenshots, mockups e PDFs, e transcrevem áudios do WhatsApp e de reuniões com whisper.cpp rodando local.',
      ],
    },
    {
      title: 'Como trabalha no dia a dia',
      steps: [
        'O pedido chega e o orchestrator anuncia o trilho: rápido, para uma correção pontual, ou completo, para features e mudanças que tocam banco, contrato ou mais de um módulo.',
        'No trilho completo, po e qa trabalham em paralelo: histórias, critérios de aceite e os gates que vão provar que está pronto.',
        'O plano é dividido em goals e revisado comigo antes de começar.',
        'O código é escrito numa git worktree própria, criada de origin/main. O checkout principal nunca é tocado.',
        'Para cada goal: teste falhando, código, gate local completo (format, lint, typecheck, testes e build) e auto-review do diff.',
        'O diff é apresentado e o trabalho para ali. Commit só com o meu OK; push e PR, só quando eu mandar.',
      ],
      paras: [
        'Fora do código, o po mantém o backlog no GitHub Projects e a base de planejamento (visão, brainstorms, requisitos e ADRs em markdown versionado). Uma skill gera o relatório de desenvolvimento em PDF para a gestão a partir do board, das issues e dos PRs do período, sem inventar números. E um plugin à parte, o session-panel, mostra num painel lateral os limites de uso, o contexto, o custo e quais subagents estão rodando, com qual modelo.',
      ],
    },
    {
      title: 'A parte difícil',
      paras: [
        'Não foi escrever os agentes, foi decidir o que confiar ao prompt e o que garantir pela ferramenta. Instrução escrita o modelo pode desviar; restrição de ferramenta, não. Por isso os agentes que só leem (oracle, librarian, observer e transcriber) têm a edição bloqueada no próprio frontmatter, e o orchestrator não aceita o relato de um subagent: roda os gates de novo e o qa reporta cada um com a saída real.',
        'O outro ponto foi o briefing. Um subagent não vê a conversa, então cada delegação precisa levar objetivo, arquivos, restrições, critério de pronto e o que devolver. Boa parte do trabalho foi ensinar o orchestrator a escrever esse briefing bem.',
        'Também separei o que é do repositório do que é do meu ambiente: board, base de planejamento e conta do gh ficam num arquivo local, fora do git, que o hook anexa às instruções. O plugin pode ser público sem expor nada da empresa.',
      ],
    },
    {
      title: 'Resultado',
      list: [
        'É o jeito como eu trabalho hoje: do backlog ao PR, cada task passa pelo mesmo processo, com o meu OK antes de cada commit.',
        'O modelo caro deixou de fazer trabalho barato, e cada especialista recebe só o contexto de que precisa.',
        'Áudios, prints de erro e relatórios para a gestão, que antes eram trabalho manual, viraram parte do fluxo.',
        'Limite honesto: a maior parte do processo vive nas instruções dos agentes. O que é verificado por máquina são os gates do projeto-alvo, as restrições de ferramenta e o meu OK. O plugin em si ainda não tem CI; só o session-panel tem testes.',
      ],
    },
  ],
  stackLabel: 'Stack',
  stack: ['Claude Code', 'Subagents', 'Hooks', 'Skills', 'GitHub Projects', 'whisper.cpp', 'Pandoc + Typst'],
};

const devteamEn: Case = {
  meta: 'Case study: claude-devteam, a team of specialized subagents for Claude Code',
  title: 'A development team inside the terminal',
  context: 'Side project, open-source plugin for Claude Code. December 2026.',
  back: 'Back to the projects',
  backTo: 'projects',
  sections: [
    {
      title: 'The problem',
      paras: [
        'I use coding agents every day, while leading the team and looking after several systems at once. With a single agent doing everything, three things bothered me: the most expensive model spent time on lint and typos, planning and execution got mixed up in the same conversation, and whoever wrote the code was also the one who said it was done.',
        'It lacked what a real team has: separate roles, someone who reviews someone else’s work, and a process that doesn’t depend on goodwill.',
      ],
    },
    {
      title: 'The idea',
      paras: [
        'Build a team of specialized subagents, each with its own instructions, tools and model, and a main session that acts as tech lead: it understands the request, plans, delegates to the right specialist, integrates the results and checks what was delivered.',
        'Cost follows difficulty. Mechanical tasks (lint, renames, docs, library lookups) go to Haiku; everyday work (implementing, testing, designing screens, grooming the backlog) goes to Sonnet; and the strongest model only steps in for architecture decisions and bugs that survived a first attempt.',
      ],
    },
    {
      title: 'The team',
      list: [
        'Orchestrator: the main session. Its instructions are injected by a SessionStart hook, so every session starts as tech lead.',
        'oracle: architecture, hard-to-reverse trade-offs and stubborn bugs. It only advises, it doesn’t edit.',
        'po and qa: turn requests into stories with acceptance criteria and derive test cases and quality gates from them, before any code.',
        'implementer and designer: code and UI from a clear plan. Several implementers can run in parallel, as long as they touch different files.',
        'fixer, docs and librarian: mechanical fixes, commit messages and changelogs, and library docs (context7 first, then the web).',
        'observer and transcriber: read screenshots, mockups and PDFs, and transcribe WhatsApp and meeting audio with whisper.cpp running locally.',
      ],
    },
    {
      title: 'How it works day to day',
      steps: [
        'A request comes in and the orchestrator announces the track: fast, for a one-off fix, or full, for features and changes that touch the database, a contract or more than one module.',
        'On the full track, po and qa work in parallel: stories, acceptance criteria and the gates that will prove it’s done.',
        'The plan is split into goals and reviewed with me before anything starts.',
        'Code is written in its own git worktree, created from origin/main. The main checkout is never touched.',
        'For each goal: a failing test, the code, the full local gate (format, lint, typecheck, tests and build) and a self-review of the diff.',
        'The diff is presented and work stops there. Commits only happen with my OK; push and PR, only when I say so.',
      ],
      paras: [
        'Beyond code, the po keeps the backlog in GitHub Projects and the planning base (vision, brainstorms, requirements and ADRs in versioned markdown). A skill builds the development report for management as a PDF from the board, issues and PRs of the period, without making up numbers. And a separate plugin, session-panel, shows usage limits, context, cost and which subagents are running, on which model, in a side panel.',
      ],
    },
    {
      title: 'The hard part',
      paras: [
        'It wasn’t writing the agents, it was deciding what to trust to the prompt and what to enforce through the tool. A model can drift from written instructions; it can’t get around a tool restriction. That’s why the read-only agents (oracle, librarian, observer and transcriber) have editing blocked in their own frontmatter, and the orchestrator doesn’t take a subagent’s word for it: it runs the gates again and the qa reports each one with the real output.',
        'The other point was the briefing. A subagent doesn’t see the conversation, so every delegation has to carry the goal, files, constraints, definition of done and what to return. A good part of the work was teaching the orchestrator to write that briefing well.',
        'I also split what belongs to the repository from what belongs to my environment: board, planning base and gh account live in a local file, outside git, that the hook appends to the instructions. The plugin can be public without exposing anything from work.',
      ],
    },
    {
      title: 'Result',
      list: [
        'It’s how I work today: from backlog to PR, every task goes through the same process, with my OK before each commit.',
        'The expensive model stopped doing cheap work, and each specialist gets only the context it needs.',
        'Audio messages, error screenshots and reports for management, which used to be manual work, became part of the flow.',
        'Honest limit: most of the process lives in the agents’ instructions. What a machine checks are the target project’s gates, the tool restrictions and my OK. The plugin itself has no CI yet; only session-panel has tests.',
      ],
    },
  ],
  stackLabel: 'Stack',
  stack: ['Claude Code', 'Subagents', 'Hooks', 'Skills', 'GitHub Projects', 'whisper.cpp', 'Pandoc + Typst'],
};

export const cases: Record<string, Record<Locale, Case>> = {
  pipeline: { pt, en },
  devteam: { pt: devteamPt, en: devteamEn },
};
