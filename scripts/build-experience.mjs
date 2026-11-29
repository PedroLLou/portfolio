import {build} from 'esbuild';import {readFile,writeFile,mkdir} from 'node:fs/promises';
await mkdir('.experience-build',{recursive:true});
await build({entryPoints:['src/experience/main.jsx'],bundle:true,external:['/uploads/*'],format:'esm',splitting:true,outdir:'assets/experience',entryNames:'app',chunkNames:'chunk-[hash]',minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},legalComments:'linked'});
await build({entryPoints:['src/experience/render.jsx'],bundle:true,platform:'node',format:'esm',outfile:'.experience-build/render.mjs',jsx:'automatic',packages:'external',loader:{'.css':'empty'}});
const {render}=await import('../.experience-build/render.mjs?'+Date.now());
for(const [file,lang] of [['index.html','pt'],['en/index.html','en']]){let html=await readFile(file,'utf8');const content=render(lang);html=html.replace(/<!--experience:start-->[\s\S]*?<!--experience:end-->/,'<!--experience:start--><div id="experience-root">'+content+'</div><!--experience:end-->');await writeFile(file,html);console.log(file+': React experience rendered');}

await writeFile('assets/experience/react-bits-LICENSE.md',await readFile('src/experience/react-bits/LICENSE.md'));
