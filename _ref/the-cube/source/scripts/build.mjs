import { bundle } from './bundle.mjs';
import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
await bundle();
await rm(`${root}dist`,{recursive:true,force:true});
await mkdir(`${root}dist`,{recursive:true});
for(const file of ['index.html','src','public','docs']) await cp(`${root}${file}`,`${root}dist/${file}`,{recursive:true});
try {await cp(`${root}visualizers`,`${root}dist/visualizers`,{recursive:true});}
catch(error){if(error.code!=='ENOENT')throw error;}
console.log('Built static site in dist/.');
