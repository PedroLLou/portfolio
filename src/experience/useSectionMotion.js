import {useEffect} from 'react';

// Progressive enhancement: server-rendered content stays visible without JS.
export function useSectionMotion(root, reduced) {
  useEffect(() => {
    if (reduced || !root.current || !('IntersectionObserver' in window)) return;
    const animations = new Map();
    const targets = root.current.querySelectorAll('.p-intro-grid>h2, .p-intro-story, .p-section-head, .p-project-image, .p-project-copy, .p-experiments-heading, .p-experiments-grid>a, .p-skill, .p-career-aside, .p-career-list article, .p-contact-top, .p-contact-title, .p-contact-bottom');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const animation = animations.get(entry.target);
        animation?.play();
        observer.unobserve(entry.target);
      }
    }, {threshold: 0, rootMargin: '0px 0px -7% 0px'});
    targets.forEach(element => {
      // Never conceal content already visible or above a direct anchor landing.
      if (element.getBoundingClientRect().top < window.innerHeight * .93) return;
      const image = element.matches('.p-project-image');
      const title = element.matches('.p-contact-title');
      const row = element.matches('.p-experiments-grid>a, .p-skill');
      const siblings = row ? [...element.parentElement.children].indexOf(element) : 0;
      const animation = element.animate(image ? [
        {clipPath:'inset(12% 0 12% 0 round 12px)', opacity:.35},
        {clipPath:'inset(0% 0 0% 0 round 0px)', opacity:1}
      ] : [
        {opacity:0, transform:`translate3d(0,${title ? 50 : 28}px,0)`},
        {opacity:1, transform:'translate3d(0,0,0)'}
      ], {duration:image ? 1100 : 850, delay:Math.min(siblings,2)*85, easing:'cubic-bezier(.22,1,.36,1)', fill:'both'});
      animation.pause();
      animations.set(element, animation);
      animation.onfinish = () => {animation.cancel(); animations.delete(element);};
      observer.observe(element);
    });
    const revealFocus = event => {
      for (const [element, animation] of animations) {
        if (element.contains(event.target)) {animation.cancel(); animations.delete(element); observer.unobserve(element);}
      }
    };
    root.current.addEventListener('focusin', revealFocus);
    const host = root.current;
    return () => {observer.disconnect(); animations.forEach(a => a.cancel()); host.removeEventListener('focusin', revealFocus);};
  }, [root, reduced]);
}