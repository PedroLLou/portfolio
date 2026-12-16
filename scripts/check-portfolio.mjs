import {readFileSync,statSync} from 'node:fs';
import path from 'node:path';
import {context,pageFile,pageURL} from '../src/editions/context.mjs';
import {editions,langs,routes,selected,sitemap} from './generate.mjs';

const failures=[];
const cache=new Map();
const read=file=>{
  if(!cache.has(file))cache.set(file,readFileSync(file,'utf8'));
  return cache.get(file);
};
let pages=0,refs=0;
function assert(condition,file,msg){
  if(!condition)failures.push(file+': '+msg);
}
function checkReference(file,link,base){
  if(/^(https:|mailto:|tel:|data:)/.test(link)) return;
  refs++;
  const [part,frag]=link.split('#');
  const clean=decodeURIComponent(part.split('?')[0]);
  const raw=clean?(clean.startsWith('/')?path.join(base,clean):path.resolve(path.dirname(file),clean)):file;
  const target=[raw,raw+'.html',path.join(raw,'index.html')].find(f=>statSync(f,{throwIfNoEntry:false})?.isFile());
  assert(target,file,'missing '+link);
  if(!target)return;
  assert(!path.relative(base,target).startsWith('..'),file,'escaped output '+link);
  if(frag&&target.endsWith('.html'))assert(read(target).includes('id="'+decodeURIComponent(frag)+'"'),file,'missing anchor '+link);
}
function checkPage(dir,id,lang,route,publicBuild){
  const file=path.join(dir,pageFile(lang,route));
  const base=path.resolve(publicBuild?'public':'.');
  const html=read(file);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  const expect=(ok,msg)=>assert(ok,file,msg);
  expect(new Set(ids).size===ids.length,'duplicate IDs');
  expect((html.match(/<h1\b/g)||[]).length===1,'one H1 required');
  expect((html.match(/<main\b/g)||[]).length===1,'one main required');
  expect(ids.includes('conteudo')&&ids.includes('topo'),'skip targets');
  expect(html.includes('edition-'+id+'"'),'wrong edition');
  expect(html.includes('<html lang="'+(lang==='pt'?'pt-BR':'en')+'">'),'wrong language');
  expect(!/data-i18n=|\bundefined\b|\[object Object\]|file:\/\/|\/imagens\/|localhost|127\.0\.0\.1/i.test(html),'unresolved or local content');
  const expectedURL='https://www.pedrolou.dev'+pageURL(lang,route);
  expect(html.includes('rel="canonical" href="'+expectedURL+'"'),'canonical');
  expect((html.match(/rel="alternate"/g)||[]).length===3,'alternate languages');
  const json=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]||'{}');
  expect(json.url===expectedURL,'structured data URL');
  const c=context(lang,route,publicBuild?'':dir==='.'?'root':id);
  expect(html.includes('href="'+c.links.language+'"'),'language switch');
  for(const img of html.matchAll(/<img\b[^>]*>/g))expect(/\salt="/.test(img[0]),'missing image alt');
  if(!route){
    for(const anchor of ['sobre','projetos','experiencia','competencias','contato'])expect(ids.includes(anchor),'missing section '+anchor);
    for(const key of ['cv','notes','projects','github','linkedin','email'])expect(html.includes('href="'+c.links[key]+'"'),'missing '+key);
  }
  if(route==='projetos'){
    for(const p of c.projects)expect(html.includes('href="'+p.href+'"'),'missing case '+p.id);
    for(const p of c.code)expect(html.includes('href="'+p.url+'"'),'missing contribution '+p.title);
  }
  if(publicBuild)expect(!/noindex|(?:href|src)="\/(?:versoes|src)\//.test(html),'local preview in public release');
  const card=html.match(/property="og:image" content="https:\/\/www\.pedrolou\.dev([^"]+)"/)?.[1];
  expect(card,'missing social image');
  if(card)checkReference(file,card,base);
  for(const m of html.matchAll(/\s(?:src|href|poster)="([^"]+)"/g))checkReference(file,m[1],base);
  for(const m of html.matchAll(/\ssrcset="([^"]+)"/g))for(const src of m[1].split(','))checkReference(file,src.trim().split(/\s/)[0],base);
  pages++;
}
const previews=process.argv.includes('--previews');
const groups=previews
  ? [['.',selected],...editions.map(id=>['versoes/'+id,id])]
  : [['.',selected],['public',selected]];
for(const [dir,id] of groups)for(const lang of langs)for(const route of routes)checkPage(dir,id,lang,route,dir==='public');
for(const dir of previews ? ['.'] : ['.','public']){
  const file=path.join(dir,'sitemap.xml');
  assert(read(file).replaceAll('\r','')===sitemap(),file,'outdated sitemap');
}
if(previews)for(const id of editions)assert(read('versoes/index.html').includes('data-id="'+id+'"'),'versoes/index.html','missing '+id);
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
else console.log(pages+' pages checked across root and '+(previews?'previews':'public')+'. '+refs+' local links, anchors and assets resolved.');
