// Run after npm run build. Local Chromium only, no network server required.
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {existsSync, mkdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {editions,langs,routes,selected} from './generate.mjs';
import {pageFile,pageURL} from '../src/editions/context.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const out='.experience-build/editions';
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined});
const fileURL=file=>pathToFileURL(resolve(file)).href;
const url=(id,lang,route)=>fileURL((id==='root'?'':'versoes/'+id+'/')+pageFile(lang,route));
const widths=[1440,1024,768,390,320];
const failures=new Set();
let tested=0;
function monitor(page){
  page.setDefaultTimeout(6500);
  page.on('pageerror',e=>failures.add(page.url()+' '+e.message));
  page.on('requestfailed',r=>{if(!r.failure()?.errorText.includes('ABORTED'))failures.add(r.url()+' '+r.failure()?.errorText)});
}
async function checkLayout(p,w){
  const v=await p.evaluate(async()=>{
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    await document.fonts.ready;
    for(const i of document.images)i.loading='eager';
    await Promise.allSettled([...document.images].map(i=>i.decode()));
    const broken=[...document.images].filter(i=>!i.naturalWidth).map(i=>i.currentSrc);
    const clipped=[...document.querySelectorAll('h1,h2,h3,p,[role="button"],.ix-link')].filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+3&&getComputedStyle(el).overflowX!=='visible'&&!el.classList.contains('visually-hidden')).map(el=>el.className);
    return {width:document.documentElement.scrollWidth,broken,clipped};
  });
  if(v.width>w+1||v.broken.length||v.clipped.length)failures.add(p.url()+' '+w+' '+JSON.stringify(v));
  tested++;
}
async function testEdition(id){
  const p=await browser.newPage({reducedMotion:'reduce'});
  monitor(p);
  for(const lang of langs)for(const route of routes){
    await p.goto(url(id,lang,route));
    assert(await p.locator('body.edition-'+(id==='root'?selected:id)).count(),p.url());
    for(const width of widths){
      await p.setViewportSize({width,height:width<700?844:920});
      await checkLayout(p,width);
      if(lang==='pt'&&[1440,390].includes(width)&&['','projetos','notas','projetos/didata','projetos/estudio-motion'].includes(route)){
        await p.screenshot({path:out+'/'+id+'-'+(route.replace('/','-')||'home')+'-'+width+'.png'});
      }
    }
  }
  for(const width of [1440,390]){
    await p.setViewportSize({width,height:880});
    await p.goto(url(id,'pt',''));
    await p.locator('a[href="projetos/index.html"]:visible').first().click();
    assert.equal(p.url(),url(id,'pt','projetos'));
    await p.locator('.ix-work').first().click();
    assert.equal(p.url(),url(id,'pt','projetos/didata'));
    await p.locator('[data-enlarge]').first().click();
    assert.equal(await p.locator('dialog[open]').count(),1);
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('dialog[open]').count(),0);
    await p.locator('a[href*="en/projetos/didata.html"]:visible').first().click();
    assert.equal(p.url(),url(id,'en','projetos/didata'));
    await p.locator('.ix-back').click();
    await p.locator('.ix-work[href$="estudio-motion.html"]').click();
    const info=await p.locator('video').evaluate(async v=>{
      v.muted=true;
      await v.play();await new Promise(r=>setTimeout(r,220));v.pause();
      return [v.videoWidth,v.videoHeight,v.duration,v.currentTime>0];
    });
    assert.deepEqual(info,[1920,1080,15,true]);
  }
  await p.close();
  const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
  await nojs.goto(url(id,'en',''));
  await nojs.locator('a[href$="projetos/index.html"]:visible').first().click();
  assert.equal(nojs.url(),url(id,'en','projetos'));
  await nojs.close();
  console.log(id+' OK');
}
async function testEgeu(){
  const p=await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:900}});
  monitor(p);
  await p.context().grantPermissions(['clipboard-read','clipboard-write']);
  await p.goto(url('root','pt',''));
  await p.locator('[data-copy]').click();
  await p.locator('[data-copied]').waitFor();
  await p.locator('#menu a[href="#experiencia"]').click();
  assert(await p.locator('#experiencia h2').evaluate(h=>h.getBoundingClientRect().top>=52&&h.getBoundingClientRect().top<400));
  await p.locator('.feature').first().click();
  assert.equal(p.url(),url('root','pt','projetos/didata'));
  await p.close();
  // The mobile menu uses the native popover, so it also has to work without JavaScript.
  for(const javaScriptEnabled of [true,false]){
    const m=await browser.newPage({javaScriptEnabled,reducedMotion:'reduce',viewport:{width:390,height:844}});
    monitor(m);
    await m.goto(url('root','pt',''));
    assert(await m.locator('#menu').isHidden());
    await m.locator('[popovertarget]').click();
    assert(await m.locator('#menu').isVisible());
    await m.locator('#menu a[href="notas/index.html"]').click();
    assert.equal(m.url(),url('root','pt','notas'));
    await m.close();
  }
  console.log('egeu interactions OK');
}
async function compare(){
  const p=await browser.newPage({viewport:{width:1280,height:900}});
  monitor(p);await p.goto(fileURL('versoes/index.html'));
  for(const id of editions){
    await p.locator('[data-id="'+id+'"]').click();
    await p.frameLocator('iframe').locator('body.edition-'+id+' h1').first().waitFor();
    await p.locator('[data-size="mobile"]').click();
    assert.equal(await p.locator('iframe').evaluate(el=>el.clientWidth),390);
    await p.locator('[data-size="desktop"]').click();
    assert.equal(await p.locator('#open').getAttribute('href'),id+'/index.html');
  }
  await p.setViewportSize({width:320,height:690});
  assert.equal(await p.evaluate(()=>document.querySelector('header').scrollWidth),320);
  await p.close();
}
async function production(){
  const p=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
  monitor(p);
  await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.hostname!=='portfolio.test')return r.abort();
    const name='public'+u.pathname;
    const file=[name+'.html',name+'/index.html',name].find(f=>existsSync(f));
    if(!file)return r.abort();
    return r.fulfill({path:file});
  });
  for(const lang of langs)for(const route of routes){
    await p.goto('https://portfolio.test'+pageURL(lang,route));
    assert(await p.locator('body.edition-'+selected).count());
    await checkLayout(p,1280);
  }
  await p.close();
}
try {
  // Pass part names to run a subset, e.g. "node scripts/test-browser.mjs root interactions".
  const parts={interactions:testEgeu,compare,production};
  for(const id of ['root',...editions])parts[id]=()=>testEdition(id);
  const only=process.argv.slice(2);
  for(const name of only)assert(parts[name],'unknown part '+name);
  const results=await Promise.allSettled((only.length?only:Object.keys(parts)).map(name=>parts[name]()));
  for(const r of results)if(r.status==='rejected')failures.add(String(r.reason?.stack||r.reason));
}finally{await browser.close()}
console.log('Checked '+tested+' layouts.');
if(failures.size){console.error([...failures].join('\n'));process.exitCode=1}
