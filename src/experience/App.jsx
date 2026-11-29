import React, {useEffect, useRef, useState} from 'react';
import {motion, MotionConfig, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform} from 'motion/react';
import Lenis from 'lenis';
import {ScrollTitle, FlowField} from './ScrollScenes.jsx';
import {useSectionMotion} from './useSectionMotion.js';
import './experience.css';

const projects = [
  {
    name: 'Didata', slug: 'didata', image: 'didata.webp', tone: 'didata',
    type: ['Produto próprio / Educação', 'Independent product / Education'],
    title: ['Mais tempo para ensinar.', 'More time to teach.'],
    text: ['Uma plataforma que conecta planejamento, materiais e correção por foto à rotina do professor.', 'A platform connecting lesson planning, teaching materials and photo-based grading to a teacher’s daily work.'],
    role: ['Produto, interface, back-end e IA', 'Product, interface, back end & AI'],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'OpenAI'],
    detail: ['Na correção sem cadastro, as fotos são processadas em memória. Respostas extraídas passam pela comparação com o gabarito, com limites de uso na rota pública.', 'In grading without an account, photos are processed in memory. Extracted answers are compared with an answer key, with usage limits on the public endpoint.'],
    alt: ['Interface do Didata apresentando planejamento e correção por foto', 'Didata interface presenting lesson planning and photo-based grading'],
    link: 'https://usedidata.com.br'
  },
  {
    name: 'Kyber CRM', slug: 'kyber-crm', image: 'kyber-crm.webp', tone: 'crm',
    type: ['Sistema interno / Operação', 'Internal system / Operations'],
    title: ['Um negócio. Sistemas conectados.', 'One business. Connected systems.'],
    text: ['Funil comercial, propostas, entregas e financeiro, com um servidor MCP para operar também por conversa.', 'Sales pipeline, proposals, deliveries and finance, with an MCP server for conversational operations.'],
    role: ['Arquitetura e desenvolvimento full stack', 'Architecture & full-stack development'],
    stack: ['Next.js', 'PostgreSQL', 'Supabase', 'MCP'],
    detail: ['Painel, ferramentas MCP, páginas públicas por token e rotinas usam o mesmo modelo de dados. As permissões são parte da arquitetura, inclusive no acesso por agente.', 'The dashboard, MCP tools, token-based public pages and scheduled jobs share a data model. Permissions are part of the architecture, including agent access.'],
    alt: ['Central do Kyber CRM com informações comerciais e de clientes ocultadas', 'Kyber CRM dashboard with client and business information obscured']
  },
  {
    name: 'Brava.gg', slug: 'brava', image: 'brava-dashboard.webp', tone: 'brava',
    type: ['Projeto em equipe / Games', 'Team project / Games'],
    title: ['Do servidor de jogo para a web.', 'From game server to the web.'],
    text: ['Um painel para acompanhar jogadores, economia e alertas de uma comunidade de roleplay.', 'A dashboard for tracking players, the economy and alerts in a roleplay community.'],
    role: ['Painel web, API e integração', 'Web dashboard, API & integration'],
    stack: ['React', 'TypeScript', 'Lua', 'MariaDB'],
    detail: ['Minha contribuição foi o painel, a API e a conexão com o servidor FiveM. Os scripts de jogo preexistentes pertencem ao trabalho da equipe. A imagem usa dados de demonstração.', 'My contribution was the dashboard, API and connection to the FiveM server. The pre-existing game scripts are the team’s work. The image uses demonstration data.'],
    alt: ['Dashboard Brava.gg com dados de demonstração de jogadores, economia e alertas', 'Brava.gg dashboard with demonstration player, economy and alert data']
  }
];
const capabilities = [
  {name: ['Interfaces', 'Interfaces'], subtitle: ['O que as pessoas usam.', 'What people use.'], tools: 'React, Next.js, TypeScript, HTML & CSS', text: ['Transformo fluxos de produto em interfaces responsivas, com estados claros e atenção à interação.', 'I turn product workflows into responsive interfaces, with clear states and considered interaction.'], proof: ['No Brava: painel de operação integrado aos dados do servidor.', 'In Brava: an operations dashboard connected to server data.']},
  {name: ['Sistemas', 'Systems'], subtitle: ['O que faz tudo funcionar.', 'What makes it all work.'], tools: 'Node.js, PostgreSQL, Prisma, Supabase', text: ['Modelo dados, construo APIs e conecto serviços, do acesso à informação às regras da operação.', 'I model data, build APIs and connect services, from information access to business rules.'], proof: ['No Kyber CRM: operação comercial e ferramentas MCP sobre o mesmo modelo.', 'In Kyber CRM: business operations and MCP tools sharing one data model.']},
  {name: ['IA aplicada', 'Applied AI'], subtitle: ['O que amplia as possibilidades.', 'What opens up possibilities.'], tools: 'OpenAI, Anthropic, RAG, Vision, Python', text: ['Integro modelos a dados e ferramentas, com validação das respostas e espaço para revisão humana.', 'I integrate models with data and tools, validating outputs and keeping room for human review.'], proof: ['No Didata: RAG sobre o currículo e correção por foto, com a nota sempre confirmada pelo professor.', 'In Didata: RAG over the curriculum and photo-based grading, with every grade confirmed by the teacher.']},
  {name: ['Agentes & automação', 'Agents & automation'], subtitle: ['O que trabalha enquanto ninguém olha.', 'What keeps working when nobody is watching.'], tools: 'MCP, cron, webhooks, filas, integrações', text: ['Abro sistemas para agentes de IA com as mesmas permissões do painel e automatizo rotinas e integrações, com retentativa e revisão humana onde o erro custa caro.', 'I open systems to AI agents under the same permissions as the dashboard, and automate routines and integrations, with retries and human review where mistakes are costly.'], proof: ['No Kyber CRM: servidor MCP próprio, rotinas agendadas e integração de e-commerce com ERP.', 'In Kyber CRM: an in-house MCP server, scheduled jobs and an e-commerce to ERP integration.']}
];
const careers = [
  {date: ['Mar 2026 — atual', 'Mar 2026 — present'], company: 'Kyber Tech', role: ['Fundador & desenvolvedor full stack', 'Founder & full-stack developer'], copy: ['Desenvolvimento de produtos próprios, sites e sistemas para empresas. Do entendimento do problema à implementação e operação.', 'Developing independent products, websites and business systems. From understanding the problem to implementation and operations.']},
  {date: ['Ago 2025 — Jul 2026', 'Aug 2025 — Jul 2026'], company: 'Premium Construções', role: ['Desenvolvedor de sistemas internos', 'Internal systems developer'], copy: ['Dashboard administrativo, leitura de notas fiscais com IA e automações para os processos de uma construtora.', 'An administrative dashboard, AI invoice reading and automation for a construction company’s processes.']},
  {date: ['Jun 2023 — Jan 2026', 'Jun 2023 — Jan 2026'], company: 'Freelance', role: ['FiveM, integrações & automação', 'FiveM, integrations & automation'], copy: ['Scripts e integrações para comunidades de roleplay, conectando as necessidades da operação ao código.', 'Scripts and integrations for roleplay communities, connecting operational needs to code.']},
  {date: ['2021 — atual', '2021 — present'], company: 'Sal da Terra', role: ['Transmissão & suporte técnico', 'Broadcasting & technical support'], copy: ['Trabalho voluntário com transmissões ao vivo, suporte de redes e treinamento de voluntários.', 'Volunteer work in live broadcasting, network support and volunteer training.']}
];

