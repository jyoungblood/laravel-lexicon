import {cp,mkdir,readFile,readdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {dirname,resolve,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=dirname(fileURLToPath(import.meta.url));
const manifest=JSON.parse(await readFile(resolve(root,'manifest.json'),'utf8'));
for(const [file,expected] of Object.entries(manifest.sha256)){
  const path=resolve(root,file);
  if(!path.startsWith(root+sep))throw Error('Invalid manifest path');
  const actual=createHash('sha256').update(await readFile(path)).digest('hex');
  if(actual!==expected)throw Error(`Snapshot changed: ${file}`);
}
console.log(`The Cube: verified ${Object.keys(manifest.sha256).length} frozen files.`);
const argument=process.argv[2];
if(argument&&argument!=='--verify'){
  const target=resolve(argument);
  if(target===root||target.startsWith(root+sep))throw Error('Restore outside the snapshot.');
  try{if((await readdir(target)).length)throw Error('Restore target must be empty; existing work will not be overwritten.');}
  catch(error){if(error.code!=='ENOENT')throw error;}
  await mkdir(target,{recursive:true});
  for(const name of await readdir(resolve(root,'source')))await cp(resolve(root,'source',name),resolve(target,name),{recursive:true});
  // Same frozen application, with portable URLs and locally archived fonts.
  for(const name of ['index.html','public/app.js','public/fonts'])await cp(resolve(root,name),resolve(target,name),{recursive:true});
  console.log(`Restored The Cube to ${target}. Run npm ci, npm test, and npm run build there to resume development.`);
}
