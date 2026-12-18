import type { Locale } from './locale';

const en = {
  meta: {
    title: 'Matheus Alecksander · Full-Stack Software Engineer',
    description:
      'Senior full-stack software engineer with 4+ years of experience (Node.js, TypeScript, React). A scroll through the road that got me here.',
  },
  nav: { journey: 'Journey', projects: 'Projects', contact: 'Contact', language: 'Language', skip: 'Skip to content' },
  hero: {
    kicker: 'Matheus Alecksander',
    title: ['Full-Stack', 'Software Engineer'],
    lead: 'I’m a senior engineer with 4+ years of experience. At a logistics group, I look after the legacy system and the architecture of the new platform, and I’ve taught web development at Harve since 2023. Main stack: Node.js, TypeScript and React.',
    cta: 'Start the journey',
    cv: 'Download CV',
    scroll: 'scroll',
  },
  prologue: {
    km: '2016',
    place: 'Instituto Educação Solidária · until 2022',
    title: 'Before the code',
    text: 'Six years in administrative operations: spreadsheets, processes and people. In 2022 I closed the folder and opened the editor.',
  },
  lw: {
    km: '2022',
    place: 'LW Tecnologia · until 2024',
    title: 'From PHP to microservices',
    role: 'Developer I → II → Mid-level: two promotions in 15 months',
    stack: ['AWS', 'Microservices'],
    panels: [
      {
        title: 'Plates, vehicle tax and licensing',
        text: 'I started as Developer I on a fleet-management SaaS: a PHP system for vehicle paperwork, integrated with Brazil’s state DMVs (Detran) for plates, annual vehicle tax (IPVA) and licensing.',
      },
      {
        title: 'LW Débitos, now Consulta Fácil',
        text: 'I worked on the architecture and build of its event-driven microservices and on the customer web platform, connected to government agencies, where clients pay vehicle tax, licensing and other debts. I integrated payment systems and financial software for bank reconciliation.',
      },
      {
        title: 'One refresh and it was all gone',
        text: 'Upload and validation ran in the client’s browser: 2–3 minutes on average, and a power cut, a dropped connection or an accidental refresh could wipe out all progress. I redesigned it as a cloud pipeline: S3, SQS, a consumer microservice and live progress over WebSocket.',
      },
      {
        title: 'Every row accounted for',
        text: 'Server-side, processing dropped to 30–90 seconds on average, a refresh lost nothing, and clients were free to do other work. Failed rows came back in an .xlsx with the reason for each, ready to fix and re-upload; valid vehicles went straight to the debt search.',
      },
    ],
    payments: 'payments · reconciliation',
    caseLink: 'Read the case study',
    pipeline: { steps: ['Upload', 'S3', 'SQS', 'Consumer', 'WebSocket'], progress: 'processing rows', errors: 'errors.xlsx' },
    stats: [
      ['2–3 min', 'before, in the browser'],
      ['30–90 s', 'after, in the cloud'],
      ['2', 'promotions in 15 months'],
    ],
  },
  harve: {
    km: '2023',
    place: 'Harve · to date',
    title: 'In front of the class',
    role: 'Full-stack instructor, running in parallel the whole way',
    panels: [
      {
        title: 'Teaching people to build with AI',
        text: 'Since 2023 I’ve taught AI-assisted web development to adult cohorts, and I co-author the course content. More than 100 students have been through my classes, rated 4.75/5 on average over the last three years.',
      },
      {
        title: 'My modules',
        text: 'Git & GitHub, JavaScript + TypeScript, Node.js and Mobile with PWA and Capacitor: from the first commit to an app installed on the phone.',
      },
      {
        title: 'Mentoring and code review',
        text: 'I mentor students one-on-one and review their code, from fundamentals to complete projects. Explaining technical decisions became part of how I lead.',
      },
      {
        title: 'On the product side too',
        text: 'From 2024 to 2025 I was also a full-stack developer at Harve: edtech products with React, TypeScript and AWS, and generative AI features with the OpenAI API. I led code reviews and mentored junior developers.',
      },
    ],
    board: ['Git & GitHub', 'JS → TS', 'Node.js', 'PWA + Capacitor'],
    install: 'Install app',
    review: ['Great function name!', 'What about extracting this?', 'Approved ✓'],
    stats: [
      ['4.75/5', 'average rating, last 3 years'],
      ['100+', 'students in my classes'],
    ],
  },
  rapido: {
    km: '2025',
    place: 'Grupo Rápido Latina · to date',
    title: 'The distribution center',
    role: 'Senior Software Engineer · Development Lead',
    stack: ['DigitalOcean', 'Docker', 'CI/CD'],
    panels: [
      {
        title: 'Leading the team and the infrastructure',
        text: 'I lead the dev team and own the infrastructure. When I arrived, the legacy PHP system ran on a single VPS at Locaweb and went down 2–3 times a day. I migrated it to DigitalOcean, tuned the servers and database, improved queries and added indexes. Operations haven’t reported an outage in over 8 months.',
      },
      {
        title: 'From 15% to 80%+ on the first try',
        text: 'We send about 2,000 status updates an hour, and only around 300 reached clients on the first attempt. I redesigned delivery with Node.js/TypeScript microservices and background workers: now it’s 1,600 to 1,900.',
      },
      {
        title: 'From scratch: a TMS and a new platform',
        text: 'With one other developer, I built a reverse-logistics TMS from scratch: I architected and prototyped it and built the web and mobile BFFs and the web portal; the other dev built the Flutter app. I also own the architecture of the new operations platform.',
      },
      {
        title: 'AI checking delivery proofs',
        text: 'I built a service that checks photos of delivery receipts with OCR and computer vision: 86% verdict accuracy on 50 real cases. It went to production in shadow mode, without affecting operations, so we could measure before trusting it.',
      },
    ],
    statuses: ['Picked up', 'In transit', 'Delivered'],
    hub: { center: 'Platform', nodes: ['Payouts', 'Pricing', 'ERP', 'Portal', 'Dashboard', 'App'] },
    scan: { ok: 'approved ✓', shadow: 'shadow mode' },
    stats: [
      ['80%+', 'delivered on the 1st try (was 15%)'],
      ['99.99%', 'uptime on the legacy system'],
      ['86%', 'accuracy on 50 real cases'],
    ],
  },
  projects: {
    title: 'Side projects',
    lead: 'Things I build on my own time, to learn and to be useful.',
    items: [
      {
        name: 'Congress Monitor',
        text: 'A web app to follow Brazil’s Chamber of Deputies and Federal Senate: members, votes, bills and agenda, straight from the official open-data APIs, with caching and rate limiting.',
        stack: ['TypeScript', 'Fastify', 'React 19', 'TanStack Query', 'Tailwind', 'Vitest', 'pnpm monorepo', 'CI'],
        link: 'https://github.com/matheusalecksander/app-monitoramento',
        linkLabel: 'Code on GitHub',
        live: 'https://monitor-congresso.up.railway.app/',
        liveLabel: 'See it live',
      },
      {
        name: 'claude-devteam',
        text: 'A Claude Code plugin that turns one agent into a development team: a tech-lead session plans and delegates to 10 specialized subagents (PO, QA, implementer, designer, oracle and more), each on the model its job calls for, with TDD, per-goal quality gates and my OK before every commit.',
        stack: ['Claude Code', 'Subagents', 'Hooks', 'Skills', 'GitHub Projects', 'whisper.cpp'],
        link: 'https://github.com/matheusalecksander/claude-devteam',
        linkLabel: 'Code on GitHub',
        case: 'devteam',
        caseLabel: 'Read the case study',
      },
    ],
  },
  contact: {
    title: 'Next stop: your team?',
    text: 'I’m open to remote senior full-stack roles.',
    email: 'Email me',
    cv: 'Download CV',
  },
  footer: 'Built with Astro, GSAP and Lenis.',
};

