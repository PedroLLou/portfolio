/* Progressive motion: the page remains readable and navigable without JS. */
(() => {
  'use strict';

  if (!document.body.classList.contains('professional-home')) return;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 761px) and (pointer: fine)');
  const ease = 'cubic-bezier(.22, 1, .36, 1)';
  const active = new Map();
  const tracks = [...document.querySelectorAll('.portrait-panel img, .project-media img')];
  let lenis = null;
  let frame = 0;

  const enabled = () => !reduced.matches && !document.hidden;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function cancelMotion() {
    for (const animation of active.values()) animation.cancel();
    active.clear();
    for (const image of tracks) image.style.removeProperty('--image-drift');
  }

  function play(element, keyframes, duration, delay = 0) {
    if (!enabled() || typeof element.animate !== 'function') return;
    active.get(element)?.cancel();
    const animation = element.animate(keyframes, { duration, delay, easing: ease });
    active.set(element, animation);
    animation.finished.then(() => {
      if (active.get(element) === animation) active.delete(element);
    }, () => {
      if (active.get(element) === animation) active.delete(element);
    });
  }

  function update() {
    frame = 0;
    if (!enabled()) return;
    const limit = root.scrollHeight - innerHeight;
    root.style.setProperty('--page-progress', String(limit > 0 ? clamp(scrollY / limit, 0, 1) : 0));
    if (!desktop.matches) return;

    // Small depth offset; CSS owns the hover scale so the effects do not fight.
    for (const image of tracks) {
      const rect = image.parentElement.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= innerHeight) continue;
      const progress = clamp((innerHeight - rect.top) / (innerHeight + rect.height), 0, 1);
      image.style.setProperty('--image-drift', `${((progress - .5) * 16).toFixed(2)}px`);
    }
  }

  function schedule() {
    if (enabled() && !frame) frame = requestAnimationFrame(update);
  }

  function configure() {
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
    root.classList.toggle('motion-active', enabled());
    if (!enabled()) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      cancelMotion();
      return;
    }
    if (typeof window.Lenis === 'function') {
      // Same easing as the previous portfolio, native touch and keyboard scroll.
      lenis = new window.Lenis({ autoRaf: true, lerp: .09,
        smoothWheel: true, syncTouch: false, anchors: false,
        respectReducedMotion: true, stopInertiaOnNavigate: true });
    }
    schedule();
  }

  // Preserve normal modified clicks, keyboard navigation and the skip link.
  // Lenis already accounts for the CSS scroll-padding of the sticky header.
  document.addEventListener('click', event => {
    if (!lenis || event.defaultPrevented || event.button !== 0 || !event.detail ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || link.classList.contains('skip-link')) return;
    const hash = link.getAttribute('href');
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== hash) history.pushState(null, '', hash);
    lenis.scrollTo(hash === '#top' ? 0 : target);
  });

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        reveal.unobserve(element);
        if (element.matches('.project-media')) {
          play(element, [
            { opacity: .75, clipPath: 'inset(5% 2% 5% 2% round 16px)' },
            { opacity: 1, clipPath: 'inset(0% round 16px)' }
          ], 740);
        } else {
          play(element, [
            { opacity: .72, transform: 'translateY(13px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], 610);
        }
      }
    }, { threshold: .12 });
    document.querySelectorAll('.section-heading h2, .project-media, .project-copy, .career-timeline article, .skills-grid article, .repo-card, .contact-grid h2')
      .forEach(element => reveal.observe(element));
  }

  // Never cover a focused element with an entrance effect.
  document.addEventListener('focusin', event => {
    for (const [element, animation] of active) {
      if (element.contains(event.target)) animation.cancel();
    }
  });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  reduced.addEventListener('change', configure);
  desktop.addEventListener('change', () => {
    for (const image of tracks) image.style.removeProperty('--image-drift');
    schedule();
  });
  document.addEventListener('visibilitychange', configure);
  configure();

  if (enabled() && !location.hash && scrollY < 20) {
    document.querySelectorAll('.intro-copy h1, .intro-position, .intro-description, .intro-actions, .intro-social')
      .forEach((element, index) => play(element, [
        { opacity: .72, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], 670, index * 55));
    const portrait = document.querySelector('.portrait-panel');
    if (portrait) play(portrait, [
      { opacity: .86, clipPath: 'inset(4% 0 4% 0 round 14px)' },
      { opacity: 1, clipPath: 'inset(0% round 14px)' }
    ], 850);
  }
})();
