const icon = (path, size = 18) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="${path}"/></svg>`;
const external = icon('M5 19 19 5M6 5h13v13');
const arrow = icon('M3 12h18m-8-8 8 8-8 8', 23);
const grid = icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', 16);

export function header({route, links, profile, lang, t}) {
  const home = route ? links.home : '';
  const opposite = lang === 'pt' ? 'en' : 'pt';
  const menu = `<nav aria-label="${t('Navegação principal','Main navigation')}">
    <a href="${home}#projetos">${t('Projetos','Projects')}</a>
    <a href="${home}#sobre">${t('Sobre','About')}</a>
    <a href="${home}#experiencia">${t('Experiência','Experience')}</a>
    <a href="${links.notes}">${t('Notas','Notes')}</a>
    <a href="#contato">${t('Contato','Contact')}</a>
  </nav>`;
  return `<header class="g-header g-wrap">
    <a class="g-mark" href="${home || '#topo'}" aria-label="${profile.name} — ${t('Início','Home')}">
      <svg aria-hidden="true" width="43" height="34" viewBox="0 0 43 34" fill="currentColor">
        <path fill-rule="evenodd" d="M0 2H14a11 11 0 0 1 0 22H7v8H0zm7 6v10h6.5a5 5 0 0 0 0-10z"/>
        <path d="M28 2h7v24h8v6H28z"/>
      </svg>
    </a>
    ${menu}
    <a class="g-cv" href="${links.cv}">${t('Currículo','Résumé')}${external}</a>
    <a class="g-lang" href="${links.language}" lang="${opposite}" hreflang="${opposite}" aria-label="${t('English','Português')}">${opposite.toUpperCase()}</a>
    <details class="g-menu">
      <summary aria-label="Menu"><span></span><span></span></summary>
      ${menu}
    </details>
  </header>`;
}

function gallery({t, projects, picture, links}) {
  const selected = ['didata', 'fivem-optimizer', 'memoria', 'estudio-motion']
    .map(id => projects.find(project => project.id === id));
  return `<section id="projetos" class="g-gallery" aria-labelledby="g-heading" data-gallery>
    <div class="g-browse">
      <h2 id="g-heading">${t('Projetos', 'Projects')}</h2>
      <a href="${links.projects}" aria-label="${t('Ver todos os projetos','View all projects')}">${grid}${t('Ver todos','View all')}</a>
    </div>
    ${selected.map((p, i) => `<article class="g-work" id="g-${p.id}">
      <a href="${p.href}" class="g-art" aria-label="${t('Ver projeto','View project')} — ${p.title}">
        ${picture(p, {eager:i === 0, sizes:'(max-width: 880px) 92vw, (max-width: 1600px) 58vw, 920px'})}
      </a>
      <div class="g-caption">
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <p>${p.role}</p>
        <a class="g-action" href="${p.href}">${t('Ver projeto', 'View project')}<span class="visually-hidden"> ${p.title}</span>${arrow}</a>
      </div>
    </article>`).join('')}
    <div class="g-picker" role="group" aria-label="${t('Selecionar projeto','Select project')}" hidden>
      ${selected.map((p, i) => `<button type="button" class="g-thumb" title="${p.title}" aria-label="${p.title}" aria-pressed="${i === 0}" aria-controls="g-${p.id}">
        <img src="${p.thumb}" width="80" height="50" alt="">
      </button>`).join('')}
      <button type="button" class="g-prev" aria-label="${t('Projeto anterior','Previous project')}">${arrow}</button>
      <button type="button" class="g-next" aria-label="${t('Próximo projeto','Next project')}">${arrow}</button>
    </div>
    <div class="visually-hidden" role="status" aria-atomic="true"></div>
  </section>`;
}

export function home(ctx) {
  const {profile, experience, skills, links, t, code} = ctx;
  return `<main id="conteudo" class="g-wrap g-main">
    <div class="g-intro">
      <h1>${profile.name}</h1>
      <p>${profile.job}<span>${profile.city}</span></p>
    </div>
    ${gallery(ctx)}
    <section class="g-section g-about" id="sobre">
      <h2>${t('Sobre mim','About me')}</h2>
      <div>
        <p>${profile.intro}</p>
        <p>${profile.bio}</p>
        <div class="g-links">
          <a href="${links.github}">GitHub${external}</a>
          <a href="${links.linkedin}">LinkedIn${external}</a>
        </div>
      </div>
      <img width="640" height="636" src="${profile.photo}" loading="lazy" alt="${profile.name}">
    </section>
    <section class="g-section" id="experiencia">
      <h2>${t('Experiência','Experience')}</h2>
      <div class="g-rows">
        ${experience.map(entry => `<div class="g-entry">
          <h3>${entry.url ? `<a href="${entry.url}">${entry.company}${external}</a>` : entry.company}</h3>
          <span>${entry.period}</span>
          <p>${entry.role}</p>
          <p>${entry.description}</p>
        </div>`).join('')}
      </div>
    </section>
    <section class="g-section" id="competencias">
      <h2>${t('Competências','Skills')}</h2>
      <dl class="g-skills">
        ${skills.map(skill => `<div><dt>${skill.title}</dt><dd>${skill.items.join(', ')}</dd></div>`).join('')}
      </dl>
    </section>
    <section class="g-section">
      <h2>${t('Formação','Education')}</h2>
      <div class="g-entry">
        <h3>${profile.degree}</h3>
        <p>${profile.school}</p>
        <p>${profile.graduation}</p>
        <p>${profile.languages}</p>
      </div>
    </section>
    <section class="g-section" id="codigo-aberto">
      <h2 id="repo-heading">${t('Código aberto','Open source')}</h2>
      <div class="g-rows">
        ${code.slice(0,3).map(item => `<div class="g-entry">
          <h3><a href="${item.url}">${item.title}${external}</a></h3>
          <span>${item.tech}</span>
          <p>${item.summary}</p>
        </div>`).join('')}
      </div>
    </section>
  </main>`;
}

export function footer({links, t, profile}) {
  return `<footer class="g-wrap g-footer" id="contato">
    <div class="g-section">
      <h2>${t('Contato','Contact')}</h2>
      <div>
        <a href="${links.email}" class="g-email">${profile.email}</a>
        <div class="g-links">
          <a href="${links.linkedin}">LinkedIn${external}</a>
          <a href="${links.github}">GitHub${external}</a>
          <a href="${links.cv}">${t('Currículo','Résumé')}${external}</a>
        </div>
      </div>
    </div>
    <div class="g-end">
      <a href="${links.projects}">${t('Todos os projetos','All projects')}</a>
      <a href="${links.notes}">${t('Notas','Notes')}</a>
      <a href="#topo">${t('Topo','Top')}${arrow}</a>
    </div>
  </footer>`;
}
