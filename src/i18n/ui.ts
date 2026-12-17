import type { Locale } from './locale';

const en = {
  meta: {
    title: 'Matheus Alecksander · Senior Software Engineer',
    description:
      'Senior full-stack software engineer (Node.js, TypeScript, React) and tech lead. A scroll through the road that got me here.',
  },
  nav: { journey: 'Journey', projects: 'Projects', contact: 'Contact', language: 'Language', skip: 'Skip to content' },
  hero: {
    kicker: 'Senior Software Engineer · Tech Lead',
    title: ['I build software', 'that moves things.'],
    lead: 'Node.js, TypeScript and React in production: vehicle paperwork, classrooms and freight. Scroll and ride along the road that got me here.',
    cta: 'Start the journey',
    cv: 'Download CV',
    scroll: 'scroll',
  },
  prologue: {
    period: '2016 – 2022 · Instituto Educação Solidária',
    title: 'Before the code',
    text: 'Six years in administrative operations: spreadsheets, processes and people. In 2022 I closed the folder and opened the editor.',
  },
  lw: {
    period: '2022 – 2024 · LW Tecnologia',
    title: 'The vehicle-paperwork lane',
    role: 'Developer I → II → Mid-level: two promotions in 15 months',
    panels: [
      {
        title: 'Plates, IPVA and licensing',
        text: 'I started on a PHP system for vehicle documentation, integrating with the state traffic departments (Detran) to issue plates, IPVA and licensing.',
      },
      {
        title: 'LW Débitos, today Consulta Fácil',
        text: 'I worked on creating and architecting its event-driven microservices and on building the customer web platform, connected to government agencies to pay IPVA, licensing and other vehicle debts. I built integrations with payment systems, plus integrations with financial software for bank reconciliation.',
      },
      {
        title: 'Spreadsheets, moved to the cloud',
        text: 'Fleet operators uploaded huge spreadsheets that were processed in their own browser. I redesigned it as a cloud pipeline with real-time feedback.',
      },
      {
        title: 'Every row accounted for',
        text: 'Success, total or partial failure: failed rows came back as a new .xlsx with the reason for each one, ready to fix and re-upload. Valid vehicles went straight to the debt search.',
      },
    ],
    payments: 'payments · reconciliation',
    pipeline: { steps: ['Upload', 'S3', 'SQS', 'Consumer', 'WebSocket'], progress: 'processing rows', errors: 'errors.xlsx' },
    stats: [
      ['2', 'promotions in 15 months'],
      ['0', 'spreadsheets processed in the user’s browser'],
    ],
  },
  harve: {
    period: '2023 – today · Harve',
    title: 'The classroom lane',
    role: 'Full-stack instructor, running in parallel the whole way',
    items: [
      'I teach AI-assisted web development and co-create the course content.',
      'My modules: Git & GitHub, JavaScript + TypeScript, Node.js and Mobile (PWA and Capacitor).',
      'One-on-one mentoring and code review, from fundamentals to complete projects.',
      'Also built edtech products as a full-stack developer (2024 – 2025): React, TypeScript, AWS and generative AI with the OpenAI API.',
    ],
  },
  rapido: {
    period: '2025 – today · Grupo Rápido Latina',
    title: 'The distribution center',
    role: 'Senior Software Engineer · Development Lead',
    items: [
      'Lead the development team: architecture, standards, code review and delivery planning.',
      'Redesigned status-update delivery with Node.js/TypeScript workers: +85% of client status updates delivered.',
      'Architecture of a new operations platform: partner payouts, pricing engine, ERP integration, portal, dashboard and mobile app.',
      'AI delivery-proof validation: OCR and computer vision, 86% verdict accuracy, rolled out in shadow mode.',
    ],
  },
  upcoming: 'Scene under construction',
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
    title: 'Matheus Alecksander · Engenheiro de Software Sênior',
    description:
      'Engenheiro de software full stack sênior (Node.js, TypeScript, React) e tech lead. Uma rolagem pela estrada que me trouxe até aqui.',
  },
  nav: { journey: 'Trajetória', projects: 'Projetos', contact: 'Contato', language: 'Idioma', skip: 'Pular para o conteúdo' },
  hero: {
    kicker: 'Engenheiro de Software Sênior · Tech Lead',
    title: ['Eu construo software', 'que faz as coisas andarem.'],
    lead: 'Node.js, TypeScript e React em produção: documentação veicular, sala de aula e transporte de cargas. Role a página e venha pela estrada que me trouxe até aqui.',
    cta: 'Começar a viagem',
    cv: 'Baixar CV',
    scroll: 'role',
  },
  prologue: {
    period: '2016 – 2022 · Instituto Educação Solidária',
    title: 'Antes do código',
    text: 'Seis anos em rotinas administrativas: planilhas, processos e pessoas. Em 2022 fechei a pasta e abri o editor.',
  },
  lw: {
    period: '2022 – 2024 · LW Tecnologia',
    title: 'A faixa da documentação veicular',
    role: 'Dev I → II → Pleno: duas promoções em 15 meses',
    panels: [
      {
        title: 'Emplacamento, IPVA e licenciamento',
        text: 'Comecei num sistema PHP de documentação veicular, com integrações com os Detrans para emplacamento, IPVA e licenciamento.',
      },
      {
        title: 'LW Débitos, hoje Consulta Fácil',
        text: 'Atuei na criação e na arquitetura dos microsserviços orientados a eventos e no desenvolvimento da plataforma web dos clientes, conectada aos órgãos competentes para pagar IPVA, licenciamento e outros débitos veiculares. Realizei integrações com sistemas de pagamentos, além de integração com softwares financeiros para conciliação bancária.',
      },
      {
        title: 'Planilhas, agora na nuvem',
        text: 'Os operadores de frota subiam planilhas enormes que eram processadas no próprio navegador. Redesenhei isso como um pipeline na nuvem com retorno em tempo real.',
      },
      {
        title: 'Nenhuma linha perdida',
        text: 'Sucesso, falha total ou parcial: as linhas com erro voltavam num novo .xlsx com o motivo de cada uma, prontas para corrigir e reenviar. Os veículos válidos já seguiam para a busca de débitos.',
      },
    ],
    payments: 'pagamentos · conciliação',
    pipeline: { steps: ['Upload', 'S3', 'SQS', 'Consumer', 'WebSocket'], progress: 'processando linhas', errors: 'erros.xlsx' },
    stats: [
      ['2', 'promoções em 15 meses'],
      ['0', 'planilhas processadas no navegador do usuário'],
    ],
  },
  harve: {
    period: '2023 – hoje · Harve',
    title: 'A faixa da sala de aula',
    role: 'Instrutor full stack, em paralelo durante toda a estrada',
    items: [
      'Dou aulas de desenvolvimento web com IA e participo da criação do conteúdo.',
      'Meus módulos: Git e GitHub, JavaScript + TypeScript, Node.js e Mobile (PWA e Capacitor).',
      'Mentoria individual e code review, dos fundamentos ao projeto completo.',
      'Também construí produtos de edtech como dev full stack (2024 – 2025): React, TypeScript, AWS e IA generativa com a API da OpenAI.',
    ],
  },
  rapido: {
    period: '2025 – hoje · Grupo Rápido Latina',
    title: 'O centro de distribuição',
    role: 'Engenheiro de Software Sênior · Líder de Desenvolvimento',
    items: [
      'Lidero o time de desenvolvimento: arquitetura, padrões, code review e planejamento de entregas.',
      'Redesenhei o envio de atualizações de status com workers em Node.js/TypeScript: +85% de status entregues aos clientes.',
      'Arquitetura de uma nova plataforma de operações: repasse a parceiros, motor de precificação, integração com ERP, portal, dashboard e app.',
      'Validação de comprovantes de entrega com IA: OCR e visão computacional, 86% de acerto, implantada em modo sombra.',
    ],
  },
  upcoming: 'Cenário em construção',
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
