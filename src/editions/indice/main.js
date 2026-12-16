(() => {
  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const formatter = new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo'
    });
    const update = () => {
      const time = formatter.format(new Date());
      const [hour, minute] = time.split(':').map(Number);
      clock.textContent = time;
      document.querySelector('[data-hour]')?.setAttribute('transform', `rotate(${hour * 30 + minute / 2} 12 12)`);
      document.querySelector('[data-minute]')?.setAttribute('transform', `rotate(${minute * 6} 12 12)`);
    };
    update();
    setInterval(update, 15000);
  }

  const menu = document.querySelector('.home .idx-nav');
  if (menu && 'IntersectionObserver' in window) {
    const links = [...menu.querySelectorAll('[data-section]')];
    const sections = links.map(link => document.getElementById(link.dataset.section));
    const markSection = () => {
      const visible = sections.filter(section => section.getBoundingClientRect().top < window.innerHeight * .4);
      const current = visible.at(-1) || sections[0];
      for (const link of links) {
        if (link.dataset.section === current.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };
    const observer = new IntersectionObserver(markSection, {rootMargin:'0px 0px -60% 0px'});
    sections.forEach(section => observer.observe(section));
    markSection();
  }

  const viewer = document.querySelector('.idx-viewer');
  if (viewer?.showModal) {
    const stage = viewer.querySelector('.idx-stage');
    const zoom = viewer.querySelector('[data-zoom]');
    function setZoom(enabled) {
      zoom.setAttribute('aria-pressed', String(enabled));
      stage.toggleAttribute('data-zoomed', enabled);
      stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
      stage.scrollTop = 0;
    }
    for (const button of document.querySelectorAll('button.idx-expand')) {
      button.hidden = false;
      button.addEventListener('click', () => {
        const original = button.previousElementSibling;
        const image = new Image(+original.getAttribute('width'), +original.getAttribute('height'));
        image.alt = original.alt;
        image.src = original.src;
        stage.replaceChildren(image);
        viewer.querySelector('strong').textContent = button.closest('article').querySelector('h3').textContent;
        viewer.querySelector('#idx-caption').textContent = button.dataset.caption;
        viewer.showModal();
        setZoom(false);
      });
    }
    zoom.addEventListener('click', () => setZoom(!stage.hasAttribute('data-zoomed')));
    viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }

  const copy = document.querySelector('[data-copy]');
  if (copy && navigator.clipboard?.writeText) {
    const status = copy.nextElementSibling;
    let timeout;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      clearTimeout(timeout);
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        copy.setAttribute('data-copied', '');
        status.textContent = copy.dataset.success;
      } catch {
        status.textContent = copy.dataset.failure;
      }
      timeout = setTimeout(() => {
        copy.removeAttribute('data-copied');
        status.textContent = '';
      }, 3000);
    });
  }
})();
