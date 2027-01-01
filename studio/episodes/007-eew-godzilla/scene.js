import {W,H,g,P,mix,eo,eio,h1,F,at,DUR,run} from '/engine/lib.js';
// 五線譜の世界。濃紺=夜の楽譜、生成り=紙の楽譜。音符が登場人物。赤と黄は強調だけ
const N='#101c3a',N2='#1b2c56',N3='#2c4274',C='#f0e4c8',C2='#d9c9a2',WH='#fffaf0',Y='#ffcf2e',R='#dc2f1d',PI=Math.PI,S=Math.sin;
const cl=x=>Math.min(1,Math.max(0,x)),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},pop=(t,a,d=.3)=>t<a?0:back((t-a)/d);
const fill=c=>{g.fillStyle=c;g.fillRect(-60,-60,W+120,H+120)};
const path=(p,z=1)=>{g.beginPath();p.forEach(q=>q.length==2?g.lineTo(...q):g.quadraticCurveTo(...q));if(z)g.closePath()};
const poly=(p,f,w=0,s=N,z=1)=>{path(p,z);if(f){g.fillStyle=f;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=s;g.lineJoin=g.lineCap='round';g.stroke()}};
const line=(p,w,c=N)=>poly(p,null,w,c,0);
const box=(x,y,w,h,f,l=0,r=0,s=N)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const disc=(x,y,r,f,l=0,s=N)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const arc=(x,y,r,a,b,w,c)=>{g.beginPath();g.arc(x,y,Math.max(0,r),a,b);g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.stroke()};
const by=(x,y,s,r,f)=>{if(!s)return;g.save();g.translate(x,y);g.rotate(r);Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()};
const fade=(a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=cl(a);f();g.restore()};
const T=(s,x,y,px,c=WH,o=N,w=.15)=>{g.font=F(px);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o){g.strokeStyle=o;g.lineWidth=px*w;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const note=()=>{g.font=F(34);g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=N;g.lineWidth=7;g.strokeText('※イメージ',60,320);g.fillStyle=WH;g.fillText('※イメージ',60,320)};
const plate=(s,x,y,px,f=Y,c=N,k=1,r=0)=>by(x,y,k,r,()=>{g.font=F(px);const w=g.measureText(s).width+px*.8,h=px*1.5;box(-w/2,-h/2,w,h,f,6,h/2);T(s,0,px*.02,px,c,null)});
const stamp=(s,x,y,px,k,r=-.12)=>{if(k<=0)return;by(x,y,mix(1.8,1,eo(cl(k))),r,()=>{g.globalAlpha*=cl(k*3);g.font=F(px);const w=g.measureText(s).width+px*.5,h=px*1.4;box(-w/2,-h/2,w,h,WH,px*.09,10,R);T(s,0,px*.03,px,R,null)})};
// ゆれる五線
const sy=(x,t,a)=>S(x*.006+t*1.1)*a;
const staff=(y,gap,t,a=14,c=C,w=5,k=1)=>{for(let i=0;i<5;i++){g.beginPath();for(let x=-60;x<=mix(-60,W+60,k);x+=30)g.lineTo(x,y+(i-2)*gap+sy(x,t,a));g.lineWidth=w;g.strokeStyle=c;g.stroke()}};
const night=(t,y=780,gap=70,a=16)=>{fill(N);staff(y,gap,t,a,N3,6)};
const paper=(t,y=780,gap=70,a=0)=>{fill(C);staff(y,gap,t,a,C2,6)};
// 音符の人。頭の中心が原点。face: calm wow run scared fang sleep none
function nt(x,y,s,o={}){by(x,y,s,o.r??0,()=>{const c=o.c??Y,e=o.e??N,f=o.face??'calm',t=o.t??0;
 if(o.legs){const a=S(t*13)*34;for(const q of[a,-a]){line([[q<0?-22:22,52],[q*.7,92],[q*1.5-10,128],[q*1.5+20,128]],13,e);line([[q<0?-22:22,52],[q*.7,92],[q*1.5-10,128],[q*1.5+20,128]],7,c)}}
 const st=()=>{if(o.sq){path([[66,-10],[66,-240],[150,-240]],0)}else{path([[72,-12],[72,-250],[92,-190,140,-170],[166,-140,132,-84]],0)}};
 g.lineJoin=g.lineCap='round';if(!o.nostem){st();g.lineWidth=30;g.strokeStyle=e;g.stroke()}
 g.beginPath();o.sq?g.roundRect(-82,-62,164,124,16):g.ellipse(0,0,92,66,-.32,0,7);g.lineWidth=18;g.strokeStyle=e;g.stroke();
 if(!o.nostem){st();g.lineWidth=17;g.strokeStyle=c;g.stroke()}
 g.beginPath();o.sq?g.roundRect(-82,-62,164,124,16):g.ellipse(0,0,92,66,-.32,0,7);g.fillStyle=c;g.fill();
 if(f=='none')return;const k=o.ink??N,bl=(t*.6+x*.01)%2<.07;
 if(f=='sleep'||bl&&(f=='calm'||f=='wow')){for(const a of[-28,28])line([[a-12,-8],[a+12,-8]],6,k)}
 else if(f=='wow'){for(const a of[-28,28]){disc(a,-10,15,WH,5,k);disc(a,-10,6,k)}disc(0,27,10,k)}
 else if(f=='scared'){for(const a of[-28,28]){disc(a,-10,15,WH,5,k);disc(a+S(t*9)*3,-7,5,k)}line([[-24,28],[-12,20],[0,28],[12,20],[24,28]],6,k)}
 else if(f=='fang'){poly([[-50,-26],[-12,-8],[-44,4]],k);poly([[50,-26],[12,-8],[44,4]],k);poly([[-40,16],[40,16],[24,40],[12,22],[0,42],[-12,22],[-24,40]],k)}
 else{for(const a of[-28,28])disc(a,-10,8,k);g.beginPath();g.arc(0,8,18,.3,PI-.3);g.lineWidth=6;g.strokeStyle=k;g.stroke()}
 if(f=='run')line([[-44,-32],[-18,-26]],6,k),line([[44,-32],[18,-26]],6,k)})}
// 角ばった、この話だけの怪獣(岩の体・4本角・長い腕)。足元が原点、高さ約900
function kaiju(x,y,s,c,t,eye=Y){by(x,y,s,0,()=>{const b=S(t*1.6)*8;
 poly([[-250,0],[-230,-210],[-90,-250],[-50,-120],[-60,0]],c);poly([[250,0],[230,-210],[90,-250],[50,-120],[60,0]],c);g.translate(0,b);
 poly([[-230,-190],[-290,-520],[-180,-640],[180,-640],[290,-520],[230,-190],[0,-130]],c);
 for(const q of[-1,1])by(0,0,[q,1],0,()=>{poly([[170,-630],[330,-600],[420,-330],[390,-130],[450,-70],[380,-90],[350,-30],[320,-100],[270,-60],[300,-170],[290,-330],[200,-470]],c);poly([[90,-800],[230,-960],[190,-740]],c);poly([[20,-840],[70,-1000],[100,-800]],c);poly([[200,-640],[300,-730],[310,-590]],c)});
 poly([[-130,-610],[-170,-760],[-100,-850],[100,-850],[170,-760],[130,-610],[60,-570],[-60,-570]],c);
 if(eye){for(const q of[-1,1])poly([[q*110,-770],[q*35,-725],[q*100,-718]],eye);poly([[-80,-650],[-40,-630],[0,-652],[40,-630],[80,-650],[50,-610],[-50,-610]],eye)}})}
// 顔なしの影の人(上半身)。下の中心が原点。kind: uncle neph old kid
function bust(x,y,s,c,kind,ln=C){by(x,y,s,0,()=>{poly([[-170,0],[-170,-130,-90,-170],[0,-200,90,-170],[170,-130,170,0]],c,7,ln);disc(0,-275,92,c,7,ln);
 if(kind=='uncle'){poly([[-98,-270],[-130,-370,-40,-392],[60,-410,104,-330],[112,-290,92,-270],[70,-330,0,-330],[-70,-330,-98,-270]],c,7,ln);poly([[0,-150],[-46,-178],[-46,-122]],R);poly([[0,-150],[46,-178],[46,-122]],R)}
 if(kind=='neph'){arc(0,-275,112,PI,2*PI,16,Y);box(-128,-300,38,72,Y,0,14);box(90,-300,38,72,Y,0,14);line([[-60,-172],[0,-70],[60,-172]],8,ln)}
 if(kind=='old'){disc(0,-385,40,c,7,ln);arc(-36,-268,26,0,7,7,ln);arc(36,-268,26,0,7,7,ln);line([[-10,-268],[10,-268]],7,ln)}
 if(kind=='kid'){poly([[-96,-290],[-90,-385,0,-385],[90,-385,96,-290]],R,7,ln);line([[60,-292],[140,-286]],18,R)}
 if(kind=='aid'){arc(96,-280,26,-1.9,1.6,15,Y);disc(92,-246,13,Y)}})}
// テレビ。中心が原点。中身は音の波だけ(速報画面は作らない)
function tv(x,y,s,t,o={}){by(x,y,s,0,()=>{line([[-90,160],[-130,230]],20,o.l??C);line([[90,160],[130,230]],20,o.l??C);box(-260,-170,520,340,o.l??C,8,34);box(-225,-138,450,276,N2,8,20);
 if(!o.empty){g.beginPath();for(let q=-195;q<=195;q+=6)g.lineTo(q,S(q*.06+t*9)*70*Math.cos(q/195*PI/2)*(.6+.4*S(t*3)));g.lineWidth=12;g.strokeStyle=Y;g.stroke()}})}
const rings=(x,y,t,c,n=3,m=420,a=-PI,b=PI)=>{for(let i=0;i<n;i++){const k=((t*.5+i/n)%1);fade((1-k)*.7,()=>arc(x,y,90+k*m,a,b,9,c))}};
const ear=(x,y,s,c,f)=>by(x,y,s,0,()=>{poly([[-70,250],[-190,80,-190,-80],[-180,-290,20,-300],[210,-300,210,-90],[200,40,110,110],[80,160,60,230],[20,320,-70,250]],f,16,c);line([[-110,-60],[-110,-210,20,-215],[130,-210,125,-90],[115,0,40,50]],15,c)});
const speech=(s,x,y,k,d=1)=>by(x,y,k,0,()=>{g.font=F(76);const w=g.measureText(s).width+80;poly([[d*20,50],[d*70,50],[d*10,112]],WH,0);box(-w/2,-66,w,132,WH,0,60);T(s,0,4,76,N,null)});
const cross=(x,y,r,k,w=54)=>{for(const[c,l]of[[WH,w+24],[R,w]]){const a=cl(k*2),b=cl(k*2-1);if(a>0)line([[x-r,y-r],[x-r+2*r*a,y-r+2*r*a]],l,c);if(b>0)line([[x+r,y-r],[x+r-2*r*b,y-r+2*r*b]],l,c)}};
const cond=(n,s,t,a,f=Y)=>{by(540,425,pop(t,a-.12),0,()=>{disc(-330,0,62,R,6,WH);T(n,-330,3,78,WH,null);g.font=F(84);g.textAlign='left';g.lineWidth=14;g.strokeStyle=N;g.lineJoin='round';g.strokeText(s,-245,3);g.fillStyle=f;g.fillText(s,-245,3)})};
const t_=(id,i)=>at(id,i)-.04;
const [a1,b0,b1,c0,d0,d1,e0,f0,f1,g0,g1,h0,i0,i1,i2,i3,j0,j1,k0,k1,k2,z0,l0,m0]=[['a',1],['b'],['b',1],['c'],['d'],['d',1],['e'],['f'],['f',1],['g'],['g',1],['h'],['i'],['i',1],['i2'],['i2',1],['j'],['j',1],['k'],['k',1],['k',2],['k2'],['l'],['m']].map(q=>t_(...q)),mE=at('m','end')+.12;
const pos=[...Array(24)].map((_,i)=>[150+(i%6)*156,550+Math.floor(i/6)*190]);
await run({scenes:[
 // 1 大見出し
 [0,a1,t=>{night(t,1010,62,20);rings(540,1040,t,Y,3,520);tv(540,1020,.8,t);
  [[130,1060],[950,1075]].forEach(([x,y],i)=>nt(x,y+S(t*3+i*2)*16,.72,{t:t+i,c:i?C:Y,r:S(t*2+i)*.1}));
  const z=1+t*.008;by(540,590,z,0,()=>{T('緊急地震速報の',0,-215,116,WH);T('あの音を',0,-50,226,Y);T('作った人',0,175,226,Y)})}],
 // 2 作曲家の影と、おい
 [a1,b0,t=>{const q=t-a1;fill(C);staff(560,70,t,10,C2,6);fade(.95,()=>kaiju(360,1130,.86+q*.012,N3,t,C));bust(330,1130,1.0,N,'uncle');plate('作曲家',330,1075,62,WH);
  const k=pop(t,a1+1.45,.35);by(790,1130,k,0,()=>bust(0,0,.92,N,'neph'));plate('おい',790,1075,62,Y,N,k);note()}],
 // 3 ウワサ話
 [b0,b1,t=>{night(t,900,80);[[230,960,C,'ゴジラ?',250,600,.1],[560,1060,Y,'らしいよ',560,790,.45],[850,940,C,'ほんと?',800,560,.8]].forEach(([x,y,c,s,u,v,d],i)=>{nt(x,y+Math.abs(S(t*6+i))*-18,1.05,{c,t:t+i,face:i==1?'calm':'wow',r:S(t*5+i)*.07});speech(s,u,v,pop(t,b0+d),i==2?1:-1)})}],
 // 4 ウワサの式
 [b1,c0,t=>{const q=t-b1;fill(C);staff(760,90,t,0,C2,6);T('ウワサ',540,400,120,R,WH);nt(215,850,1.35,{t,c:Y});T('あの音',230,1040,92,N,null);
  by(505,800,pop(t,b1+.25),0,()=>{line([[-60,-28],[60,-28]],26);line([[-60,28],[60,28]],26)});by(800,970,pop(t,b1+.5,.4),0,()=>kaiju(0,0,.5,N,t,Y));fade(P(t,b1+.6,b1+.8),()=>T('ゴジラの曲',795,1040,92,N,null));note()}],
 // 5 違います
 [c0,d0,t=>{const q=t-c0,k=eo(P(q,.75,1.15));night(t,800,90,8);by(mix(300,210,k),mix(860,820,k),1.45,-.1*k,()=>nt(0,0,1,{t,face:k>.3?'wow':'calm'}));by(mix(760,840,k),1090,1,.14*k,()=>kaiju(0,0,.62,'#4a629c',t,N));
  cross(540,770,mix(210,235,S(q*3)*.5+.5),P(q,.7,1.05),64)}],
 // 6 2007年の依頼
 [d0,d1,t=>{const q=t-d0;fill(C);T('2007年',540,455,200,N,null);staff(880,66,t,8,C2,6);tv(260,900,.72,t,{l:N});T('放送局',260,1130,70,N,null);bust(830,1075,.82,N,'neph');T('先生',830,1130,70,N,null);
  const k=eio(P(q,.7,1.9));by(mix(300,690,k),860-S(k*PI)*170,pop(t,d0+.5),mix(-.3,.1,k),()=>{box(-115,-75,230,150,WH,8,8);line([[-112,-70],[0,18],[112,-70]],8);disc(0,18,24,R)});by(700,660,pop(t,d0+2),0,()=>plate('音を作って',0,0,66,Y));note()}],
 // 7 五線が渦になって耳へ
 [d1,e0,t=>{const q=t-d1,k=eo(P(q,0,1.3));fill(N);ear(600,830,1.2,C,N2);
  for(let i=0;i<5;i++){g.beginPath();for(let j=0;j<=160*k;j++){const u=j/160;let x,y;if(u<.45){x=mix(-60,495,u/.45);y=mix(950,850,u/.45)+(i-2)*mix(44,17,u/.45)+S(x*.012+t*3)*18*(1-u/.45)}else{const v=(u-.45)/.55,a=PI-v*4.2*PI,r=mix(115,10,v)+(i-2)*mix(17,2,v)*(-1);x=610+Math.cos(a)*r;y=850+S(a)*r}g.lineTo(x,y)}g.lineWidth=5;g.strokeStyle=i%2?C:Y;g.stroke()}
  for(let i=0;i<3;i++){const u=(q*.42+i/3)%1;fade(k*(1-u)*3,()=>nt(mix(-40,440,u),mix(940,850,u)+S(t*4+i)*20,mix(.62,.3,u),{t:t+i,c:i%2?C:Y}))}T('耳と音の専門家',540,385,112,Y)}],
 // 8 家系図
 [e0,f0,t=>{const q=t-e0;fill(C);
  const a=eo(P(q,.3,.7)),b=eo(P(q,.7,1.1));line([[330,520],[mix(330,750,a),520]],14);if(b)line([[750,520],[750,mix(520,800,b)]],14);
  by(300,760,pop(t,e0+.95),0,()=>{bust(0,0,1.08,N,'uncle')});by(750,1120,pop(t,e0-.25),0,()=>bust(0,0,.95,N,'neph'));disc(750,520,52,N);T('親',750,523,62,C,null);
  fade(P(q,.95,1.2),()=>{T('おじ 作曲家',310,820,74,R,WH);T('伊福部昭さん',310,905,62,N,null)});T('おい 先生',750,1160,74,R,WH);by(480,1060,pop(t,e0+1.5),0,()=>nt(0,0,.7,{t}));note()}],
 // 9 ゴジラの曲も候補に
 [f0,f1,t=>{const q=t-f0,u=eo(P(q,.35,1.1));night(t,560,60);g.save();g.beginPath();g.rect(-60,0,W+120,830);g.clip();kaiju(540,mix(1560,1180,u),.85,'#4a629c',t,Y);g.restore();
  by(540,980,1,-.02,()=>{box(-400,-150,800,330,C,10,10);for(let i=0;i<5;i++)line([[-360,-20+i*38],[360,-20+i*38]],4,C2);T('候補 ゴジラの曲',0,-82,84,N,null);for(let i=0;i<5;i++)nt(-280+i*145,60+(i%2)*38,.42,{c:N,face:'none',e:C,r:S(t*3+i)*.08})});by(900,790,pop(t,f0+1),.1,()=>T('?',0,0,230,Y));note()}],
 // 10 有名すぎる・こわすぎる
 [f1,g0,t=>{const q=t-f1;fill(R);for(let i=0;i<16;i++){const a=i/16*2*PI+t*.1;g.fillStyle='#b92214';g.beginPath();g.moveTo(540,760);g.arc(540,760,1700,a,a+PI/16);g.fill()}kaiju(540,1230,.98+q*.02,N,t,Y);
  by(330,455,pop(t,f1),-.06,()=>plate('有名すぎる',0,0,92,WH));by(770,1010,pop(t,f1+1),.05,()=>plate('こわすぎる',0,0,92,Y));for(let i=0;i<2;i++)nt(130+i*170,1120+i*40,.62,{t:t+i,face:'scared',c:C,r:S(t*16+i)*.04});note()}],
 // 11 別の曲を棚から
 [g0,g1,t=>{const q=t-g0,k=eio(P(q,.35,1.1));fill(N);for(let r=0;r<3;r++){const y=640+r*270;for(let i=0;i<14;i++){const w=64,hh=170+h1(i+r*20)*60,x=40+i*74;if(r==1&&(i==6||i==7))continue;box(x,y-hh,w,hh,[N3,N2,'#8a7c5c',N3][Math.floor(h1(i*3+r)*4)],4,4,'#0a1228')}box(-60,y,W+120,22,C2)}
  by(540,mix(790,740,k),[mix(.22,1,k),mix(.4,1,k)],mix(0,-.03,k)+S(t*1.5)*.006,()=>{box(-400,-330,800,620,C,12,12,Y);T('おじさんの 別の曲',0,-235,72,R,null);T('シンフォニア',0,-110,118,N,null);T('タプカーラ',0,30,136,N,null);for(let i=0;i<5;i++)line([[-340,130+i*28],[340,130+i*28]],4,C2);[0,1,2,3].forEach(i=>nt(-230+i*150,180+(i%2)*26,.36,{c:N,e:C,face:'none'}))})}],
 // 12 重なった音符がほどける
 [g1,h0,t=>{const q=t-g1;fill(C);staff(800,112,t,0,C2,7);const sh=q<1.1;T(sh?'重なった音':'ほどいて、1つずつ',540,385,sh?130:104,R,WH);
  for(let i=0;i<5;i++){const k=eio(P(q,1.1+i*.36,1.55+i*.36)),on=k>0&&k<1,x=mix(540,165+i*182,k),y=1040-i*112,x0=sh?S(t*14+i)*2:0;if(!on&&k==0&&i>=0)nt(x+x0,y,.72,{t:t+i*.3,c:Y,nostem:1,face:'sleep'});else{if(on)disc(x,y,110*(1-Math.abs(k-.5)),'rgba(255,207,46,.45)');nt(x,y-S(k*PI)*50-(k==1?Math.abs(S(t*4+i))*6:0),.78,{t:t+i*.3,c:Y,nostem:y<700,face:'calm'})}}}],
 // 13 条件の紙
 [h0,i0,t=>{const q=t-h0,k=eo(P(q,0,.5));night(t,800,90);by(560,420,1,.02,()=>{box(-360,0,720,mix(60,760,k),C,10,10);g.save();g.beginPath();g.rect(-360,0,720,mix(60,760,k));g.clip();T('条件',0,100,140,R,null);for(let i=0;i<4;i++){const y=250+i*125;box(-290,y-42,84,84,WH,8,10);T(i+1,-248,y+3,62,N,null);line([[-160,y+34],[280,y+34]],6,C2);by(50,y-4,pop(t,h0+.45+i*.17),0,()=>T('?',0,0,110,N,null))}g.restore()});nt(905,1110,.95,{t,face:'wow',r:S(t*4)*.08})}],
 // 14 走る音符
 [i0,i1,t=>{const q=t-i0;fill(Y);for(let i=0;i<18;i++){const y=500+h1(i)*640,x=((h1(i+.5)*1500-q*2400)%1500+1500)%1500-260;line([[x,y],[x+190+h1(i+.2)*180,y]],9,WH)}for(let i=0;i<5;i++)line([[-60,1010+i*34],[1140,1010+i*34]],6,N);
  nt(mix(380,620,eo(P(q,0,1.7))),880-Math.abs(S(t*13))*34,1.75,{t,legs:1,face:'run',c:WH,r:.16});cond(1,'動きたくなる',t,i0,WH)}],
 // 15 こわい顔をはずす
 [i1,i2,t=>{const q=t-i1,k=eio(P(q,.45,.95));fill(k>.5?C:N2);staff(800,90,t,8,k>.5?C2:N3,6);nt(500,960,1.8,{t,c:Y,face:k>.25?'calm':'none'});by(mix(500,1010,k),mix(960,1060,k),1.8*mix(1,.8,k),k*1.1,()=>nt(0,0,1,{nostem:1,c:R,face:'fang'}));cond(2,'こわがらせない',t,i1)}],
 // 16 騒音の中でも
 [i2,i3,t=>{const q=t-i2;fill('#2a2f3f');const fr=Math.floor(t*10);for(let i=0;i<46;i++){g.beginPath();const y=480+i*15;for(let x=-40;x<=1120;x+=28)g.lineTo(x,y+(h1(i*97+x*.37+fr)-.5)*74);g.lineWidth=4;g.strokeStyle=i%3?'#59617a':'#7d849a';g.stroke()}
  ['ガヤガヤ','ゴー','ザワザワ','ブーン'].forEach((s,i)=>by([250,860,820,210][i],[590,620,1090,1070][i],1,(i%2?.1:-.1)+S(t*7+i)*.03,()=>T(s,0,0,92,'#aab0c2','#2a2f3f')));const k=pop(t,i2+.25,.35);disc(540,850,250*k,Y,16,WH);rings(540,850,t*1.6,Y,3,330);nt(520,885,1.5*k,{t,c:WH});cond(3,'うるさくても届く',t,i2)}],
 // 17 補聴器の人へ
 [i3,j0,t=>{const q=t-i3;fill(C);staff(780,64,t,18,C2,6);bust(350,1160,1.75,N,'aid');rings(520,680,t,R,3,90,-1,1);for(let i=0;i<3;i++){const u=(q*.5+i/3)%1;fade(Math.min(u*6,(1-u)*5),()=>nt(mix(1100,610,u),700+S(t*3+i*2)*40,mix(.9,.5,u),{t:t+i,c:Y}))}cond(4,'難聴の人にも',t,i3,WH);note()}],
 // 18 下から上へ、はしごの五線
 [j0,j1,t=>{const q=t-j0;fill(N);const k=eo(P(q,0,.4));for(const x of[330,750])line([[x,1190],[x,mix(1190,390,k)]],16,C);for(let i=0;i<6;i++){const y=1120-i*130;if(k>i/7)line([[330,y],[750,y]],10,C)}
  for(let i=0;i<3;i++){const u=q*.9-i*.75;if(u<-.3)continue;const st=Math.max(0,u*3),n=Math.min(5,Math.floor(st)),f=n>=5?0:eio(st-n);const y=1060-(n+f)*130-S(f*PI)*30;if(y<1100)nt([430,540,650][i],y,.66,{t:t+i,c:i==1?C:Y,r:f*.12})}
  const v=eo(P(q,.3,1.2));line([[920,1080],[920,mix(1080,500,v)]],26,R);if(v>.2)poly([[920,mix(1130,500,v)-70],[860,mix(1130,500,v)+20],[980,mix(1130,500,v)+20]],R);T('上',920,350,100,Y);T('下',920,1150,90,C);T('高い',180,440,96,Y);T('低い',180,1100,96,C)}],
 // 19 届く
 [j1,k0,t=>{const q=t-j1;fill(N2);staff(800,80,t,10,N3,6);const k=P(q,.9,1.2);if(k)disc(820,790,mix(0,1500,eo(k)),C);ear(820,780,.95,N,k>0?Y:C2);for(let i=0;i<5;i++){const u=eio(P(q,i*.16,.8+i*.16)),x=mix(-120,760,u),y=mix(1110-i*150,800,u*u);fade((1-u)*6,()=>nt(x,y,mix(.9,.35,u),{t:t+i,c:Y}))}by(345,760,pop(t,j1+1.15),-.05+S(t*3)*.02,()=>T('届いた!',0,0,128,R,WH))}],
 // 20 二十以上の案
 [k0,k1,t=>{const q=t-k0;fill(C);for(let r=0;r<4;r++)for(let i=0;i<5;i++)line([[-60,500+r*190+i*24],[1140,500+r*190+i*24]],3,C2);pos.forEach(([x,y],i)=>nt(x-12,y+12+S(t*5+i)*5,.56*pop(t,k0+i*.032-.1,.22),{t:t+i*.37,c:[Y,WH,R,N][i%4],ink:i%4==3?C:N,e:i%4==3?C2:N,face:['calm','wow','run','sleep'][(i*7)%4],sq:i%5==2}));T('案',540,350,110,N,C)}],
 // 21 聞いてもらう
 [k1,k2,t=>{const q=t-k1;night(t,560,56,24);nt(540,540+S(t*3)*14,1,{t});rings(540,540,t,Y,3,420);[[250,1180,1.02,'old'],[820,1180,.84,'kid']].forEach(([x,y,s,w],i)=>{const k=eo(P(q,i*.15,.4+i*.15));bust(x,mix(1700,y,k)+S(t*4+i*2)*7,s,N2,w)});
  ['聞こえた','これ!'].forEach((s,i)=>speech(s,[250,820][i],[665,760][i],pop(t,k1+.9+i*.35),i?-1:1));note()}],
 // 22 1つだけ残る
 [k2,z0,t=>{const q=t-k2;fill(N);const k=eo(P(q,.7,1.3));if(k){g.fillStyle='rgba(255,207,46,.2)';poly([[470,250],[610,250],[mix(610,900,k),1160],[mix(470,180,k),1160]],'rgba(255,240,190,.2)');g.beginPath();g.ellipse(540,1150,360*k,55*k,0,0,7);g.fillStyle='rgba(255,240,190,.35)';g.fill()}
  pos.forEach(([x,y],i)=>{if(i==14){nt(mix(x,520,k),mix(y+12,985,k)+S(t*3)*8,mix(.56,1.65,k),{t,c:Y,face:k>.6?'calm':'wow'});return}const u=Math.max(0,q-h1(i)*.8);if(u<1.2)fade(1-u,()=>nt(x,y+12+u*u*900,.56,{c:C2,face:'sleep',r:u*(h1(i+.5)-.5)*4}))});by(540,420,pop(t,k2+1.1),0,()=>T('残った1つ',0,0,150,WH))}],
 // 23 テレビとスマホ
 [z0,l0,t=>{const q=t-z0;fill(N);poly([[590,-60],[1140,-60],[1140,1980],[490,1980]],C);line([[595,-60],[485,1980]],12,Y);tv(265,760,.82,t);nt(240,1040,.75,{t,c:Y});T('テレビ',265,520,100,WH);
  const k=pop(t,z0+.5,.35);by(810,790,k,.04,()=>{box(-130,-230,260,460,N,0,38);box(-108,-205,216,410,WH,0,20);for(let i=0;i<5;i++){const h=60+Math.abs(S(t*5+i*1.3))*130;box(-84+i*36,-h/2,22,h,R,0,6)}});nt(790,1110,.62*k,{t:t+1,c:R,sq:1});by(810,500,k,0,()=>T('スマホ',0,0,100,N,null));by(520,985,pop(t,z0+1.9,.35),-.08,()=>stamp('別の音',0,0,112,1,0));note()}],
 // 24 怪獣の影が、ただの音符の影になる
 [l0,m0,t=>{const q=t-l0,k=eio(P(q,1.7,2.5));fill(C2);poly([[540,1130],[-60,250],[1140,250]],C);disc(540,720,520,C);fade(1-k,()=>kaiju(540,1090,.82*mix(1,.7,k),N,t,0));fade(k,()=>nt(510,900,1.7*mix(.7,1,k),{c:N,e:N,face:'none'}));box(-60,1090,W+120,900,N2);nt(530,1080,.72,{t,c:Y,face:k>.5?'calm':'scared',r:S(t*3)*.06});fade(k,()=>T('こわい音じゃない',540,390,108,R,WH));note()}],
 // 25 音符が手を引く
 [m0,DUR+.1,t=>{const q=t-m0,e=P(t,mE,mE+.35),sp=q*260;fill(N);const gl=g.createRadialGradient(1000,820,40,1000,820,900);gl.addColorStop(0,'rgba(255,225,130,.75)');gl.addColorStop(1,'rgba(255,225,130,0)');fill(gl);for(let i=0;i<5;i++)line([[-60,1085+i*30],[1140,1085+i*30]],6,C);for(let i=0;i<5;i++){const x=((i*280-sp)%1400+1400)%1400-120;line([[x,1085],[x,1205]],6,C)}
  g.save();g.translate(540,1085);g.scale(.85,.85);g.translate(-540,-1085);const u=eo(P(q,0,1.2)),x=mix(120,400,u),a=S(t*8)*62,y=1080-Math.abs(S(t*8))*12;for(const d of[a,-a])line([[x,y-190],[x+d*.5+12,y-95],[x+d,y-8]],46,C);line([[x,y-210],[x+12,y-370]],96,C);disc(x+22,y-480,64,C);line([[x+8,y-360],[x-55,y-270],[x-20-a*.4,y-215]],32,C);const nx=x+330,ny=880-Math.abs(S(t*9))*26;line([[x+20,y-365],[x+130,y-300],[nx-85,ny+10]],32,C);nt(nx,ny,1.15,{t:t*.75,legs:1,c:Y,face:'run',r:.1});g.restore();
  fade(1-e,()=>T('動かす音',540,465,170,Y));fade(e,()=>{T('聞こえたら、',540,400,112,WH);T('身を守る。',540,530,135,Y)});note()}]
]});
