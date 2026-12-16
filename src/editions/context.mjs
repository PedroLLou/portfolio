import {content} from './content.mjs';

export const dimensions = {
  didata:[1680,1050],
  'codex-dictation':[1600,1000], memoria:[1600,1000], tcc:[1600,1000], psibase:[1600,1000],
  'kyber-copilot':[1440,900], 'copilot-map':[1440,900], 'fivem-optimizer':[1266,793],
  'fivem-compare':[1760,945], 'estudio-motion':[1760,990]
};
export const pageFile = (lang, route) => (lang === 'en' ? 'en/' : '') +
  (route.startsWith('projetos/') ? route+'.html' : (route ? route+'/' : '')+'index.html');
export const pageURL = (lang, route) => (lang === 'en' ? '/en' : '') + (route ? '/'+route : '') || '/';
export const escape = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

// Set preview to the edition slug for clickable file:// previews. Production uses clean paths.
export function context(lang,route='',preview='') {
  const data=content(lang);
  const up='../'.repeat(pageFile(lang,route).split('/').length-1);
  const asset=file=>(preview ? up+(preview==='root'?'':'../../') : '/')+file;
  const page=(slug='',locale=lang)=>preview ? up+pageFile(locale,slug) : pageURL(locale,slug);
  const links={
    home:page(), projects:page('projetos'), notes:page('notas'),
    language:page(route,lang==='pt'?'en':'pt'), cv:asset('uploads/curriculo-'+lang+'.pdf'),
    github:data.profile.github, linkedin:data.profile.linkedin, email:'mailto:'+data.profile.email
  };
  const media=id=>{
    const [width,height]=dimensions[id] || [1760,1100];
    return {image:asset('uploads/work/'+id+'.webp'),thumb:asset('uploads/work/'+id+'-sm.webp'),width,height};
  };
  data.profile.photo=asset('uploads/pedro.webp');
  data.projects=data.projects.map(p=>({...p,...media(p.id),href:page('projetos/'+p.id)}));
  data.sites=data.sites.map(s=>({...s,...media(s.id)}));
  const picture=(p,{eager=false,decorative=false,sizes='(max-width: 800px) 100vw, 54vw',className=''}={})=>
    `<img${className?' class="'+escape(className)+'"':''} src="${p.image}" srcset="${p.thumb} 800w, ${p.image} ${p.width}w" sizes="${escape(sizes)}" width="${p.width}" height="${p.height}" alt="${decorative?'':escape(p.alt)}" loading="${eager?'eager':'lazy'}" decoding="async"${eager?' fetchpriority="high"':''}>`;
  return {...data,links,asset,media,picture,escape,route,preview};
}
