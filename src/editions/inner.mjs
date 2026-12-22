const arrow = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 19 19 5M6 5h13v13"/></svg>';
const next = '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';
const zoom = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="6.75"/><path d="m15.2 15.2 6 6M6.5 10h7M10 6.5v7"/></svg>';
const external = (title,href) => `<a class="ix-link" href="${href}">${title}${arrow}</a>`;

function figure(c,project,eager=false) {
  const {picture,t,escape}=c;
  return `<figure class="ix-figure">
    <a href="${project.image}" class="ix-zoom" data-enlarge aria-label="${escape(t('Ampliar imagem. ','Enlarge image. ')+project.alt)}">
      ${picture(project,{eager,sizes:'(max-width: 920px) 100vw, 76vw'})}<span>${zoom}</span>
    </a>
    <figcaption>${escape(project.caption)}</figcaption>
  </figure>`;
}

function noteLinks(c,id){
  const items=c.notes.filter(n=>n.project===id);
  if(!items.length)return '';
  return `<aside class="ix-more"><h2>${c.t('Notas técnicas','Engineering notes')}</h2>
  ${items.map(n=>`<a href="${c.links.notes}#${n.id}">${n.title}${next}</a>`).join('')}</aside>`;
}

export function projectPage(c,p) {
  const {projects,t,links,asset,media}=c;
  const following=projects[(projects.indexOf(p)+1)%projects.length];
  const sectionIDs=p.id==='tcc'?['sistema','minha-parte']:['fluxo','engenharia','estado','integracao'];
  const section=([heading,body],index)=>{
    const [image,caption]=p.illustrations?.[index] || [];
    const extra=image?figure(c,{...media(image),alt:caption,caption}):'';
    return `<section id="${sectionIDs[index]}"><h2>${heading}</h2><p>${body}</p></section>${extra}`;
  };
  return `<main id="conteudo" class="inner ix-case">
    <a class="ix-back" href="${links.projects}">${next}${t('Todos os projetos','All projects')}</a>
    <article>
      <header class="ix-heading" id="resumo">
        <div class="ix-meta"><span>${p.category}</span><span>${p.status}</span><span>${p.year}</span></div>
        <h1>${p.title}</h1>
        <p>${p.summary}</p>
        ${p.links?`<div class="ix-actions">${p.links.map(([label,url])=>external(label,url)).join('')}</div>`:''}
      </header>
      ${p.video?`<figure class="ix-figure">
        <video controls playsinline preload="none" width="1920" height="1080" poster="${p.image}" src="${asset(p.video)}" aria-label="${t('Reel do portfólio','Portfolio showreel')}"></video>
        <figcaption>${t('Reel pessoal de novembro de 2026. Tipografia animada e telas do Didata, Kyber CRM e Brava.gg, com música e sem narração.', 'Personal reel from November 2026. Animated type and screens from Didata, Kyber CRM and Brava.gg with music and no narration.')}</figcaption>
      </figure>`:figure(c,p,true)}
      <div class="ix-spread" id="problema">
        <aside class="ix-facts">
          <h2>${t('Minha contribuição','My contribution')}</h2>
          <p>${p.role}</p>
          <h2>${t('Tecnologias','Technologies')}</h2>
          <p>${p.stack.join(', ')}</p>
          <h2>${t('Evidência','Evidence')}</h2>
          <p>${p.proof}</p>
        </aside>
        <div class="ix-copy">
          ${p.sections.map(section).join('')}
          ${noteLinks(c,p.id)}
        </div>
      </div>
    </article>
    <nav class="ix-next" aria-label="${t('Mais projetos','More projects')}">
      <a href="${following.href}">${c.picture(following,{decorative:true,sizes:'180px'})}
      <span><small>${t('Próximo projeto','Next project')}</small>${following.title}</span>${next}</a>
    </nav>
    <dialog class="ix-dialog" aria-label="${t('Imagem ampliada','Full size image')}">
      <form method="dialog"><button type="submit" aria-label="${t('Fechar','Close')}" autofocus>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 5 14 14M19 5 5 19"/></svg>
      </button></form>
      <div data-full></div>
    </dialog>
  </main>`;
}

export function archive(c) {
  const {projects,code,sites,t,picture}=c;
  const list=(id,title,items)=>`<a href="#${id}">${title}<sup>${items.length}</sup></a>`;
  return `<main id="conteudo" class="inner ix-archive">
    <header class="ix-heading"><h1>${t('Projetos','Projects')}</h1>
      <nav class="ix-jump" aria-label="${t('Índice de projetos','Project index')}">
        ${list('estudos',t('Estudos de caso','Case studies'),projects)}
        ${list('open-source',t('Código aberto','Open source'),code)}
        ${list('clientes',t('Sites','Websites'),sites)}
      </nav>
    </header>
    <section id="estudos" aria-label="${t('Estudos de caso','Case studies')}" class="ix-grid">
      ${projects.map((p,i)=>`<a class="ix-work" href="${p.href}"${p.id==='fivem-optimizer'?' id="em-desenvolvimento"':''}>
        <div class="ix-crop">${picture(p,{eager:i<2,decorative:true,sizes:'(max-width: 680px) 100vw, 44vw'})}</div>
        <div class="ix-title"><h2>${p.title}</h2>${next}</div>
        <p>${p.summary}</p>
      </a>`).join('')}
    </section>
    <section id="open-source" class="ix-collection">
      <h2>${t('Código aberto','Open source')}</h2>
      ${code.map(p=>`<a class="ix-repo" href="${p.url}"><h3>${p.title}</h3><p>${p.summary}</p><small>${p.tech}</small>${arrow}</a>`).join('')}
    </section>
    <section id="clientes" class="ix-collection">
      <h2>${t('Sites para empresas','Client websites')}</h2>
      <div class="ix-sites">${sites.map(s=>`<a class="ix-work" href="${s.url||s.image}">
        <div class="ix-crop">${picture(s,{decorative:true,sizes:'(max-width: 680px) 100vw, 30vw'})}</div>
        <div class="ix-title"><h3>${s.title}</h3>${s.url?arrow:zoom}</div>
        ${s.url?'':`<p>${t('Versão arquivada','Archived version')}</p>`}
      </a>`).join('')}</div>
    </section>
  </main>`;
}

export function notesPage(c) {
  const {t,notes,projects,lang}=c;
  const format=new Intl.DateTimeFormat(lang==='pt'?'pt-BR':'en',{month:'short',year:'numeric',timeZone:'UTC'});
  return `<main id="conteudo" class="inner ix-notes">
    <header class="ix-heading"><h1 id="notas">${t('Notas técnicas','Engineering notes')}</h1></header>
    ${notes.map(n=>{
      const p=projects.find(p=>p.id===n.project);
      return `<article class="ix-note" id="${n.id}">
        <div><a href="${p.href}">${p.title}</a>
        <time datetime="${n.date}">${format.format(new Date(n.date))}</time></div>
        <div><h2><a href="#${n.id}">${n.title}</a></h2>
        <p>${n.body}</p><a class="ix-link" href="${p.href}">${t('Ver projeto','View project')}${next}</a></div>
      </article>`;
    }).join('')}
  </main>`;
}
