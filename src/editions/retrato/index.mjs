const monogram = `<svg class="r-sign" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" fill="currentColor">
  <path d="M1 4h14.4c7.2 0 12.1 2.8 12.1 8.6 0 6.6-5.9 10-14.8 9.2v-1.3c6.6.5 10.1-2.6 10.1-7.8 0-4.7-3.1-7.4-8.6-7.4l-3.9.2v24.4c0 2.9.6 3.5 5.2 3.7v1.1H1v-1.1c4.3-.2 4.9-.8 4.9-3.7V8.8c0-2.9-.7-3.4-4.9-3.7z"/>
  <path d="M16.7 40v-1.2c4.6-.3 5-.9 5-3.9V22.7a13 13 0 0 0 4.3-2.9v15.1c0 3.2.7 3.7 5.4 3.7 7 0 8.3-1.2 10.2-8.3h1.2L41.4 40z"/>
</svg>`;

const external = `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13 13 3M3.7 3H13v9.3"/></svg>`;
const documentIcon = `<svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"><path d="M2 1.5h8l4 4v11H2zM9.5 1.5V6H14M5 9h6m-6 3h4"/></svg>`;
const envelope = `<svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1" y="2" width="16" height="12" rx="1.5"/><path d="m1.6 3 7.4 5.8L16.4 3"/></svg>`;

const section = (ctx, id) => (ctx.route ? ctx.links.home : '') + '#' + id;

function resume({links, t}) {
  return `<a class="r-resume" href="${links.cv}" type="application/pdf">${documentIcon}${t('Currículo', 'Résumé')}<span class="visually-hidden"> (PDF)</span></a>`;
}

export function header(ctx) {
  const {profile, links, lang, t} = ctx;
  const other = lang === 'pt' ? 'en' : 'pt';
  return `<header class="r-mast r-container">
    <a class="r-home" href="${ctx.route ? links.home : '#topo'}" aria-label="${profile.name}, ${t('início', 'home')}">${monogram}</a>
    <nav class="r-menu" aria-label="${t('Principal', 'Main')}">
      <a href="${section(ctx,'projetos')}">${t('Projetos','Projects')}</a>
      <a href="${section(ctx,'experiencia')}">${t('Experiência','Experience')}</a>
      <a href="${links.notes}">${t('Notas','Notes')}</a>
      <a href="#contato">${t('Contato','Contact')}</a>
    </nav>
    <div class="r-tools">
      <a href="${links.language}" hreflang="${other}" lang="${other}">${t('English','Português')}</a>
      ${resume(ctx)}
    </div>
  </header>`;
}

function profiles({links}) {
  return `<a class="r-inline" href="${links.github}">GitHub${external}</a>
    <a class="r-inline" href="${links.linkedin}">LinkedIn${external}</a>`;
}

function intro(ctx) {
  const {profile, links, t} = ctx;
  const [first, last] = profile.shortName.split(' ');
  return `<section class="r-intro" id="sobre">
    <h1 aria-label="${profile.name}">
      <span>${first}</span>
      <img class="r-photo" src="${profile.photo}" width="640" height="636" alt="" fetchpriority="high">
      <span>${last}</span>
    </h1>
    <p class="r-role">${profile.job} ${t('em', 'in')} ${profile.city}.</p>
    <p class="r-summary">${t('Fundei a Kyber Tech e criei o Didata, uma plataforma para professores.', 'I founded Kyber Tech and built Didata, a platform for teachers.')} <span>${t('Trabalho com TypeScript, React, Node.js e PostgreSQL.', 'I work with TypeScript, React, Node.js and PostgreSQL.')}</span></p>
    <div class="r-links">
      <a class="r-inline" href="${links.email}">${envelope}${t('E-mail', 'Email')}</a>
      ${profiles(ctx)}
    </div>
  </section>`;
}

