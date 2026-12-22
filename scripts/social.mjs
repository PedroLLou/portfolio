// Print the two social cards locally with the same type and engraving as the website.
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
      body{margin:0;height:630px;box-sizing:border-box;padding-top:128px;text-align:center;color:#e8eaed;font:400 32px Geist;
        background:linear-gradient(#131416 0%,#131416 30%,#13141680 60%,#13141626),url(${url('src/editions/egeu/egeu.webp','image/webp')}) center bottom/cover}
      h1{font-size:92px;font-weight:500;line-height:1.1;letter-spacing:-.04em;margin:0 0 14px}
      p{margin:0;color:#a6a9b1;font-size:36px;letter-spacing:-.02em}
      </style><body><h1>${p.shortName}</h1><p>${p.job}</p></body></html>`);
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({type:'jpeg',quality:91,path:'uploads/portfolio-'+lang+'.jpg'});
    await page.close();
  }
}finally{await browser.close()}
