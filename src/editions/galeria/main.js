(() => {
  const menu = document.querySelector('.g-menu');
  if (menu) {
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary').focus();
    });
  }

  const gallery = document.querySelector('[data-gallery]');
  if (!gallery || !('inert' in HTMLElement.prototype)) return;

  const works = [...gallery.querySelectorAll('.g-work')];
  const previews = [...gallery.querySelectorAll('.g-thumb')];
  const status = gallery.querySelector('[role="status"]');
  let current = 0;

  function show(index, announce = true) {
    current = (index + works.length) % works.length;
    works.forEach((work, i) => {
      work.inert = i !== current;
      previews[i].setAttribute('aria-pressed', String(i === current));
    });
    if (announce) status.textContent = previews[current].title;
  }

  previews.forEach((button, i) => button.addEventListener('click', () => show(i)));
  gallery.querySelector('.g-next').addEventListener('click', () => show(current + 1));
  gallery.querySelector('.g-prev').addEventListener('click', () => show(current - 1));
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const movement = {ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: works.length - 1};
    if (!Object.hasOwn(movement, event.key) || event.target.closest('.g-browse')) return;
    event.preventDefault();
    const link = event.target.closest('.g-work a');
    const thumb = event.target.closest('.g-thumb');
    show(movement[event.key], !thumb && !link);
    if (thumb) previews[current].focus({preventScroll:true});
    if (link) works[current].querySelector(link.matches('.g-art') ? '.g-art' : '.g-action')
      .focus({preventScroll:true});
  });

  let start;
  gallery.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && event.target.closest('.g-art') ? event.touches[0] : null;
  }, {passive:true});
  gallery.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (event.cancelable) event.preventDefault();
    show(current + (dx < 0 ? 1 : -1));
  }, {passive:false});

  show(0, false);
  gallery.querySelector('.g-picker').hidden = false;
  gallery.dataset.ready = '';
})();
