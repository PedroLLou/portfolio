// Optional print source. Supply the already public résumé phone as CV_PHONE.
import {content} from '../src/editions/content.mjs';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';

const {chromium}=createRequire(import.meta.url)('playwright');
const font=readFileSync('assets/fonts/GeistVariable.woff2').toString('base64');
function resume(lang){
  const {t,profile:p,experience,projects,courses,skills}=content(lang);
  const project=id=>projects.find(x=>x.id===id);
  const phone=process.env.CV_PHONE;
  const link=(href,label)=>`<a href="${href}">${label}</a>`;
  const bullets=items=>'<ul>'+items.map(s=>'<li>'+s+'</li>').join('')+'</ul>';
  const [kyber,premium,freelance]=['Kyber Tech','Premium Construções','Freelance'].map(name=>experience.find(x=>x.company===name));
  const job=(x,items)=>`<div class="row"><b>${x.role} · ${x.company}</b><span>${x.period}</span></div>${bullets(items)}`;
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${p.name} · ${p.job}</title>
  <style>
  @font-face{font-family:Geist;src:url(data:font/woff2;base64,${font})}
  @page{size:A4;margin:0}*{box-sizing:border-box} body{margin:0;width:210mm;padding:13mm 15mm;color:#20222a;font:10.5pt/1.42 Geist,Arial,sans-serif}
  h1{font-weight:630;letter-spacing:-1.2px;font-size:24pt;line-height:1.12;margin:0 0 3pt}h2{font-size:11.4pt;margin:10pt 0 5pt;border-bottom:1px solid #c9ced4;padding-bottom:2pt;letter-spacing:-.15pt}
  h2,b{font-weight:630}h3{font-size:11.8pt;font-weight:500;margin:0 0 5pt;color:#27466e}
  .row,header{display:flex;justify-content:space-between;align-items:baseline;gap:5pt}header{align-items:center}header aside{text-align:right}
  .row span,header aside,small{font-size:9pt;color:#3b4a5a}
  ul{padding-left:13pt;margin:2pt 0 6pt}li{padding-left:1pt;margin-bottom:1.5pt}
  a{color:#193f70;text-decoration:underline;text-underline-offset:1.5pt;white-space:nowrap}p{margin:5pt 0}
  </style><body><article>
  <header><div><h1>${p.name}</h1><h3>${p.job} · ${t('IA aplicada','Applied AI')}</h3>
  <small>${p.city} · ${link('mailto:'+p.email,p.email)}${phone?' · '+phone:''}</small></div>
  <aside>${link('https://www.pedrolou.dev'+t('/','/en'),'pedrolou.dev')}<br>${link(p.github,'github.com/PedroLLou')}<br>${link(p.linkedin,'LinkedIn')}</aside></header>
  <h2>${t('Perfil','Profile')}</h2>
  <p>${t('Desenvolvedor full stack e estudante de Ciência da Computação. Trabalho com TypeScript, React, Node.js e PostgreSQL. Criei um produto de IA para professores e desenvolvo integrações de agentes, automações e ferramentas para Windows.', 'Full-stack developer and computer science student working with TypeScript, React, Node.js and PostgreSQL. I built an AI product for teachers and develop agent integrations, workflow automation and Windows tools.')} ${t('Busco','Looking for')}: ${p.seeking.toLowerCase().replace('ia aplicada','IA aplicada').replace('applied ai','applied AI')}. ${p.workplace}.</p>
  <h2>${t('Experiência profissional','Experience')}</h2>
  ${job(kyber,[
    link('https://usedidata.com.br/','Didata')+' · '+t('Criei e mantenho um SaaS em produção para preparação de aulas e revisão de provas por foto. Integrei busca semântica com pgvector e APIs da OpenAI e da Anthropic.', 'Built and maintain a live SaaS platform for lesson planning and photo-based exam review. Integrated semantic search with pgvector and the OpenAI and Anthropic APIs.'),
    t('Implementei cobrança com Asaas, reconciliação de webhooks e testes de cotas para as rotas de IA.', 'Implemented Asaas billing, webhook reconciliation and usage quota tests for AI endpoints.'),
    t('Desenvolvi o CRM interno com Next.js e PostgreSQL e um servidor MCP para conectar agentes aos fluxos de vendas, propostas e suporte.', 'Built an internal CRM with Next.js and PostgreSQL and an MCP server connecting agents to sales, proposal and support workflows.')
  ])}
  ${job(premium,[t('Desenvolvi um painel em React e Node.js e um bot de WhatsApp para oito usuários internos. Integrei IA à leitura de cerca de 120 notas fiscais por mês.', 'Developed a React and Node.js dashboard and a WhatsApp bot for eight internal users. Integrated AI to help read around 120 invoices per month.')])}
  ${job(freelance,[freelance.description])}
  <h2>${t('Projetos e contribuições','Projects and contributions')}</h2>
  <p><b>${link(project('fivem-optimizer').links[0][1],'FiveM Optimizer')}</b> · ${t('App em C# e WPF, coletor em Rust e API em Node.js para medir a fluidez de jogos e testar ajustes reversíveis no Windows.', 'A C# and WPF app, Rust collector and Node.js API for measuring game performance and testing reversible Windows settings.')}</p>
  <p><b>${project('memoria').title}</b> · ${t('Criei uma ponte MCP em Python e uma avaliação isolada de recuperação de contexto. Publiquei também a CLI', 'Built a Python MCP bridge and an isolated retrieval evaluation. I also released the CLI')} ${link(p.github+'/agent-handoff','agent-handoff')}.</p>
  <p><b>${t('TCC em equipe','Team capstone')}</b> · ${t('Estruturei o fluxo de colaboração e contribuí com duas correções de autenticação e autorização em NestJS.', 'Set up the collaboration workflow and contributed two authentication and authorization fixes in NestJS.')} ${link(project('tcc').links[1][1],'#123')} · ${link(project('tcc').links[2][1],'#125')}</p>
  <p><b>${link(project('psibase').links[1][1],'PsiBase')}</b> · ${t('Cofundador em equipe de cinco. Contribuí com dez protótipos mobile, front-end e IA para um sistema de gestão de clínicas.', 'Co-founder in a five-person team. Contributed ten mobile prototypes, front-end development and AI work to a practice management system.')}</p>
  <h2>${t('Competências técnicas','Technical skills')}</h2>
  <p>${skills.flatMap(s=>s.items).join(', ')}.</p>
  <h2>${t('Formação e idiomas','Education and languages')}</h2>
  <p><b>${p.degree} · ${p.school}</b> · ${p.graduation}.</p>
  <p>Anthropic · ${courses.filter(x=>x.url).map(x=>link(x.url,x.title)).join(', ')} (2026).</p>
  <p>${p.languages}</p></article></body></html>`;
}
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
try{
  for(const lang of ['pt','en']){
    const page=await browser.newPage();
    await page.setContent(resume(lang));
    await page.evaluate(()=>document.fonts.ready);
    const bottom=await page.locator('article').evaluate(el=>el.getBoundingClientRect().bottom);
    if(bottom>1081)throw Error(lang+' exceeds print area: '+bottom);
    console.log(lang,Math.round(bottom),'of 1123px');
    await page.pdf({path:'uploads/curriculo-'+lang+'.pdf',preferCSSPageSize:true,printBackground:true,tagged:true});
    await page.close();
  }
}finally{await browser.close()}
