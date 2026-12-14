import {chromium} from 'playwright';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('file://'+new URL('./clip.html',import.meta.url).pathname+'');await p.waitForFunction('window.ready');
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
const fps=30,T=13.05,n=Math.round(T*fps);
import fs from 'fs';fs.mkdirSync('/tmp/crm-fr',{recursive:true});
const ts=only??Array.from({length:n},(_,i)=>i/fps);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>frame(t),ts[i]);await p.screenshot({path:`/tmp/crm-fr/${only?'t'+ts[i]:String(i).padStart(4,'0')}.jpg`,quality:92,type:'jpeg'});}
await b.close();
