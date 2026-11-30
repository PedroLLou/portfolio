import {cp, mkdir} from 'node:fs/promises';
import path from 'node:path';
const output = 'public';
const copy = async (file) => {
  const target = path.join(output, file);
  await mkdir(path.dirname(target), {recursive:true});
  await cp(file, target, {recursive:true});
};
// Only generated pages and their public runtime assets are deployed.
for (const file of ['index.html','en','projetos','notas','favicon.svg','robots.txt','sitemap.xml',
  'assets/fonts.css','assets/fonts','assets/styles.css','assets/main.js','assets/cinematic.css',
  'assets/professional.css','assets/casebook.css','assets/professional-motion.js',
  'assets/vendor/lenis-1.3.26.min.js','assets/vendor/lenis-1.3.26.css','assets/vendor/lenis-LICENSE.txt',
  'uploads/brava-dashboard.webp','uploads/codex-dictation.png','uploads/curriculo-en.pdf','uploads/curriculo-pt.pdf',
  'uploads/fivem-optimizer.png','uploads/fivem-optimizer-test.png','uploads/kyber-copilot.png','uploads/estudio-motion.jpg','uploads/estudio-motion.mp4',
  'uploads/didata-560.webp','uploads/didata.webp','uploads/hero-900.webp','uploads/hero.webp',
  'uploads/hero-nova.jpeg','uploads/kyber-crm-1000.webp','uploads/kyber-crm-640.webp','uploads/kyber-crm.webp',
  'uploads/og-card.jpg','uploads/og-kyber-crm.jpg','uploads/pedro.jpg','uploads/pedro.webp']) await copy(file);
console.log('Public output created: '+output);
