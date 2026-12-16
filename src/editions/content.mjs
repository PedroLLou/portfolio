import {caseStudies} from './projects.mjs';

const github = 'https://github.com/PedroLLou';
const linkedin = 'https://www.linkedin.com/in/pedrolourenconilima/';
const email = 'pedroloulima@gmail.com';

export function content(lang) {
  const t = (pt, en) => lang === 'pt' ? pt : en;
  const profile = {
    name: 'Pedro Lourençoni Lima',
    shortName: 'Pedro Lourençoni',
    job: t('Desenvolvedor full stack', 'Full-stack developer'),
    city: t('Goiânia, Brasil', 'Goiânia, Brazil'),
    intro: t('Crio produtos web, ferramentas de IA e aplicativos para Windows.', 'I build web products, AI tools and Windows apps.'),
    bio: t('Fundei a Kyber Tech e criei o Didata, uma plataforma para professores. Trabalho com TypeScript, React, Node.js e PostgreSQL e estudo Ciência da Computação na PUC Goiás.', 'I founded Kyber Tech and built Didata, a platform for teachers. I work with TypeScript, React, Node.js and PostgreSQL and study Computer Science at PUC Goiás.'),
    email, github, linkedin,
    degree: t('Ciência da Computação', 'Computer Science'),
    school: 'PUC Goiás',
    graduation: t('Conclusão prevista para junho de 2027', 'Expected graduation in June 2027'),
    languages: t('Português nativo, inglês avançado e espanhol intermediário.', 'Native Portuguese, advanced English and intermediate Spanish.')
  };
  const experience = [
    {company:'Kyber Tech', url:'https://somoskyber.com.br/', period:t('Mar 2026 – atual','Mar 2026 – present'), role:t('Fundador e desenvolvedor full stack','Founder and full-stack developer'),
     description:t('Desenvolvo o Didata, o CRM interno e ferramentas que conectam agentes de IA aos sistemas da empresa.', 'I build Didata, our internal CRM and tools that connect AI agents to company systems.')},
    {company:'Premium Construções',period:t('Ago 2025 – jul 2026','Aug 2025 – Jul 2026'),role:t('Desenvolvedor de sistemas internos','Internal tools developer'),
     description:t('Criei um painel e automações para uma equipe de oito pessoas que lidava com cerca de 120 notas fiscais por mês.', 'I built a dashboard and automations for eight people handling around 120 invoices a month.')},
    {company:t('Freelance','Freelance'),period:t('Jun 2023 – jan 2026','Jun 2023 – Jan 2026'),role:t('Desenvolvedor FiveM','FiveM developer'),
     description:t('Escrevi scripts em Lua e JavaScript e integrei Discord e MySQL para cerca de 15 servidores de roleplay.', 'I wrote Lua and JavaScript scripts and integrated Discord and MySQL for around 15 roleplay servers.')},
    {company:'Sal da Terra',period:t('2021 – atual','2021 – present'),role:t('Voluntário de suporte técnico','Technical support volunteer'),
     description:t('Apoio as transmissões ao vivo, cuido da rede e ensino novos voluntários a operar os equipamentos.', 'I support live streams, maintain the network and train volunteers to operate the equipment.')}
  ];
  const skills = [
    {title:'Front-end',items:['React','Next.js','TypeScript','CSS']},
    {title:t('Back-end e dados','Backend and data'),items:['Node.js','Fastify','PostgreSQL','Prisma']},
    {title:t('IA e automação','AI and automation'),items:['Python','MCP','RAG','pgvector']},
    {title:t('Desktop e testes','Desktop and testing'),items:['C#','Rust','Playwright','GitHub Actions']}
  ];
  const code = [
    ['Hermes Agent',t('Na PR #150154, propus uma opção para ocultar avisos temporários de recuperação no WhatsApp.', 'In PR #150154, I proposed a setting to hide temporary recovery messages in WhatsApp.'),'Python','https://github.com/NousResearch/hermes-agent/pull/150154'],
    ['agent-handoff',t('CLI que registra a origem de medições, confere o Markdown gerado e avisa quando um dado venceu.', 'CLI that records sources, checks generated Markdown and flags stale measurements.'),'Node.js'],
    ['asaas-webhook-kit',t('Recebe eventos de pagamento em SQLite e trata duplicatas, falhas e entregas fora de ordem.', 'Persists payment events in SQLite and handles retries, duplicates and out-of-order delivery.'),'Node.js'],
    ['numeros-ptbr',t('Compara os números de um texto ou legenda com uma lista de valores de referência.', 'Checks the numbers in a text or subtitle against a set of reference values.'),'JavaScript'],
    ['PersonaFlow',t('Contribuí com a integração de mensagens da Meta para um piloto da Kyber. PR incorporada.', 'Contributed a Meta messaging integration for a Kyber pilot. Merged PR.'),'Meta API','https://github.com/Igorpcferreira/PersonaFlow/pull/1'],
    ['gerador-curriculo',t('Gera versões de um currículo em PDF e DOCX a partir de uma base em Markdown.', 'Generates PDF and DOCX résumés from a Markdown source.'),'Python'],
    ['Pulso',t('Protótipo acadêmico para acompanhar sites e vencimentos pelo celular.', 'Academic mobile prototype for tracking websites and renewal dates.'),'React Native',github+'/pulso'],
    ['Humanizador',t('Ferramenta para revisar escrita em português preservando fatos e a voz do autor.', 'An editing tool for Portuguese that preserves facts and the writer’s voice.'),'Python',github+'/humanizador'],
    ['Criptolib',t('Biblioteca acadêmica de aritmética modular com verificação independente dos resultados.', 'An academic modular arithmetic library with independent result verification.'),'Python',github+'/criptografia-aplicada-atividade4'],
    ['seja-ambicioso',t('Instruções para agentes planejarem entregas maiores com critérios de validação.', 'Instructions for planning larger agent tasks with explicit verification criteria.'),'Markdown']
  ].map(([title,summary,tech,url])=>({title,summary,tech,url:url || github+'/'+title}));
  const sites = [
    ['premium','Premium Construções','https://www.premiumconstrutora.com.br/'],
    ['infinita','Infinita Saúde','https://www.infinitafisio.com.br/'],
    ['elabela','Ela Bela','https://www.elabelaestetica.com.br/'],
    ['jordanna','Jordanna Santos','https://www.jordannasantostecnica.com.br/'],
    ['encanto','Encanto Gourmet',null]
  ].map(([id,title,url])=>({id,title,url,alt:t('Página inicial de ','Homepage for ')+title}));
  const notes = [
    ['memoria','memoria',t('Como comparar duas buscas','How to compare two searches'),
     t('Começo com perguntas que têm uma resposta conhecida. Para cada uma, anoto os identificadores das páginas que resolveriam a dúvida. Depois comparo em que posição elas aparecem. Uma busca pode acertar entre as cinco primeiras e ainda obrigar o leitor a abrir quatro páginas erradas. Por isso também meço a posição da primeira página útil e a latência no percentil 95.', 'I start with questions that have known answers and record the IDs of pages that address each one. Then I compare their ranks. A search can score a hit in the top five while making the reader open four irrelevant pages first. I also measure the rank of the first useful page and 95th percentile latency.')],
    ['quadros','fivem-optimizer',t('Dois percursos com a mesma média de FPS','Two runs with the same average FPS'),
     t('Uma média resume quantos quadros apareceram em um segundo. A sensação de travada vem do espaço entre eles. Guardei os tempos individuais para conseguir localizar picos e comparar a frequência de quadros demorados. Uso o mesmo percurso nos testes porque a cena também afeta a medição.', 'An average summarizes how many frames appeared in a second. A stutter comes from the gap between frames. I saved individual timings to locate spikes and compare the frequency of slow frames. The scene itself affects measurements, so I use the same route for comparison.')],
    ['sugerida','didata',t('A leitura da IA e a nota do professor','AI transcription and the teacher’s grade'),
     t('Uma transcrição plausível pode estar errada. No Didata, a leitura da foto e a confirmação ficam em estados distintos. O professor vê primeiro o que precisa de atenção. Nas respostas abertas, ele atribui a nota. Essa separação também deixa claro o que testar quando troco o modelo de IA.', 'A plausible transcription can still be wrong. Didata stores photo readings and confirmations separately. Teachers see uncertain readings first and grade open-ended answers themselves. Those boundaries also tell me what to test when I change models.')],
    ['rls','kyber-crm',t('A mesma permissão em mais de uma interface','One permission across several interfaces'),
     t('Um agente pode chegar ao registro pelo MCP enquanto outra pessoa usa a tela do CRM. Ao desenhar um fluxo assim, listo os caminhos que chegam ao mesmo dado e testo a decisão de acesso em cada um. No projeto original, usei políticas por linha no PostgreSQL para concentrar parte dessas verificações.', 'An agent can reach a record via MCP while someone else uses the CRM dashboard. I list the paths to the same data and test the access decision for each one. In the original project I used PostgreSQL row-level policies to centralize part of that work.')],
    ['espera','brava',t('Quando as duas pontas funcionam sozinhas','When both ends work in isolation'),
     t('O painel fazia a chamada e o servidor tinha a função, mas a resposta nunca chegava. Havia dois caminhos de comunicação e o evento estava registrado em apenas um deles. Desde então, antes de migrar várias telas, faço uma consulta curta que atravessa a interface, a API e o servidor.', 'The dashboard sent a request and the server had the function, yet the response never arrived. There were two communication paths and the event had only been registered on one. Now I run one small query through the UI, API and server before migrating more screens.')],
    ['pooler','didata',t('O deploy que só terminava por timeout','The deployment that only stopped at timeout'),
     t('Sete builds do Didata pararam após 45 minutos. A migração do banco usava a conexão preparada para o tráfego da aplicação. Separar a conexão da migração resolveu o travamento naquele ambiente. Também conferi as variáveis da integração contínua, que repetia o mesmo passo.', 'Seven Didata builds stopped after 45 minutes. The database migration used the connection configured for application traffic. Separating the migration connection fixed the stall in that environment. I also checked the continuous integration configuration, which ran the same step.')],
    ['server-action','didata',t('Por que os uploads ganharam uma rota própria','Why uploads got their own route'),
     t('Ao aumentar o limite de 1 MB das Server Actions, o build remoto falhou na checagem de tipos. Localmente o erro não aparecia. Mudei os uploads para rotas dedicadas e documentei o motivo. Assim, quem revisitar o código pode testar se a restrição ainda existe.', 'Raising the 1 MB Server Actions limit caused a type check failure in the remote build. I could not reproduce it locally. I moved uploads into dedicated routes and documented the reason so a later review can check whether the restriction still applies.')]
  ].map(([id,project,title,body],i)=>({id,project,title,body,date:i<2?'2026-12-15':'2026-08-05'}));
  return {lang,t,profile,projects:caseStudies(t),experience,skills,code,sites,notes};
}
