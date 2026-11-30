import {readFile, access} from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
const pages=['index.html','en/index.html',...['projetos/index.html','projetos/didata.html','projetos/fivem-optimizer.html','projetos/kyber-copilot.html','projetos/estudio-motion.html','projetos/kyber-crm.html','projetos/brava.html','projetos/tcc.html','notas/index.html'].flatMap(p=>[p,'en/'+p])];
const failures=[];let references=0;
const exists=async file=>{try{await access(file);return true}catch{return false}};
for(const file of pages){
  const html=await readFile(file,'utf8');
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  if(ids.length!==new Set(ids).size)failures.push('Duplicate IDs: '+file);
  if((html.match(/<h1\b/g)||[]).length!==1)failures.push('Expected one H1: '+file);
  if((html.match(/<main\b/g)||[]).length!==1)failures.push('Expected one main: '+file);
  for(const m of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)){
    const value=m[1];if(/^(https?:|mailto:|tel:|data:|javascript:)/.test(value))continue;
    const [raw,fragment]=value.split('#'),clean=decodeURIComponent(raw.split('?')[0]);
    let base=clean?(clean.startsWith('/')?path.join(root,clean):path.resolve(path.dirname(path.join(root,file)),clean)):path.join(root,file);
    if(clean.endsWith('/'))base=path.join(base,'index.html');
    let resolved=null;
    for(const candidate of [base,base+'.html',path.join(base,'index.html')]){if(await exists(candidate)){try{await readFile(candidate);resolved=candidate;break}catch{}}}
    references++;
    if(!resolved){failures.push(file+': missing '+value);continue;}
    if(fragment&&resolved.endsWith('.html')){const target=await readFile(resolved,'utf8');if(!target.includes('id="'+decodeURIComponent(fragment)+'"'))failures.push(file+': missing anchor '+value);}
  }
  if(file==='index.html'||file==='en/index.html'){
    for(const marker of ['professional-home','project-feature','project-grid','id="sobre"','id="projetos"','id="competencias"','id="experiencia"','id="contato"'])if(!html.includes(marker))failures.push(file+': missing '+marker);
    if(html.includes('experience-root')||html.includes('assets/experience/app.js'))failures.push(file+': legacy experience still loaded');
  }
  if(html.includes('data-i18n='))failures.push(file+': untranslated markup');
}
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
console.log(`${pages.length} bilingual pages checked; ${references} local references resolved.`);
