// Print the two social cards locally with the same type and portrait as the website.
import {content} from '../src/editions/content.mjs';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=(file,mime)=>'data:'+mime+';base64,'+readFileSync(file).toString('base64');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined});
try{
  for(const lang of ['pt','en']){
    const {profile:p}=content(lang);
    const page=await browser.newPage({viewport:{width:1200,height:630}});
    await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
      @font-face{font-family:Geist;src:url(${url('assets/fonts/GeistVariable.woff2','font/woff2')})}
      body{margin:0;display:flex;align-items:center;gap:35px;background:#f6f7f8;padding:68px;height:630px;box-sizing:border-box;color:#191b1e;font:400 30px Geist}
      main{flex:1}h1{font-size:105px;font-weight:530;line-height:.99;letter-spacing:-.073em;margin:54px 0 28px}
      b{font-size:26px;font-weight:530;color:#2454b6}p{margin:0;font-size:36px;letter-spacing:-.035em}
      img{border-radius:14px;height:442px;width:392px;object-fit:cover}
      </style><body><main><b>pedrolou.dev</b><h1>${p.shortName}</h1><p>${p.job}</p></main>
      <img src="${url('uploads/pedro.webp','image/webp')}" alt=""></body></html>`);
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({type:'jpeg',quality:91,path:'uploads/portfolio-'+lang+'.jpg'});
    await page.close();
  }
}finally{await browser.close()}
