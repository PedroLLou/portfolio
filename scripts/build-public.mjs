import {cp, mkdir, readFile, readdir} from 'node:fs/promises';
import path from 'node:path';
const output = 'public';
const copy = async (file) => {
  const target = path.join(output, file);
  await mkdir(path.dirname(target), {recursive:true});
  await cp(file, target, {recursive:true});
};
// Only generated pages and their public runtime assets are deployed.
for (const file of ['index.html','en','projetos','notas','favicon.svg','robots.txt','sitemap.xml',
  'assets/fonts.css','assets/fonts','assets/styles.css','assets/main.js','assets/cinematic.css',
  'assets/experimental.css','assets/experimental.js','assets/casebook.css','assets/vendor/lenis-1.3.26.css',
  'uploads/brava-dashboard.webp','uploads/curriculo-en.pdf','uploads/curriculo-pt.pdf',
  'uploads/didata-560.webp','uploads/didata.webp','uploads/hero-900.webp','uploads/hero.webp',
  'uploads/hero-nova.jpeg','uploads/kyber-crm-1000.webp','uploads/kyber-crm-640.webp','uploads/kyber-crm.webp',
  'uploads/og-card.jpg','uploads/og-kyber-crm.jpg','uploads/pedro.jpg','uploads/pedro.webp']) await copy(file);
const bundleDir='assets/experience';
const files=await readdir(bundleDir);
const pending=['app.js','app.css','react-bits-LICENSE.md'];
const seen=new Set();
while(pending.length){
  const name=pending.pop();
  if(seen.has(name))continue;
  seen.add(name); await copy(path.join(bundleDir,name));
  if(name.endsWith('.js')){
    if(files.includes(name+'.LEGAL.txt'))pending.push(name+'.LEGAL.txt');
    const js=await readFile(path.join(bundleDir,name),'utf8');
    for(const match of js.matchAll(/\.\/(chunk-[A-Z0-9]+\.js)/g))pending.push(match[1]);
  }
}
console.log('Public output created: '+output);
