import { build, context } from 'esbuild';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const options={absWorkingDir:root,entryPoints:['src/app.js'],outfile:'public/app.js',bundle:true,format:'esm',target:'es2022',minify:true,legalComments:'eof'};
export async function bundle(){await build(options);}
if(process.argv.includes('--watch')){
  const watcher=await context(options);await watcher.watch();
  console.log('Watching source files for Flock. No development server started.');
}
