import {W,H,g,P,mix,eo,eio,h1,F,at,DUR,run,paperTex} from '/engine/lib.js';
// 夕焼けの切り絵。紙を重ねた影と、ラッパ型スピーカーの顔で通す
const K='#1d1426',N='#33204a',C='#f6e9cc',C2='#dcc597',R='#d8352a',Y='#ffcf3f',OR='#ee8136',PI=Math.PI;
const DUSK=['#3a2354','#5e2c62','#93395f','#c94c4b','#e96f38','#f59a3f','#fcc25a'],DIM=['#241a3a','#2f2247','#3d2a53','#4d325a','#61395c','#77435b','#8d5058'],GOLD=['#7a3563','#b0455a','#dd6040','#ef8537','#f8a944','#fdc75c','#ffe08a'];
const cl=x=>Math.min(1,Math.max(0,x)),back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2},pop=(u,a,d=.3)=>u<a?0:back((u-a)/d);
const fill=c=>{g.fillStyle=c;g.fillRect(-80,-80,W+160,H+160)};
const path=(p,c=1)=>{g.beginPath();p.forEach(q=>q.length==2?g.lineTo(...q):g.quadraticCurveTo(...q));if(c)g.closePath()};
const S=(f,d=12)=>{g.save();g.shadowColor='rgba(18,6,28,.5)';g.shadowBlur=d*1.2;g.shadowOffsetX=d*.5;g.shadowOffsetY=d;f();g.restore()};
const poly=(p,f)=>{path(p);g.fillStyle=f;g.fill()},cut=(p,f,d)=>S(()=>poly(p,f),d);
const line=(p,w,c=K)=>{path(p,0);g.lineWidth=w;g.strokeStyle=c;g.lineJoin=g.lineCap='round';g.stroke()};
const box=(x,y,w,h,f,r=0)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()},cbox=(...a)=>S(()=>box(...a));
const disc=(x,y,r,f)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fillStyle=f;g.fill()},cdisc=(...a)=>S(()=>disc(...a));
const ell=(x,y,a,b,f)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fillStyle=f;g.fill()};
const arc=(x,y,r,a,b,w,c=K)=>{g.beginPath();g.arc(x,y,Math.max(0,r),a,b);g.lineWidth=w;g.strokeStyle=c;g.lineCap='round';g.stroke()};
const by=(x,y,s,r,f)=>{if(!s)return;g.save();g.translate(x,y);g.rotate(r);Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()};
const T=(s,x,y,px,c=C,o=K,w=.15)=>{g.font=F(px);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o){g.strokeStyle=o;g.lineWidth=px*w;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const plate=(s,x,y,px,o={})=>by(x,y,o.s??1,o.r??0,()=>{g.font=F(px);const w=g.measureText(s).width+px*.8,h=px*1.5;cbox(-w/2,-h/2,w,h,o.f??Y,px*.08);T(s,0,px*.03,px,o.c??K,null)});
const memo=()=>{g.font=F(38);g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=K;g.lineWidth=7;g.strokeText('※イメージ',60,320);g.fillStyle=C;g.fillText('※イメージ',60,320)};
const grain=()=>{g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.16;g.drawImage(paperTex,0,0,W,H);g.restore()};
// 空: 波形の紙を7枚重ねる
const sky=(t,c=DUSK,o={})=>{fill(c[0]);const y0=o.y??130,d=o.d??165;for(let i=1;i<7;i++){if(i==(o.si??4)&&o.sun)cdisc(o.sun[0],o.sun[1],o.sun[2]??150,o.sc??'#ffdf7a');const p=[[-90,2000]];for(let x=-90;x<=1170;x+=70)p.push([x,y0+i*d+Math.sin(x*.0058+i*1.9+t*.22)*30+Math.sin(x*.013+i)*12]);p.push([1170,2000]);cut(p,c[i],-7)}};
const town=(y,s,c,sd,ox=0,lit=0)=>{let x=-260+ox;for(let i=0;x<1180;i++){const a=h1(i+sd),b=h1(i*3.1+sd),w=(170+a*120)*s,h=(120+b*130)*s,e=16*s;
 cut(a<.68?[[x-e,y-h],[x+w*.5,y-h-(70+b*40)*s],[x+w+e,y-h],[x+w,y-h],[x+w,2000],[x,2000],[x,y-h]]:[[x,y-h-30*s],[x+w,y-h-30*s],[x+w,2000],[x,2000]],c,-5);
 if(lit)for(let j=0;j<2;j++)if(h1(i*5+j+sd)>.4){box(x+w*(.2+j*.36),y-h+34*s,w*.22,44*s,'#ffcf5a');box(x+w*(.31+j*.36)-2,y-h+34*s,4,44*s,c)}x+=w+(b>.6?26:4)*s}};
const upole=(x,y,h,c=K)=>{box(x-9,y-h,18,h+900,c);for(const[a,w]of[[30,150],[90,110]]){box(x-w/2,y-h+a,w,12,c);for(const q of[-.42,-.2,.2,.42])box(x+w*q-4,y-h+a-16,8,18,c)}box(x+10,y-h+130,38,62,c,8)};
const wire=(a,b,c=K)=>{for(const[q,s]of[[24,70],[30,95],[86,80]])line([[a[0],a[1]+q],[(a[0]+b[0])/2,(a[1]+b[1])/2+q+s,b[0],b[1]+q]],4,c)};
// ラッパ型スピーカー。口の中心は右へ65
function spk(x,y,s,t,o={}){by(x,y,[s*(o.flip?-1:1),s],o.r??0,()=>{const m=o.m??'ok',a=o.c??C,b=o.c2??C2;
 cbox(-262,-58,110,116,o.c3??'#8b6a5a',14);cut([[-165,-40],[-50,-50,40,-196],[40,196],[-50,50,-165,40]],b);line([[-150,-12],[-60,-20,20,-95]],8,'rgba(255,255,255,.35)');
 S(()=>ell(56,0,146,200,a),8);ell(64,0,114,164,o.in??'#e8b765');if(o.plain){ell(70,0,70,104,'#b98443');ell(74,0,26,38,K);return}
 const X=68,bl=(t*.45%1)<.05;
 if(m=='happy'||m=='sing'){for(const q of[-42,42]){arc(X+q,-34,21,PI*1.08,PI*1.92,12);ell(X+q*1.4,16,17,12,'#e4603a')}const o2=m=='sing'?38+16*Math.sin(t*7):46;path([[X-42,24],[X,10,X+42,24],[X+36,24+o2*1.5,X,24+o2*1.5],[X-36,24+o2*1.5,X-42,24]]);g.fillStyle=K;g.fill();g.save();g.clip();ell(X,34+o2*1.3,30,24,R);g.restore()}
 if(m=='ok'){for(const q of[-40,40])bl?line([[X+q-15,-30],[X+q+15,-30]],9):(ell(X+q,-30,14,20,K),disc(X+q+5,-37,5,C));ell(X,46,20+5*Math.sin(t*9),24+9*Math.sin(t*9),K)}
 if(m=='off'){for(const q of[-40,40])line([[X+q-18,-28],[X+q,-16,X+q+18,-28]],9);line([[X-20,50],[X+20,50]],9)}
 if(m=='bad'){for(const q of[-40,40]){line([[X+q-17,-50],[X+q+17,-14]],11);line([[X+q+17,-50],[X+q-17,-14]],11)}line([[X-42,58],[X-20,38],[X,58],[X+20,38],[X+42,58]],9);
  line([[10,-182],[-4,-128],[34,-110],[16,-60]],9);by(140,96,1,.7,()=>{box(-58,-19,116,38,'#f3c9a0',16);for(const q of[-10,0,10])disc(q,0,4,'#b4734a')})}
})}
const mast=(x,y,w=34,c='#6d5563')=>{cbox(x-w/2,y,w,2000-y,c);box(x-w/2+5,y,w*.2,2000-y,'rgba(255,255,255,.2)');for(let i=0;y+150+i*120<1950;i++)box(x-w*1.05,y+150+i*120,w*2.1,9,c,4)};
const rings=(x,y,t,a=-.6,b=.6,c=Y,r0=150,r1=560)=>{for(let i=0;i<4;i++){const q=(t*.55+i/4)%1;g.save();g.globalAlpha=Math.sin(q*PI);arc(x,y,mix(r0,r1,q),a,b,mix(20,8,q),c);g.restore()}};
const nt=(x,y,s,r,c,two)=>by(x,y,s,r,()=>S(()=>{g.lineJoin='round';const e=(a)=>by(a,40,1,-.35,()=>ell(0,0,31,22,c));if(two){e(-45);e(55);poly([[-25,36],[-25,-75],[84,-96],[84,30],[72,30],[72,-62],[-13,-46],[-13,36]],c)}else{e(0);poly([[20,34],[20,-88],[34,-88],[40,-48,76,-30],[74,-4,62,14],[62,-18,33,-28],[33,34]],c)}},6));
// 時計。m=0時からの分。短針は1分に0.5度、長針は6度
function clock(x,y,r,m,o={}){by(x,y,o.s??1,0,()=>{cdisc(0,0,r,o.rim??K);disc(0,0,r*.91,C);for(let i=0;i<60;i++){const a=i*PI/30,q=i%5?.84:.79;if(r>200||!(i%5))line([[Math.sin(a)*r*q,-Math.cos(a)*r*q],[Math.sin(a)*r*.87,-Math.cos(a)*r*.87]],r*(i%5?.008:.022))}
 for(let i=1;i<13;i++){const a=i*PI/6;T(''+i,Math.sin(a)*r*.66,-Math.cos(a)*r*.66+r*.01,r*.17,K,null)}
 const hd=(a,l,w,c)=>by(0,0,1,a,()=>S(()=>poly([[-w,r*.1],[-w*.7,-r*l],[w*.7,-r*l],[w,r*.1]],c),4));hd(m/60*2*PI,.77,r*.024,K);hd(m/720*2*PI,.47,r*.05,R);disc(0,0,r*.07,K)})}
// 子どもの影。足元が原点、高さ約420
function kid(x,y,s,t,o={}){by(x,y-Math.abs(Math.sin(t*5))*8*s,[s*(o.flip?-1:1),s],0,()=>{const c=o.c??K,w=Math.sin(t*5)*42;for(const q of[w,-w])line([[0,-150],[q*.5,-75],[q,-8],[q+20,-6]],30,c);cut([[-52,-290],[46,-290],[64,-130],[-64,-130]],c,4);line([[22,-265],[50+w*.5,-205],[86+w*.4,-215+w*.3]],24,c);
 if(o.bag)cbox(-118,-292,84,120,o.bag,18);disc(2,-355,62,c);if(o.cap){g.beginPath();g.arc(2,-366,66,PI,0);g.fillStyle=o.cap;g.fill();box(2,-376,104,16,o.cap,8)}else{line([[-50,-380],[-92,-350]],26,c)}})}
const back2=(x,y,s,c,hair,tp=0)=>by(x,y,s,0,()=>{cut([[-165,1000],[-165,250],[-150,120,-50,108],[50,108],[150,120,165,250],[165,1000]],c);by(0,80,1,tp,()=>{box(-34,-20,68,70,'#d99a68');cdisc(0,-80,98,hair);for(const q of[-98,98])ell(q,-70,16,26,'#d99a68')})});
const bub=(x,y,s,f,c=C)=>by(x,y,s,0,()=>{cut([[-60,70],[-150,140],[-5,92]],c);S(()=>ell(0,0,132,108,c),8);poly([[-62,66],[-90,92],[-10,90]],c);f()});
const wave=(x,y,w,a,t,c)=>{const n=46;for(let i=0;i<n;i++){const q=i/(n-1),e=Math.sin(q*PI),h=Math.max(7,a*e*(.35+.65*Math.abs(Math.sin(i*1.7+t*5))));box(x+w*q-5,y-h,10,h*2,c,5)}};
const rays=(t,a,b,x=540,y=760)=>{fill(a);g.fillStyle=b;for(let i=0;i<16;i++){const q=i/16*2*PI+t*.1;g.beginPath();g.moveTo(x,y);g.arc(x,y,1700,q,q+PI/16);g.fill()}};
const L=[
// 1 つかみ
[0,(u,k,t)=>{sky(t,DUSK,{sun:[800,1120,190]});upole(70,1420,560,N);wire([70,860],[1250,700],N);town(1480,1,N,3,0,1);town(1680,1.1,K,9);mast(470,900);spk(590,860,.72,t,{plain:1,flip:1,c:C2,c2:'#b0956c'});spk(470,930,1.12,t,{m:'sing',r:-.06+.02*Math.sin(t*6)});rings(560,925,t+.3,-.55,.45,Y,260,620);
 T('夕方のチャイム',540,375,122,'#fffaf0');T('実はテスト',540,565,184+6*Math.sin(t*4),Y)}],
// 2 帰り道
[at('b'),(u,k,t)=>{sky(t,GOLD,{sun:[540,900,250],si:5,sc:'#fff0b0'});town(1180,.55,'#a8483f',21);upole(930,1180,520,'#6b2c44');upole(150,1180,430,'#6b2c44');wire([150,750],[930,660],'#6b2c44');cut([[-90,1160],[300,1130,1170,1165],[1170,2000],[-90,2000]],'#4a2240',-8);
 const x=mix(-30,110,k);kid(x+640,1190,1.1,t,{bag:R,cap:Y});kid(x+400,1195,1,t+.5,{bag:'#5b3a7a'});kid(x+190,1190,.85,t+.9,{bag:OR});bub(770,520,pop(u,.35),()=>T('帰ろう',0,4,74,K,null));nt(300,500+Math.sin(t*3)*14,1.1*pop(u,.7),-.1,C,1);nt(470,410+Math.sin(t*3+1)*14,.9*pop(u,.95),.15,Y)}],
// 3 もう1つの仕事
[at('b',1),(u,k,t)=>{fill('#7d3358');for(let i=0;i<9;i++)box(-80,i*240,1240,120,'#8b3b5d');const c=(x,r,f,s)=>by(x,740,s,r,()=>{cbox(-215,-310,430,620,C,18);f()});
 c(290,-.05,()=>{kid(0,135,.7,t,{bag:R,cap:OR});T('仕事 1',0,-240,64,R,null);T('帰る合図',0,225,84,K,null)},1);
 const f=cl((u-.45)/.4);c(790,.04,()=>{if(f<.5){box(-190,-285,380,570,R,12);T('?',0,0,300,C,null)}else{T('仕事 2',0,-240,64,R,null);T('?',0,-10,330,R,null);T('本当は…',0,225,84,K,null)}},[Math.max(.02,Math.abs(1-2*f)),1+.1*Math.sin(f*PI)])}],
// 4 街の中のスピーカー
[at('c'),(u,k,t)=>{const z=mix(1,1.65,eio(cl(u/1.7)));g.save();g.translate(540,760);g.scale(z,z);g.translate(-600,-800);sky(t,DUSK,{sun:[260,1010,120],y:60});town(1180,.6,'#6b2c50',31,0,1);upole(180,1240,480,N);upole(980,1260,560,N);wire([180,760],[980,700],N);mast(600,770,22);spk(672,806,.3,t,{plain:1,flip:1,c:C2,c2:'#b0956c'});spk(560,800,.42,t,{m:'ok'});town(1300,.8,N,40,0,1);town(1420,1,K,50);g.restore();
 const q=eo(cl((u-1.1)/.4));if(q)arc(500,765,mix(520,285,q),-PI/2,-PI/2+2*PI*q,20,R);plate('街のスピーカー',540,390,96,{s:pop(u,1.2),r:-.03})}],
// 5 本当の仕事
[at('c',1),(u,k,t)=>{fill('#2b1d47');for(let i=5;i>0;i--)cdisc(250,830,i*210+Math.sin(t*2+i)*12,['','#a83f5c','#843760','#652f5e','#4c2857','#3a224f'][i]);mast(290,860);spk(300,830,1.08,t,{m:'ok',r:-.05});
 bub(790,530,pop(u,.35),()=>{poly([[0,-74],[84,62],[-84,62]],R);T('!',0,14,104,C,null)});bub(900,800,pop(u,.7),()=>{for(const[a,b,r]of[[-36,-14,36],[6,-34,44],[44,-10,34]])disc(a,b,r,N);box(-70,-14,146,38,N,19);for(const q of[-42,0,42])line([[q,42],[q-12,70]],10,OR)});bub(760,1070,pop(u,1.05),()=>{line([[-84,0],[-54,0],[-34,-52],[-6,56],[22,-52],[46,30],[58,0],[86,0]],14,R)});plate('災害のお知らせ',400,340,80,{s:pop(u,1.35),r:-.03})}],
// 6 壊れていたら
[at('d'),(u,k,t)=>{sky(t,DIM);upole(960,1420,640,'#1a1230');town(1480,1,'#1a1230',63);mast(500,760,38,'#4c4358');const d=eo(cl((u-.25)/.35));spk(500,mix(780,850,d),1.25,t,{m:u<.25?'ok':'bad',r:.34*d+.025*Math.sin(t*5),c:'#b9aebb',c2:'#8c8194',c3:'#5a4f63',in:'#9d90a5'});for(let i=0;i<3;i++){const q=(u*.6+i/3)%1;g.globalAlpha=(1-q)*.8;disc(290-q*60+i*26,700-q*230,26+q*46,'#8c8194');g.globalAlpha=1}
 T('?',850,500+Math.sin(t*3)*12,330*Math.max(.01,pop(u,.75)),Y);if(u>1.1)T('シーン…',310,410,110,C)}],
// 7 点検表
[at('e'),(u,k,t)=>{fill('#c9503f');for(let i=-3;i<14;i++)poly([[i*160,-80],[i*160+80,-80],[i*160-420,2000],[i*160-500,2000]],'#d45f46');by(540,740,1,-.015,()=>{cbox(-460,-430,920,840,C,16);box(-460,-430,920,170,K,16);T('毎日の点検表',0,-342,100,Y,null);for(const q of[-300,300])cbox(q-14,-480,28,90,C2,14);
 for(let i=0;i<31;i++){const x=-378+(i%7)*126,y=-185+Math.floor(i/7)*128;box(x-57,y-57,114,114,'#ead9b2',6);T(i+1+'',x,y,46,'#7c6650',null);const s=pop(u,.15+i*.07,.2);if(s)by(x,y,s,h1(i)*6,()=>arc(0,0,43,.2,6.2,11,R))}})}],
// 8 千葉市と港区
[at('f'),(u,k,t)=>{fill('#8a5a35');for(let i=0;i<420;i++)disc(h1(i)*1080,h1(i+.5)*1920,4+h1(i+.2)*7,i%2?'#7a4d2c':'#9b6a41');const n=(y,a,b,r,s,f)=>by(540,y,s,r,()=>{cbox(-430,-175,860,350,C,8);box(-430,-175,860,145,f,8);T(a,0,-98,112,C,null);T(b,0,75,104,K,null);cdisc(0,-178,24,Y)});n(530,'千葉市','通信などの点検',-.025,pop(u,.05),'#5b3a7a');n(930,'港区','試験放送',.02,pop(u,.85),R)}],
// 9 毎日同じ時刻
[at('g'),(u,k,t)=>{fill('#43305f');for(let j=0;j<12;j++)for(let i=0;i<7;i++)poly([[i*180+(j%2)*90-60,j*180],[i*180+(j%2)*90,j*180-44],[i*180+(j%2)*90+60,j*180],[i*180+(j%2)*90,j*180+44]],'#4c386b');[...'月火水木金土'].forEach((d,i)=>{const x=210+(i%3)*330,y=620+Math.floor(i/3)*360;clock(x,y,148,mix(270,300,eio(cl(u/1.1))),{rim:i%2?R:K});plate(d,x-108,y-128,52,{r:-.1})});plate('なぜ 毎日 同じ時刻?',540,365,86,{f:C,s:pop(u,.5)})}],
// 10 虫めがねで故障を見つける
[at('h'),(u,k,t)=>{fill('#ecd9a9');for(let i=0;i<28;i++){box(0,i*72,1080,2,'#d9c28b');box(i*72,0,2,1920,'#d9c28b')}line([[-60,790],[120,790],[240,790]],26,N);spk(560,790,1.35,t,{m:'off'});const q=eio(cl(u/1.25)),x=mix(860,270,q),y=mix(500,790,q)+Math.sin(t*3)*6,r=190;
 by(x+r*.72,y+r*.72,1,PI/4,()=>cbox(0,-32,270,64,R,28));g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();fill('#fff6da');g.translate(x,y);g.scale(1.7,1.7);g.translate(-x,-y);line([[-60,790],[150,790],[215,775]],34,N);line([[322,812],[390,790],[600,790]],34,N);for(const[a,b,s]of[[215,775,1],[322,812,-1]])for(const d of[-10,0,10])line([[a,b+d*.5],[a+s*26,b+d*1.6]],5,OR);
 if((t*6%2)<1.2)poly([[272,740],[250,796],[268,796],[256,842],[294,782],[274,782],[290,740]],R);g.restore();S(()=>arc(x,y,r,0,7,30,K));arc(x,y,r,0,7,8,Y);plate('故障、見つけた',540,400,100,{s:pop(u,1.35),r:-.03})}],
// 11 鳴らない
[at('i'),(u,k,t)=>{sky(t,['#4a2b5c','#6d3763','#94475f','#b65c5a','#cf7656','#dd9160','#e8ae74'],{sun:[230,1010,130]});town(1330,.8,'#5d3156',80);mast(560,690);spk(520,690,.82,t,{m:'off',r:.06});back2(250,1090,1.05,R,K,.12);back2(850,1130,.95,'#5b3a7a','#4a2a22',-.12);T('シーン…',540,390,130,C);T('あれ?',250,850,100*Math.max(.01,pop(u,.7)),Y);T('変だな',850,900,92*Math.max(.01,pop(u,1.15)),Y)}],
// 12 芦屋市
[at('i2'),(u,k,t)=>{fill('#2a4a52');for(let i=0;i<14;i++)box(-80,i*150,1240,70,'#2f535b');plate('兵庫県 芦屋市',540,390,100,{f:C});['おととい','きのう','きょう'].forEach((d,i)=>by(540,600+i*215,pop(u,i*.22),i%2?.01:-.01,()=>{cbox(-450,-92,900,184,i==2?Y:C,10);T(d,-300,0,i==2?76:62,K,null);if(i<2){wave(-120,0,520,62,t+i,OR)}else{line([[-130,0],[mix(-130,400,eo(cl((u-.6)/.6))),0]],14,R);if(u>1.2)T('音なし',140,-45,60,R,null)}}))}],
// 13 連絡
[at('i2',1),(u,k,t)=>{fill('#e2a13d');for(let i=6;i>0;i--)disc(540,800,i*190,i%2?'#eab14d':'#e2a13d');const s=Math.sin(t*26)*5*(u<.7?1:0),l=eo(cl((u-.6)/.35));by(540+s,960,1.15,0,()=>{cut([[-250,180],[-225,40],[-130,-95],[130,-95],[225,40],[250,180]],K);cdisc(0,55,98,C);for(let i=0;i<10;i++){const a=i*.55+.6;disc(Math.cos(a)*68,55+Math.sin(a)*68,13,K)}disc(0,55,32,R);for(const q of[-95,95])box(q-20,-130,40,46,K);
  by(l*40,-150-l*75,1,-.22*l,()=>{cut([[-290,-20],[-270,-95,0,-95],[270,-95,290,-20],[290,50],[170,50],[165,-20],[0,-35,-165,-20],[-170,50],[-290,50]],R)})});
 plate('鳴ってませんよ',540,400,108,{f:C,s:pop(u,.95),r:-.03})}],
// 14 点検係
[at('i2',2),(u,k,t)=>{rays(t,'#f5a23f','#f8b654');const b=Math.sin(t*3)*5;rings(960,760,-t+9,PI*.8,PI*1.2,R,90,330);by(500,760+b,1.12,.04,()=>{cut([[-310,1100],[-290,330],[-250,200,-80,190],[90,190],[260,200,300,330],[310,1100]],'#4b3a86');box(-48,110,96,110,'#d99a68');S(()=>ell(0,0,158,182,'#f0b582'));cut([[-172,10],[-190,-200,0,-215],[190,-200,172,10],[130,-70,60,-95],[-40,-60,-130,-70],[-150,-40,-172,10]],K);ell(168,18,30,46,'#f0b582');
  for(const q of[-62,58])arc(q,10,20,PI*1.1,PI*1.9,10);arc(0,70,36,.3,PI-.3,10);for(const q of[-98,96])ell(q,58,24,15,'#ea8a5c');
  S(()=>{line([[255,300],[330,520]],128,'#5d4aa0');line([[330,520],[250,110]],92,'#5d4aa0')});by(236,34,1,-.3,()=>S(()=>{box(-34,-20,86,96,'#f0b582',30);for(let i=0;i<4;i++)box(-36+i*23,-84+Math.abs(i-1.5)*8,21,90,'#f0b582',10)},6))});
 by(812,1150+b,pop(u,.5),-.33,()=>{cbox(-112,-68,224,136,R,12);box(-112,-56,224,7,Y);box(-112,49,224,7,Y);T('点検係',0,2,68,C,null)});plate('あなたも点検係',540,390,112,{f:K,c:Y,s:pop(u,.2),r:-.03})}],
// 15 時間がバラバラ
[at('j'),(u,k,t)=>{sky(t,GOLD,{y:40});[[190,640,240],[460,820,268],[710,590,300],[930,860,360]].forEach(([x,y,m],i)=>{const s=pop(u,i*.22);mast(x,y+70,24,N);clock(x,y,142,m,{s,rim:[R,K,'#5b3a7a','#a8483f'][i]})});town(1230,.75,'#7c3350',100,0,1);town(1400,1,N,110,0,1);plate('街で ちがう',600,365,100,{f:C,s:pop(u,.9),r:-.03});memo()}],
// 16 冬 16:28
[at('k'),(u,k,t)=>{fill('#33456e');for(let i=5;i>0;i--)disc(540,800,i*230,['','#5d78a3','#526b97','#475e8a','#3d517c','#33456e'][i]);for(let i=0;i<46;i++){const y=(h1(i)*1900+t*(70+h1(i+.4)*90))%1960,x=h1(i+.7)*1080+Math.sin(t+i)*26;disc(x,y,6+h1(i+.2)*10,C)}clock(540,830,340,mix(240,268,eio(cl((u-.2)/1.9))));plate('草加市 冬(11〜2月)',540,365,76,{f:C});plate('4:28',540,1100,120,{s:pop(u,2),f:Y})}],
// 17 5時ではない
[at('k',1),(u,k,t)=>{fill('#1f1730');for(let i=0;i<12;i++)box(-80,i*170,1240,4,'#33264a');const fl=(s,y,z,c)=>by(540,y,z,0,()=>{cbox(-400,-165,800,330,'#3d3054',26);[...s].forEach((d,i)=>{const x=[-270,-130,20,240][i];if(d!=':')cbox(x-105,-135,210,270,K,16);T(d,x,8,230,c,null);if(d!=':')box(x-105,-3,210,6,'#3d3054')})});fl('5:00',560,1,'#8c8194');const q=cl((u-.2)/.3);if(q>0)line([[180,420],[mix(180,900,q),mix(420,700,q)]],34,R);if(q==1)line([[900,420],[mix(900,180,cl((u-.5)/.2)),mix(420,700,cl((u-.5)/.2))]],34,R);fl('4:28',980,pop(u,.75),Y)}],
// 18 夏 17:28
[at('k1'),(u,k,t)=>{rays(t,'#e8663a','#ee7a42',540,820);clock(540,830,340,mix(268,328,eio(cl(u/1.05))),{rim:'#7a2f4c'});plate('草加市 夏(3〜8月)',540,365,80,{f:C});plate('5:28',540,1100,120,{s:pop(u,1)})}],
// 19 1時間の差。横軸 16〜18時、1時間=400px
[at('k1',1),(u,k,t)=>{const X=m=>140+(m-960)/60*400;fill('#5d78a3');cut([[540,-90],[1180,-90],[1180,2000],[540,2000],[500,1500],[570,1000],[510,500]],'#ee8136');cbox(100,905,880,26,K,13);for(const h of[16,17,18]){box(X(h*60)-5,880,10,76,K);T(h-12+'時',X(h*60),1010,66,C)}
 const d=eo(cl(u/.7)),f=Math.sin(t*3)*8;cdisc(X(988),620+f,112,'#dfe9f2');T('冬',X(988),622+f,110,'#33456e',null);line([[X(988),750],[X(988),900]],10,C);by(X(1048),620-f,1,t*.3,()=>S(()=>{for(let i=0;i<12;i++)by(0,0,1,i*PI/6,()=>poly([[-22,-120],[0,-168],[22,-120]],Y));disc(0,0,118,Y)}));T('夏',X(1048),622-f,110,R,null);line([[X(1048),750],[X(1048),900]],10,C);
 const e=mix(X(988),X(1048),d);line([[X(988),825],[e-16,825]],22,R);poly([[e+4,825],[e-44,785],[e-44,865]],R);plate('1時間の差',540,390,130,{s:pop(u,.5),r:-.03});T('4:28',X(988),1110,84,Y);T('5:28',X(1048),1110,84,Y)}],
// 20 曲も違う
[at('k2'),(u,k,t)=>{[['#5b3a7a',Y],['#c94c4b',C],['#e2a13d',K]].forEach(([c,n],i)=>{const y=280+i*310;cut([[-90,i?y:-90],[1170,i?y-50:-90],[1170,2000],[-90,2000]],c,-8);spk(i==1?850:230,y+150,.56,t+i,{m:'sing',flip:i==1,r:i==1?.08:-.08});for(let j=0;j<3;j++){const q=(j+.5)/3,x=i==1?mix(660,130,q):mix(420,950,q);const s=pop(u,i*.12+j*.1)*(.9+.1*Math.sin(t*6+j));if(i==0)nt(x,y+140+Math.sin(t*4+j)*24,s*1.1,.1,n,1);else if(i==1)nt(x,y+140+Math.sin(t*5+j*2)*34,s*1.2,-.1,n);else by(x,y+150+Math.sin(t*3+j)*16,s,t+j,()=>{for(let a=0;a<5;a++)by(0,0,1,a*PI/2.5,()=>poly([[-20,-20],[0,-72],[20,-20],[0,10]],n))})}})}],
// 21 野田市
[at('k2',1),(u,k,t)=>{rays(t,'#2f6a5d','#367566',540,800);const tape=(x,y,r,a,b,f)=>by(x,y,1.12,r,()=>{cbox(-370,-235,740,470,f,30);box(-325,-195,650,300,C,16);box(-325,-195,650,34,R,12);T(a,0,-95,b?100:82,K,null);box(-215,-20,430,104,K,52);for(const q of[-140,140])by(q,32,1,t*2.5,()=>{disc(0,0,40,C);for(let i=0;i<6;i++)by(0,0,1,i*PI/3,()=>box(-6,-40,12,16,K))});poly([[-230,235],[-200,140],[200,140],[230,235]],'rgba(0,0,0,.3)')});
 const q=eio(cl((u-.35)/.6));tape(540-q*1150,800-q*120,-.5*q,'これまでの曲',0,'#6a6070');tape(mix(1700,540,q),800,mix(.5,-.02,q),'市の応援ソング',0,N);for(let i=0;i<34&&u>.9;i++){const v=u-.9,y=h1(i)*500-100+v*(260+h1(i+.3)*300);by(h1(i+.6)*1080,y,1,v*4+i,()=>box(-12,-20,24,40,[Y,R,C,OR][i%4]))}plate('千葉県 野田市',540,390,104,{f:C});}],
// 22 あなたの街は
[at('k3'),(u,k,t)=>{fill('#b5485a');for(let j=0;j<12;j++)for(let i=0;i<7;i++)disc(i*180+(j%2)*90,j*170,26,'#c05766');by(540,740,1,-.02+.008*Math.sin(t*2),()=>{cbox(-430,-400,860,800,C,20);cbox(-170,-450,340,90,Y,8);T('あなたの街',0,-265,128,R,null);for(const y of[-20,260])line([[-370,y+75],[370,y+75]],7,C2);T('時',-25,-10,110,K,null);T('分',335,-10,110,K,null);T('曲',-320,265,110,K,null);const b=(x,y,w,a)=>by(x,y,pop(u,a),0,()=>{box(-w/2,-72,w,144,'#f0d9a0',12);T('?',0,4,120,R,null)});b(-205,-10,220,.5);b(165,-10,200,.75);b(70,255,560,1.1)});by(mix(1000,880,eo(cl(u/.6)))+Math.sin(t*7)*10,1060+Math.sin(t*9)*8,1,.6,()=>{cbox(-24,-330,48,290,Y,6);poly([[-24,-40],[24,-40],[0,20]],C2);poly([[-8,0],[8,0],[0,20]],K);box(-24,-345,48,40,R,8)})}],
// 23 窓辺
[at('l'),(u,k,t)=>{g.save();g.beginPath();g.rect(150,330,780,800);g.clip();sky(t,DUSK,{sun:[620,930,130],y:180,d:120});town(1060,.5,N,130,0,1);mast(740,700,16,K);spk(765,705,.27,t,{m:'sing',flip:1});town(1130,.6,K,140);g.restore();
 g.fillStyle='#4b2a3d';g.beginPath();g.rect(-80,-80,1240,2080);g.rect(930,330,-780,800);g.fill('evenodd');for(const[a,b,w,h]of[[130,310,820,26],[130,1110,820,40],[130,310,26,820],[924,310,26,820],[528,310,24,820],[130,690,820,18]])cbox(a,b,w,h,'#8b5a3a');const s=Math.sin(t*1.6)*26;for(const d of[-1,1])by(540,0,[d,1],0,()=>cut([[-560,270],[-300,270],[-330+s,700,-400+s,1160],[-560,1160]],'#d98a4a'));
 for(let i=0;i<4;i++){const q=(u*.42+i/4)%1;g.globalAlpha=Math.sin(q*PI);nt(mix(680,250,q),mix(700,520,q)+Math.sin(q*9+i)*36,mix(.45,1.35,q),Math.sin(t*3+i)*.15,i%2?C:Y,i%2);g.globalAlpha=1}
 by(700,1115,1.05,0,()=>{const w=Math.sin(t*3)*26;line([[95,-20],[170,10],[150+w,110]],24,K);cut([[-75,0],[-80,-150,0,-190],[110,-150,112,0]],K);by(-10,-205,1,-.1+.06*Math.sin(t*2),()=>{disc(0,0,68,K);poly([[-62,-25],[-58,-104],[-10,-62]],K);poly([[62,-25],[58,-104],[10,-62]],K)})})}],
// 24 元気の合図
[at('m'),(u,k,t)=>{sky(t,GOLD,{sun:[540,800,mix(330,400,k)],si:5,y:170,sc:'#fff0b0'});upole(960,1420,520,'#5d2850');upole(90,1420,470,'#5d2850');wire([90,950],[960,900],'#5d2850');town(1440,.9,'#5d2850',150,0,1);town(1640,1.1,K,160,0,1);mast(540,820);const b=Math.sin(t*6);rings(560,780,t,-.6,.5,R,260,620);rings(480,780,t+.1,PI-.5,PI+.6,R,300,620);spk(490,790-Math.abs(b)*12,mix(1.18,1.3,eo(k)),t,{m:'happy',r:-.05+.035*b});for(const[x,y,i]of[[140,620,0],[950,620,1],[190,1080,2],[920,1060,3]])nt(x,y+Math.sin(t*3+i)*22,1.15*pop(u,.2+i*.15),.12*Math.sin(t*3+i),i%2?C:K,i%2);plate('今日も元気!',540,395,126,{s:pop(u,1),r:-.03})}]];
await run({scenes:L.map(([a,f],i)=>{const e=L[i+1]?.[0]??DUR+.1;return[a,e,(t,k)=>{f(t-a,k,t);grain()}]}),shakes:[at('d')+.25]});
