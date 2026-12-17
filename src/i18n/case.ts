import type { Locale } from './locale';

// Estudo de caso do pipeline de planilhas da LW (página /[lang]/pipeline/).
type Section = { title: string; paras?: string[]; steps?: string[]; list?: string[] };
type Case = { meta: string; title: string; context: string; back: string; sections: Section[]; stackLabel: string; stack: string[] };

const pt: Case = {
  meta: 'Estudo de caso: pipeline de planilhas na LW Tecnologia',
  title: 'Planilhas de 1.000 veículos sem prender o cliente na tela',
  context: 'LW Tecnologia, plataforma Consulta Fácil. Março e abril de 2024.',
  back: 'Voltar para a trajetória',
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

export const caseStudy: Record<Locale, Case> = { pt, en };
