import { bundle } from './bundle.mjs';
import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
await bundle();
await rm(`${root}dist`,{recursive:true,force:true});
await mkdir(`${root}dist`,{recursive:true});
// Only deploy the live site. Reference files stay outside dist/.
for(const file of ['index.html','src/styles.css','public/app.js','public/laravel.svg','docs/ecosystem-research.md']) {
  await cp(`${root}${file}`,`${root}dist/${file}`);
}
console.log('Built static site in dist/.');
