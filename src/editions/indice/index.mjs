const symbols = {
  clock: '<circle cx="12" cy="12" r="9.5"/><path data-hour d="M12 12V8"/><path data-minute d="M12 12V5.8"/>',
  cv: '<path d="M12 3v12m-5-5 5 5 5-5M4 14.5V20h16v-5.5"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  forward: '<path d="M3 12h18m-8-8 8 8-8 8"/>',
  back: '<path d="M21 12H3m8-8-8 8 8 8"/>',
  up: '<path d="M12 21V3m-8 8 8-8 8 8"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  enlarge: '<path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  done: '<path d="m3 12 6 6L21 5"/>'
};
const icon = name => `<svg class="idx-${name}" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${symbols[name]}</svg>`;

function socials({links}) {
  return `<div class="idx-socials">
    <a href="${links.github}">GitHub${icon('external')}</a>
    <a href="${links.linkedin}">LinkedIn${icon('external')}</a>
  </div>`;
}

export function header({t, links, profile, route}) {
  const home = route ? links.home : '';
  const language = t('en', 'pt');
  return `<header class="idx-header">
    <div class="idx-wrap idx-grid">
      ${route
        ? `<a class="idx-return" href="${home}">${icon('back')}${profile.shortName}</a>`
        : `<div class="idx-place">${icon('clock')}${profile.city} <time data-clock></time></div>`}
      <nav class="idx-nav" aria-label="${t('Principal', 'Main')}">
        <a data-section="projetos" href="${home}#projetos">${t('Projetos', 'Projects')}</a>
        <a data-section="experiencia" href="${home}#experiencia">${t('Experiência', 'Experience')}</a>
        <a data-section="competencias" href="${home}#competencias">${t('Competências', 'Skills')}</a>
        <a href="${links.notes}"${route === 'notas' ? ' aria-current="page"' : ''}>${t('Notas', 'Notes')}</a>
        <a class="idx-language" href="${links.language}" hreflang="${language}" lang="${language}" aria-label="${t('English', 'Português')}"><span aria-hidden="true">${t('PT', 'EN')}</span> ${language.toUpperCase()}</a>
      </nav>
    </div>
  </header>`;
}

function profileBlock(ctx) {
  const {profile, links, t} = ctx;
  return `<section id="sobre" aria-labelledby="idx-name"><div class="idx-person">
    <div class="idx-identity">
      <img class="idx-face" width="640" height="636" src="${profile.photo}" alt="">
      <div>
        <h1 id="idx-name" aria-label="${profile.name}">${profile.shortName}</h1>
        <p class="idx-job">${profile.job}</p>
      </div>
    </div>
    <p class="idx-bio">${t('Fundei a Kyber Tech.', 'I founded Kyber Tech.')} ${profile.intro}</p>
    <div class="idx-actions">
      <a class="idx-resume" id="cv-link" href="${links.cv}" download>${icon('cv')}${t('Currículo', 'Résumé')}<span class="visually-hidden"> PDF</span></a>
      <a href="${links.email}">${icon('mail')}${t('Enviar e-mail', 'Email me')}</a>
    </div>
    ${socials(ctx)}
  </div></section>`;
}

function project(ctx, id, index) {
  const {projects, picture, t, escape} = ctx;
  const p = projects.find(item => item.id === id);
  const [source, proof] = p.links[0];
  const label = id === 'memoria' ? t('Código relacionado', 'Related code') : source;
  return `<article class="idx-work" aria-labelledby="idx-${id}">
    <h3 id="idx-${id}"><a href="${p.href}">${p.title}${icon('forward')}</a></h3>
    <div class="idx-image idx-${id}">${picture(p, {
      eager:index === 0, sizes:'(max-width: 860px) 90vw, (min-width: 1580px) 860px, 55vw'
    })}
      <button class="idx-expand" type="button" hidden data-caption="${escape(p.caption)}" aria-haspopup="dialog" aria-label="${t('Ampliar imagem de', 'Enlarge image of')} ${p.title}">${icon('enlarge')}</button>
    </div>
    <a class="idx-proof" href="${proof}">${label}${icon('external')}</a>
    <p class="idx-summary">${p.summary} ${p.role}</p>
    <p class="idx-tools">${p.stack.join(', ')}</p>
  </article>`;
}