function Arrow({down = false}) {
  return <svg className="p-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={down ? 'M12 4v16m-7-7 7 7 7-7' : 'M5 19 19 5M5 5h14v14'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function ProjectImage({project, lang, onOpen}) {
  const scene = useRef(null);
  const {scrollYProgress} = useScroll({target:scene,offset:['start end','end start']});
  const depth = useTransform(scrollYProgress,[0,.4,.65,1],[.78,1,1,.92]);
  const pitch = useTransform(scrollYProgress,[0,.45,.7,1],[24,0,0,-12]);
  const drift = useTransform(scrollYProgress,[0,1],[65,-55]);
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(x, {stiffness: 160, damping: 24}), ry = useSpring(y, {stiffness: 160, damping: 24});
  const combinedPitch = useTransform(() => rx.get() + pitch.get());
  function move(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    const b = event.currentTarget.getBoundingClientRect();
    x.set(-(event.clientY - b.top - b.height / 2) / b.height * 5);
    y.set((event.clientX - b.left - b.width / 2) / b.width * 5);
  }
  return <a ref={scene} href={`/uploads/${project.image}`} className={`p-project-image p-project-image--${project.tone}`} onPointerMove={move} onPointerLeave={() => {x.set(0);y.set(0);}} onClick={event => {if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;event.preventDefault();onOpen(project);}} aria-haspopup="dialog" aria-label={`${lang ? 'Enlarge' : 'Ampliar'} ${project.name}`}>
    <span className="p-image-grid" aria-hidden="true"/>
    <motion.span className="p-screen" style={reduced ? {rotateX:0,rotateY:0,scale:1,y:0} : {rotateX: combinedPitch, rotateY: ry, scale:depth, y:drift}}>
      <span className="p-screen-bar" aria-hidden="true"><i/><i/><i/><span>{project.name}</span></span>
      <img src={`/uploads/${project.image}`} alt={project.alt[lang]} width={project.tone === 'crm' ? 1901 : project.tone === 'brava' ? 950 : 1080} height={project.tone === 'crm' ? 790 : project.tone === 'brava' ? 488 : 676} loading="lazy" decoding="async"/>
    </motion.span>
    <span className="p-expand"><span>{lang ? 'Explore interface' : 'Explorar interface'}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" stroke="currentColor" strokeWidth="1.5"/></svg></span>
  </a>;
}
function Project({project, lang, path, onOpen, featured}) {
  return <article className={`p-project ${featured ? 'p-project--featured' : ''}`}>
    <ProjectImage project={project} lang={lang} onOpen={onOpen}/>
    <div className="p-project-copy">
      <div className="p-project-meta"><span>{project.type[lang]}</span><span>2026</span></div>
      <a className="p-project-title" href={path(project.slug)}><h3>{project.name}</h3><Arrow/></a>
      <p className="p-project-premise">{project.title[lang]}</p>
      <p className="p-project-description">{project.text[lang]}</p>
      <p className="p-project-role"><span>{lang ? 'My role' : 'Minha atuação'}</span>{project.role[lang]}</p>
      <ul className="p-tags" aria-label={lang ? 'Technologies' : 'Tecnologias'}>{project.stack.map(s => <li key={s}>{s}</li>)}</ul>
      <a href={path(project.slug)} className="p-text-link">{lang ? 'Read the case study' : 'Ler estudo de caso'}<Arrow/></a>
    </div>
  </article>;
}
function ProjectDialog({project, lang, path, onClose, lenis}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!project) return;
    const previous = document.activeElement;
    const dialog = ref.current;
    dialog.showModal();
    lenis.current?.stop();
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {dialog.close();document.body.style.overflow = old;lenis.current?.start();previous?.focus();};
  }, [project, lenis]);
  return <dialog className="p-dialog" ref={ref} onClose={onClose} onClick={event => {if(event.target === event.currentTarget) onClose();}} aria-labelledby="project-dialog-title" data-lenis-prevent>
    {project && <div className="p-dialog-inner"><div className="p-dialog-heading"><div><p>{project.type[lang]}</p><h2 id="project-dialog-title">{project.name}</h2></div><button className="p-close" onClick={onClose} aria-label={lang ? 'Close preview' : 'Fechar prévia'} autoFocus>×</button></div>
      <img src={`/uploads/${project.image}`} alt={project.alt[lang]}/>
      <div className="p-dialog-bottom"><div><h3>{lang ? 'Behind the interface' : 'Por trás da interface'}</h3><p>{project.detail[lang]}</p></div><a className="p-button" href={path(project.slug)}>{lang ? 'Full case study' : 'Estudo completo'}<Arrow/></a></div>
    </div>}
  </dialog>;
}
function Intro({lang}) {
  const ref = useRef(null), reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target: ref, offset: ['start end', 'end start']});
  const y = useTransform(scrollYProgress, [0,1], [15,-15]);
  return <section className="p-intro p-wrap" id="sobre" ref={ref}>
    <div className="p-intro-top"><span className="p-availability"><i/>{lang ? 'Open to opportunities' : 'Aberto a oportunidades'}</span><span>{lang ? 'Based in Goiânia, Brazil' : 'Goiânia, Brasil'}</span></div>
    <div className="p-intro-grid"><h2>{lang ? <>From interface<br/>to operation.</> : <>Da interface<br/>à operação.</>}</h2><div className="p-intro-story"><p>{lang ? 'I’m Pedro, a full-stack developer and founder of Kyber Tech. I build web products end to end, integrate applied AI and MCP-based agents into real systems, and automate business processes.' : 'Sou Pedro, desenvolvedor full stack e fundador da Kyber Tech. Construo produtos web de ponta a ponta, integro IA aplicada e agentes via MCP a sistemas reais e automatizo processos de negócio.'}</p><ul className="p-focus" aria-label={lang ? 'Focus areas' : 'Áreas de atuação'}>{(lang ? ['Full stack', 'Applied AI', 'Agents & MCP', 'Automation'] : ['Full stack', 'IA aplicada', 'Agentes & MCP', 'Automação']).map(item => <li key={item}>{item}</li>)}</ul><div className="p-person"><motion.img src="/uploads/pedro.webp" width="640" height="636" alt="Pedro Lourençoni Lima" style={reduced ? {y:0} : {y}} loading="lazy"/><div><span>Pedro Lourençoni Lima</span><small>{lang ? 'Developer. Builder. Always learning.' : 'Desenvolvedor. Criador. Sempre aprendendo.'}</small><a className="p-person-link" href="#experiencia">{lang ? 'My background' : 'Conheça minha trajetória'}<Arrow/></a></div></div></div></div>
  </section>;
}
export function App({lang='pt'}) {
  const l = lang === 'en' ? 1 : 0, t = (pt, en) => l ? en : pt, reduced = useReducedMotion();
  const path = slug => `${l ? '/en' : ''}/projetos/${slug}`;
  const [active, setActive] = useState(0), [selected, setSelected] = useState(null);
  const lenis = useRef(null), root = useRef(null);
  useSectionMotion(root, reduced);
  useEffect(() => {
    if (reduced) return;
    const scroll = new Lenis({autoRaf:true, lerp:.085, anchors:true, syncTouch:false});
    lenis.current = scroll;
    const visibility = () => document.hidden ? scroll.stop() : scroll.start();
    document.addEventListener('visibilitychange', visibility);
    return () => {scroll.destroy();lenis.current=null;document.removeEventListener('visibilitychange',visibility);};
  }, [reduced]);
  return <MotionConfig reducedMotion="user"><main className="portfolio" ref={root}>
    <Intro lang={l}/>
    <section className="p-work p-wrap" id="projetos" aria-labelledby="work-title">
      <div className="p-section-head"><div><p className="p-kicker">{t('Trabalhos selecionados', 'Selected work')}</p><h2 id="work-title"><ScrollTitle>{t('Software com contexto.', 'Software with context.')}</ScrollTitle></h2></div><p>{t('Produtos próprios e projetos em equipe. Aqui está o que construí e como contribuí.', 'Independent products and team projects. Here’s what I built and how I contributed.')}</p></div>
      <Project project={projects[0]} lang={l} path={path} onOpen={setSelected} featured/>
      <div className="p-project-pair">{projects.slice(1).map(p => <Project key={p.slug} project={p} lang={l} path={path} onOpen={setSelected}/>)}</div>
      <article className="p-academic">
        <div className="p-project-meta"><span>{t('Acadêmico / Projeto em equipe', 'Academic / Team project')}</span><span>2026</span></div>
        <div className="p-academic-body">
          <a className="p-project-title" href={path('tcc')}><h3>{t('TCC: avaliação de competências', 'Capstone: competency review')}</h3><Arrow/></a>
          <div>
            <p className="p-project-description">{t('Sistema de processos de feedback com papéis, validação e regras no back-end, feito por uma equipe de cinco pessoas.', 'A feedback process system with roles, validation and back-end rules, built by a team of five.')}</p>
            <p className="p-project-role"><span>{t('Minha atuação', 'My role')}</span>{t('Processo de colaboração (GitHub Flow, PRs) e correções de segurança na API', 'Collaboration process (GitHub Flow, PRs) and security fixes in the API')}</p>
            <ul className="p-tags" aria-label={t('Tecnologias', 'Technologies')}>{['NestJS', 'React', 'PostgreSQL', 'JWT'].map(s => <li key={s}>{s}</li>)}</ul>
            <a href={path('tcc')} className="p-text-link">{t('Ler estudo de caso', 'Read the case study')}<Arrow/></a>
          </div>
        </div>
      </article>
      <div className="p-work-end"><span>{t('Cada projeto, um problema diferente para resolver.', 'A different problem to solve in every project.')}</span><a className="p-text-link" href={l ? '/en/projetos' : '/projetos'}>{t('Ver todos os trabalhos', 'View all work')}<Arrow/></a></div>
    </section>
    <section className="p-experiments p-wrap" aria-labelledby="experiments-title">
      <div className="p-experiments-heading"><h2 id="experiments-title"><ScrollTitle>{t('Em construção. Em aberto.', 'Work in progress. Out in the open.')}</ScrollTitle></h2><p>{t('Código, estudos e ideias que continuo explorando.', 'Code, studies and ideas I keep exploring.')}</p></div>
      <div className="p-experiments-grid">
        <a href="https://github.com/PedroLLou/pulso" target="_blank" rel="noreferrer"><span className="p-experiment-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M3 25h10l6-15 10 28 6-13h10"/></svg></span><div><span className="p-experiment-type">{t('Mobile / Protótipo acadêmico', 'Mobile / Academic prototype')}</span><h3>Pulso</h3><p>{t('Interface para acompanhar sites e vencimentos, em React Native e Expo.', 'An interface for tracking websites and expirations, with React Native and Expo.')}</p></div><Arrow/></a>
        <a href="https://github.com/PedroLLou/humanizador" target="_blank" rel="noreferrer"><span className="p-experiment-icon p-type-icon" aria-hidden="true">Aa</span><div><span className="p-experiment-type">{t('IA / Skill aberta', 'AI / Open skill')}</span><h3>Humanizador</h3><p>{t('Revisão da escrita em português, preservando fatos e a voz de quem escreve.', 'Portuguese writing revision that preserves facts and the writer’s voice.')}</p></div><Arrow/></a>
        <a href="https://github.com/PedroLLou/criptografia-aplicada-atividade4" target="_blank" rel="noreferrer"><span className="p-experiment-icon p-math-icon" aria-hidden="true">≡</span><div><span className="p-experiment-type">{t('Python / Estudo acadêmico', 'Python / Academic work')}</span><h3>Criptolib</h3><p>{t('Aritmética modular e Teorema Chinês do Resto, com verificação independente.', 'Modular arithmetic and the Chinese Remainder Theorem, independently verified.')}</p></div><Arrow/></a>
        <a href="https://github.com/PedroLLou/gerador-curriculo" target="_blank" rel="noreferrer"><span className="p-experiment-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M12 5h16l8 8v30H12zM27 5v10h9M19 23h10m-10 7h10m-10 7h6"/></svg></span><div><span className="p-experiment-type">{t('Ferramenta / Código aberto', 'Tool / Open source')}</span><h3>{t('Gerador de currículo', 'Resume generator')}</h3><p>{t('Um kit de dados e documentos para candidaturas adaptadas a cada vaga.', 'A data and document toolkit for applications tailored to each role.')}</p></div><Arrow/></a>
      </div>
      <div className="p-in-progress"><span>{t('Também no meu laboratório', 'Also in my lab')}</span><p>{t('Operação comercial para vender sites com IA.', 'Business operations for selling AI-built websites.')}</p><span className="p-prototype-badge">{t('Protótipo de produto', 'Product prototype')}</span></div>
    </section>
    <section className="p-capabilities" id="competencias" aria-labelledby="skills-title"><FlowField/><div className="p-wrap"><div className="p-skills-grid">
      <div className="p-section-head"><div><p className="p-kicker">{t('Como eu construo', 'How I build')}</p><h2 id="skills-title"><ScrollTitle>{t('As peças se conectam.', 'The pieces connect.')}</ScrollTitle></h2></div><p>{t('Penso no produto inteiro. E trabalho em cada camada que faz ele acontecer.', 'I think about the whole product. And work on each layer that makes it happen.')}</p></div>
      <div className="p-skills-list">{capabilities.map((s,i) => <div className={`p-skill ${active===i ? 'is-active' : ''}`} key={i}><button aria-expanded={active===i} aria-controls={`skill-${i}`} onClick={() => setActive(i)}><span><strong>{s.name[l]}</strong><small>{s.subtitle[l]}</small></span><span className="p-skill-toggle" aria-hidden="true">{active===i ? '−' : '+'}</span></button><p className="p-skill-tools">{s.tools}</p><div className="p-skill-detail" id={`skill-${i}`} hidden={active!==i}><p>{s.text[l]}</p><span>{s.proof[l]}</span></div></div>)}</div></div>
      <div className="p-quality"><span>{t('Da implementação à entrega', 'From implementation to delivery')}</span><p>Git & GitHub<span>/</span>Vitest & Playwright<span>/</span>CI/CD<span>/</span>Vercel</p></div>
    </div></section>
    <section className="p-career p-wrap" id="experiencia" aria-labelledby="career-title"><div className="p-career-aside"><p className="p-kicker">{t('Trajetória', 'Background')}</p><h2 id="career-title">{t('O trabalho', 'The work')}<br/>{t('me trouxe até aqui.', 'that brought me here.')}</h2><a className="p-button" href={`/uploads/curriculo-${lang}.pdf`} download>{t('Baixar currículo', 'Download resume')}<Arrow down/></a><div className="p-education"><span>{t('Formação', 'Education')}</span><h3>{t('Ciência da Computação', 'Computer Science')}</h3><p>PUC-GO<br/>2022 — 2027</p><span>{t('Idiomas', 'Languages')}</span><p>{t('Português nativo', 'Native Portuguese')}<br/>{t('Inglês avançado', 'Advanced English')}<br/>{t('Espanhol intermediário', 'Intermediate Spanish')}</p></div></div><div className="p-career-list">{careers.map((c,i) => <article key={c.company}><div className="p-timeline-dot" aria-hidden="true"/><time>{c.date[l]}</time><h3>{c.company}</h3><p className="p-career-role">{c.role[l]}</p><p>{c.copy[l]}</p>{i===0 && <a className="p-text-link" href="https://somoskyber.com.br" target="_blank" rel="noreferrer">{t('Conheça a Kyber', 'Meet Kyber')}<Arrow/></a>}</article>)}</div></section>
    <section className="p-contact" id="contato"><div className="p-wrap"><div className="p-contact-top"><span className="p-availability"><i/>{t('Aberto a oportunidades', 'Open to opportunities')}</span><span>{t('Vamos construir o próximo capítulo.', 'Let’s build the next chapter.')}</span></div><a className="p-contact-title" href="mailto:pedroloulima@gmail.com"><h2><ScrollTitle>{t('Vamos conversar.', 'Let’s talk.')}</ScrollTitle></h2><span className="p-contact-arrow"><Arrow/></span></a><div className="p-contact-bottom"><div><p>{t('Tem uma oportunidade em desenvolvimento?', 'Have a software development opportunity?')}</p><a className="p-email" href="mailto:pedroloulima@gmail.com">pedroloulima@gmail.com</a></div><div className="p-contact-links"><a href="https://www.linkedin.com/in/pedrolourenconilima" target="_blank" rel="noreferrer">LinkedIn<Arrow/></a><a href="https://github.com/PedroLLou" target="_blank" rel="noreferrer">GitHub<Arrow/></a><a href={`/uploads/curriculo-${lang}.pdf`} download>{t('Currículo PDF', 'Resume PDF')}<Arrow down/></a></div></div><footer className="p-footer"><span>© 2026 Pedro Lourençoni Lima</span><span>{t('Goiânia, Brasil', 'Goiânia, Brazil')}</span><a href="#top">{t('Voltar ao início', 'Back to top')}<span aria-hidden="true">↑</span></a></footer></div></section>
    <ProjectDialog project={selected} lang={l} path={path} onClose={() => setSelected(null)} lenis={lenis}/>
  </main></MotionConfig>;
}
