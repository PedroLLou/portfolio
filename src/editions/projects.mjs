// Project copy stays together across the home, index and detail pages.
export function caseStudies(t) {
  const github = 'https://github.com/PedroLLou/';
  const psi = 'https://github.com/AmandaBfa/Projeto-Clinica-Psicologia/pull/';
  return [
    {
      id: 'didata', title: 'Didata', category: t('Educação', 'Education'),
      status: t('Em produção', 'Live product'), year: '2026',
      summary: t('Professores preparam aulas, montam provas e revisam respostas a partir de uma foto.', 'Teachers plan lessons, build tests and review answers from a photo.'),
      role: t('Criei o produto, da interface à cobrança, e integrei os modelos de IA.', 'I built the product from the interface through billing and integrated the AI models.'),
      proof: t('Em 8 de dezembro de 2026, a integração contínua registrou 5.303 testes aprovados em 607 arquivos.', 'On December 8, 2026, the CI run recorded 5,303 passing tests across 607 files.'),
      stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'pgvector'],
      alt: t('Página do Didata com uma sala de aula ilustrada e as opções de criar material ou corrigir provas.', 'Didata homepage with an illustrated classroom and options to create materials or review tests.'),
      caption: t('Página pública do Didata, dezembro de 2026.', 'Public Didata homepage, December 2026.'),
      links: [[t('Abrir o Didata', 'Visit Didata'), 'https://usedidata.com.br/']],
      sections: [
        [t('Do tema à prova impressa', 'From a topic to a printed test'),
         t('Um professor escolhe a turma e o assunto. O Didata busca referências do currículo brasileiro com embeddings no PostgreSQL e usa os trechos relevantes para gerar o material. A prova sai com uma folha para o aluno e um gabarito separado.', 'Teachers choose a class and topic. Didata uses embeddings in PostgreSQL to find relevant Brazilian curriculum references and generate the material. Each test comes with a student copy and a separate answer key.')],
        [t('Quem decide a nota', 'Who decides the grade'),
         t('Separei a leitura da foto da decisão de avaliação. A IA transcreve as respostas abertas e o professor atribui a nota. Nas questões objetivas, a interface destaca leituras incertas para revisão. Sugestões e confirmações ficam em estados distintos.', 'I separated reading the photo from grading it. AI transcribes written answers and the teacher assigns the score. For multiple-choice questions the interface flags uncertain readings. Suggestions and confirmed answers have distinct states.')],
        [t('A cobrança também faz parte do produto', 'Billing is part of the product'),
         t('Integrei o Asaas e tratei a reconciliação de eventos de pagamento. Para as chamadas de IA, a aplicação reserva a cota antes de chamar o modelo. Testes automatizados verificam essa regra nas rotas que geram conteúdo.', 'I integrated Asaas and handled payment reconciliation. The application reserves usage before calling an AI model. Automated tests enforce this rule on content generation routes.')]
      ]
    },
    {
      id: 'fivem-optimizer', title: 'FiveM Optimizer', category: t('Aplicativo Windows', 'Windows app'),
      year: '2026', status: t('Beta fechada', 'Closed beta'),
      summary: t('Um app para medir travadas no FiveM, testar ajustes no Windows e desfazer as mudanças.', 'A Windows app for measuring FiveM stutters, testing settings and rolling changes back.'),
      role: t('Desenvolvi a interface, o coletor de desempenho, a restauração e a API de contas.', 'I built the UI, performance collector, rollback flow and account API.'),
      proof: t('Cinco cenários de aplicação e restauração verificados no PC de desenvolvimento em novembro de 2026.', 'Five apply-and-restore scenarios verified on the development PC in November 2026.'),
      stack: ['C#', 'WPF', 'Rust', 'Node.js', 'SQLite'],
      alt: t('Aplicativo FiveM Optimizer com histórico dos tempos entre quadros e controles de otimização.', 'FiveM Optimizer showing frame times and optimization controls.'),
      caption: t('Versão de desenvolvimento de dezembro de 2026. Os números pertencem a uma sessão de teste.', 'December 2026 development build. Figures are from a test session.'),
      illustrations: {
        0: ['fivem-compare', t('A comparação sinaliza quando as medições ainda são insuficientes para concluir.', 'The comparison flags when there is too little data to draw a conclusion.')],
        2: ['fivem-site', t('Página pública da beta fechada do FiveM Optimizer.', 'Public website for the FiveM Optimizer closed beta.')]
      },
      links: [[t('Página da beta', 'Beta website'), 'https://fivem.somoskyber.com.br/']],
      sections: [
        [t('O que a média esconde', 'What an average hides'),
         t('É possível ter FPS médio alto e ainda sentir travadas. Por isso, registrei o intervalo entre quadros e quantos demoram além do esperado para o monitor. A tela compara sessões e mostra quando faltam medições para tirar uma conclusão.', 'A game can stutter even at a high average frame rate. I recorded frame intervals and counted unusually slow frames for each display. The comparison shows when there are too few samples for a conclusion.')],
        [t('Fechar a janela sem perder a captura', 'Keeping the recording alive'),
         t('Separei a interface em WPF do processo que coleta as amostras. O jogador pode fechar a janela, terminar o percurso e consultar o histórico quando abrir o app de novo.', 'I separated the WPF window from the sampling process. Players can close the window, finish their run and reopen the app to inspect the history.')],
        [t('Um caminho de volta', 'A way back'),
         t('Cada lote passa por revisão e registra o estado anterior. A recuperação funciona offline. Testei a reversão e a captura em condições distintas. Para atribuir uma melhora a um ajuste ainda é preciso repetir percursos comparáveis.', 'Each batch is reviewed and records the prior settings. Recovery works offline. I tested rollback and capture separately. Attributing a performance gain to a setting still requires repeated comparable runs.')]
      ]
    },
    {
      id: 'memoria', title: t('Memória para agentes', 'Agent memory'), category: t('Infraestrutura de IA', 'AI infrastructure'),
      year: '2026', status: t('Uso próprio', 'Personal tool'),
      summary: t('Uma ponte MCP que permite retomar decisões de projeto em diferentes agentes de IA.', 'An MCP bridge for carrying project decisions across AI agents.'),
      role: t('Construí a integração em Python e um avaliador para comparar a qualidade das buscas.', 'I built the Python integration and an evaluation tool for comparing search quality.'),
      proof: t('O avaliador mede posição do resultado esperado, acertos no top 3 e top 5 e latência mediana e p95.', 'The evaluator measures result rank, hit rates at 3 and 5, and median and p95 latency.'),
      stack: ['Python', 'MCP', 'JSON', 'Linux'],
      alt: t('Diagrama da ponte entre clientes MCP, o motor ai-memory e a wiki.', 'Diagram of MCP clients, the ai-memory engine and the wiki.'),
      caption: t('Esquema da integração. A base de conhecimento é privada.', 'Integration diagram. The knowledge base is private.'),
      links: [[t('Projeto relacionado no GitHub', 'Related work on GitHub'), github+'agent-handoff']],
      sections: [
        [t('Retomar uma decisão', 'Picking up a decision'),
         t('Ao trocar de agente no meio de um projeto, eu precisava recuperar a decisão tomada e a fonte que a justificava. Criei uma camada em Python sobre o motor ai-memory para consultar a wiki por projeto e ler a página original quando o resumo é insuficiente.', 'Switching agents mid-project meant finding both a decision and the evidence behind it. I built a Python layer on top of the ai-memory engine to search the wiki by project and retrieve the original page when a summary falls short.')],
        [t('Medir se a busca melhorou', 'Measuring retrieval'),
         t('Preparei uma avaliação isolada com perguntas e identificadores das páginas esperadas. O mesmo conjunto pode rodar contra variantes da busca. A posição da primeira resposta útil e o tempo de consulta ajudam a comparar as alternativas.', 'I set up an isolated evaluation with queries and expected page IDs. The same set can run against different retrieval strategies. The rank of the first useful result and query time make the trade-offs visible.')],
        [t('Informações que envelhecem', 'Facts that go stale'),
         t('Uma nota pode explicar por que um serviço mudou, mas o estado atual precisa ser conferido na origem. Em um projeto separado, publiquei o agent-handoff, uma CLI que conserva a fonte e a data das medições e sinaliza as que venceram.', 'A note can explain a service change, while its current state needs a fresh check at the source. I published a separate CLI, agent-handoff, to preserve sources and dates for measurements and flag those that have expired.')]
      ]
    },
    {
      id: 'kyber-crm', title: 'Kyber CRM', category: t('Operação comercial', 'Sales operations'),
      year: '2026', status: t('Sistema interno', 'Internal system'),
      summary: t('Vendas, propostas, entregas e suporte da Kyber em um só sistema, com acesso para agentes via MCP.', 'A single system for Kyber sales, proposals, delivery and support, with MCP access for agents.'),
      role: t('Modelei os dados e desenvolvi o painel, as automações e o servidor MCP.', 'I designed the data model and built the dashboard, automations and MCP server.'),
      proof: t('Mais de 90 ferramentas MCP operam sobre o mesmo histórico que o painel (contagem de setembro de 2026).', 'More than 90 MCP tools work from the same history as the dashboard (September 2026 count).'),
      stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'MCP'],
      alt: t('Funil do Kyber CRM com empresas fictícias agrupadas por etapa de negociação.', 'Kyber CRM pipeline with fictional companies grouped by deal stage.'),
      caption: t('Componente real do funil renderizado localmente com dados fictícios e cabeçalho de demonstração.', 'The actual pipeline component rendered locally with fictional data and a demo header.'),
      sections: [
        [t('Do primeiro contato à entrega', 'From first contact to delivery'),
         t('O histórico de uma venda ficava dividido entre planilhas, mensagens e documentos. Criei um fluxo que reúne o contato, as propostas e os próximos passos. Quando a venda fecha, a equipe tem o contexto para tocar a entrega.', 'Sales history used to be split across spreadsheets, messages and documents. I built a workflow that connects contacts, proposals and next steps. When a deal closes, the team has the context it needs to deliver.')],
        [t('Um funil que ajuda a decidir', 'A pipeline for decisions'),
         t('O cartão muda de acordo com a etapa. Um contato novo precisa de contexto para a primeira conversa. Uma proposta já enviada precisa de data de retorno. Recolhi as etapas encerradas para dar espaço ao trabalho que ainda exige uma ação.', 'Cards change with each stage. A new contact needs context for a first conversation. A pending proposal needs a follow-up date. I collapsed completed stages to leave room for deals that require action.')],
        [t('O agente e o painel', 'The agent and the dashboard'),
         t('Implementei um servidor MCP que expõe ações do sistema a assistentes de IA. O contexto de quem faz a solicitação acompanha cada operação. Isso permite reutilizar regras de acesso e consultar o mesmo histórico pela interface ou pelo agente.', 'I built an MCP server that exposes system actions to AI assistants. The requesting user’s context travels with each operation, allowing the dashboard and agents to share access rules and the same history.')],
        [t('Loja virtual e ERP na mesma fila', 'Online store and ERP in one queue'),
         t('Para um cliente da Kyber, integrei a Shopify ao Gestão Click. Os pedidos entram em uma fila, passam por conferência e podem ser reenviados quando uma das pontas falha. Um modo de simulação permite testar o fluxo sem gravar no ERP.', 'For a Kyber client, I connected Shopify to the Gestão Click ERP. Orders enter a queue, go through validation and can be retried when either side fails. A dry-run mode tests the flow without writing to the ERP.')]
      ]
    },
    {
      id: 'premium', title: 'Premium Construções', category: t('Automação', 'Automation'),
      year: '2025–26', status: t('Trabalho contratado', 'Client work'),
      summary: t('Painel e leitura de notas fiscais com IA para uma equipe que organizava obras pelo WhatsApp e Excel.', 'A dashboard and AI invoice reader for a team managing construction work through WhatsApp and Excel.'),
      role: t('Mapeei a rotina da equipe e desenvolvi o painel, o bot de WhatsApp e a leitura de notas.', 'I mapped the team’s workflow and built the dashboard, WhatsApp bot and invoice reader.'),
      proof: t('Cerca de 120 notas por mês e oito usuários internos durante o contrato.', 'About 120 invoices a month and eight internal users during the contract.'),
      stack: ['React', 'Node.js', 'WhatsApp', t('Visão computacional', 'Computer vision')],
      alt: t('Site da Construtora Premium com uma fotografia de obra.', 'Premium construction company website with a construction site photograph.'),
      caption: t('Site institucional que também desenvolvi. As telas da operação financeira são privadas.', 'The public website I also built. The internal finance screens are private.'),
      links: [[t('Site institucional', 'Company website'), 'https://www.premiumconstrutora.com.br/']],
      sections: [
        [t('O caminho de uma nota fiscal', 'Following an invoice'),
         t('Os documentos chegavam em conversas e os dados eram organizados em planilhas. Acompanhei o fluxo com a equipe para identificar o que precisava ser lido da nota e onde a pessoa responsável fazia a conferência.', 'Documents arrived in conversations and their details were organized in spreadsheets. I followed the team’s workflow to identify what they needed from each invoice and where it was reviewed.')],
        [t('Três entregas para a mesma rotina', 'Three tools for one workflow'),
         t('Desenvolvi um painel administrativo em React e Node.js, um bot para o canal que a equipe já usava e uma integração de IA para identificar informações das notas. O volume mensal descreve o trabalho que a equipe recebia na época. A economia de tempo não foi medida.', 'I built an admin dashboard with React and Node.js, a bot for the channel the team already used and an AI integration to extract invoice details. The monthly volume reflects the team’s workload at the time. Time savings were not measured.')]
      ]
    },
    {
      id: 'kyber-copilot', title: 'Kyber Copilot', category: 'SaaS',
      year: '2026', status: t('Em desenvolvimento', 'In development'),
      summary: t('Um espaço para aprender a vender sites e acompanhar cada negociação até a entrega.', 'A workspace for learning to sell websites and following each deal through delivery.'),
      role: t('Desenhei a jornada, desenvolvi a aplicação e integrei o assistente de IA.', 'I designed the workflow, built the application and integrated the AI assistant.'),
      proof: t('O painel de demonstração permite percorrer tarefas, negociações e propostas.', 'A demo workspace connects tasks, deals and proposals.'),
      stack: ['React', 'TypeScript', 'Fastify', 'PostgreSQL', 'MCP'],
      alt: t('Tela Hoje do Kyber Copilot com tarefas e negociações de uma conta de demonstração.', 'Kyber Copilot Today view with tasks and deals in a demo account.'),
      caption: t('Ambiente de demonstração com tarefas e valores fictícios.', 'Demo workspace with fictional tasks and figures.'),
      illustrations: {0: ['copilot-map', t('Exploração por região e segmento no ambiente de demonstração.', 'Exploring areas and industries in the demo workspace.')]},
      sections: [
        [t('Aprender na hora de fazer', 'Learning by doing'),
         t('Uma pessoa que vende o primeiro site precisa entender o que oferecer e como organizar a próxima conversa. Modelei uma jornada em que o conteúdo da trilha acompanha a tarefa comercial, da busca de oportunidades até a proposta.', 'Someone selling a first website needs to know what to offer and how to follow up. I designed a journey that connects each lesson to a sales task, from finding opportunities to preparing a proposal.')],
        [t('O contexto do assistente', 'Context for the assistant'),
         t('Separei a interface em React da API em Fastify. Defini quais dados de cada etapa chegam ao assistente e como a resposta volta para a tela em que a pessoa está trabalhando. O login usa Better Auth, e agentes externos se conectam por MCP com autorização OAuth.', 'I separated the React interface from the Fastify API. I defined what context each stage gives the assistant and how a response returns to the screen where the user is working. Sign-in uses Better Auth, and external agents connect through MCP with OAuth authorization.')]
      ]
    },
    {
      id: 'estudio-motion', title: 'Estúdio Motion', category: t('Vídeo em código', 'Video tooling'),
      year: '2026', status: t('Ferramenta interna', 'Internal tool'),
      summary: t('Um estúdio para montar, revisar e renderizar vídeos de motion design em código.', 'A workspace for composing, reviewing and rendering motion graphics in code.'),
      role: t('Desenvolvi a CLI, o painel desktop e o fluxo de revisão por tempo de vídeo.', 'I built the CLI, desktop dashboard and time-based review workflow.'),
      proof: t('Reel do portfólio em HyperFrames, com 15 segundos em 1080p a 60 fps.', 'A 15-second HyperFrames portfolio reel in 1080p at 60 fps.'),
      stack: ['JavaScript', 'C#', 'HyperFrames', 'FFmpeg'],
      alt: t('Quadro do reel com tipografia branca e uma forma dourada sobre fundo preto.', 'Reel frame with white typography and a gold shape on black.'),
      caption: t('Quadro do reel pessoal de novembro de 2026.', 'Frame from the November 2026 portfolio reel.'),
      video: 'uploads/estudio-motion.mp4',
      sections: [
        [t('O que fica com cada vídeo', 'What belongs to each video'),
         t('Separei os recursos de marca dos arquivos de cada composição. Ao começar uma peça, a ferramenta prepara fontes, referências e mídia no próprio projeto. Assim, consigo voltar a uma versão anterior quando a identidade visual muda.', 'I separated brand resources from each composition. The tool places fonts, references and media inside each new project, so I can revisit an earlier version after a brand changes.')],
        [t('Revisar no segundo certo', 'Reviewing the right moment'),
         t('O painel associa observações ao instante do vídeo e a CLI organiza as etapas até a renderização. O reel é uma peça independente feita para este portfólio com a mesma tecnologia. Ele conserva as interfaces da época.', 'The dashboard links notes to a point in time, and the CLI organizes the steps through rendering. The reel is a separate portfolio piece built with the same technology and shows the interfaces as they were then.')]
      ]
    },
    {
      id: 'codex-dictation', title: 'Codex Dictation', category: t('Código aberto', 'Open source'),
      year: '2026', status: t('Experimental', 'Experimental'),
      summary: t('Ditado por voz no Windows para escrever no editor ou diretamente no campo em foco.', 'Windows voice dictation for an editor or the active text field.'),
      role: t('Criei um aplicativo independente com interface bilíngue e integração de voz para o T3 Code.', 'I built an independent bilingual app with a voice integration for T3 Code.'),
      proof: t('Versão portátil v0.3.0 disponível no GitHub.', 'Portable version v0.3.0 available on GitHub.'),
      stack: ['Python', 'Rust', 'Windows'],
      alt: t('Modos de janela completa e compacta do Codex Dictation, ao lado do atalho de teclado.', 'Full and mini Codex Dictation windows alongside the keyboard shortcut.'),
      caption: t('Duas capturas do aplicativo publicadas no repositório, com ilustração da onda sonora.', 'Two screenshots from the repository with an illustrative waveform.'),
      links: [['GitHub',github+'codex-dictation'],['v0.3.0',github+'codex-dictation/releases/tag/v0.3.0']],
      sections: [
        [t('Ditar sem trocar de janela', 'Dictating without switching windows'),
         t('Eu queria fazer uma solicitação por voz durante uma sessão de programação. O aplicativo captura o áudio, envia para o serviço de voz do Codex e devolve a transcrição ao editor ou ao campo original.', 'I wanted to dictate a request during a coding session. The application captures audio, streams it to the Codex voice service and returns the transcript to the editor or the original field.')],
        [t('Conferir o destino', 'Checking the destination'),
         t('A janela ativa pode mudar durante a gravação. Antes de inserir o texto, o aplicativo verifica o destino. O modo compacto deixa espaço para ler o código. Este é um projeto independente, sem vínculo oficial com a OpenAI ou o T3 Code.', 'The active window may change during recording. Before inserting text the app checks its destination. Mini mode leaves room to read code. This is an independent project with no official affiliation with OpenAI or T3 Code.')]
      ]
    },
    {
      id: 'brava', title: 'Brava.gg', category: t('Painel de jogos', 'Game dashboard'),
      year: '2026', status: t('Em equipe', 'Team project'),
      summary: t('Painel para a equipe da Cidade Brava consultar a economia e a atividade do servidor FiveM.', 'A dashboard for the Cidade Brava team to track the FiveM server’s economy and activity.'),
      role: t('Desenvolvi o painel web, a API e o adaptador em Lua que consulta o servidor do time.', 'I built the web dashboard, API and Lua adapter that queries the team’s server.'),
      proof: t('A integração reutiliza as funções administrativas que a equipe já mantinha no jogo.', 'The integration reuses the existing in-game admin functions maintained by the team.'),
      stack: ['React', 'TypeScript', 'Lua', 'MariaDB'],
      alt: t('Painel de economia da Cidade Brava com gráficos de entradas e saídas de moeda fictícia.', 'Cidade Brava economy dashboard with charts showing fictional currency flows.'),
      caption: t('Tela de economia do protótipo local com dados simulados.', 'Economy view in the local prototype with simulated data.'),
      sections: [
        [t('Consultar o servidor de fora do jogo', 'Checking the server outside the game'),
         t('A equipe administrava a cidade com comandos e ferramentas dentro do FiveM. Criei o painel e a integração para acompanhar a operação pelo navegador. O servidor e os recursos originais do jogo são trabalho do time.', 'The team managed the city with commands and tools inside FiveM. I built the dashboard and integration to monitor activity in a browser. The server and original game systems belong to the team.')],
        [t('Uma consulta, duas interfaces', 'One query, two interfaces'),
         t('O adaptador em Lua encaminha as chamadas da API para as funções administrativas existentes. O painel e o jogo consultam a mesma lógica. Quando uma informação está indisponível a tela exibe um traço, preservando a diferença entre dado ausente e zero.', 'The Lua adapter routes API calls to existing admin functions. The dashboard and game share the same query logic. A dash marks unavailable data, keeping it distinct from a real zero.')]
      ]
    },
    {
      id: 'tcc', title: t('Avaliação de competências', 'Skills assessment'), category: t('TCC na PUC Goiás', 'University capstone'),
      year: '2026', status: t('Em equipe', 'Team project'),
      summary: t('Sistema para planejar e validar ciclos de feedback em equipes de software.', 'A system for planning and approving feedback cycles in software teams.'),
      role: t('Organizei o fluxo de colaboração e corrigi duas regras de segurança no back-end.', 'I set up the collaboration workflow and fixed two backend security issues.'),
      proof: t('As PRs #123 e #125 foram incorporadas em outubro de 2026.', 'PRs #123 and #125 were merged in October 2026.'),
      stack: ['NestJS', 'React', 'PostgreSQL', 'GitHub Actions'],
      alt: t('Diagrama das duas contribuições no GitHub, #123 em autenticação e #125 em feedback.', 'Diagram of two GitHub contributions, #123 for authentication and #125 for feedback.'),
      caption: t('Representação das duas correções que entraram no projeto.', 'Illustration of the two fixes merged into the project.'),
      links: [['GitHub',github+'tcc20261'],['PR #123',github+'tcc20261/pull/123'],['PR #125',github+'tcc20261/pull/125'],['PR #134',github+'tcc20261/pull/134']],
      sections: [
        [t('Cinco pessoas no mesmo repositório', 'Five people, one repository'),
         t('O grupo desenvolveu uma aplicação em que um líder define critérios e prazos e o RH valida o processo. Estruturei o GitHub Flow, o modelo de pull request e a documentação de contribuição. Meus colegas fizeram a maior parte da API e da interface.', 'Our team built an application where leads define criteria and deadlines and HR approves the process. I set up GitHub Flow, the pull request template and contribution guide. My teammates wrote most of the API and interface.')],
        [t('Duas mudanças no servidor', 'Two server changes'),
         t('Uma mudança exige a configuração explícita da chave de assinatura na inicialização. A outra verifica se o processo de feedback pertence ao líder que solicitou a exclusão. As revisões e o código estão nas duas pull requests públicas. Também propus, na PR #134, que o deploy espere a integração contínua passar antes de migrar o banco.', 'One change requires the signing key to be explicitly configured at startup. The other verifies that a feedback process belongs to the lead requesting its deletion. Both pull requests include the reviews and code. In PR #134, I also proposed making deployment wait for CI to pass before migrating the database.')]
      ]
    },
    {
      id: 'psibase', title: 'PsiBase', category: t('Gestão de clínicas', 'Practice management'),
      year: '2026', status: t('Em equipe', 'Team project'),
      summary: t('Sistema para clínicas de psicologia com agenda, área do paciente e gestão de atendimentos.', 'Software for psychology practices covering scheduling, the patient portal and appointment management.'),
      role: t('Como cofundador, contribuí com a arquitetura, os protótipos mobile, o front-end e a área de IA.', 'As a co-founder, I contributed to the architecture, mobile prototypes, front end and AI work.'),
      proof: t('Dez telas mobile de alta fidelidade incorporadas à documentação do projeto em maio de 2026.', 'Ten high-fidelity mobile screens merged into the project documentation in May 2026.'),
      stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      alt: t('Protótipos das telas de entrada, agenda e privacidade do portal móvel.', 'Mobile portal prototypes showing sign-in, scheduling and privacy.'),
      caption: t('Protótipos do projeto em equipe. Os dados são fictícios.', 'Team project prototypes with fictional data.'),
      links: [[t('Wireframes', 'Wireframes'),psi+'9'],[t('Protótipos', 'Prototypes'),psi+'10']],
      sections: [
        [t('O portal na tela do celular', 'The portal on a phone'),
         t('Trabalhei com uma equipe de cinco pessoas. Desenhei primeiro os fluxos em wireframes e depois preparei dez telas de alta fidelidade. A próxima consulta fica visível logo na entrada, junto das ações de confirmar e remarcar.', 'I worked in a five-person team. I first mapped flows in wireframes, then prepared ten high-fidelity screens. The next appointment appears on the home screen with actions to confirm or reschedule.')],
        [t('Da modelagem ao front-end', 'From modeling to the front end'),
         t('Contribuí para a modelagem e para o desenvolvimento da interface do sistema. Os links mostram a evolução dos protótipos e a revisão feita pela equipe, com exemplos fictícios.', 'I contributed to modeling and front-end development. The links show the evolution of the prototypes and the team’s review using fictional examples.')]
      ]
    }
  ];
}
