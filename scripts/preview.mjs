import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('out'),port=Number(process.argv[2]||4173);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.txt':'text/plain; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2'};
export function makePreviewServer(){
 return createServer(async(req,res)=>{
 let file;try{const url=new URL(req.url,'http://localhost'),p=decodeURIComponent(url.pathname);file=resolve(root,'.'+p);if(file!==root&&!file.startsWith(root+sep))throw Error('Invalid path');
 const info=await stat(file);if(info.isDirectory()){if(!p.endsWith('/')){res.writeHead(308,{Location:p+'/'+url.search});return res.end()}file=resolve(file,'index.html')}
 const data=await readFile(file);res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:data);
 }catch{const data=await readFile(resolve(root,'404.html')).catch(()=>Buffer.from('Not found'));res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(data)}
 });
}
if(process.argv[1]?.endsWith('preview.mjs'))makePreviewServer().listen(port,'127.0.0.1',()=>console.log('Static site: http://localhost:'+port));
