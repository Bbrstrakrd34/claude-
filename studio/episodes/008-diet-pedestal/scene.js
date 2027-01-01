import {W,H,g,P,mix,eo,eio,h1,F,at,DUR,run} from '/engine/lib.js';
// 石造りの広間。クリーム色の大理石=M、深緑=G、金=Y。文字は黒・紙色・赤・黄だけ
const K='#14120e',R='#d8281c',Y='#ffcf3a',GD='#c9973a',GD2='#8a5f1e',M='#efe3c6',M2='#d6c49c',M3='#a99468',G='#17453a',G2='#0d2a24',G3='#2b6a58',WH='#fffaf0',PI=Math.PI;
const cl=x=>Math.min(1,Math.max(0,x)),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},pop=(t,a,d=.3)=>t<a?0:back((t-a)/d);
const fill=c=>{g.fillStyle=c;g.fillRect(-60,-60,W+120,H+120)};
const path=(p,c=1)=>{g.beginPath();p.forEach(q=>q.length==2?g.lineTo(...q):q.length==4?g.quadraticCurveTo(...q):g.bezierCurveTo(...q));if(c)g.closePath()};
const poly=(p,f,w=0,s=K,c=1)=>{path(p,c);if(f){g.fillStyle=f;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=s;g.lineJoin=g.lineCap='round';g.stroke()}};
const line=(p,w,c=K)=>poly(p,null,w,c,0);
const box=(x,y,w,h,f,l=0,r=0,s=K)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const disc=(x,y,r,f,l=0,s=K,ry=r)=>{g.beginPath();g.ellipse(x,y,Math.max(0,r),Math.max(0,ry),0,0,7);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const by=(x,y,s,r,f)=>{if(!s)return;g.save();g.translate(x,y);g.rotate(r);Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()};
const al=(a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=cl(a);f();g.restore()};
const T=(s,x,y,px,c=WH,o=K,w=.15)=>{g.font=F(px);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o){g.strokeStyle=o;g.lineWidth=px*w;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const note=(s='※イメージ')=>{g.font=F(34);g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=K;g.lineWidth=7;g.strokeText(s,60,320);g.fillStyle=WH;g.fillText(s,60,320)};
const lg=(y0,y1,...c)=>{const q=g.createLinearGradient(0,y0,0,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
const xg=(x0,x1,...c)=>{const q=g.createLinearGradient(x0,0,x1,0);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
const glow=(x,y,r,c='255,214,110',a=.6)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const dust=(t,n=40,c='255,232,170')=>{for(let i=0;i<n;i++){const x=(h1(i)*W+Math.sin(t*.6+i)*40),y=((h1(i+.3)*1500-t*26*(.4+h1(i+.6)))%1500+1500)%1500+100;disc(x,y,2+h1(i+.8)*4,`rgba(${c},${.15+.3*h1(i+.9)})`)}};
const veins=(x,y,w,h,n,sd=0)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<n;i++){const a=x+h1(i+sd)*w,b=y+h1(i+sd+.3)*h;line([[a,b],[a+40+h1(i)*60,b+30,a+w*.35,b+50+h1(i+.4)*70]],2+h1(i+.7)*3,'rgba(150,125,80,.28)')}g.restore()};
// 台。上の面の中央が原点
const ped=(x,y,w,h,s=1)=>by(x,y,s,0,()=>{const q=xg(-w/2,w/2,'#c9b688','#fbf3dd','#e9dab5','#a8926a');
 box(-w*.42,40,w*.84,h-90,q,7);veins(-w*.42,40,w*.84,h-90,7,w);box(-w*.3,90,w*.6,h*.42,null,5,6,M3);
 box(-w/2,0,w,46,q,7,6);box(-w*.46,46,w*.92,20,M2,6);box(-w*.48,h-64,w*.96,30,q,7);box(-w*.56,h-36,w*1.12,40,q,7,4);
 poly([[-w/2,2],[-w*.42,-26],[w*.42,-26],[w/2,2]],'#fffaea',7)});
// 銅像。足もとの中央が原点、高さ約620。v=ポーズ違い。顔は描かない
function statue(x,y,s,v=0,o={}){by(x,y,s,0,()=>{const c=o.dark?'#0c1512':xg(-150,150,'#4b3313','#8a6226','#d9a94e','#6b491a'),c2=o.dark?'#0c1512':'#5a3d16',k=o.dark?'#0c1512':K;
 const L=(p,w,f=c)=>{line(p,w+14,k);line(p,w,f)};
 box(-120,-26,240,28,c2,7,4,k);L([[-44,-220],[-50,-52]],58,c2);L([[44,-220],[52,-52]],58,c2);poly([[-96,-24],[-90,-56],[-24,-60],[-20,-24]],c2,7,k);poly([[96,-24],[92,-56],[24,-60],[22,-24]],c2,7,k);
 if(v==2){L([[150,-262],[158,-26]],12,c2);L([[104,-452],[146,-370],[150,-276]],50)}
 if(v==1)L([[-106,-450],[-142,-360],[-136,-262]],50);if(v==0)L([[106,-450],[140,-360],[134,-258]],50);
 poly([[-50,-500],[-112,-484,-124,-430],[-104,-330],[-122,-170],[122,-170],[104,-330],[124,-430],[112,-484,50,-500]],c,8,k);
 if(!o.dark){poly([[-34,-498],[0,-360],[34,-498]],'#4b3313',6);line([[0,-360],[0,-180]],5,'#3b280e');for(const q of[-320,-280,-240])disc(20,q,6,'#f0cb78')}
 if(v==0){L([[-106,-450],[-140,-370],[-30,-350]],48);disc(-20,-350,26,c,7,k)}
 if(v==1){L([[106,-450],[150,-372],[70,-318]],48);box(28,-344,62,74,c2,7,4,k)}
 if(v==2)L([[-106,-450],[-138,-360],[-132,-262]],50);
 box(-26,-528,52,40,c,7,0,k);disc(0,-570,48,c,8,k,60);
 if(v==1)poly([[-34,-545],[-26,-476,0,-468],[26,-476,34,-545],[0,-520,-34,-545]],c2,5,k);
 if(!o.dark){g.globalAlpha=.4;line([[62,-470],[92,-450,82,-340],[98,-190]],9,'#ffe4a0')}})}
const plate=(s,x,y,px,k=1)=>by(x,y,k,0,()=>{g.font=F(px);const w=g.measureText(s).width+px*.9,h=px*1.5;box(-w/2+8,-h/2+12,w,h,'rgba(0,0,0,.4)',0,8);box(-w/2,-h/2,w,h,K,8,8,GD);for(const a of[-1,1])for(const b of[-1,1])disc(a*(w/2-16),b*(h/2-16),5,Y);T(s,0,px*.03,px,Y,null)});
// 広間の壁と床
const hall=(fl=1120,o={})=>{g.fillStyle=lg(0,fl,'#cdb98b',M);g.fillRect(-800,-60,W+1600,fl+60);veins(-60,-60,1200,fl+60,26,3);for(let y=90;y<fl;y+=170)line([[-60,y],[1140,y]],3,'rgba(120,98,58,.3)');
 if(!o.plain){box(190,150,700,fl+300,G,14,350,M3);box(240,200,600,fl+300,G2,10,300,GD);g.fillStyle=M;poly([[490,118],[590,118],[566,230],[514,230]],M,8);
 for(const x of[-10,930]){box(x,-60,160,fl+60,xg(x,x+160,'#9c8759','#f8eed4','#8f7a4f'),8);for(let i=1;i<5;i++)line([[x+i*32,40],[x+i*32,fl-60]],4,'rgba(100,80,45,.35)');box(x-22,fl-60,204,60,M2,8);box(x-22,20,204,46,M2,8)}}
 g.fillStyle=lg(fl,H,'#b9a577','#6c5c3c');g.fillRect(-800,fl,W+1600,H-fl+60);g.save();g.beginPath();g.rect(-800,fl,W+1600,H);g.clip();for(let i=-7;i<=7;i++)line([[540+i*120,fl],[540+i*420,H+60]],4,'rgba(50,38,18,.35)');for(const d of[0,40,110,220,390,620])line([[-60,fl+d],[1140,fl+d]],4,'rgba(50,38,18,.35)');g.restore()};
// 暗がりに光の筋。cs=[上x,上y,下x,下y,下の幅]
const spot=(cs,a=.8,c='3,10,8')=>{g.beginPath();g.rect(-800,-60,W+1600,H+120);for(const[x,y,u,v,w]of cs){g.moveTo(x-w*.1,y);g.lineTo(u-w/2,v);g.ellipse(u,v,w/2,w*.13,0,PI,0,true);g.lineTo(x+w*.1,y);g.closePath()}g.fillStyle=`rgba(${c},${a})`;g.fill('evenodd');
 for(const[x,y,u,v,w]of cs){g.beginPath();g.moveTo(x-w*.1,y);g.lineTo(u-w/2,v);g.ellipse(u,v,w/2,w*.13,0,PI,0,true);g.lineTo(x+w*.1,y);g.fillStyle=lg(y,v,'rgba(255,236,170,.55)','rgba(255,226,140,.08)');g.fill()}};
// 議事堂の正面。単位はメートル(幅206、中央塔65.45、両翼20.9)。地面の中央が原点
function diet(x,y,s,o={}){by(x,y,s,0,()=>{const c=o.c??'#e6d8b4',d=o.d??'#bda876',n=o.n??'#2c3a34',k=o.k??K,b=(a,e,w,h,f=c,l=.45)=>box(a,-e-h,w,h,f,l,0,k);
 const wing=q=>{b(q<0?-103.2:14,0,89.2,18.6);b(q<0?-103.2:14,18.6,89.2,2.3,d);
  for(let i=0;i<14;i++){const u=q*(22+i*4.3);if(i==13)continue;for(const[e,h]of[[2.4,3.4],[7.4,4.6],[13.6,3]])b(u-.95,e,1.9,h,n,.15)}
  const u=q*90.5;b(u-12.7,0,25.4,20);b(u-13.1,20,26.2,2.6,d);for(let i=-2;i<=2;i++){for(const[e,h]of[[2.4,3.4],[7.4,9]])b(u+i*4.4-.95,e,1.9,h,n,.15)}};
 wing(-1);wing(1);
 b(-19,0,38,24);b(-19.6,24,39.2,2.2,d);b(-16,26.2,32,3.4);
 for(let i=0;i<5;i++)b(-12.6+i*5.4,3,3.6,17,n,.2);for(let i=0;i<6;i++)b(-14.6+i*5.4,2.6,1.8,18,c,.25);b(-17,20.6,34,1.6,d,.25);b(-17,0,34,2.6,d,.3);
 b(-12.6,29.6,25.2,17);for(let i=0;i<4;i++)b(-7.4+i*4,31.4,2.8,12,n,.2);b(-13.2,46.6,26.4,1.8,d);b(-11.4,48.4,22.8,1.5);
 for(let i=0;i<7;i++)b(-10.2+i*1.02,49.9+i*1.25,20.4-i*2.04,1.25,i%2?d:c,.22);
 b(-2.9,58.65,5.8,3.8);for(const u of[-1.7,0,1.7])b(u-.45,59.3,.9,2.4,n,.1);poly([[-3.3,-62.4],[-1.1,-64.6],[1.1,-64.6],[3.3,-62.4]],d,.3,k);b(-.5,64.5,1,.95,c,.2);
 b(-110,-1.6,220,1.8,o.gr??M3,.3)})}
const person=(x,y,s,c='#0b100e',w=0)=>by(x,y,s,0,()=>{line([[-16,-120],[-22-w,-6]],30,c);line([[16,-120],[22+w,-6]],30,c);poly([[-40,-250],[-56,-236,-58,-110],[58,-110],[56,-236,40,-250]],c,10,c);disc(0,-300,38,c)});
// 松の盆栽。鉢の底が原点
function bonsai(x,y,s,t,o={}){by(x,y,s,0,()=>{const q=o.dark;line([[10,-90],[-70,-190,-10,-260],[90,-330,30,-450]],q?64:66,K);if(!q){line([[10,-90],[-70,-190,-10,-260],[90,-330,30,-450]],48,'#6d4426');line([[2,-100],[-76,-190,-18,-262]],9,'#a87545')}
 for(const p of[[[-20,-240],[-110,-270,-190,-262]],[[40,-330],[130,-330,200,-312]],[[46,-390],[-40,-420,-120,-420]]]){line(p,30);if(!q)line(p,17,'#6d4426')}
 [[-205,-290,135,58],[212,-345,130,56],[-120,-450,120,54],[120,-490,105,48],[20,-560,135,66]].forEach(([a,b,r,h],j)=>{const u=a+Math.sin(t*1.4+j)*4;disc(u,b,r,q?K:G,9,K,h);if(q)return;disc(u-6,b-12,r*.86,'#236149',0,K,h*.66);
  for(let i=0;i<46;i++){const e=h1(i+j*50)*2*PI,f=Math.sqrt(h1(i+j*50+.4)),m=u+Math.cos(e)*r*.9*f,n=b+Math.sin(e)*h*.8*f;for(const z of[-.7,0,.7])line([[m,n],[m+Math.sin(z)*20,n-Math.cos(z)*20]],3.5,i%3?'#4f9a6c':'#8cc47c')}});
 poly([[-170,-100],[170,-100],[140,-14],[-140,-14]],q?K:lg(-100,0,'#3a6f8a','#1d3d50'),9);box(-186,-116,372,30,q?K:'#4d87a3',9,8);for(const a of[-110,70])box(a,-16,40,18,K)})}
const card=(s,x,y,k,r=0,sc=1,c=G)=>by(x,y,[sc*Math.abs(Math.cos(k)),sc],r,()=>{box(-190,-250,400,540,'rgba(0,0,0,.4)',0,20);box(-200,-270,400,540,Math.cos(k)>0?M:c,12,20);box(-176,-246,352,492,null,5,12,GD);if(Math.cos(k)>0){T(s,0,-150,110,K,null);T('?',0,70,290,R,null)}else for(let i=0;i<5;i++)disc(0,0,40+i*26,null,5,GD)});
const S=(id,i)=>at(id,i)-.06;
const a=0,b0=S('b0'),b=S('b'),c=S('c'),d=S('d'),d1=S('d',1),d2=S('d2'),d3=S('d3'),d31=S('d3',1),e=S('e'),f=S('f'),gg=S('g'),h=S('h'),h1_=S('h',1),i_=S('i'),j=S('j'),k_=S('k'),l=S('l'),l2=S('l2'),l21=S('l2',1),l3=S('l3'),n=S('n'),m=S('m');
// 大きな扉。op=開き 0..1
function door(t,op,cx=540,top=420,w=640,hh=800){const x=cx-w/2;box(x-70,top-90,w+140,hh+90,M2,10);veins(x-70,top-90,w+140,hh+90,9,8);box(x-26,top-26,w+52,hh+26,GD2,9);
 box(x,top,w,hh,op>0?'#fff1c0':K);if(op>0){g.fillStyle=lg(top,top+hh,'#fffdf0','#ffdc80');g.fillRect(x,top,w,hh)}
 for(const q of[-1,1]){const u=w/2*(1-op*.82),dy=op*50,X=cx+q*w/2,I=X-q*u;const pt=(a,b)=>[X+(I-X)*a,mix(top+hh*b,top-dy+(hh+dy*2)*b,a)];
  poly([pt(0,0),pt(1,0),pt(1,1),pt(0,1)],xg(X,I,'#3d3116','#8d6a2c'),9);
  for(let r=0;r<4;r++){const y0=.04+r*.24,y1=y0+.2;poly([pt(.13,y0),pt(.87,y0),pt(.87,y1),pt(.13,y1)],G,7,GD);poly([pt(.5,y0+.03),pt(.75,(y0+y1)/2),pt(.5,y1-.03),pt(.25,(y0+y1)/2)],null,6,GD)}
  const H0=pt(.94,.5);disc(H0[0],H0[1],17,Y,6)}}
await run({
 scenes:[
 [a,b0,(t,k)=>{by(540,960,mix(1,1.07,k),0,()=>{g.translate(-540,-960);hall(1130);ped(540,830,360,390);spot([[540,-60,540,1200,620]],.66);glow(540,810,260,'255,226,140',.5)});dust(t);
  by(540,480,1+.03*k,-.03,()=>{T('国会議事堂の謎',0,-112,84,WH);T('銅像のない台',0,30,158,Y)})}],
 [b0,b,(t,k)=>{const z=eio(cl((t-b0-.75)/1.1)),s=mix(4.75,10.5,z),y=mix(960,1090,z);g.fillStyle=lg(0,1100,G2,G3,'#d9c48c');g.fillRect(-60,-60,W+120,H+120);glow(540,700,700,'255,214,120',.45);
  for(let i=0;i<5;i++)disc(((h1(i)*1300+t*14)%1400)-150,420+i*70,150,'rgba(255,240,200,.10)',0,K,26);
  box(-60,y,1200,1000,'#5b5a35');poly([[540-60,y],[540+60,y],[900,H+40],[180,H+40]],M2);
  for(let i=0;i<26;i++){const u=i/25*1200-60;if(Math.abs(u-540)>90)disc(u,y+30+h1(i)*20,48,i%2?G:'#1f5446',5,K,30)}
  diet(540,y,s);al(z*1.3-.3,()=>{const v=.5+.5*Math.sin(t*9);glow(540,y-12*s,230,'255,200,60',.55+.3*v);line([[540-20*s,y-69*s],[540-20*s,y+1*s],[540+20*s,y+1*s],[540+20*s,y-69*s],[540-20*s,y-69*s]],12,Y)});
  if(z<.3)al(1-z*4,()=>T('国会議事堂',540,500,130,WH));by(895,560,pop(t,b0+1.55),0,()=>{T('ここ',0,0,140,Y);poly([[-130,90],[-60,60],[-60,120]],Y,8)})}],
 [b,c,(t,k)=>{fill(G2);const z=mix(.96,1.03,k);by(540,805,z*.88,0,()=>{box(-450,-430,900,860,M3,14,0,K);box(-415,-395,830,790,M,8);veins(-415,-395,830,790,14,5);
   for(let i=0;i<16;i++){const q=i*PI/8;poly([[0,0],[Math.cos(q)*250,Math.sin(q)*250],[Math.cos(q+PI/16)*130,Math.sin(q+PI/16)*130]],i%2?G:GD,4)}disc(0,0,262,null,12,G);disc(0,0,290,null,5,GD);disc(0,0,70,R,7);disc(0,0,34,Y,5);
   for(const[x,y,w,q]of[[-110,-436,220,50],[-110,388,220,50],[-456,-110,50,220],[408,-110,50,220]])box(x,y,w,q,G2);
   [[-300,-262],[300,-262],[-300,290],[300,290]].forEach(([x,y],i)=>{const on=t>b+.1+i*.22;if(on)glow(x,y,210,'255,196,50',.75);by(x,y,on?mix(1.25,1,eo(cl((t-b-.1-i*.22)*4))):1,0,()=>{box(-84,-64,168,140,'rgba(0,0,0,.35)',0,8);box(-92,-76,168,140,on?'#fffaea':M2,9,6);box(-66,-52,116,92,null,5,4,M3);if(t<b+1.6)T(String(i+1),-8,-4,84,on?K:M3,null)});
    if(i<3)by(x-8,y+34-(1-eo(cl((t-b-1.65-i*.22)*4)))*260,t>b+1.65+i*.22?.4:0,0,()=>statue(0,0,1,i))});
   if(t>b+2.35){const q=mix(190,118,eo(cl((t-b-2.35)*4)));disc(292,284,q,null,15,R);T('?',292,288,130,R,WH,.12)}});note('※広間を上から見たイメージ')}],
 [c,d,(t,k)=>{g.save();g.translate(540,0);const z=mix(1,1.5,eio(cl((t-c-1.3)/1.1)));g.translate(mix(0,-430*1.25,(z-1)*2),mix(0,-330,(z-1)*2));g.scale(z,z);g.translate(-540,0);hall(1090,{plain:1});
  const X=[155,410,670,925];X.forEach((x,i)=>{if(i<3)statue(x,760,.68,i);ped(x,785,190,320)});const s=Math.min(3,Math.floor((t-c)/.38));spot([[X[s],-60,X[s],1110,290]],.84);if(s==3){glow(925,700,200,'255,214,110',.5);T('?',925,650+Math.sin(t*5)*8,210,Y)}g.restore();dust(t,24)}],
 [d,d1,(t,k)=>{fill(G2);for(let i=0;i<9;i++)poly([[540,1500],[i*170-200,-60],[i*170-110,-60]],'rgba(201,151,58,.13)');glow(540,700,620,'255,200,90',.5);by(540,1110,mix(1.16,1.24,k),0,()=>{statue(0,0,1,0);ped(0,26,420,500)});plate('伊藤博文',540,1120,104,pop(t,d+.55));note()}],
 [d1,d2,(t,k)=>{const q=eo(cl((t-d1)*3.4)),r=eo(cl((t-d1-.75)*3.4));fill(G2);glow(820,700,500,'255,214,110',.25);g.save();g.translate(-(1-q)*600,0);poly([[-60,-60],[600,-60],[480,H+60],[-60,H+60]],M2);g.save();path([[-60,-60],[600,-60],[480,H+60],[-60,H+60]]);g.clip();veins(-60,0,660,1400,18,2);box(60,330,420,1300,G,10,210,GD);g.restore();statue(270,1010,1,1);ped(270,1034,310,420);plate('板垣退助',275,1100,80);g.restore();
  g.save();g.translate((1-r)*640,0);poly([[612,-60],[1140,-60],[1140,H+60],[492,H+60]],G);box(610,330,420,1300,M2,10,210,GD);statue(815,1010,1,2);ped(815,1034,310,420);plate('大隈重信',815,1100,80);g.restore();note()}],
 [d2,d3,(t,k)=>{fill('#3a1d12');glow(540,1050,900,'255,190,90',.35);let u=0;for(let r=0;r<8;r++){const N=12+r*4;for(let i=0;i<N;i++){const q=PI+(i+.5)/N*PI,R0=255+r*62,x=540+Math.cos(q)*R0,y=1060+Math.sin(q)*R0*.95;if(Math.abs(q-1.5*PI)<.045)continue;const on=cl((t-d2-.05-r*.09-i/N*.35)*6);by(x,y,.6+.4*on,q+PI/2,()=>{box(-19,-15,38,32,on>.5?(r%2?G3:G):'#4b2a1c',4,8);box(-22,15,44,10,on>.5?GD:'#5c3522',3,2)})}}
  box(300,1050,480,180,'#7a4a24',9,8);[0,1,2].forEach(i=>{const q=eo(cl((t-d2-.9-i*.22)*3.5));if(q>0){glow(540+(i-1)*200,960,150,'255,214,110',.5*q);statue(540+(i-1)*200,1150+(1-q)*120,.52,i)}});box(250,1140,580,120,'#925c2d',9,8);by(540,410,pop(t,d2+.2),0,()=>T('国会の始まり',0,0,118,Y));note()}],
 [d3,d31,(t,k)=>{hall(1150,{plain:1});[250,540,830].forEach((x,i)=>{statue(x,1010,.62,i);ped(x,1030,220,210);const q=eio(cl((t-d3-.75-i*.14)/.75));if(q<1){g.save();g.translate(x+q*60*(i-1),-q*1150);poly([[-60,640],[-20,612,0,618],[30,610,62,645],[110,760,128,1040],[90,1022,60,1046],[20,1026,-20,1048],[-70,1024,-124,1042],[-112,760,-60,640]],WH,9);for(const v of[-50,0,48])line([[v*.6,680],[v,820,v*1.3,1000]],6,M2);g.restore()}});
  const r=t<d3+1.25?1900+Math.floor(h1(Math.floor(t*24))*37):1938,q=t<d3+1.25?1:mix(1.3,1,eo(cl((t-d3-1.25)*4)));by(540,460,q,0,()=>{box(-420,-120,840,240,K,12,14,GD);T(r+'年',0,6,200,t<d3+1.25?M2:Y,null)});note()}],
 [d31,e,(t,k)=>{fill(G);for(let i=0;i<40;i++)disc(h1(i)*W,h1(i+.5)*H,60,null,3,'rgba(201,151,58,.22)');const q=eo(cl((t-d31)*1.6)),w=390*q;by(540,720,1,-.02,()=>{box(-w,-290,w*2,580,M,8);g.save();g.beginPath();g.rect(-w,-290,w*2,580);g.clip();['明','治','の'].forEach((s,i)=>T(s,220,-180+i*170,150,K,null));['憲','法'].forEach((s,i)=>T(s,20,-130+i*230,210,K,null));for(let i=0;i<3;i++)line([[-150-i*75,-220],[-150-i*75,210]],7,M3);g.restore();for(const s of[-1,1]){box(s*w-34,-330,68,660,GD2,9,12);box(s*w-20,-372,40,50,Y,8,8);box(s*w-20,322,40,50,Y,8,8)}});
  const r=cl((t-d31-.9)/.22);if(r>0)by(285,905,mix(2.1,.84,eo(r)),-.14,()=>{disc(0,0,205,R,10,WH);disc(0,0,176,null,6,WH);T('50年',0,-18,130,WH,null);T('記念',0,92,70,WH,null)})}],
 [e,f,(t,k)=>{hall(1060,{plain:1});g.fillStyle='rgba(5,20,16,.72)';g.fillRect(-60,-60,W+120,H+120);ped(540,900,900,420);for(const[i,x]of[[0,295],[1,785]]){const q=cl((t-e-.55-i*.35)/.45);glow(x,640,360,'255,210,100',.4);card('説'+(i+1),x,610+Math.sin(t*2+i)*8,PI*(1-eio(q)),(i?1:-1)*.04)}}],
 [f,gg,(t,k)=>{fill(M2);veins(0,0,W,H,40,9);for(let i=0;i<4;i++){const x=i%2?775:305,y=i<2?480:890,N=i==3;box(x-205,y-180,410,370,'rgba(0,0,0,.3)',0,10);box(x-215,y-195,410,370,GD,10,8);box(x-180,y-160,340,300,N?K:G,8,4);g.save();g.beginPath();g.rect(x-180,y-160,340,300);g.clip();
   if(!N)statue(x-10,y+330,.78,i);else if(t<f+1.75){const u=(t-f)*5,w=Math.floor(u),o=(u-w);g.globalAlpha=.75;for(const[p,z]of[[w,0],[w+1,1]])by(x-10+(z-o)*340,y+210,1.05+h1(p)*.25,0,()=>person(0,0,1,G3))}
   else{glow(x-10,y-10,200,'255,200,80',.35);T('?',x-10,y,mix(420,270,eo(cl((t-f-1.75)*5))),Y)}g.restore()}by(150,305,1,0,()=>{box(-95,-50,200,100,K,7,10,GD);T('説1',5,3,72,Y,null)})}],
 [gg,h,(t,k)=>{g.fillStyle=lg(0,1200,G2,G3);g.fillRect(-60,-60,W+120,H+120);glow(540,760,620,'255,214,120',.35);const N=11,cx=540,cy=930;for(const s of[-1,1])box(cx+s*345-95,cy,190,500,M2,9);
  for(let i=0;i<N;i++){const q0=PI+i/N*PI,q1=PI+(i+1)/N*PI,o=i<N/2?i:N-1-i,y=(1-eo(cl((t-gg+.25-o*.2)*3)))*-700,p=(r,q)=>[cx+Math.cos(q)*r,cy+Math.sin(q)*r];if(i==5)continue;if(y<-690)continue;g.save();g.translate(0,y);path([p(440,q0),p(440,q1),p(250,q1),p(250,q0)]);g.fillStyle=i%2?M:'#e0d1aa';g.fill();g.lineWidth=9;g.strokeStyle=K;g.lineJoin='round';g.stroke();g.restore()}
  if(t>gg+1.1){const q=.5+.5*Math.sin(t*7),p=(r,a)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r],A=PI*1.5-PI/22,B=PI*1.5+PI/22;glow(540,cy-345,200,'255,207,58',.4+.35*q);g.setLineDash([20,16]);poly([p(440,A),p(440,B),p(250,B),p(250,A)],null,9,Y);g.setLineDash([]);by(540,cy-345,pop(t,gg+1.1),0,()=>T('?',0,0,130,Y))}
  by(540,860,pop(t,gg+1.7),-.03,()=>T('未完成',0,0,120,WH));by(150,305,1,0,()=>{box(-95,-50,200,100,K,7,10,GD);T('説2',5,3,72,Y,null)})}],
 [h,i_,(t,k)=>{const q=eo(cl((t-h1_-.1)/.5));g.fillStyle=q>0?G:K;g.fillRect(-60,-60,W+120,H+120);for(let i=0;i<14;i++){const a=i/14*2*PI+t*.1;g.beginPath();g.moveTo(540,800);g.arc(540,800,1700,a,a+PI/14);g.fillStyle='rgba(201,151,58,.13)';g.fill()}glow(540,800,600,'255,214,110',.45);
  by(540,860,1+.02*Math.sin(t*6),q>0?0:Math.sin(t*16)*.012,()=>{poly([[-360,-170],[0,mix(-60,-470,q)],[360,-170]],q>.2?GD2:GD,q>.2?10:0);box(-360,-170,720,450,M2,10,8);
   if(q>0){const y=mix(0,-310,q);g.save();g.beginPath();g.rect(-400,-800,800,1030);g.clip();box(-290,y-120,580,480,WH,9,6);T('?',0,y+55,330,R,null);g.restore()}
   poly([[-360,280],[-360,-165],[0,90],[360,-165],[360,280]],M,10);line([[-360,280],[-70,42]],6,M3);line([[360,280],[70,42]],6,M3);if(q<=0){poly([[-360,-170],[360,-170],[0,110]],'#f8eed4',10);disc(0,60,82,R,8);T('正解',0,62,66,WH,null)}});
  if(t>h1_+1.5)by(540,370,pop(t,h1_+1.5),-.03,()=>T('答えは出ていない',0,0,112,Y))}],
 [i_,j,(t,k)=>{fill(M);veins(0,0,W,H,46,12);box(-60,1130,1200,900,G);line([[-60,1130],[1140,1130]],10);const q=Math.sin((t-i_)*3.2)*.13*Math.exp(-(t-i_)*.55);box(515,470,50,640,GD,9);box(360,1080,360,60,GD2,9,10);by(540,470,1,q,()=>{box(-380,-20,760,40,GD,9,18)});disc(540,470,46,Y,9);
  for(const s of[-1,1]){const x=540+s*345*Math.cos(q),y=470+s*345*Math.sin(q);line([[x,y],[x-130,y+310]],6);line([[x,y],[x+130,y+310]],6);poly([[x-175,y+310],[x+175,y+310],[x+130,y+380,x,y+384],[x-130,y+380,x-175,y+310]],GD,9);by(x,y+205,1,q*.5,()=>{poly([[-20,84],[10,140],[44,84]],WH,8);box(-130,-90,260,180,WH,9,60);box(-20,76,60,16,WH);T(s<0?'説1':'説2',0,2,100,K,null)})}}],
 [j,k_,(t,k)=>{fill(G2);hall(1180,{plain:1});ped(540,830,620,520);spot([[540,-60,540,1210,1000]],.72);const q=eio(cl((t-j-.5)/1.2));g.save();g.globalAlpha=.25+.75*q;bonsai(540,mix(90,800,q),1,t,{dark:1});g.restore();dust(t);if(t>j+1.3)by(945,370,pop(t,j+1.3),.1,()=>T('?',0,0,190,Y))}],
 [k_,l,(t,k)=>{fill(G3);for(let i=0;i<16;i++){const a=i/16*2*PI+t*.08;g.beginPath();g.moveTo(540,620);g.arc(540,620,1700,a,a+PI/16);g.fillStyle=G;g.fill()}disc(540,610,395,'#e9c766',12,GD2);by(540,1110,mix(1,1.05,k),0,()=>{ped(0,-130,560,560);bonsai(0,-142,1.02,t)});for(let i=0;i<14;i++){const u=(t*.25+h1(i))%1,x=h1(i+.5)*W+Math.sin(t+i)*40;by(x,u*1300+200,1,t+i,()=>line([[-14,0],[0,-18],[14,0]],5,Y))}note()}],
 [l,l2,(t,k)=>{by(540,820,mix(1,1.09,k),0,()=>{g.translate(-540,-820);hall(1220,{plain:1});door(t,0);poly([[220,1220],[860,1220],[1010,1400],[70,1400]],M2,8)});const x=mix(-200,1280,eio(cl((t-l)/1.9)));g.fillStyle='rgba(3,10,8,.62)';g.beginPath();g.rect(-60,-60,1200,2040);g.moveTo(x+300,760);g.ellipse(x,760,300,340,0,0,7,true);g.fill('evenodd');
  if(t>l+1.15)by(540,760,mix(2,1,eo(cl((t-l-1.15)*4))),-.08,()=>{box(-330,-95,660,190,WH,14,12,R);T('開かない',0,4,140,R,null)})}],
 [l2,l21,(t,k)=>{const q=eio(cl((t-l2-.1)/1.5));by(540,820,mix(1,1.14,k),0,()=>{g.translate(-540,-820);hall(1220,{plain:1});door(t,Math.max(.001,q));const u=eo(cl((t-l2-1)/1));poly([[440,1221],[640,1221],[mix(640,860,u),mix(1221,1960,u)],[mix(440,220,u),mix(1221,1960,u)]],R,7);glow(540,830,mix(200,720,q),'255,236,170',.65*q)});for(let i=0;i<9;i++){const a=-PI/2+(i-4)*.36;al(q*.25,()=>poly([[540,830],[540+Math.cos(a-.06)*1400,830+Math.sin(a-.06)*1400],[540+Math.cos(a+.06)*1400,830+Math.sin(a+.06)*1400]],'#fff1c0'))}dust(t,50)}],
 [l21,l3,(t,k)=>{if(t<l21+1.15){fill(M);veins(0,0,W,H,40,4);box(-60,1120,1200,900,G);box(250,700,580,470,xg(250,830,'#8b9a97','#dfe6e2','#7c8b88'),12,10);box(225,660,630,70,'#a9b7b3',12,8);box(420,682,240,22,K,0,8);T('投票箱',540,940,130,K,null);for(let i=0;i<4;i++){const q=(t-l21+.3-i*.32)/.5;if(q<0||q>1)continue;const y=mix(300,690,q*q);g.save();g.beginPath();g.rect(0,0,W,692);g.clip();by(540+(1-q)*(i%2?120:-120),y,1,(1-q)*(i%2?.4:-.4),()=>{box(-80,-130,160,200,WH,8,4);for(let v=0;v<3;v++)line([[-45,-90+v*45],[45,-90+v*45]],7,M3)});g.restore()}}
  else{hall(900,{plain:1});door(t,.9,540,330,420,570);glow(540,640,520,'255,236,170',.5);for(let i=0;i<9;i++){const y=900+i*i*7+i*26,w=300+i*75;box(540-w,y,w*2,300,i%2?M2:M,7)}for(let i=0;i<9;i++){const u=(t-l21-1.15)*.28+i/9*.95-.05,q=cl(u);if(u>1)continue;const y=mix(1420,905,q),s=mix(1.25,.42,q);person(540+((i%3)-1)*mix(330,110,q),y+Math.abs(Math.sin(t*9+i))*-8,s,i%2?'#10231d':K,Math.sin(t*9+i)*12)}by(540,345,pop(t,l21+1.3),0,()=>T('初登院の日',0,0,120,Y))}}],
 [l3,n,(t,k)=>{g.fillStyle=lg(0,1150,'#e8c983',M);g.fillRect(-60,-60,W+120,H+120);disc(800,560,150,'#f7e7b4');const q=eo(cl((t-l3-.15)/1.3)),B=1150,s=10.2;for(let i=0;i<7;i++)disc(((h1(i)*1400+t*16)%1400)-160,480+i*55,170,'rgba(255,250,235,.35)',0,K,20);
  for(let i=0;i<26;i++){const x=i*46-40,z=60+h1(i+.2)*55;box(x,B-z-30,50,z+40,'#b7a679',0);poly([[x-8,B-z-30],[x+25,B-z-58],[x+58,B-z-30]],'#a08e62')}
  g.save();g.beginPath();g.rect(-60,-60,1200,B+60);g.clip();diet(470,B+(1-q)*690,s);g.restore();
  for(let i=0;i<13;i++){const x=i*92-50,z=42+h1(i+.7)*44,w=100;box(x,B-z+20,w,z+80,i%3?'#5a452c':'#6c5738',6);poly([[x-16,B-z+24],[x+18,B-z-22],[x+w-18,B-z-22],[x+w+16,B-z+24]],i%2?'#2d3b38':G2,6);box(x+22,B-z+44,24,26,Y,4);box(x+56,B-z+44,24,26,i%4?M2:Y,4)}
  box(-60,B+70,1200,900,'#4a3a22');const r=eo(cl((t-l3-1.5)/.6));if(r>0){const y1=B-65.45*s*r;line([[880,B],[880,y1]],12,R);line([[850,B],[910,B]],12,R);line([[620,y1],[910,y1]],8,R);by(880,830,pop(t,l3+1.9),0,()=>{T('約65',0,-40,118,R,WH);T('メートル',0,50,70,R,WH)})}
  if(t>l3+2.3)by(560,410,mix(1.8,1,eo(cl((t-l3-2.3)*4))),-.03,()=>T('当時 日本一',0,0,118,Y));note()}],
 [n,m,(t,k)=>{hall(1060);by(540,620,1,0,()=>{ped(0,90,300,370)});spot([[540,-60,540,1080,520]],.5);glow(540,680,240,'255,226,140',.5);[[120,1.25],[330,.95],[520,.72],[735,1.0],[950,1.3]].forEach(([x,s],i)=>person(x+Math.sin(t*1.1+i)*6,1500+(1-eo(cl((t-n+.1-i*.08)*3)))*300,s*1.15,i%2?'#122721':K));
  by(230,760+Math.sin(t*3)*5,1,-.05+Math.sin(t*3)*.03,()=>{line([[0,0],[0,420]],14);poly([[0,0],[230,16],[230,150],[0,140]],Y,9);T('見学',116,77,84,K,null)})}],
 [m,DUR+.1,(t,k)=>{const z=mix(1,1.16,eio(k));by(540,900,z,0,()=>{g.translate(-540,-900);hall(1130);ped(540,830,360,390);spot([[540,-60,540,1200,620]],.74);glow(540,620,330,'255,214,110',.4);
   const u=(t-m)/.42,w=Math.floor(u);if(t<m+1.7)al(.85*Math.sin((u-w)*PI),()=>w%4==3?person(540,812,1.25,G3):statue(540,812,.72,w%3,{dark:1}));
   if(t>m+1.7)by(540,620+Math.sin(t*3)*10,pop(t,m+1.7,.4),0,()=>T('?',0,0,380,Y))});dust(t)}]],
 shakes:[0,c+1.14,d3+1.25,d31+.95,h1_+.1,l+1.2,l3+2.35]});
