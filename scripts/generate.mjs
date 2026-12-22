import {existsSync, mkdirSync, writeFileSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {context, escape, pageFile, pageURL} from '../src/editions/context.mjs';
import {archive, notesPage, projectPage} from '../src/editions/inner.mjs';

const domain='https://www.pedrolou.dev';
export const selected='egeu';
export const editions=[selected,'indice','galeria','retrato'];
export const langs=['pt','en'];
export const routes=['','projetos',...context('pt').projects.map(p=>'projetos/'+p.id),'notas'];
export const styles=['assets/fonts.css','assets/editions/base.css','assets/editions/inner.css'];
const siteURL=(lang,route)=>domain+pageURL(lang,route);
const loc=lang=>lang==='pt'?'pt-BR':'en';
const alternates=[['pt-BR','pt'],['en','en'],['x-default','pt']];

function put(file,value) {
  mkdirSync(path.dirname(file),{recursive:true});
  if(!existsSync(file)||readFileSync(file,'utf8')!==value)writeFileSync(file,value);
}

function metadata(c,p) {
  const {t,lang,route,profile,projects}=c;
  const title=(p?.title||({'projetos':t('Projetos','Projects'),'notas':t('Notas técnicas','Engineering notes')})[route]);
  const description=p?.summary || (route==='notas'
    ?t('Decisões de engenharia sobre IA, desempenho, bancos de dados e integrações.','Engineering decisions on AI, performance, databases and integrations.')
    :route==='projetos'
    ?t('Estudos de caso, contribuições de código aberto e sites que desenvolvi.','Case studies, contributions to open source and websites I built.')
    :profile.bio);
  const url=siteURL(lang,route);
  const author={'@type':'Person','@id':domain+'/#pedro',name:profile.name,jobTitle:profile.job,
    url:siteURL(lang,''),image:domain+'/uploads/pedro.webp',sameAs:[profile.github,profile.linkedin],
    alumniOf:{'@type':'CollegeOrUniversity',name:profile.school},knowsAbout:c.skills.flatMap(s=>s.items)};
  const schema={'@context':'https://schema.org','@type':p?'Article':route?'CollectionPage':'ProfilePage',
    name:title||profile.name,description,url,inLanguage:loc(lang),author};
  if(p)Object.assign(schema,{image:domain+'/uploads/work/'+p.id+'.webp',headline:title,keywords:p.stack.join(', ')});
  else if(route==='projetos')schema.mainEntity={'@type':'ItemList',itemListElement:projects.map((q,i)=>({
    '@type':'ListItem',position:i+1,url:siteURL(lang,'projetos/'+q.id),name:q.title
  }))};
  else if(!route)schema.mainEntity={'@id':author['@id']};
  const headline=escape(title?title+' · '+profile.name:profile.name+' · '+profile.job);
  const image=p?domain+'/uploads/work/'+p.id+'.webp':domain+'/uploads/portfolio-'+lang+'.jpg';
  return `<title>${headline}</title>
<meta name="description" content="${escape(description)}">
<meta name="author" content="${profile.name}">
<meta name="robots" content="${c.preview&&c.preview!=='root'?'noindex, nofollow':'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${url}">
${alternates.map(([tag,l])=>`<link rel="alternate" hreflang="${tag}" href="${siteURL(l,route)}">`).join('\n')}
<meta property="og:type" content="${p?'article':'website'}">
<meta property="og:title" content="${headline}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:locale" content="${t('pt_BR','en_US')}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${escape(p?.alt||headline)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`;
}

function page(design,id,c) {
  const {lang,t,asset,route}=c;
  const p=c.projects.find(x=>route==='projetos/'+x.id);
  const render=route==='projetos'?archive:route==='notas'?notesPage:p?projectPage:design.home;
  const dir=(c.preview?'src/editions/':'assets/editions/')+id+'/';
  const sheets=[...styles.filter(s=>design.standalone?s.includes('base.css'):route||!s.includes('inner.css')),dir+'style.css'];
  const js=[];
  if(existsSync('src/editions/'+id+'/main.js'))js.push(dir+'main.js');
  if(p&&!p.video)js.push('assets/editions/inner.js');
  return `<!doctype html>
<html lang="${loc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${metadata(c,p)}
${design.standalone?'<meta name="theme-color" content="#131416">\n':''}<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml">
${sheets.map(href=>`<link rel="stylesheet" href="${asset(href)}">`).join('\n')}
</head>
<body id="topo" class="${route?'interior':'home'} edition-${id}">
<a href="#conteudo" class="skip-to">${t('Pular para o conteúdo','Skip to content')}</a>
${design.header(c)}
${render(c,p)}
${design.footer(c)}
${js.map(src=>`<script src="${asset(src)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

export function sitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes.flatMap(route=>langs.map(lang=>`  <url>
    <loc>${siteURL(lang,route)}</loc>
${alternates.map(([tag,l])=>`    <xhtml:link rel="alternate" hreflang="${tag}" href="${siteURL(l,route)}" />`).join('\n')}
  </url>`)).join('\n')}
</urlset>
`;
}

export async function generate(id,dir,preview='') {
  const design=await import('../src/editions/'+id+'/index.mjs');
  for(const lang of langs)for(const route of routes){
    const c=context(lang,route,preview);
    put(path.join(dir,pageFile(lang,route)),page(design,id,c).replace(/^[ \t]+$/gm,''));
  }
  if(!preview||preview==='root')put(path.join(dir,'sitemap.xml'),sitemap());
}

export async function previews() {
  for(const id of editions)await generate(id,'versoes/'+id,id);
  put('versoes/index.html',readFileSync('src/editions/compare.html','utf8'));
}
export async function generateLocal() {
  await generate(selected,'.','root');
  await previews();
  console.log(`Generated ${selected} and ${editions.length} previews (${routes.length*langs.length} pages each).`);
}
