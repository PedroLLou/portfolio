const symbols = {
  menu: '<path d="M4 8h16M4 16h16"/>',
  right: '<path d="m10 7 5 5-5 5"/>',
  external: '<path d="M7 17 17 7M9 7h8v8"/>',
  file: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  done: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  github: '<path d="M15 22v-4a4.800 4.800 0 0 0-1-3.500c3 0 6-2 6-5.500.080-1.250-.270-2.480-1-3.500.280-1.150.280-2.350 0-3.500 0 0-1 0-3 1.500-2.640-.500-5.360-.500-8 0C6 2 5 2 5 2c-.300 1.150-.300 2.350 0 3.500A5.400 5.400 0 0 0 4 9c0 3.500 3 5.500 6 5.500-.390.490-.680 1.050-.850 1.650S8.930 17.380 9 18v4M9 18c-4.510 2-5-2-7-2"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>'
};
const icon = name => `<svg class="i-${name}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;

// This edition styles the shared inner markup itself.
export const standalone = true;

export function header({t, links, profile, route}) {
  const home = route ? links.home : '';
  const language = t('en', 'pt');
  const inProjects = route.startsWith('projetos');
  return `<div class="scene" aria-hidden="true"></div>
  <header class="top"><div class="wrap">
    <a class="name" href="${route ? links.home : '#topo'}">${profile.shortName}</a>
    <nav id="menu" popover aria-label="${t('Principal', 'Main')}">
      <a href="${inProjects ? links.projects : home + '#projetos'}"${inProjects ? ` aria-current="${route === 'projetos' ? 'page' : 'true'}"` : ''}>${t('Projetos', 'Projects')}</a>
      <a href="${home}#sobre">${t('Sobre', 'About')}</a>
      <a href="${home}#experiencia">${t('Experiência', 'Experience')}</a>
      <a href="${links.notes}"${route === 'notas' ? ' aria-current="page"' : ''}>${t('Notas', 'Notes')}</a>
      <a href="#contato">${t('Contato', 'Contact')}</a>
    </nav>
    <a class="language" href="${links.language}" hreflang="${language}" lang="${language}" aria-label="${t('English', 'Português')}">${language.toUpperCase()}</a>
    <button class="menu-button" type="button" popovertarget="menu" aria-label="Menu">${icon('menu')}</button>
  </div></header>`;
}

function feature(c, id, eager) {
  const {t} = c;
  const p = c.projects.find(item => item.id === id);
  return `<a class="feature" href="${p.href}">
    <div class="feature-text">
      <small>${p.status}</small>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <p class="proof">${p.proof}</p>
      <span class="stack">${p.stack.join(', ')}</span>
      <span class="go">${t('Ver projeto', 'View project')}${icon('right')}</span>
    </div>
    <div class="feature-image">${c.picture(p, {eager, decorative: true, sizes: '(max-width: 860px) 92vw, 680px'})}</div>
  </a>`;
}

function card(c, id) {
  const p = c.projects.find(item => item.id === id);
  return `<a class="ix-work" href="${p.href}">
    <div class="ix-crop">${c.picture(p, {decorative: true, sizes: '(max-width: 680px) 92vw, 540px'})}</div>
    <div class="ix-title"><h3>${p.title}</h3><small>${p.status}</small></div>
    <p>${p.summary}</p>
  </a>`;
}

export function home(c) {
  const {t, links, profile, code, experience, skills, education, courses} = c;
  return `<main id="conteudo">
    <section class="hero" aria-labelledby="name"><div class="wrap">
      <h1 id="name" aria-label="${profile.name}">${profile.shortName}</h1>
      <p>${profile.job}. ${profile.intro}</p>
      <div class="actions">
        <a class="button primary" href="${links.cv}" download>${icon('file')}${t('Currículo', 'Résumé')}</a>
        <a class="button" href="${links.email}">${icon('mail')}${t('Enviar e-mail', 'Send email')}</a>
        <a class="button" href="${links.github}">${icon('github')}GitHub</a>
        <a class="button" href="${links.linkedin}">${icon('linkedin')}LinkedIn</a>
      </div>
    </div></section>
    <div class="veil"><div class="wrap">
      <section id="projetos">
        <h2>${t('Projetos', 'Projects')}</h2>
        ${feature(c, 'didata')}
        ${feature(c, 'kyber-crm')}
        <div class="ix-grid">${['fivem-optimizer', 'tcc', 'memoria', 'codex-dictation'].map(id => card(c, id)).join('')}</div>
        <a class="button more" href="${links.projects}">${t('Todos os projetos', 'All projects')}${icon('right')}</a>
      </section>
      <section id="sobre" class="about">
        <img src="${profile.photo}" width="640" height="636" alt="${profile.name}" loading="lazy">
        <div>
          <h2>${t('Sobre', 'About')}</h2>
          <p>${profile.bio}</p>
          <dl>
            <div><dt>${t('Busco', 'Looking for')}</dt><dd>${profile.seeking}<br>${profile.workplace}</dd></div>
            <div><dt>${t('Local', 'Location')}</dt><dd>${profile.city}</dd></div>
            <div><dt>${t('Idiomas', 'Languages')}</dt><dd>${profile.languages}</dd></div>
          </dl>
        </div>
      </section>
      <section id="experiencia">
        <h2>${t('Experiência', 'Experience')}</h2>
        <div class="list">${experience.map(job => `<article class="entry">
          <h3>${job.url ? `<a href="${job.url}">${job.company}</a>` : job.company}</h3>
          <div><strong>${job.role}</strong><p>${job.description}</p></div><small>${job.period}</small>
        </article>`).join('')}</div>
      </section>
      <section id="competencias">
        <h2>${t('Competências', 'Skills')}</h2>
        <dl class="skills">${skills.map(s => `<div><dt>${s.title}</dt>${s.items.map(i => `<dd>${i}</dd>`).join('')}</div>`).join('')}</dl>
      </section>
      <section id="codigo-aberto">
        <h2>${t('Código aberto', 'Open source')}</h2>
        <div class="list">${code.slice(0, 4).map(item => `<a class="entry" href="${item.url}">
          <h3>${item.title}</h3><p>${item.summary}</p><small>${item.tech}</small>
        </a>`).join('')}</div>
      </section>
      <section id="formacao">
        <h2>${t('Formação e cursos', 'Education and courses')}</h2>
        <div class="list">${[...education, ...courses].map(item => {
          const tag = item.url ? 'a' : 'div';
          return `<${tag} class="entry"${item.url ? ` href="${item.url}"` : ''}>
          <h3>${item.place}</h3><div><strong>${item.title}</strong>${item.detail ? `<p>${item.detail}</p>` : ''}${item.url ? `<p>${t('Ver certificado', 'View certificate')}</p>` : ''}</div><small>${item.period}</small>
        </${tag}>`;
        }).join('')}</div>
      </section>
    </div></div>
  </main>`;
}

export function footer({t, links, profile}) {
  return `<footer class="end" id="contato"><div class="wrap">
    <h2>${t('Contato', 'Contact')}</h2>
    <div class="address">
      <a href="${links.email}">${profile.email}</a>
      <button type="button" hidden data-copy="${profile.email}" data-done="${t('E-mail copiado', 'Email copied')}" data-failed="${t('Não foi possível copiar', 'Could not copy')}" aria-label="${t('Copiar e-mail', 'Copy email')}" title="${t('Copiar e-mail', 'Copy email')}">${icon('copy')}${icon('done')}</button>
      <span class="visually-hidden" role="status"></span>
    </div>
    <div class="actions">
      <a class="button" href="${links.github}">${icon('github')}GitHub</a>
      <a class="button" href="${links.linkedin}">${icon('linkedin')}LinkedIn</a>
      <a class="button" href="${links.cv}" download>${icon('file')}${t('Currículo', 'Résumé')}</a>
    </div>
  </div></footer>`;
}
