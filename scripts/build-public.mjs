import {copyFileSync, existsSync, mkdirSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {context} from '../src/editions/context.mjs';
import {generate,selected,styles} from './generate.mjs';

// The local comparison lives in a separate, optional build.
await generate(selected,'.','root');
const output='public';
await generate(selected,output);
function copy(source,dest=source){
  const target=path.join(output,dest);
  mkdirSync(path.dirname(target),{recursive:true});
  copyFileSync(source,target);
}
const data=context('pt');
const work=new Set([...data.projects,...data.sites].map(p=>p.id));
for(const p of data.projects)for(const [id] of Object.values(p.illustrations||{}))work.add(id);
for(const id of work)for(const suffix of ['','-sm'])copy('uploads/work/'+id+suffix+'.webp');
for(const name of ['favicon.svg','robots.txt','uploads/pedro.webp','uploads/estudio-motion.mp4',
  'uploads/curriculo-pt.pdf','uploads/curriculo-en.pdf','uploads/portfolio-pt.jpg','uploads/portfolio-en.jpg',
  ...styles,'assets/editions/inner.js'])copy(name);
for(const name of readdirSync('assets/fonts')){
  if(/\.(woff2|txt)$/i.test(name))copy('assets/fonts/'+name);
}
for(const name of ['style.css','main.js']){
  const file='src/editions/'+selected+'/'+name;
  if(name==='style.css'||existsSync(file))copy(file,'assets/editions/'+selected+'/'+name);
}
console.log('Public build ready for '+selected+'.');
