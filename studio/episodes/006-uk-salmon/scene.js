import {W,H,g,P,mix,eo,eio,h1,F,at,DUR,run} from '/engine/lib.js';
// クイズ番組の見た目。A=赤、B=青で全編そろえる。ほかは黒・紙色・黄
const K='#17130f',R='#dc2f1d',R2='#b92214',B='#1f5cb8',B2='#174890',Y='#ffcf2e',C='#f3e8cf',C2='#dcc9a0',WH='#fffaf0',TAN='#cfae6c',TAN2='#a98748',SV='#b9c1c3',SV2='#7f8a8e',N='#1b2230',PI=Math.PI;
const cl=x=>Math.min(1,Math.max(0,x)),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},pop=(t,a,d=.3)=>t<a?0:back((t-a)/d);
const fill=c=>{g.fillStyle=c;g.fillRect(-60,-60,W+120,H+120)};
const path=(p,close=1)=>{g.beginPath();p.forEach(q=>q.length==2?g.lineTo(q[0],q[1]):g.quadraticCurveTo(...q));if(close)g.closePath()};
const poly=(p,f,w=0,s=K,c=1)=>{path(p,c);if(f){g.fillStyle=f;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=s;g.lineJoin=g.lineCap='round';g.stroke()}};
const line=(p,w,c=K)=>poly(p,null,w,c,0);
const box=(x,y,w,h,f,l=0,r=0,s=K)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const disc=(x,y,r,f,l=0,s=K)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const by=(x,y,s,r,f)=>{if(!s)return;g.save();g.translate(x,y);g.rotate(r);Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()};
const T=(s,x,y,px,c=WH,o=K,w=.15)=>{g.font=F(px);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o){g.strokeStyle=o;g.lineWidth=px*w;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const burst=(t,a,b,x=540,y=780,n=14)=>{fill(a);g.fillStyle=b;for(let i=0;i<n;i++){const q=i/n*2*PI+t*.12;g.beginPath();g.moveTo(x,y);g.arc(x,y,1700,q,q+PI/n);g.fill()}};
const note=(s='※イメージ')=>{g.font=F(34);g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=K;g.lineWidth=7;g.strokeText(s,60,320);g.fillStyle=WH;g.fillText(s,60,320)};
const badge=(q,x,y,r,s=1,rot=0)=>by(x,y,s,rot,()=>{disc(8,14,r,'rgba(0,0,0,.35)');disc(0,0,r,WH,r*.07);disc(0,0,r*.84,q=='A'?R:B,r*.05);T(q,0,r*.03,r*1.25,WH,null)});
const plate=(s,x,y,px,o={})=>by(x,y,o.s??1,o.r??0,()=>{g.font=F(px);const w=g.measureText(s).width+px*.7,h=px*1.45;box(-w/2+10,-h/2+14,w,h,'rgba(0,0,0,.35)',0,px*.14);box(-w/2,-h/2,w,h,o.f??Y,px*.07,px*.14);T(s,0,px*.03,px,o.c??K,null)});
const cross=(x,y,r,k,w=46)=>{for(const[c,l]of[[WH,w+22],[R,w]]){const a=cl(k*2),b=cl(k*2-1);if(a>0)line([[x-r,y-r],[x-r+2*r*a,y-r+2*r*a]],l,c);if(b>0)line([[x+r,y-r],[x+r-2*r*b,y-r+2*r*b]],l,c)}};
const stamp=(s,x,y,px,k,c=R,r=-.12)=>{if(k<=0)return;by(x,y,mix(2.2,1,eo(cl(k))),r,()=>{g.globalAlpha=cl(k*4);g.font=F(px);const w=g.measureText(s).width+px*.5,h=px*1.4;box(-w/2,-h/2,w,h,WH,px*.09,px*.12,c);box(-w/2+px*.1,-h/2+px*.1,w-px*.2,h-px*.2,null,px*.03,px*.07,c);T(s,0,px*.03,px,c,null)})};
// 銀色の大きなサケ。長さ800、頭は左
function salmon(x,y,s,r=0,t=0,o={}){by(x,y,s,r,()=>{const w=Math.sin(t*9)*(o.wig??14);g.lineJoin='round';
 poly([[-90,-118],[-40,-205],[70,-190],[60,-105]],SV2,10);poly([[60,110],[70,185],[150,150],[140,82]],SV2,10);poly([[190,-68],[225,-105],[245,-60]],SV2,8);
 poly([[250,-45],[330,-70+w*.5,405,-150+w],[362,w],[405,150+w],[330,70+w*.5,250,45]],SV2,12);
 path([[-405,-5],[-330,-95,-190,-128],[60,-150,275,-44+w*.3],[290,0,275,44+w*.3],[70,150,-150,138],[-320,110,-372,44],[-345,24],[-405,-5]]);
 const q=g.createLinearGradient(0,-140,0,140);q.addColorStop(0,'#56636a');q.addColorStop(.3,'#a4afb3');q.addColorStop(.58,'#e9edec');q.addColorStop(1,'#fbf8ef');g.fillStyle=q;g.fill();g.lineWidth=13;g.strokeStyle=K;g.stroke();
 for(let i=0;i<22;i++)disc(-170+i*19,-92+Math.abs(i-6)*2.2+h1(i)*38,5+h1(i+.3)*5,'#2f383d');
 for(let i=0;i<4;i++)for(let j=0;j<8-i;j++){g.beginPath();g.arc(-110+j*44+i*20,-14+i*28,15,-1,1);g.lineWidth=4;g.strokeStyle='rgba(90,105,110,.5)';g.stroke()}
 g.beginPath();g.arc(-262,4,104,-.95,.95);g.lineWidth=11;g.strokeStyle=K;g.stroke();line([[-372,44],[-330,34],[-290,46]],9);
 poly([[-130,50],[-50,68,-30,118],[-110,112,-130,50]],SV2,9);disc(-290,-38,27,WH,8);disc(-290+(o.look??-6),-36,13,K)})}
// 怪しい人。足元が原点、高さ約900。hide:0..1でサケがコートに入る
function man(x,y,s,t,o={}){by(x,y,[s*(o.flip?-1:1),s],0,()=>{const b=Math.sin(t*3)*5,st=(o.walk?Math.sin(t*6)*34:0),c=o.dark?'#3a3a40':TAN,c2=o.dark?'#26262b':TAN2;
 for(const[a,q]of[[-62,st],[62,-st]]){line([[a,-150],[a+q,-22]],74);poly([[a+q-44,0],[a+q-50,-34],[a+q+36,-34],[a+q+40,0]],K,8,C)}
 g.translate(0,b);poly([[-120,-655],[120,-655],[186,-610],[232,-130],[-232,-130],[-186,-610]],c,12);line([[60,-250],[72,-134]],7,c2);
 if(o.hide!=null)salmon(mix(-800,-10,o.hide),mix(-520,-420,o.hide),.98,mix(-.1,-.36,o.hide),t,{wig:20});
 poly([[-62,-650],[120,-655],[186,-610],[232,-130],[-52,-130]],c,12);
 for(const q of[-520,-300,-215])disc(-14,q,12,K);box(-52,-405,270,52,c2,9);box(30,-416,62,74,Y,9,8);
 const arm=p=>{line(p,104);line(p,82,c);disc(...p.at(-1),40,K,6,C)};
 if(o.give)arm([[-150,-590],[-250,-470],[-390,-470]]);else arm([[-166,-590],[-250,-440],[-120,-330]]);
 arm([[170,-590],[262,-430],[90,-460]]);
 disc(0,-740,92,K);poly([[-150,-610],[-128,-752],[-10,-625]],c,11);poly([[150,-610],[128,-752],[10,-625]],c,11);
 const e=o.look??Math.sign(Math.sin(t*3.6))*11;for(const a of[-34,34]){g.beginPath();g.ellipse(a,-752,25,17,0,0,7);g.fillStyle=WH;g.fill();disc(a+e,-752,10,K)}
 poly([[-104,-800],[-92,-905],[-40,-925,0,-896],[40,-925,92,-905],[104,-800]],c2,12);box(-105,-838,210,34,K);g.beginPath();g.ellipse(0,-800,188,31,0,0,7);g.fillStyle=c2;g.fill();g.lineWidth=12;g.strokeStyle=K;g.stroke()})}
// 国会(時計塔つき)。下の中央が原点、塔の高さ約800
function parl(x,y,s,t,o={}){by(x,y,s,0,()=>{const c=o.c??TAN,d=o.d??TAN2;box(-520,-300,900,320,c,11);for(let i=0;i<9;i++){const a=-500+i*98;box(a,-255,52,110,K,0,26);box(a,-115,52,110,K,0,26);poly([[a+62,-300],[a+75,-372],[a+88,-300]],d,8)}
 box(-520,-312,900,24,d,8);box(-440,-440,150,140,c,11);for(let i=0;i<3;i++)poly([[-440+i*50,-440],[-415+i*50,-500],[-390+i*50,-440]],d,8);
 box(200,-560,190,580,c,12);for(let i=0;i<3;i++)box(228+i*50,-370,30,340,d);box(182,-740,226,190,d,12);disc(295,-645,82,WH,11);for(let i=0;i<12;i++){const a=i*PI/6;line([[295+Math.cos(a)*62,-645+Math.sin(a)*62],[295+Math.cos(a)*72,-645+Math.sin(a)*72]],6)}
 for(const[l,a,w]of[[44,t*.5-1.2,12],[62,t*3,8]])line([[295,-645],[295+Math.cos(a)*l,-645+Math.sin(a)*l]],w);poly([[182,-740],[408,-740],[340,-830],[250,-830]],K,10);poly([[258,-830],[332,-830],[295,-930]],d,10)})}
// よろいの騎士。足元が原点、高さ約760
function knight(x,y,s,t,o={}){const m=o.stop?0:Math.sin(t*6);by(x,y+(o.stop?0:-Math.abs(m)*10),[s*(o.flip?-1:1),s],0,()=>{for(const[a,q]of[[-56,m*42],[56,-m*42]]){line([[a,-270],[a+q*.4,-150],[a+q,-30]],92);line([[a,-270],[a+q*.4,-150],[a+q,-30]],70,SV);disc(a+q*.4,-150,38,SV2,9);poly([[a+q-50,0],[a+q-44,-44],[a+q+38,-44],[a+q+72,0]],SV2,9)}
 const lean=o.sad?.1:0;g.rotate(lean);poly([[-150,-560],[150,-560],[122,-330],[150,-240],[-150,-240],[-122,-330]],SV,12);line([[0,-550],[0,-335]],7,SV2);box(-126,-350,252,36,R,9);poly([[-150,-240],[150,-240],[166,-190],[0,-215],[-166,-190]],SV2,9);
 for(const a of[-1,1]){const h=o.sad?[a*150+20,-250]:[a*(186+m*a*14),-270],e=[a*196,-410];line([[a*160,-520],e,h],76);line([[a*160,-520],e,h],55,SV);disc(a*158,-528,56,SV2,10);disc(...h,36,K,6,C)}
 g.translate(0,-565);g.rotate(o.sad?.32+.04*Math.sin(t*3):0);poly([[10,-215],[-60,-330,-150,-250],[-190,-190,-150,-130],[-110,-190,-10,-190]],R,11);poly([[-96,0],[-104,-130],[-80,-215,0,-220],[84,-215,108,-130],[92,0]],SV,12);box(-20,-136,142,30,K,0,8);for(let i=0;i<3;i++)disc(44+i*24,-66,8,K);line([[-20,-220],[-20,-8]],8,SV2);
 if(o.sad){const q=t*1.2%1;disc(150,-90+q*120,14*(1-q*.4),'#8fc0ea',6)}})}
// 国旗(はためく)
const FL=(()=>{const c=document.createElement('canvas');c.width=600;c.height=360;const q=c.getContext('2d'),l=(a,b,d,e,w,s)=>{q.strokeStyle=s;q.lineWidth=w;q.beginPath();q.moveTo(a,b);q.lineTo(d,e);q.stroke()};q.fillStyle='#1b3f86';q.fillRect(0,0,600,360);l(0,0,600,360,72,WH);l(600,0,0,360,72,WH);
 for(const[a,b,d,e]of[[0,0,1,.6],[600,360,-1,-.6],[600,0,-1,.6],[0,360,1,-.6]]){const n=Math.hypot(1,.6),u=-e/n*12,v=d/n*12;l(a+u,b+v,300+u,180+v,24,R)}
 l(300,0,300,360,120,WH);l(0,180,600,180,120,WH);l(300,0,300,360,72,R);l(0,180,600,180,72,R);return c})();
function flag(x,y,w,t){const h=w*.6,n=40;for(let i=0;i<n;i++){const a=Math.sin(i*.2-t*4)*w*.03*(i/n);g.drawImage(FL,i*15,0,15,360,x+w*i/n,y+a,w/n+1,h);g.fillStyle=`rgba(0,0,0,${.12+.12*Math.sin(i*.2-t*4+1)})`;g.fillRect(x+w*i/n,y+a,w/n+.5,h)}}
function pole(x,y,h,w,t){line([[x,y],[x,y-h]],26);line([[x,y],[x,y-h]],12,C2);disc(x,y-h-14,22,Y,7);const fy=y-h*.74;flag(x+10,fy,w,t);const s=Math.sin(t*3)*12;poly([[x-6,fy-24],[x+54+s,fy-150],[x+84+s,fy-128],[x+20,fy-10]],K);poly([[x-6,fy-24],[x+100+s,fy-76],[x+104+s,fy-44],[x+20,fy-4]],K);disc(x+8,fy-16,24,K)}
const head=(x,y,s,c=K,tp=0)=>by(x,y,s,tp,()=>{poly([[-130,220],[-130,130,-60,110],[60,110],[130,130,130,220]],c,10,C);disc(0,30,76,c,10,C)});
const bubble=(x,y,w,h,s,f,o={})=>by(x,y,s,o.r??0,()=>{const d=o.d??-1;if(d)poly([[d*w*.1,h/2-14],[d*w*.32,h/2+70],[d*w*.3,h/2-14]],f,11);box(-w/2,-h/2,w,h,f,11,h*.32);if(d)poly([[d*w*.115,h/2-20],[d*w*.28,h/2-20],[d*w*.28,h/2+4],[d*w*.13,h/2+4]],f);if(o.t)T(o.t,0,4,o.px,o.c??K,null)});
const glass=(x,y,r,f)=>{line([[x+r*.72,y+r*.72],[x+r*1.5,y+r*1.5]],r*.32);line([[x+r*.8,y+r*.8],[x+r*1.47,y+r*1.47]],r*.18,R);g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();f();g.restore();disc(x,y,r,null,r*.17);disc(x,y,r,null,r*.07,Y);g.beginPath();g.arc(x,y,r*.78,3.5,4.4);g.lineWidth=r*.06;g.strokeStyle='rgba(255,255,255,.8)';g.stroke()};
const shelf=(ox=0,z=1)=>{const p=[R,B,K,Y,C2,TAN2];for(let j=-2;j<5;j++){const y=430+j*290;let x=-80+ox;for(let i=0;x<1200;i++){const n=h1(i+j*31+70),w=54+n*46,h=190+h1(i*3+j+9)*62;box(x,y+262-h,w,h,p[Math.floor(h1(i*7+j*5+20)*6)],7);box(x+8,y+262-h+34,w-16,14,C);box(x+8,y+212,w-16,10,C);x+=w}box(-60,y+262,1200,28,'#6d4c26',8)}};
const split=t=>{burst(t,R,R2,270,820,12);g.save();path([[590,-60],[1200,-60],[1200,2000],[490,2000]]);g.clip();burst(-t,B,B2,810,820,12);g.restore();line([[590,-60],[490,2000]],20,WH)};
const conf=(t,a)=>{for(let i=0;i<70;i++){const q=t-a-h1(i)*.5;if(q<0)continue;by(h1(i+.2)*1080+Math.sin(q*3+i)*30,150+q*(330+h1(i+.4)*300)-60,1,q*4+i,()=>box(-14,-9,28,18,[Y,WH,K,Y][i%4]))}};
const a1=at('a',1),b=at('b')-.04,b2=at('b2')-.04,th=at('b2','end')+.08,c=at('c')-.04,d=at('d')-.04,e=at('e')-.04,f=at('f')-.04,g0=at('g')-.04,g1=at('g',1)-.04,g2=at('g',2)-.04,h=at('h')-.04,i0=at('i')-.04,j=at('j')-.04,k0=at('k')-.04,k1=at('k',1)-.04,u0=at('k2')-.04,u1=at('k2',1)-.04,u2=at('k2',2)-.04,l0=at('l')-.04,l1=at('l',1)-.04,m0=at('l2')-.04,m1=at('l2',1)-.04,n0=at('m')-.04,n1=at('m','end')+.1;
const uso=at('j','end')-.7;
await run({
 scenes:[
 [0,b,t=>{split(t);const q=Math.max(0,t-a1),p=t<a1?0:Math.floor(q*4)%2+1,z=1+.03*Math.sin(t*5);
  by(262,930,p==1?1.1:1,0,()=>salmon(0,0,.58,-.12+.04*Math.sin(t*4),t));parl(840,1190,.5*(p==2?1.08:1),t);
  badge('A',150,740,96*(p==1?1.15:1));badge('B',930-300,740,96*(p==2?1.15:1));
  plate('変な法律クイズ',540,365,92,{r:-.03});by(540,535,z,-.03,()=>T('本物はどっち?',0,0,142,WH,K,.2))}],
 [b,b2,t=>{burst(t,R,R2,560,800);man(590,1370,1.02,t,{hide:eio(P(t,b+.35,b+1.7))});badge('A',185,500,130,pop(t,b-.12),-.08);note()}],
 [b2,th,t=>{burst(t,B,B2,540,800);parl(560,1210,.93,t);badge('B',185,500,130,pop(t,b2-.12),-.08);plate('死ぬと犯罪?',540,1060,132,{s:pop(t,b2+1.15),r:-.04});note()}],
 [th,c,(t,k)=>{split(t);badge('A',250,480,150);badge('B',830,480,150);salmon(262,990,.58,-.12,t);parl(840,1190,.5,t);disc(540,760,190,K);g.beginPath();g.moveTo(540,760);g.arc(540,760,172,-PI/2,-PI/2+2*PI*(1-k));g.closePath();g.fillStyle=Y;g.fill();disc(540,760,124,WH,10);T('?',540,768,200+12*Math.sin(t*20),K,null)}],
 [c,d,t=>{burst(t*4,R,'#f0a81c',540,760,16);const s=c+1.35;if(t<s){badge('A',540,860,300,mix(.8,1,pop(t,c-.05)),-.05)}else{const q=P(t,s,s+.45);salmon(540,mix(1500,880,back(q)),1.12,mix(.9,-.1,eo(q))+.05*Math.sin(t*6),t);badge('A',170,640,100)}T('正解!',540,470,235*mix(1.5,1,eo(P(t,c-.1,c+.2))),Y,K,.18);conf(t,c)}],
 [d,e,t=>{fill(C);for(let i=0;i<14;i++)box(-60,i*150,1200,70,'rgba(180,140,70,.12)');T('1986年',540,480,mix(330,230,eo(P(t,d-.05,d+.25))),R,WH,.1);
  by(540,860,1,-.05+.02*Math.sin(t*2),()=>{box(-240,-260,530,560,'rgba(0,0,0,.25)',0,20);box(-240,-250,500,520,WH,12,10);for(let i=0;i<7;i++)line([[244-i*1,-235],[244,255]],2,C2);box(-265,-270,490,560,R,13,14);box(-265,-270,70,560,R2,13,14);box(-160,-200,350,420,null,8,10,Y);T('法律',14,-60,150,Y,null);line([[-100,60],[130,60]],8,Y);line([[-60,100],[90,100]],8,Y)});stamp('本物',750,1050,140,(t-d-1.7)/.18);note()}],
 [e,f,t=>{fill('#6d4c26');for(let i=0;i<26;i++)line([[-60,i*80],[1140,i*80+20*h1(i)]],3,'rgba(0,0,0,.25)');by(540,740,mix(1.08,1,eo(P(t,e,e+.4))),0,()=>{box(-480,-355,980,740,'rgba(0,0,0,.4)',0,20);box(-492,-366,984,732,R,12,18);box(-468,-350,936,700,WH,9,10);
   const ls=['怪しい状況で','サケを','扱うこと'],y=[-235,-65,105];ls.forEach((q,i)=>{const a=e+.7+[0,1.05,1.7][i],w=[790,400,530][i],x=i?-440:-395;g.fillStyle=Y;g.fillRect(x+5,y[i]-8,w*eo(P(t,a,a+.5)),72);g.font=F(132);g.textAlign='left';g.textBaseline='middle';g.fillStyle=i==1?R:K;g.fillText(q,i?-435:-396,y[i])});salmon(250,40,.46,-.15,t);line([[-420,235],[420,235]],6,C2);line([[-420,280],[300,280]],6,C2)});note('※日本語にしたイメージ')}],
 [f,g0,t=>{burst(t*.6,'#2a231b','#352c21',540,900);for(let i=0;i<8;i++){const q=(t*.25+h1(i))%1;by(120+i*122,1180-q*560,1,Math.sin(t*2+i)*.3,()=>{g.globalAlpha=.55*Math.sin(q*PI);T('?',0,0,110+60*h1(i+.4),C2,null)})}T('なぜ?',540,560,300*mix(.6,1,pop(t,f-.1)),Y,K,.12);salmon(540,970,1,.1*Math.sin(t*2.4),t,{look:Math.sin(t*2.4)*9,wig:8})}],
 [g0,g1,t=>{fill(N);disc(560,430,74,Y);for(let i=0;i<40;i++)disc(h1(i)*1080,200+h1(i+.5)*420,2+2*h1(i+.2),C2);poly([[-60,760],[200,690,420,745],[700,680,1140,740],[1140,2000],[-60,2000]],'#10141d');poly([[-60,830],[1140,830],[1140,2000],[-60,2000]],'#2b4a72');for(let i=0;i<16;i++){const y=860+i*48,x=h1(i)*900+Math.sin(t*2+i)*40;line([[x,y],[x+160,y]],8,'#5d7fa8')}
  poly([[690,1100],[760,1010,1140,990],[1140,2000],[620,2000]],'#0c0f15',8,C2);const u=eio(P(t,g0,g0+1.2))*60;line([[740,800],[560,760-u*.5],[430,700-u]],16,C2);const ny=930-u;by(330,ny,1,0,()=>{salmon(20,-10,.52,-.5,t*1.5,{wig:30});salmon(-20,90,.5,.35,t*1.5+1,{wig:30});g.save();path([[-250,-200],[250,-200],[210,140,0,230],[-210,140,-250,-200]]);g.clip();for(let i=-9;i<10;i++){line([[i*62-420,-420],[i*62+420,420]],5,WH);line([[i*62+420,-420],[i*62-420,420]],5,WH)}g.restore();poly([[-250,-200],[250,-200],[210,140,0,230],[-210,140,-250,-200]],null,13,WH)});for(let i=0;i<8;i++){const q=(t*1.6+i/8)%1;disc(330+(i-3.5)*70*(1+q),1140-Math.sin(q*PI)*90,12*(1-q)+4,'#bcd3ea')}
  man(860,1180,.72,t,{give:1});by(270,500,mix(1.6,1,eo(P(t,g0,g0+.2))),-.05,()=>T('密漁',0,0,215,R,WH,.13));note()}],
 [g1,g2,t=>{fill(C2);box(-60,1130,1200,900,TAN2);const q=eo(P(t,g1,g1+.4));man(mix(1240,905,q),1330,.86,t,{give:1,look:-11});salmon(mix(920,590,q),955,.6,-.05,t);
  by(190,985,1.35,0,()=>{poly([[-130,460],[-130,130,-60,110],[60,110],[130,130,130,460]],WH,11);disc(0,30,84,WH,11);disc(26,22,11,K);disc(62,22,11,K);line([[8,-8],[34,-18]],8);line([[54,-18],[84,-8]],8);line([[30,66],[60,62]],8);const s=t*1.3%1;disc(-62,-20+s*60,10,'#8fc0ea',4)});
  const z=pop(t,g1+.55);if(z){disc(290,850,20*z,WH,8);disc(330,790,30*z,WH,8)}bubble(400,560,620,280,z,WH,{r:0,d:0,t:'密漁かも…',px:102,c:R});note()}],
 [g2,h,t=>{const pn=(y,q,s,a,dr)=>{const z=pop(t,a);by(540,y,z,0,()=>{box(-475,-190,950,380,q,12,30);dr();T(s,-325,0,118,WH,K,.18)});cross(705,y,130,P(t,a+.45,a+.7),50)};fill(K);
   pn(560,R,'買う',g2-.1,()=>{salmon(150,-20,.68,-.06,t);for(let i=0;i<3;i++)disc(20+i*85,135,38,Y,9)});
   pn(970,'#8a6a34','運ぶ',g2+.8,()=>{const w=Math.sin(t*20)*3;box(-120,-130+w,390,220,C,11,8);salmon(75,-18+w,.4,0,t);poly([[270,-70+w],[370,-70+w],[430,10+w],[430,90+w],[270,90+w]],Y,11);poly([[295,-45+w],[358,-45+w],[395,8+w],[295,8+w]],WH,8);for(const x of[-30,330])disc(x,100,46,K,10,C2)});note()}],
 [h,i0,t=>{fill(C);for(let i=0;i<9;i++){line([[-60,400+i*110],[1140,400+i*110]],i%2?5:11,i%2?C2:TAN)}
  salmon(330,830,.86,PI/2+.03*Math.sin(t*3),t);plate('サケ',330,1130,86,{f:R,c:WH});
  const q=back(P(t,h+1.35,h+1.9)),x=mix(1400,770,q),p=[];for(let i=0;i<=40;i++){const v=i/40;p.push([x+Math.sin(v*9+t*7)*mix(16,54,v),545+v*510])}
  for(const[w,cc]of[[1,K],[.76,'#4b4a3a']])for(let i=0;i<40;i++){const v=i/40;line([p[i],p[i+1]],(96*(1-Math.pow(v,2.4)*.8))*w,cc)}for(let i=4;i<36;i++)line([[p[i][0]-20,p[i][1]],[p[i+1][0]-20,p[i+1][1]]],16,C2);disc(p[1][0]-22,p[1][1],17,WH,6);disc(p[1][0]+22,p[1][1],17,WH,6);disc(p[1][0]-22,p[1][1],7,K);disc(p[1][0]+22,p[1][1],7,K);poly([[p[9][0]+36,p[9][1]],[p[9][0]+92,p[9][1]+30],[p[9][0]+36,p[9][1]+48]],'#4b4a3a',8);
  if(q>.2)plate('ウナギ',x,1130,86,{f:Y});if(t>h+2.1)by(800,400,pop(t,h+2.1),.05,()=>T('仲間入り!',0,0,112,R,WH,.18));note()}],
 [i0,j,t=>{fill('#0c1626');for(const[x,a]of[[80,.5+.2*Math.sin(t*2.2)],[1000,-.5-.2*Math.sin(t*2.6)]])by(x,120,1,-a,()=>{g.globalAlpha=.4;poly([[-20,0],[20,0],[260,1500],[-260,1500]],B)});const z=i0+1.3;
  if(t<z)badge('B',540,780,300,mix(.7,1,pop(t,i0-.05)),.04*Math.sin(t*5));else{parl(560,1190,.86,t);badge('B',180,500,115);by(540,1010,pop(t,z),-.04,()=>T('死ぬと犯罪?',0,0,152,Y,K,.2))}}],
 [j,k0,t=>{burst(t*.5,Y,'#f5bf14',540,800);const bb=[[290,500,.0],[790,620,.25],[300,790,.5],[800,890,.75]];bb.forEach(([x,y,q],i)=>bubble(x,y,i%2?470:480,170,pop(t,j+q-.05)*(1+.02*Math.sin(t*8+i)),WH,{t:['犯罪だって','知ってる?','有名だよ','ホント?'][i],px:86,d:i%2?1:-1,r:.03*(i%2?1:-1)}));for(let i=0;i<5;i++)head(100+i*220,1090+Math.abs(Math.sin(t*6+i*1.4))*-24,1,i%2?B:K);
  if(t>uso){g.fillStyle=`rgba(12,22,38,${.75*P(t,uso,uso+.15)})`;g.fillRect(-60,-60,1200,2040);stamp('ウソ',540,770,350,(t-uso)/.18,B,-.1)}}],
 [k0,k1,(t,k)=>{shelf(-k*120);const x=540+Math.sin(t*2.4)*270,y=740+Math.sin(t*3.7)*170;glass(x,y,190,()=>{g.translate(x,y);g.scale(1.6,1.6);g.translate(-x,-y);shelf(-k*120)});note()}],
 [k1,u0,t=>{fill('#6d4c26');box(60,400,960,740,K,0,20);box(80,420,460,700,WH,8,8);box(540,420,460,700,WH,8,8);for(let i=0;i<9;i++){line([[120,500+i*68],[500,500+i*68]],8,C2);line([[580,500+i*68],[960,500+i*68]],8,C2)}const q=eo(P(t,k1,k1+.8)),x=mix(250,520,q)+Math.sin(t*2)*10,y=mix(560,730,q);glass(x,y,290,()=>{fill(WH);if(t>k1+.85)T('なし',x,y+8,235*mix(1.5,1,eo(P(t,k1+.85,k1+1.05))),R,null);else for(let i=0;i<12;i++)line([[60,300+i*110],[1020,300+i*110]],14,C2)});note()}],
 [u0,u1,t=>{fill(Y);for(let i=0;i<60;i++)disc((i%8)*155+(i>>3)%2*77,(i>>3)*150+300,20,'#f2bd17');head(250,1010,1.5,K,.1);head(830,1010,1.5,B,-.12+.03*Math.sin(t*9));bubble(540,620,800,360,mix(.5,1,pop(t,u0-.05)),WH,{t:'ウワサ',px:225,d:1,c:K,r:.025*Math.sin(t*4)});for(let i=0;i<3;i++){g.beginPath();g.arc(700,1050,60+i*36+(t*60%36),2.8,3.5);g.lineWidth=12;g.strokeStyle=R;g.stroke()}}],
 [u1,u2,t=>{burst(t*.5,C,C2,480,900);parl(560,1200,.9,t);const q=P(t,u1+.7,u1+1.15),cy=mix(100,735,q*q)-Math.sin(P(t,u1+1.15,u1+1.5)*PI)*40;by(420,cy,1,-.04,()=>{poly([[-250,170],[-285,-90],[-150,40],[-95,-140],[0,20],[95,-140],[150,40],[285,-90],[250,170]],Y,14);box(-255,120,510,70,R,12);for(let i=0;i<5;i++)disc(-190+i*95,155,17,WH,6);for(const[x,y]of[[-285,-100],[-95,-150],[95,-150],[285,-100]])disc(x,y,24,R,9)});plate('ウワサ',210,430,84,{r:-.08});note()}],
 [u2,l0,t=>{fill('#4a4f58');for(let i=0;i<5;i++)box(-60,820+i*70,1200,40,'rgba(0,0,0,.1)');parl(620,1130,.62,0,{c:'#5c626c',d:'#535963'});pole(300,1200,800,620,t);for(let i=0;i<7;i++)by(80+i*155,1120,.72,0,()=>{poly([[-130,1300],[-130,130,-60,110],[60,110],[130,130,130,1300]],K,8,'#8b9099');disc(22,48+4*Math.sin(t*2),70,K,8,'#8b9099')});plate('ウワサ',830,430,84,{r:.06});if(t>u2+1.95)plate('だから禁止?',560,1070,122,{s:pop(t,u2+1.95),r:-.03,f:WH});note()}],
 [l0,l1,t=>{fill('#5a1a12');for(let i=0;i<8;i++)box(i*150-20,-60,70,2040,'#651f15');const z=mix(1,1.06,P(t,l0,l1));by(540,740,z,.012*Math.sin(t*2),()=>{box(-335,-385,690,790,'rgba(0,0,0,.4)',0,12);box(-345,-395,690,790,Y,13,12);box(-300,-350,600,700,'#b8891a',8);box(-275,-325,550,650,C,10);g.save();g.beginPath();g.rect(-270,-320,540,640);g.clip();poly([[-250,330],[-240,150,-90,110],[90,110],[240,150,250,330]],K);poly([[-70,90],[70,90],[36,250],[0,200],[-36,250]],WH,8);g.beginPath();g.ellipse(0,-40,112,145,0,0,7);g.fillStyle='#4a4238';g.fill();poly([[-120,40],[-160,-120,-80,-200],[0,-250,90,-195],[155,-120,122,40],[95,-60,60,-120],[0,-100,-70,-125],[-100,-50,-120,40]],C2,9);g.restore()});plate('1812年',540,1120,96,{f:K,c:Y});note()}],
 [l1,m0,t=>{fill('#4a4f58');box(110,400,860,740,C,13,26);pole(310,950,500,480,t);T('国のお葬式',540,1050,140,K,null);{const k=eo(P(t,l1+.7,l1+1.05));if(k>0){line([[125,1062],[125+830*k,1038]],36,WH);line([[125,1062],[125+830*k,1038]],22,R)}};note()}],
 [m0,m1,t=>{burst(t*.3,B,B2,700,700);box(560,360,620,900,TAN,14);poly([[620,1260],[620,720],[640,520,850,450],[1060,520,1080,720],[1080,1260]],K,14);for(let i=0;i<5;i++)line([[690+i*85,520],[690+i*85,1260]],12,'#4a3a22');plate('国会',850,410,76,{f:C});
  const q=P(t,m0,m0+1.35),x=mix(-180,300,q),st=t>m0+1.35;knight(x-(st?16*Math.sin(P(t,m0+1.35,m0+1.7)*PI):0),1330,1.08,t,{stop:st});
  const z=pop(t,m0+1.2);if(z)by(735,830,z,0,()=>{line([[330,130],[40,90]],130);line([[330,130],[40,90]],104,R);box(-85,-50,150,190,WH,12,40);for(let i=0;i<4;i++)box(-88+i*40,-160+[24,4,0,26][i],36,150,WH,10,18);poly([[-70,90],[-150,20],[-125,-15],[-50,40]],WH,10);poly([[-78,85],[-40,42],[-20,100]],WH)});note()}],
 [m1,n0,t=>{burst(t,Y,'#f5bf14',540,760);by(565,1370,1.33,0,()=>knight(-20,0,1,0,{stop:1}));const k=eo(P(t,m1+.05,m1+.4));disc(540,760,350,null,86,WH);g.beginPath();g.arc(540,760,350,-PI/2,-PI/2+2*PI*k);g.lineWidth=66;g.strokeStyle=R;g.stroke();if(k>.7){line([[300,520],[mix(300,780,P(k,.7,1)),mix(520,1000,P(k,.7,1))]],86,WH);line([[300,520],[mix(300,780,P(k,.7,1)),mix(520,1000,P(k,.7,1))]],66,R)}stamp('禁止',540,1040,170,(t-m1-.75)/.18)}],
 [n0,DUR+.1,(t,k)=>{const q=g.createLinearGradient(0,200,0,1150);q.addColorStop(0,'#c23a1c');q.addColorStop(1,'#ffc23a');g.fillStyle=q;g.fillRect(-60,-60,1200,2040);disc(790,900,170,'#ffe88a');parl(250,1090,.42,t,{c:'#7a2a18',d:'#6a2214'});poly([[-60,1090],[540,1050,1140,1100],[1140,2000],[-60,2000]],'#3a2416');
  knight(mix(330,820,k),1270,.78,t*.75,{sad:1});if(t>n1)man(mix(-200,300,eo(P(t,n1,n1+1.3))),1290,.72,t,{hide:1,walk:t<n1+1.3});T('1313年から',540,430,170*mix(1.25,1,eo(P(t,n0-.05,n0+.25))),WH,K,.18);note()}]],
 shakes:[0,c,d+1.7,uso,u1+1.15,l1+1.1,m0+1.35,m1+.75]});
