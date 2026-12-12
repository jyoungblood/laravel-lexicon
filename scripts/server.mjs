import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const port=Number(process.env.PORT||5173);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.md':'text/plain; charset=utf-8','.json':'application/json','.woff2':'font/woff2','.ttf':'font/ttf'};
const server=http.createServer(async(req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const relative=pathname==='/'?'index.html':pathname.replace(/^\/+/, '')+(pathname.endsWith('/')?'index.html':'');
    // Serve only the site's public files, never project metadata or arbitrary paths.
    if(!/^(index\.html|src\/|public\/|docs\/|_ref\/the-cube\/(?:index\.html$|public\/|src\/styles\.css$|docs\/))/.test(relative)) {res.writeHead(404);res.end('Not found');return;}
    const file=resolve(root,relative);
    if(!file.startsWith(root.endsWith(sep)?root:root+sep)) {res.writeHead(403);res.end('Forbidden');return;}
    if(!(await stat(file)).isFile()) throw new Error('Not a file');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:body);
  } catch {res.writeHead(404);res.end('Not found');}
});
server.listen(port,'127.0.0.1',()=>console.log(`Laravel Lexicon: http://localhost:${port}`));