function viewer({t}) {
  return `<dialog class="idx-viewer" aria-labelledby="idx-image-title" aria-describedby="idx-caption">
    <div class="idx-controls">
      <strong id="idx-image-title"></strong>
      <button type="button" data-zoom aria-pressed="false">Zoom</button>
      <button type="button" data-close aria-label="${t('Fechar', 'Close')}" autofocus>${icon('close')}</button>
    </div>
    <div class="idx-stage" tabindex="0"></div>
    <p id="idx-caption"></p>
  </dialog>`;
}

function workHistory({experience, skills, profile, t}) {
  return `<section class="idx-section" id="experiencia">
      <h2>${t('Experiência', 'Experience')}</h2>
      ${experience.map(job => `<article class="idx-post">
        <h3>${job.url ? `<a href="${job.url}">${job.company}${icon('external')}</a>` : job.company}</h3>
        <p class="idx-period">${job.period}</p>
        <p class="idx-role">${job.role}</p>
        <p class="idx-summary">${job.description}</p>
      </article>`).join('')}
    </section>
    <section class="idx-section" id="competencias">
      <h2>${t('Competências', 'Skills')}</h2>
      <dl class="idx-skills">
        ${skills.map(skill => `<div><dt>${skill.title}</dt><dd>${skill.items.join(', ')}</dd></div>`).join('')}
        <div><dt>${t('Idiomas', 'Languages')}</dt><dd>${profile.languages}</dd></div>
      </dl>
      <h2>${t('Formação', 'Education')}</h2>
      <div class="idx-post">
        <h3>${profile.degree}</h3>
        <p class="idx-period">${profile.school}</p>
        <p class="idx-summary">${profile.graduation}</p>
      </div>
    </section>`;
}

export function home(ctx) {
  const {t, links} = ctx;
  const selected = ['didata', 'fivem-optimizer', 'memoria', 'codex-dictation'];
  return `<main class="idx-wrap idx-grid idx-home" id="conteudo">
    ${profileBlock(ctx)}
    <div class="idx-content">
      <section id="projetos">
        <h2 class="visually-hidden">${t('Projetos selecionados', 'Selected projects')}</h2>
        ${selected.map((id, index) => project(ctx, id, index)).join('')}
        <a class="idx-all" href="${links.projects}">${t('Todos os projetos', 'All projects')}${icon('forward')}</a>
      </section>
      <section class="idx-section" id="codigo-aberto">
        <h2 id="repo-heading">${t('Código aberto','Open source')}</h2>
        ${ctx.code.slice(0,3).map(item=>`<article class="idx-post">
          <h3><a href="${item.url}">${item.title}${icon('external')}</a></h3>
          <p class="idx-period">${item.tech}</p>
          <p class="idx-summary">${item.summary}</p>
        </article>`).join('')}
      </section>
      ${workHistory(ctx)}
    </div>
    ${viewer(ctx)}
  </main>`;
}

export function footer(ctx) {
  const {t, links, profile} = ctx;
  return `<footer class="idx-wrap idx-end" id="contato">
    <div>
      <h2>${t('Contato', 'Contact')}</h2>
      <div class="idx-address">
        <a href="${links.email}">${profile.email}</a>
        <button type="button" hidden data-copy="${profile.email}" data-success="${t('E-mail copiado', 'Email copied')}" data-failure="${t('Selecione o e-mail para copiar', 'Select the email to copy')}" aria-label="${t('Copiar e-mail', 'Copy email address')}" title="${t('Copiar e-mail', 'Copy email address')}">${icon('copy')}${icon('done')}</button>
        <span role="status"></span>
      </div>
      ${socials(ctx)}
    </div>
    <a href="#topo">${t('Início', 'Top')}${icon('up')}</a>
  </footer>`;
}
