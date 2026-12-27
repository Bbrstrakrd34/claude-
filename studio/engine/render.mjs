// render.mjs 話 出力 still 秒,秒,... | video 開始フレーム 終了フレーム 番号
import {createRequire} from 'module';import fs from 'fs';import http from 'http';import path from 'path';import os from 'os';import {spawn} from 'child_process';
const pw=['/opt/node22/lib/node_modules/',import.meta.url];let chromium;for(const p of pw)try{({chromium}=createRequire(p)('playwright'));break}catch{}
const [,,ep,out,mode,a,b,k]=process.argv,ROOT=path.resolve(import.meta.dirname,'..'),AS=path.join(process.env.STUDIO_CACHE||os.homedir()+'/.cache/studio','assets');
const MT={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),base=u.startsWith('/assets/')?AS:ROOT,f=path.join(base,u.startsWith('/assets/')?u.slice(8):u);if(!f.startsWith(base)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':MT[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
await new Promise(r=>srv.on('listening',r));
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await br.newPage({viewport:{width:1080,height:1920}});let bad=0;
p.on('console',m=>{if(m.type()=='error'&&!/favicon/.test(m.location().url)){bad=1;console.log('エラー',m.text().slice(0,400))}});p.on('pageerror',e=>{bad=1;console.log('エラー',e.message)});
await p.goto(`http://127.0.0.1:${srv.address().port}/engine/index.html?ep=${ep}`);
try{await p.waitForFunction('window.ready',null,{timeout:45000})}catch{console.log('画面が準備できない');process.exit(1)}
const get=async t=>Buffer.from(await p.evaluate(t=>{frame(t);return document.getElementById('c').toDataURL('image/jpeg',.93).slice(23)},t),'base64');
if(mode=='still')for(const t of a.split(','))fs.writeFileSync(`${out}/still/${(+t).toFixed(2).padStart(6,'0')}.jpg`,await get(+t));
else{const f=spawn('ffmpeg',['-nostdin','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','hqdn3d=1.5:1.5:3:3,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','22','-threads','2','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`${out}/part${k}.mp4`].map((x,i,A)=>x=='-nostdin'?'-hide_banner':x),{stdio:['pipe','inherit','inherit']});
 for(let i=+a;i<+b;i++)if(!f.stdin.write(await get(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();if(await new Promise(r=>f.on('close',r)))bad=1}
await br.close();srv.close();process.exit(bad);
