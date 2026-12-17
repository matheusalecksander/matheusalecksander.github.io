import type { Locale } from './locale';

const en = {
  meta: {
    title: 'Matheus Alecksander · Senior Software Engineer, Tech Lead and Instructor',
    description:
      'Senior full-stack software engineer (Node.js, TypeScript, React) and tech lead. A scroll through the road that got me here.',
  },
  nav: { journey: 'Journey', projects: 'Projects', contact: 'Contact', language: 'Language', skip: 'Skip to content' },
  hero: {
    kicker: 'Matheus Alecksander',
    title: ['Senior Software Engineer', 'Tech Lead · Instructor'],
    lead: 'I lead development at a logistics group, looking after the legacy system and the architecture of the new platform, and I’ve taught web development at Harve since 2023. Main stack: Node.js, TypeScript and React.',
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
        title: 'Teaching how to build with AI',
        text: 'Since 2023 I teach AI-assisted web development to adult cohorts and take an active part in creating the course content.',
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
  },
  rapido: {
    km: '2025',
    place: 'Grupo Rápido Latina · to date',
    title: 'The distribution center',
    role: 'Senior Software Engineer · Development Lead',
    panels: [
      {
        title: 'Leading the team',
        text: 'I lead the group’s development team: architecture decisions, coding standards, code review and delivery planning, plus the DigitalOcean infrastructure with Docker and CI/CD.',
      },
      {
        title: '+85% status updates delivered',
        text: 'I redesigned the status-update delivery architecture with Node.js/TypeScript microservices and background workers. The delivery rate of client status updates went up 85%.',
      },
      {
        title: 'A brand-new operations platform',
        text: 'I own the architecture of a new platform: partner payouts, pricing engine, ERP integration, web portal, operations dashboard and mobile app.',
      },
      {
        title: 'AI checking delivery proofs',
        text: 'A service that validates photos of delivery receipts with OCR and computer vision: 86% accuracy on real cases, rolled out in shadow mode before operations relied on it.',
      },
    ],
    statuses: ['Picked up', 'In transit', 'Delivered'],
    hub: { center: 'Platform', nodes: ['Payouts', 'Pricing', 'ERP', 'Portal', 'Dashboard', 'App'] },
    scan: { ok: 'approved ✓', shadow: 'shadow mode' },
    stats: [
      ['+85%', 'client status updates delivered'],
      ['86%', 'accuracy validating delivery proofs'],
      ['6', 'fronts in the new platform'],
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
    ],
  },
  contact: {
    title: 'Next stop: your team?',
    text: 'I’m open to senior full-stack and tech lead roles, remote.',
    email: 'Email me',
    cv: 'Download CV',
  },
  footer: 'Built with Astro, GSAP and Lenis.',
};

type Dict = typeof en;

const pt: Dict = {
  meta: {
    title: 'Matheus Alecksander · Engenheiro de Software Sênior, Tech Lead e Professor',
    description:
      'Engenheiro de software full stack sênior (Node.js, TypeScript, React) e tech lead. Uma rolagem pela estrada que me trouxe até aqui.',
  },
  nav: { journey: 'Trajetória', projects: 'Projetos', contact: 'Contato', language: 'Idioma', skip: 'Pular para o conteúdo' },
  hero: {
    kicker: 'Matheus Alecksander',
    title: ['Engenheiro de Software Sênior', 'Tech Lead · Professor'],
    lead: 'Lidero o desenvolvimento num grupo de logística, cuidando do sistema legado e da arquitetura da plataforma nova, e dou aulas de desenvolvimento web na Harve desde 2023. Stack principal: Node.js, TypeScript e React.',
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
        text: 'Desde 2023 dou aulas de desenvolvimento web com IA para turmas de adultos e participo ativamente da criação do conteúdo das aulas.',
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
  },
  rapido: {
    km: '2025',
    place: 'Grupo Rápido Latina · até hoje',
    title: 'O centro de distribuição',
    role: 'Engenheiro de Software Sênior · Líder de Desenvolvimento',
    panels: [
      {
        title: 'Liderando o time',
        text: 'Lidero o time de desenvolvimento do grupo: decisões de arquitetura, padrões de código, code review e planejamento das entregas, além da infraestrutura na DigitalOcean com Docker e CI/CD.',
      },
      {
        title: '+85% de status entregues',
        text: 'Redesenhei a arquitetura de envio de atualizações de status com microsserviços e workers em Node.js/TypeScript. A taxa de status entregues aos clientes subiu 85%.',
      },
      {
        title: 'Uma plataforma de operações nova',
        text: 'Sou responsável pela arquitetura de uma nova plataforma: repasse a parceiros, motor de precificação, integração com ERP, portal web, dashboard de operações e app mobile.',
      },
      {
        title: 'IA conferindo comprovantes',
        text: 'Um serviço que valida fotos de comprovantes de entrega com OCR e visão computacional: 86% de acerto em casos reais, implantado em modo sombra antes de a operação confiar nele.',
      },
    ],
    statuses: ['Coletado', 'Em trânsito', 'Entregue'],
    hub: { center: 'Plataforma', nodes: ['Repasse', 'Precificação', 'ERP', 'Portal', 'Dashboard', 'App'] },
    scan: { ok: 'aprovado ✓', shadow: 'modo sombra' },
    stats: [
      ['+85%', 'de status entregues aos clientes'],
      ['86%', 'de acerto na validação de comprovantes'],
      ['6', 'frentes na nova plataforma'],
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
    ],
  },
  contact: {
    title: 'Próxima parada: o seu time?',
    text: 'Estou aberto a vagas de full stack sênior e tech lead, remotas.',
    email: 'Mande um e-mail',
    cv: 'Baixar CV',
  },
  footer: 'Feito com Astro, GSAP e Lenis.',
};

export const ui: Record<Locale, Dict> = { en, pt };