type Dict = typeof en;

const pt: Dict = {
  meta: {
    title: 'Matheus Alecksander · Engenheiro de Software Fullstack',
    description:
      'Engenheiro de software full stack sênior, com mais de 4 anos de experiência (Node.js, TypeScript, React). Uma rolagem pela estrada que me trouxe até aqui.',
  },
  nav: { journey: 'Trajetória', projects: 'Projetos', contact: 'Contato', language: 'Idioma', skip: 'Pular para o conteúdo' },
  hero: {
    kicker: 'Matheus Alecksander',
    title: ['Engenheiro de Software', 'Fullstack'],
    lead: 'Sou engenheiro sênior, com mais de 4 anos de experiência. Num grupo de logística, cuido do sistema legado e da arquitetura da plataforma nova, e dou aulas de desenvolvimento web na Harve desde 2023. Stack principal: Node.js, TypeScript e React.',
    cta: 'Começar a viagem',
    cv: 'Baixar CV',
    scroll: 'role',
  },
  prologue: {
    km: '2016',
    place: 'Instituto Educação Solidária · até 2022',
    title: 'Antes do código',
    text: 'Seis anos em rotinas administrativas: planilhas, processos e pessoas. Em 2022 fechei a pasta e abri o editor.',
  },
  lw: {
    km: '2022',
    place: 'LW Tecnologia · até 2024',
    title: 'Do PHP aos microsserviços',
    role: 'Dev I → II → Pleno: duas promoções em 15 meses',
    stack: ['AWS', 'Microsserviços'],
    panels: [
      {
        title: 'Emplacamento, IPVA e licenciamento',
        text: 'Comecei como Dev I num SaaS de gestão de frotas: um sistema PHP de documentação veicular, integrado aos Detrans para emplacamento, IPVA e licenciamento.',
      },
      {
        title: 'LW Débitos, hoje Consulta Fácil',
        text: 'Atuei na arquitetura e na criação dos microsserviços orientados a eventos e na plataforma web dos clientes, conectada aos órgãos de trânsito, para pagar IPVA, licenciamento e outros débitos. Integrei sistemas de pagamento e softwares financeiros para conciliação bancária.',
      },
      {
        title: 'Um F5 e tudo se perdia',
        text: 'Upload e validação rodavam no navegador do cliente: 2 a 3 minutos em média, e uma queda de luz, de internet ou um F5 sem querer podia jogar tudo fora. Redesenhei como pipeline na nuvem: S3, SQS, um microsserviço consumidor e progresso ao vivo via WebSocket.',
      },
      {
        title: 'Nenhuma linha perdida',
        text: 'No servidor, o processamento caiu para 30 a 90 s em média, sem risco de perda, e o cliente ficava livre para outras tarefas. Erros voltavam num .xlsx com o motivo por linha, pronto para corrigir e reenviar; veículos válidos iam direto à busca de débitos.',
      },
    ],
    payments: 'pagamentos · conciliação',
    caseLink: 'Ler o estudo de caso',
    pipeline: { steps: ['Upload', 'S3', 'SQS', 'Consumer', 'WebSocket'], progress: 'processando linhas', errors: 'erros.xlsx' },
    stats: [
      ['2–3 min', 'antes, no navegador'],
      ['30–90 s', 'depois, na nuvem'],
      ['2', 'promoções em 15 meses'],
    ],
  },
  harve: {
    km: '2023',
    place: 'Harve · até hoje',
    title: 'Na frente da turma',
    role: 'Instrutor full stack, em paralelo durante toda a estrada',
    panels: [
      {
        title: 'Ensinando a construir com IA',
        text: 'Desde 2023 dou aulas de desenvolvimento web com IA para turmas de adultos e sou coautor do conteúdo do curso. Mais de 100 alunos já passaram pelas minhas aulas, com avaliação média de 4,75/5 nos últimos três anos.',
      },
      {
        title: 'Meus módulos',
        text: 'Git e GitHub, JavaScript + TypeScript, Node.js e Mobile com PWA e Capacitor: do primeiro commit ao app instalado no celular.',
      },
      {
        title: 'Mentoria e code review',
        text: 'Acompanho alunos individualmente e reviso o código deles, dos fundamentos ao projeto completo. Explicar decisões técnicas virou parte de como eu lidero.',
      },
      {
        title: 'Também do lado do produto',
        text: 'Entre 2024 e 2025 também fui dev full stack na Harve: produtos de edtech com React, TypeScript e AWS, e recursos de IA generativa com a API da OpenAI. Liderei code reviews e mentorei devs juniores.',
      },
    ],
    board: ['Git e GitHub', 'JS → TS', 'Node.js', 'PWA + Capacitor'],
    install: 'Instalar app',
    review: ['Ótimo nome de função!', 'Que tal extrair isso?', 'Aprovado ✓'],
    stats: [
      ['4,75/5', 'avaliação média em 3 anos'],
      ['+100', 'alunos nas minhas turmas'],
    ],
  },
  rapido: {
    km: '2025',
    place: 'Grupo Rápido Latina · até hoje',
    title: 'O centro de distribuição',
    role: 'Engenheiro de Software Sênior · Líder de Desenvolvimento',
    stack: ['DigitalOcean', 'Docker', 'CI/CD'],
    panels: [
      {
        title: 'Liderando o time e a infraestrutura',
        text: 'Lidero o time de dev e respondo pela infra. Quando cheguei, o sistema legado em PHP rodava numa VPS na Locaweb e caía 2 a 3 vezes por dia. Migrei tudo para a DigitalOcean, otimizei servidores e banco, melhorei consultas e criei índices. Há mais de 8 meses a operação não reclama de queda.',
      },
      {
        title: 'De 15% para 80%+ na primeira tentativa',
        text: 'Enviamos cerca de 2 mil atualizações de status por hora, e só umas 300 chegavam ao cliente na primeira tentativa. Redesenhei o envio com microsserviços e workers em Node.js/TypeScript: hoje são de 1.600 a 1.900.',
      },
      {
        title: 'Do zero: um TMS e uma plataforma nova',
        text: 'Com mais um dev, criei do zero um TMS de logística reversa: arquitetei, prototipei e desenvolvi os BFFs web e mobile e o portal web; o outro dev fez o app em Flutter. Também respondo pela arquitetura da nova plataforma de operações.',
      },
      {
        title: 'IA conferindo comprovantes',
        text: 'Construí um serviço que valida fotos de comprovantes de entrega com OCR e visão computacional: 86% de acerto em 50 casos reais. Foi para produção em modo sombra, sem afetar a operação, para medir antes de confiar.',
      },
    ],
    statuses: ['Coletado', 'Em trânsito', 'Entregue'],
    hub: { center: 'Plataforma', nodes: ['Repasse', 'Precificação', 'ERP', 'Portal', 'Dashboard', 'App'] },
    scan: { ok: 'aprovado ✓', shadow: 'modo sombra' },
    stats: [
      ['80%+', 'entregues na 1ª tentativa (eram 15%)'],
      ['99,99%', 'de uptime no sistema legado'],
      ['86%', 'de acerto em 50 casos reais'],
    ],
  },
  projects: {
    title: 'Projetos paralelos',
    lead: 'O que eu construo no meu tempo, para aprender e para ser útil.',
    items: [
      {
        name: 'Monitor do Congresso',
        text: 'Aplicação web para acompanhar a Câmara dos Deputados e o Senado Federal: parlamentares, votações, proposições e agenda, direto das APIs de dados abertos oficiais, com cache e rate limit.',
        stack: ['TypeScript', 'Fastify', 'React 19', 'TanStack Query', 'Tailwind', 'Vitest', 'monorepo pnpm', 'CI'],
        link: 'https://github.com/matheusalecksander/app-monitoramento',
        linkLabel: 'Código no GitHub',
        live: 'https://monitor-congresso.up.railway.app/',
        liveLabel: 'Ver no ar',
      },
      {
        name: 'claude-devteam',
        text: 'Plugin para o Claude Code que transforma um agente num time de desenvolvimento: uma sessão tech lead planeja e delega para 10 subagents especializados (PO, QA, implementer, designer, oracle e outros), cada um no modelo que a tarefa pede, com TDD, quality gates por goal e o meu OK antes de cada commit.',
        stack: ['Claude Code', 'Subagents', 'Hooks', 'Skills', 'GitHub Projects', 'whisper.cpp'],
        link: 'https://github.com/matheusalecksander/claude-devteam',
        linkLabel: 'Código no GitHub',
        case: 'devteam',
        caseLabel: 'Ler o estudo de caso',
      },
    ],
  },
  contact: {
    title: 'Próxima parada: o seu time?',
    text: 'Estou aberto a vagas remotas de full stack sênior.',
    email: 'Mande um e-mail',
    cv: 'Baixar CV',
  },
  footer: 'Feito com Astro, GSAP e Lenis.',
};

export const ui: Record<Locale, Dict> = { en, pt };
