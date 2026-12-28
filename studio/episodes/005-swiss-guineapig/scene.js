import {W,H,g,P,mix,eo,eio,h1,F,small,at,DUR,run} from '/engine/lib.js';
// 絵本ふう。主役は an() で描くモルモット(ウサギとネコも同じ関数)。色は黒・紙・赤・黄と、毛の茶だけ
const K='#2b211d',S='#d8352a',Y='#f9c93c',Y2='#fbdc7c',C='#fbf0d6',C2='#f1dfb6',WH='#fffaf0',PK='#f3a597',SK='#f6cda4',NIGHT='#33291f',PI=Math.PI;
let q=g; // 描く先。ghost() の間だけ別の紙にかえる
const cl=x=>Math.min(1,Math.max(0,x)),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},pop=(t,a,d=.3)=>back(P(t,a,a+d));
const fill=c=>{q.fillStyle=c;q.fillRect(-90,-90,W+180,H+180)};
const by=(x,y,s,r,f)=>{if(s<=0)return;q.save();q.translate(x,y);q.rotate(r);q.scale(s,s);f();q.restore()};
const pt=(f,w,s=K)=>{if(f){q.fillStyle=f;q.fill()}if(w){q.lineWidth=w;q.strokeStyle=s;q.lineJoin=q.lineCap='round';q.stroke()}};
const poly=(p,f,w=0,s=K)=>{q.beginPath();p.forEach(a=>q.lineTo(a[0],a[1]));q.closePath();pt(f,w,s)};
const rr=(x,y,w,h,r,f,l=0,s=K)=>{q.beginPath();q.roundRect(x,y,w,h,r);pt(f,l,s)};
const el=(x,y,a,b,f,l=0,r=0,s=K)=>{q.beginPath();q.ellipse(x,y,a,b,r,0,7);pt(f,l,s)};
const line=(p,w,c=K)=>{q.beginPath();p.forEach(a=>q.lineTo(a[0],a[1]));pt(null,w,c)};
const curve=(a,b,c,w,s=K)=>{q.beginPath();q.moveTo(...a);q.quadraticCurveTo(...b,...c);pt(null,w,s)};
const T=(s,x,y,px,c=K,o=WH,w=.16)=>{q.font=F(px);q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';if(o){q.strokeStyle=o;q.lineWidth=px*w;q.strokeText(s,x,y)}q.fillStyle=c;q.fillText(s,x,y)};
const clip=(f,d)=>{q.save();q.beginPath();f();q.clip();d();q.restore()};
const oc=document.createElement('canvas');oc.width=W;oc.height=H;const og=oc.getContext('2d');
function ghost(a,f){if(a<=0)return;if(a>=1)return f();og.setTransform(1,0,0,1,0,0);og.clearRect(0,0,W,H);og.setTransform(g.getTransform());q=og;f();q=g;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.drawImage(oc,0,0);g.restore()}

// ---- 動物。(x,y)=足もとの中央、s=1で幅450。look:-1左 0正面 1右  mood: sad happy oh  coat:毛の種類
const BR='#b8703a',DK='#40302a',GI='#e39a3c',CR='#f8deaa';
const COAT=[[WH,BR,DK],[CR,GI,GI],[WH,DK,DK],[BR,'#8d5229',DK],[WH,GI,BR]];
const blob=(a,f,w=15)=>{for(const e of a){q.beginPath();q.ellipse(e[0],e[1],e[2],e[3],e[4]??0,0,7);pt(null,w*2)}for(const e of a){q.beginPath();q.ellipse(e[0],e[1],e[2],e[3],e[4]??0,0,7);pt(f)}};
function an(x,y,s,t,o={}){const L=o.look??0,n=o.seed??0,kd=o.kind??'pig',m=o.mood,cat=kd=='cat',rab=kd=='rabbit',[base,A,B]=cat?['#e9a44a','#c9772b','#c9772b']:rab?['#e6dccb','#e6dccb','#e6dccb']:COAT[o.coat??0];
 const br=.016*Math.sin(t*3.1+n*2),bl=((t+n*1.37)%2.7)<.13||m=='happy',tw=Math.sin(t*17+n)*(Math.sin(t*1.9+n)>0?1:.15);
 q.save();q.translate(x,y);q.rotate(o.rot??0);q.scale(s*(1-br),s*(1+br));if(!o.air)el(-L*50,0,250,24,'rgba(43,33,29,.16)');
 const hx=L*(cat?30:75),hy=cat?-385:rab?-235:-190,hw=cat?158:rab?142:168,hh=cat?130:rab?128:146,fx=hx+L*42;
 if(cat){const w=Math.sin(t*2.2+n)*24;for(const[a,b]of[[62,K],[34,base]])curve([-L*110+(L?0:110),-50],[(L<0?300:-300)*(L?1:-1),-30],[(L<0?265:-265)*(L?1:-1)+w,-230],a,b)}
 const bx=-L*135,bw=mix(218,222,Math.abs(L)),body=cat?[[-L*45,-150,168,150],[0,-240,125,120]]:[[bx,-148,bw,148]];
 for(const[a,b]of cat?[[-62,30],[62,30]]:[[-80+L*55,30],[80+L*55,30],...(L?[[bx-L*110,34]]:[])])blob([[a,-12,b+14,22]],cat?base:PK,9);
 blob(body,base);clip(()=>{for(const e of body){q.moveTo(e[0]+e[2],e[1]);q.ellipse(e[0],e[1],e[2],e[3],0,0,7)}},()=>{if(cat){for(let i=0;i<3;i++)for(const d of[-1,1])curve([-L*45+d*175,-190+i*50],[-L*45+d*130,-180+i*50],[-L*45+d*95,-195+i*50],17,A);el(L*20,-110,72,110,CR)}else if(!rab){el(bx-(L||1)*150,-170,130,190,A);if(L)el(bx+L*20,-190,60,190,B);else el(210,-170,120,190,B)}});
 const drop=m=='sad'?.35:0;
 for(const d of[-1,1]){if(cat){const p=[[hx+d*150,hy-40],[hx+d*128,hy-205],[hx+d*28,hy-108]];poly(p,base,28);poly(p,base);poly([[hx+d*122,hy-85],[hx+d*114,hy-160],[hx+d*66,hy-108]],PK)}
  else if(rab){const r=d*(.13+drop)+.03*Math.sin(t*2+d+n);q.save();q.translate(hx+d*62,hy-85);q.rotate(r);blob([[0,-115,42,140]],base);el(0,-112,20,104,PK);q.restore()}
  else{q.save();q.translate(hx+d*132,hy-92);q.rotate(d*(.55+drop+.07*Math.max(0,Math.sin(t*2.6+n+d))));blob([[d*18,-6,68,50]],d<0?A:B);el(d*22,0,42,28,PK);q.restore()}}
 blob([[hx,hy,hw,hh]],base);
 clip(()=>q.ellipse(hx,hy,hw,hh,0,0,7),()=>{if(cat)for(const i of[-1,0,1])line([[fx+i*36,hy-140],[fx+i*30,hy-78+Math.abs(i)*10]],17,A);else if(!rab){el(fx-142,hy-45,112,150,A,0,.12);el(fx+142,hy-45,112,150,B,0,-.12)}else el(fx,hy+75,70,60,WH);el(fx,hy+70,cat?66:72,cat?52:62,WH)});
 if(kd=='pig'){for(const i of[-1,0,1])curve([hx+i*12,hy-hh+6],[hx+i*14,hy-hh-26],[hx+i*32+8,hy-hh-38],13)}
 const ey=hy-12,ex=cat?66:rab?72:86;
 for(const d of[-1,1]){const X=fx+d*ex*(1-Math.abs(L)*.12);if(bl)curve([X-27,ey+6],[X,ey+(m=='happy'?-30:22)],[X+27,ey+6],11,!cat&&!rab&&(d<0?A:B)==DK?WH:K);else{const r=m=='oh'?35:30;el(X,ey,r+5,r+5,WH);el(X,ey,r,r,'#1b1310');el(X-9,ey-11,11,11,WH);el(X+11,ey+12,5,5,WH)}
  if(m=='sad')line([[X-d*26,ey-62],[X+d*24,ey-44]],10,!cat&&(d<0?A:B)==DK?WH:K);
  el(X+d*20,ey+58,25,15,'rgba(235,110,90,.5)');for(const i of[0,1])line([[fx+d*62,hy+62+i*16],[fx+d*(142),hy+52+i*32+tw*3]],5,'rgba(43,33,29,.55)')}
 q.save();q.translate(fx,hy+42+tw*2.5);q.scale(1+tw*.07,1);poly([[-20,-9],[20,-9],[0,12]],'#e2736a',9,'#e2736a');q.restore();
 const my=hy+62;line([[fx,my-6],[fx,my+6]],8);if(m=='sad')curve([fx-26,my+27],[fx,my-6],[fx+26,my+27],9);else if(m=='oh')el(fx,my+25,14,18,'#8c2a22',7);else{if(kd=='pig'||rab){rr(fx-13,my+12,26,21,5,WH,6)}curve([fx-34,my+4],[fx-18,my+26],[fx,my+7],9);curve([fx+34,my+4],[fx+18,my+26],[fx,my+7],9)}
 if(m=='sad'&&o.tear){const u=(t*.55+n)%1;q.globalAlpha=1-u*u;by(fx+ex+18,ey+40+u*95,1,0,()=>{q.beginPath();q.moveTo(0,-24);q.quadraticCurveTo(26,12,0,16);q.quadraticCurveTo(-26,12,0,-24);pt('#cfe6ee',6)});q.globalAlpha=1}
 q.restore()}
const hop=(t,v=9,h=26)=>-Math.abs(Math.sin(t*v))*h;

// ---- 小道具
const dots=(a,b,t,v=8)=>{fill(a);const o=t*v%130;for(let j=-1;j<17;j++)for(let i=-1;i<10;i++)el(i*130+(j&1?65:0)+o-40,j*130*.9+o*.5,15,15,b)};
const rays=(a,b,t,x=540,y=800)=>{fill(a);for(let i=0;i<12;i++){const r=i*PI/6+t*.12;poly([[x,y],[x+1900*Math.cos(r),y+1900*Math.sin(r)],[x+1900*Math.cos(r+.26),y+1900*Math.sin(r+.26)]],b)}};
const floor=(y,c,l=1)=>{q.fillStyle=c;q.fillRect(-90,y,W+180,H);if(l)line([[-90,y],[W+90,y]],9)};
const hay=(y,n=60,x0=0,x1=W,h=60)=>{for(let i=0;i<n;i++){const x=mix(x0,x1,h1(i+.3)),Y0=y+h1(i+.6)*h,a=(h1(i)-.5)*1.4;line([[x-34*Math.cos(a),Y0-34*Math.sin(a)],[x+34*Math.cos(a),Y0+34*Math.sin(a)]],7,i%3?'#dfa92f':'#c98f22')}};
const maru=(x,y,r,k)=>{if(k<=0)return;for(const[w,c]of[[62,WH],[40,S]]){q.beginPath();q.arc(x,y,r,-PI/2,-PI/2+2*PI*eo(cl(k)));pt(null,w,c)}};
const batu=(x,y,r,k)=>{if(k<=0)return;for(const[w,c]of[[74,WH],[48,S]]){const a=eo(cl(k*2)),b=eo(cl(k*2-1));line([[x-r,y-r],[x-r+2*r*a,y-r+2*r*a]],w,c);if(b>0)line([[x+r,y-r],[x+r-2*r*b,y-r+2*r*b]],w,c)}};
function flag(x,y,s,t){ // スイス国旗(正方形)。(x,y)=旗の左上、s=一辺
 const n=24,dy=i=>Math.sin(t*4-i*.32)*s*.028*i/n;const strip=(X0,X1,Y0,Y1,c)=>{const p=[];for(let i=0;i<=n;i++)p.push([x+s*mix(X0,X1,i/n),y+s*Y0+dy(mix(X0,X1,i/n)*n)]);for(let i=n;i>=0;i--)p.push([x+s*mix(X0,X1,i/n),y+s*Y1+dy(mix(X0,X1,i/n)*n)]);poly(p,c)};
 strip(-.03,1.03,-.03,1.03,K);strip(0,1,0,1,'#e2231a');strip(13/32,19/32,6/32,26/32,'#fff');strip(6/32,26/32,13/32,19/32,'#fff')}
const bars=(x0,x1,y0,y1,d,w,c=K)=>{for(let x=x0;x<=x1+1;x+=d)line([[x,y0],[x,y1]],w,c);line([[x0,y0],[x1,y0]],w*1.7,c);line([[x0,y1],[x1,y1]],w*1.7,c)};
const heart=(x,y,s,c=S,r=0)=>by(x,y,s,r,()=>{q.beginPath();q.moveTo(0,70);q.bezierCurveTo(-130,-15,-70,-110,0,-45);q.bezierCurveTo(70,-110,130,-15,0,70);q.closePath();pt(c,11)});
const bubble=(x,y,w,h,px,tx,ty,s)=>{q.beginPath();q.ellipse(x,y,w/2,h/2,0,0,7);pt(null,24);poly([[px-46,y+h*.36],[px+46,y+h*.36],[tx,ty]],WH,24);q.beginPath();q.ellipse(x,y,w/2,h/2,0,0,7);pt(WH);poly([[px-46,y+h*.36],[px+46,y+h*.36],[tx,ty]],WH);T(...s)};
const stamp=(x,y,k,s,px,r=-.1)=>{if(k<=0)return;q.font=F(px);const w=q.measureText(s).width+px*.5,h=px*1.4;by(x,y,mix(1.9,1,eo(cl(k))),r,()=>{q.globalAlpha=cl(k*3);rr(-w/2,-h/2,w,h,26,S,14,WH);rr(-w/2+16,-h/2+16,w-32,h-32,16,null,6,WH);T(s,0,px*.03,px,WH,null);q.globalAlpha=1})};
const coin=(x,y,r,s='')=>{el(x,y+r*.16,r,r*.98,'#c88d1c',8);el(x,y,r,r,Y,8);el(x,y,r*.76,r*.76,null,5,0,'#c88d1c');if(s)T(s,x,y+4,r*.8,K,null)};
const limbs=(a,c)=>{for(const[p,w]of a)line(p,w+26);for(const[p,w]of a)line(p,w,c)};
// 上からなでる手。(x,y)=手のひら
const petHand=(x,y,r)=>by(x,y,1,r,()=>{limbs([[[[190,-60],[760,-330]],190]],S);limbs([[[[60,-20],[200,-80]],120],[[[20,-30],[-120,-22]],50],[[[20,0],[-140,26]],50],[[[30,24],[-120,72]],48],[[[70,40],[-40,108]],44]],SK);el(46,2,58,48,SK);limbs([[[[215,-150],[262,-30]],44]],WH)});
const arrow=(x,y,r,a0,a1,c,w=44)=>{const p=[...Array(31)].map((_,i)=>{const a=mix(a0,a1,i/30);return[x+r*Math.cos(a),y+r*Math.sin(a)]}),d=a1>a0?1:-1,h=()=>{const a=a1+d*.02;return[[x+(r-w*1.35)*Math.cos(a),y+(r-w*1.35)*Math.sin(a)],[x+(r+w*1.35)*Math.cos(a),y+(r+w*1.35)*Math.sin(a)],[x+r*Math.cos(a+d*w*2/r),y+r*Math.sin(a+d*w*2/r)]]};line(p,w+20);poly(h(),K,20);line(p,w,c);poly(h(),c)};
const zoom=(z,x,y,f)=>{q.save();q.translate(x,y);q.scale(z,z);q.translate(-x,-y);f();q.restore()};
const sky=(t,c=WH)=>{for(const[x,y,s]of[[120,520,1],[880,640,1.2],[420,700,.7]]){const X=(x+t*14+200)%1500-200;for(const[a,b,r]of[[0,0,60],[70,-26,76],[150,0,58]])el(X+a*s,y+b*s,r*s,r*s*.8,c)}};

const a1=at('a',1),b=at('b'),c=at('c'),c1=at('c',1),c2=at('c2'),c3=at('c2',1),d=at('d'),e=at('e'),e1=at('e',1),e2=at('e',2),f=at('f'),f1=at('f',1),G=at('g'),h=at('h'),hh1=at('h',1),n=at('h2'),n1=at('h2',1),i=at('i'),j=at('j'),j1=at('j',1),j2=at('j',2),k0=at('k'),k1=at('k',1),l=at('l'),l1=at('l',1),m=at('m'),mE=at('m','end');
const SC=[
[0,a1,t=>{dots(Y,'#fbd35c',t);T('1匹で飼うと',540,450,150);T('法律違反',540,625,232,S);
 rr(70,790,940,390,20,C2,14);hay(1110,46,110,970,50);line([[950,1170],[950,765]],16);flag(752,772,190,t);bars(70,1010,850,1180,94,7,'#8b7762');an(390,1162,.98,t,{mood:'sad',look:-.15,seed:.5});bars(70,1010,1085,1180,94,9)}],
[a1,b,(t,k)=>{fill(C2);const z=mix(1,1.08,k);zoom(z,540,1100,()=>{for(let x=-10;x<1100;x+=156)line([[x,660],[x,1090]],20,'#8b7762');line([[-90,660],[1170,660]],36,'#8b7762');floor(1090,Y2);hay(1120,60,0,W,120);an(540,1165,1.6,t,{mood:t>a1+.95?'oh':undefined,rot:.02*Math.sin(t*3)})});
 if(t<a1+.95)T('1匹だけ',540,480,215);stamp(540,485,P(t,a1+.95,a1+1.13),'法律違反',200,-.05)}],
[b,c,(t,k)=>{dots(C,C2,t,4);floor(1110,C2);an(540,1165,1.45,t,{mood:'sad',tear:1,rot:-.03+.015*Math.sin(t*2)});const s=pop(t,b+.05);by(540,650,s,.012*Math.sin(t*4),()=>bubble(0,-140,880,280,60,30,75,['さびしい',0,-134,200,S,null]))}],
[c,c1,t=>{fill(Y2);sky(t);T('群れで暮らす',540,455,158);q.fillStyle='#eebc45';q.beginPath();q.ellipse(540,1500,1100,800,0,0,7);pt('#eebc45',9);
 const H0=[[170,770,.5,1],[420,745,.5,3],[680,760,.5,2],[920,775,.5,4],[300,930,.62,4],[560,915,.64,0],[830,940,.62,1],[170,1130,.78,2],[520,1150,.84,3],[880,1135,.8,0]];H0.forEach(([x,y,s,co],z)=>{const u=eo(P(t,c-.1+z*.05,c+.6+z*.07)),r=u<1||Math.sin(t*1.7+z*2)>.55;an(mix(x+(z%2?700:-700),x,u),y+(r?hop(t+z*.3,9,20):0),s,t,{coat:co,seed:z,look:z%2?-.7:.7})})}],
[c1,c2,(t,k)=>{rays(C,C2,t);rr(290,378,500,130,65,K);T('2008年から',540,447,82,Y,null);const s=pop(t,c1+1.35);by(540,650,s,0,()=>T('2匹以上',0,0,235,S));const u=eo(P(t,c1+.2,c1+.85));an(300,1165,1,t,{look:.35,mood:t>c1+1.5?'happy':undefined});an(mix(1400,775,u),1165+(u<1?hop(t):0),1,t,{coat:1,look:-.35,seed:1})}],
[c2,c3,t=>{fill(C);q.fillStyle=Y2;q.fillRect(-90,-90,630,2100);line([[540,560],[540,1165]],8,C2);T('ウサギと一緒でも',540,460,122);floor(1110,C2);an(238,1165,.87,t,{look:.2,mood:'sad',seed:.4});an(842,1165,.87,t,{kind:'rabbit',look:-.2,seed:2});batu(540,880,112,P(t,c2+1.05,c2+1.4))}],
[c3,d,t=>{dots(Y,'#fbd35c',t);T('モルモット同士',540,455,135);maru(540,875,300,P(t,c3+.5,c3+1));floor(1190,'#eebc45');for(const z of[0,1])an(z?745:335,1180+(t>c3+1?hop(t+z*.2,6,22):0),.96,t,{coat:z,seed:z,look:z?-.5:.5,mood:t>c3+1?'happy':undefined})}],
[d,e,(t,k)=>{rays(S,'#c42b21',t);an(540,1270,1.7,t,{mood:'sad',rot:.05*Math.sin(t*2.6)});by(540,500,pop(t,d+.75)*(1+.01*Math.sin(t*6)),-.04,()=>T('困った',0,0,280,WH,K,.12));for(const[x,y,r]of[[125,760,-.25],[960,735,.25]])by(x,y+12*Math.sin(t*4+x),pop(t,d+.9),r,()=>T('？',0,0,220,Y,K,.12));for(const z of[0,1]){const u=(t*.9+z*.5)%1;q.globalAlpha=1-u;by(890+z*50,1010-z*70+u*90,1,-.3,()=>{q.beginPath();q.moveTo(0,-40);q.quadraticCurveTo(38,18,0,24);q.quadraticCurveTo(-38,18,0,-40);pt('#cfe6ee',8)});q.globalAlpha=1}}],
[e,e1,t=>{const x=e+1.25,v=eio(P(t,x,x+.9));fill(C);floor(1090,C2);hay(1120,34,100,980,60);T(t>x+.55?'1匹':'2匹',540,500,250,t>x+.55?S:K);an(310,1135,1,t,{look:.4,mood:t>x+.4?'sad':undefined});ghost(1-v,()=>an(780,1135-30*v,1,t,{coat:1,seed:1,look:-.4,mood:'happy'}));if(v>0&&v<1)for(let z=0;z<9;z++)el(620+z*40,1000-v*300-90*h1(z),9,9,Y)}],
[e1,e2,(t,k)=>{fill(NIGHT);q.beginPath();poly([[430,290],[650,290],[900,1120],[180,1120]],'rgba(251,220,124,.28)');el(540,1120,370,60,Y2);T('ひとりぼっち',540,480,155,WH,K);an(540,1130,mix(1,.88,k),t,{mood:'sad',tear:1,look:-.2})}],
[e2,f,t=>{dots(C,C2,t);by(540,625,1,.012*Math.sin(t*3),()=>{line([[-300,190],[-300,540]],26);line([[300,190],[300,540]],26);rr(-440,-250,880,450,36,Y,16);T('ルール',0,-150,100,K,null);T('2匹以上',0,40,205,K,null)});an(540,1185,.7,t,{mood:'oh'});stamp(540,868,P(t,e2+.45,e2+.62),'守れない',135,-.06)}],
[f,f1,t=>{fill(Y2);const on=Math.floor((t-f)/.75)%2;
 arrow(540,760,265,-PI*.74,-PI*.31,on?WH:S,46);arrow(540,760,265,PI*.26,PI*.69,on?S:WH,46);T('1匹が先に…',540,428,100);T('新しい子',540,1108,96);
 for(const[x,z]of[[215,0],[865,1]]){el(x,760,190,172,C,12);if(z){an(x,842,.62,t,{mood:'sad',seed:.6});T('また1匹',x,985,84,S)}else{an(x-76,832,.43,t,{look:.4});an(x+80,832,.43,t,{coat:3,seed:3,look:-.4});T('2匹',x,985,96)}}}],
[f1,G,(t,k)=>{rays(Y,'#f3b928',t*3);const w=(t-f1)*2.6;for(const z of[0,1,2])arrow(540,870,300,w+z*2.094,w+z*2.094+1.45,S,56);an(540,1010,.85,t,{mood:'oh',rot:.12*Math.sin(t*7),air:1});by(540,460,pop(t,f1+.35),0,()=>T('終わらない',0,0,180))}],
[G,h,t=>{dots(C,Y2,t);const u=eo(P(t,G,G+.6)),X=560+1000*(1-u),yb=1.5*Math.sin(t*2.4)*4;by(X,1120+yb,1,.012*Math.sin(t*2.4),()=>{
 limbs([[[[210,-560],[760,-620]],150]],Y);q.beginPath();q.roundRect(-150,-545,300,150,50);pt(null,58);q.beginPath();q.roundRect(-150,-545,300,150,50);pt(null,32,WH);
 limbs([[[[110,-560],[200,-560]],100],...[-70,-20,30,80].map(x=>[[[x,-575],[x-4,-505]],40])],SK);
 rr(-400,-440,800,440,80,S,16);rr(-400,-200,800,70,0,'#b8271e');rr(-300,-385,600,335,60,NIGHT,14);clip(()=>q.roundRect(-300,-385,600,335,60),()=>an(0,-30,.95,t,{coat:1,seed:1,mood:t>G+1.9?'happy':undefined}));for(const x of[-200,200])line([[x,-385],[x,-50]],14,WH);});
 by(375,480,pop(t,G+1.35),-.05+.02*Math.sin(t*3),()=>{rr(-285,-105,570,210,28,Y,14);T('貸します',0,4,128,K,null)})}],
[h,hh1,t=>{fill(C);sky(t,C2);floor(1100,Y2);T('残った子に…',540,460,150);const u=P(t,h+.25,hh1-.1);an(290,1160,1.05,t,{look:.55,mood:u>.55?'oh':'sad'});an(mix(1420,830,u),1160+hop(t,8,34),1.05,t,{coat:1,seed:1,look:-.7})}],
[hh1,n,(t,k)=>{dots('#f6b6a8','#f3a597',t);T('友だちを借りる',540,455,138);const y=1170,b0=.02*Math.sin(t*3);an(335,y,1.12,t,{look:.45,mood:'happy',rot:.05+b0});an(752,y,1.12,t,{coat:1,seed:1,look:-.45,mood:'happy',rot:-.05-b0});for(let z=0;z<3;z++){const u=(t*.5+z/3)%1;q.globalAlpha=Math.min(1,(1-u)*2.5);heart(540+Math.sin(u*5+z*2)*70*(z-1||.6),800-u*210,mix(.35,1,u));q.globalAlpha=1}}],
[n,n1,t=>{fill(C2);floor(1120,C);T('国の制度？',540,455,150);line([[540,700],[540,540]],12);flag(546,540,100,t);poly([[130,790],[540,640],[950,790]],WH,14);rr(150,790,780,60,0,WH,14);for(let z=0;z<5;z++)rr(205+z*150,850,72,230,8,WH,12);rr(110,1080,860,60,0,WH,14);batu(540,880,185,P(t,n+.55,n+.9))}],
[n1,i,t=>{rays(Y,'#fbd35c',t);floor(1150,K,0);poly([[90,810],[540,560],[990,810]],K,30);rr(170,790,740,365,0,K);rr(740,590,90,150,0,K);rr(235,810,440,290,24,Y,0);clip(()=>q.roundRect(235,810,440,290,24),()=>{an(365,1095,.6,t,{look:.4,mood:'happy'});an(565,1095,.6,t,{coat:3,seed:3,look:-.4})});line([[235,1100],[675,1100]],16,WH);rr(725,880,130,275,16,'#5a4230');el(830,1020,9,9,Y);by(540,470,pop(t,n1+.05),0,()=>T('個人が始めた',0,0,155,S,WH))}],
[i,j,t=>{rays(C,Y2,t);maru(540,850,330,P(t,i+1.15,i+1.6));an(540,1185,1.02,t,{kind:'cat',mood:t>i+1.4?'happy':undefined});T('ネコは1匹でもOK',540,440,124)}],
[j,j1,t=>{dots('#f6b6a8','#f3a597',t);an(470,1185,.98,t,{kind:'cat',mood:'happy',rot:.03*Math.sin(t*4)});const u=eo(P(t,j,j+.5));petHand(545+45*Math.sin(t*4)+600*(1-u),662+8*Math.cos(t*8)-150*(1-u),.05);T('毎日 人とふれ合う',540,445,118)}],
[j1,j2,t=>{fill(C2);T('ほかのネコが見える',540,445,112);rr(330,540,680,470,20,'#fbe6a4',0);clip(()=>q.roundRect(330,540,680,470,20),()=>{el(700,1180,620,290,'#eebc45',8);an(560,1005,.5,t,{kind:'cat',seed:3,look:-.5});an(840,1010+hop(t,4,14),.5,t,{kind:'cat',seed:1,look:-.6})});rr(330,540,680,470,20,null,28);rr(330,540,680,470,20,null,12,WH);line([[670,540],[670,1010]],24);line([[670,545],[670,1005]],10,WH);rr(290,1010,760,40,8,WH,10);floor(1160,C);an(262,1190,.98,t,{kind:'cat',look:.6})}],
[j2,k0,t=>{fill(Y);T('どちらかが必要',540,436,132);for(const z of[0,1]){const s=pop(t,j2+z*.18);by(z?795:285,803,s,z?.03:-.03,()=>{rr(-215,-270,430,540,40,WH,14);clip(()=>q.roundRect(-208,-263,416,526,34),()=>{if(z){an(-85,120,.42,t,{kind:'cat',look:.4});an(95,120,.42,t,{kind:'cat',seed:2,look:-.4})}else{an(-20,120,.55,t,{kind:'cat',mood:'happy'});by(20+14*Math.sin(t*4),-180,.45,-.1,()=>petHand(0,0,0))}});T(z?'ネコ':'人',0,195,120,K,null)})}stamp(540,1125,P(t,j2+.6,j2+.75),'決まり',105,-.05)}],
[k0,k1,t=>{const x=k0+2.05;rays(t>x?S:C,t>x?'#c42b21':C2,t);T('わざと破ると罰金',540,445,118);const v=eio(P(t,k0+.3,x)),r=t>x;if(!r)T(Math.floor(v*19999).toLocaleString(),540,660,230,K),T('フラン',540,835,105,K);else by(540,715,mix(1.3,1,eo(P(t,x,x+.2))),-.03,()=>{T('最高',0,-130,110,WH,K);T('2万フラン',0,50,205,Y,K,.13)});for(let z=0;z<15;z++){const s=P(t,k0+.3+z*.11,k0+.5+z*.11);if(s>0){const col=z%5,row=Math.floor(z/5);coin(180+col*180,1085-row*58-500*(1-s*s),66,'Fr')}}}],
[k1,l,t=>{dots(Y2,Y,t);T('日本円で',540,440,125);by(540,630,mix(1.1,1,eo(P(t,k1+.45,k1+.65)))*(1+.012*Math.sin(t*6)),0,()=>T('数百万円',0,0,235,S));for(let z=0;z<9;z++)for(let y=0;y<[3,5,6,2,0,2,5,6,4][z];y++){const s=P(t,k1+.1+y*.09+z*.03,k1+.35+y*.09+z*.03);if(s>0)rr(38+z*112,1130-y*48-400*(1-s*s),110,46,22,y%2?Y:'#edb62c',8)}an(540,1180,.98,t,{mood:'oh'})}],
[l,l1,(t,k)=>{fill(C);T('さびしさまで',540,460,160);by(540,860,1+.03*Math.sin(t*5),0,()=>{heart(0,20,4.6,S)});by(0,0,1,0,()=>an(540,1075,.98,t,{mood:'sad',tear:t<l+1.7,air:1}))}],
[l1,m,t=>{rays(Y,'#fbd35c',t);T('法律が守る',540,455,180);by(540,1180,1,0,()=>{rr(-430,-215,860,215,26,S,16);rr(-395,-180,825,145,10,WH,10);for(let z=1;z<5;z++)line([[-380,-180+z*29],[420,-180+z*29]],4,C2);rr(-430,-215,860,50,20,S,14);rr(-250,-150,390,104,14,Y,10);T('法律',-55,-96,88,K,null)});const u=pop(t,l1+.05,.4);an(345,975+hop(t,5,12)*u,.85,t,{look:.4,mood:'happy'});an(735,975+hop(t+.3,5,12)*u,.85,t,{coat:1,seed:1,look:-.4,mood:'happy'})}],
[m,DUR+.1,t=>{const u=t-m,z=1+.022*u;fill(NIGHT);const r=g.createRadialGradient(540,800,60,540,800,900);r.addColorStop(0,'#e0a63a');r.addColorStop(.55,'#8d6428');r.addColorStop(1,'rgba(51,41,31,0)');q.fillStyle=r;q.fillRect(-90,-90,W+180,H+180);for(let i=0;i<26;i++){const y=(h1(i)*1500-t*(18+20*h1(i+.3))+3000)%1500;el(h1(i+.6)*W+20*Math.sin(t+i),y+200,5,5,'rgba(255,240,190,.5)')}
 zoom(z,540,1000,()=>{floor(1160,'#5f4526',0);hay(1185,50,0,W,200);an(540,1200,1.85,t,{rot:.09*eio(P(t,m+1,m+1.6))-.09*eio(P(t,mE+.1,mE+.6))})})
 }]];
SC.forEach((s,i)=>{if(i&&s[0]!=SC[i-1][1])console.error('すき間 '+i)});
const SH=[0,a1+1.05,c1+1.4,c2+1.3,d+.8,e2+.6,n+.8,k0+2.05,k1+.55];
await run({scenes:[[0,DUR+.1,()=>fill(C)]],
 hud:t=>{ // 黒い縁かげより上に描いて、明るさを保つ
 const s=SC.find(s=>t>=s[0]&&t<s[1])??SC.at(-1),fr=Math.round(t*30);let k=0;for(const x of SH)if(t>=x&&t<x+.3)k=1-(t-x)/.3;const J=k*k*12;g.save();g.translate((h1(fr)-.5)*J,(h1(fr+.5)-.5)*J);s[2](t,P(t,s[0],s[1]));g.restore();small('※イメージ',1)}});