function project(ctx, id) {
  const p = ctx.projects.find(item => item.id === id);
  const [label, url] = id === 'psibase' ? p.links[1] : p.links[0];
  const evidence = id === 'memoria' ? ctx.t('Código relacionado', 'Related code') : label;
  return `<article class="r-project">
    <div class="r-frame">${ctx.picture(p, {sizes: '(max-width: 720px) 92vw, (min-width: 1540px) 658px, 43vw'})}</div>
    <h3 id="r-${id}">${p.title}</h3>
    <p>${p.summary}</p>
    <div class="r-actions">
      <a class="r-study" href="${p.href}">${ctx.t('Ver projeto','View project')}<span class="visually-hidden"> ${p.title}</span></a>
      <a class="r-inline r-evidence" href="${url}" aria-describedby="r-${id}">${evidence}${external}</a>
    </div>
  </article>`;
}

function projects(ctx) {
  const {links, t} = ctx;
  return `<section class="r-gallery" id="projetos">
    <div class="r-heading">
      <h2>${t('Projetos<span> selecionados</span>', '<span>Selected </span>projects')}</h2>
      <a class="r-index" href="${links.projects}">${t('Ver todos','View all')} (${ctx.projects.length})</a>
    </div>
    <div class="r-grid">
      ${['didata','memoria','codex-dictation','psibase'].map(id => project(ctx, id)).join('')}
    </div>
  </section>`;
}

function background(ctx) {
  const {experience, skills, profile, t} = ctx;
  return `<section class="r-band" id="experiencia">
    <h2>${t('Experiência', 'Experience')}</h2>
    <ol class="r-jobs">
      ${experience.map(job => `<li class="r-job">
        <div>
          <h3>${job.url ? `<a class="r-inline" href="${job.url}">${job.company}${external}</a>` : job.company}</h3>
          <p class="r-date">${job.period}</p>
        </div>
        <div>
          <p class="r-position">${job.role}</p>
          <p>${job.description}</p>
        </div>
      </li>`).join('')}
    </ol>
  </section>
  <section class="r-band" id="competencias">
    <h2>${t('Competências', 'Skills')}</h2>
    <dl class="r-skills">
      ${skills.map(s => `<div><dt>${s.title}</dt><dd>${s.items.join(', ')}</dd></div>`).join('')}
      <div><dt>${t('Idiomas', 'Languages')}</dt><dd>${profile.languages}</dd></div>
    </dl>
  </section>
  <section class="r-band">
    <h2>${t('Formação', 'Education')}</h2>
    <div class="r-degree">
      <h3>${profile.degree}, <span>${profile.school}</span></h3>
      <p>${profile.graduation}</p>
    </div>
  </section>`;
}

export function home(ctx) {
  return `<main id="conteudo" class="r-main r-container">
    ${intro(ctx)}
    ${projects(ctx)}
    <section id="codigo-aberto" class="r-band">
      <h2 id="repo-heading">${ctx.t('Código aberto','Open source')}</h2>
      <dl class="r-skills">
        ${ctx.code.slice(0,3).map(item=>`<div>
          <dt><a class="r-inline" href="${item.url}">${item.title}${external}</a></dt>
          <dd>${item.summary}</dd>
        </div>`).join('')}
      </dl>
    </section>
    ${background(ctx)}
  </main>`;
}

export function footer(ctx) {
  const {profile, links, t} = ctx;
  return `<footer id="contato" class="r-footer r-container">
    <h2>${t('Contato','Contact')}</h2>
    <a class="r-email" href="${links.email}">${profile.email}</a>
    <div class="r-links">${profiles(ctx)}${resume(ctx)}</div>
    <div class="r-colophon">
      <span>${profile.name}</span>
      <a class="r-inline" href="#topo">${t('Voltar ao topo', 'Back to top')}
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 15V2m-5.5 5.5L7 2l5.5 5.5"/></svg>
      </a>
    </div>
  </footer>`;
}
