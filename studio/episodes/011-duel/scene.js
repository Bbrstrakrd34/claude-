import {W,H,g,P,mix,eo,eio,h1,F,at,DUR,paperTex,spl,small,run} from '/engine/lib.js';
// 墨と和紙の劇画調。色は黒・紙色・赤・黄だけ。刀は鞘から出さない
const K='#17130f',K2='#40382e',R='#cf2a1b',R2='#a51d11',Y='#f6c52c',C='#efe2c4',C2='#cdb98f',WH='#fff8e8',SK='#f7e3bd',PI=Math.PI;
const cl=x=>Math.min(1,Math.max(0,x)),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},pop=(t,a,d=.28)=>t<a?0:back((t-a)/d),sl=(t,a,d=.16)=>cl((t-a)/d);
const by=(x,y,s,r,f)=>{if(!s)return;g.save();g.translate(x,y);g.rotate(r);Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()};
// 筆: 太さの変わる線。cv=1で曲線、0で角ばった形
const ink=(p,f,w=10,o={})=>{const cz=o.open?p:[...p,p[0]];let q;if(o.cv)q=[...spl(cz,8),cz.at(-1)];else{q=[];for(let i=0;i<cz.length-1;i++)for(let j=0;j<8;j++)q.push([mix(cz[i][0],cz[i+1][0],j/8),mix(cz[i][1],cz[i+1][1],j/8)]);q.push(cz.at(-1))}
 if(f){g.beginPath();q.forEach(a=>g.lineTo(...a));g.fillStyle=f;g.fill()}
 if(w){g.strokeStyle=o.c??K;g.lineCap=g.lineJoin='round';const n=(q.length-1)*(o.k??1);for(let i=0;i<n;i++){const u=i/(q.length-1);g.lineWidth=w*(o.taper?Math.max(.12,Math.sin(PI*Math.min(1,u*.92+.12))):.62+.5*Math.abs(Math.sin(u*9+p[0][0])));g.beginPath();g.moveTo(...q[i]);g.lineTo(...q[i+1]);g.stroke()}}};
const br=(p,w,c=K,k=1)=>ink(p,null,w,{open:1,cv:1,taper:1,c,k});
const line=(p,w,c=K)=>{g.beginPath();p.forEach(a=>g.lineTo(...a));g.lineWidth=w;g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.stroke()};
const disc=(x,y,r,f,l=0,s=K,ry=r)=>{g.beginPath();g.ellipse(x,y,Math.max(0,r),Math.max(0,ry),0,0,7);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const box=(x,y,w,h,f,l=0,r=0,s=K)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}};
const T=(s,x,y,px,c=K,o=null,w=.16)=>{g.font=F(px);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o){g.strokeStyle=o;g.lineWidth=px*w;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const VT=(s,x,y,px,c=K,o=null,lh=1.06)=>[...s].forEach((q,i)=>T(q,x,y+(i-(s.length-1)/2)*px*lh,px,c,o));
// 背景
const washi=(c,a=.5)=>{g.drawImage(paperTex,-40,-60,W+80,H+120);if(c){g.globalAlpha=a;g.fillStyle=c;g.fillRect(-60,-60,W+120,H+120);g.globalAlpha=1}};
const flat=c=>{g.fillStyle=c;g.fillRect(-60,-60,W+120,H+120);g.globalAlpha=.16;g.globalCompositeOperation='multiply';g.drawImage(paperTex,-40,-60,W+80,H+120);g.globalCompositeOperation='source-over';g.globalAlpha=1};
const focus=(t,x,y,r,c=K,n=90,ry=r)=>{const f=Math.floor(t*10);g.fillStyle=c;for(let i=0;i<n;i++){const a=(i+h1(i+f*.37)*.8)/n*2*PI,w=.006+.018*h1(i*3.1+f),q=1+.5*h1(i*1.7+f);g.beginPath();g.moveTo(x+Math.cos(a)*r*q,y+Math.sin(a)*ry*q);g.lineTo(x+Math.cos(a-w)*1900,y+Math.sin(a-w)*1900);g.lineTo(x+Math.cos(a+w)*1900,y+Math.sin(a+w)*1900);g.fill()}};
const rays=(t,a,b,x=540,y=760,n=16)=>{flat(a);g.fillStyle=b;for(let i=0;i<n;i++){const q=i/n*2*PI+t*.1;g.beginPath();g.moveTo(x,y);g.arc(x,y,1800,q,q+PI/n);g.fill()}};
const splash=(x,y,s,c=K,z=0)=>by(x,y,s,z,()=>{for(let i=0;i<26;i++){const a=h1(i+z)*7,d=60+h1(i*2.3+z)*190;disc(Math.cos(a)*d,Math.sin(a)*d*.6,3+h1(i*5.1)*15,c)}});
const ground=(y,c=K)=>{br([[-80,y+8],[250,y-8],[620,y+10],[1160,y-4]],34,c);br([[120,y+46],[500,y+36],[900,y+50]],12,c)};
const wipe=(t,a,c=K)=>{const k=P(t,a,a+.3);if(k>=1)return;const x=mix(-250,1500,eio(k));g.fillStyle=c;g.beginPath();g.moveTo(1200,-80);for(let i=0;i<=26;i++)g.lineTo(x+h1(i)*210-i*9,-80+i*82);g.lineTo(1200,2060);g.fill()};
// 判子と札
const stamp=(s,x,y,px,k,r=-.1,c=R)=>{if(k<=0)return;const rows=s.split('/');by(x,y,mix(2.4,1,eo(k)),r,()=>{g.globalAlpha*=cl(k*3);g.font=F(px);const w=Math.max(...rows.map(q=>g.measureText(q).width))+px*.5,h=px*1.08*rows.length+px*.34;box(-w/2-10,-h/2-10,w+20,h+20,WH,0,px*.16);box(-w/2,-h/2,w,h,c,0,px*.13);box(-w/2+px*.09,-h/2+px*.09,w-px*.18,h-px*.18,null,px*.035,px*.08,WH);rows.forEach((q,i)=>T(q,0,(i-(rows.length-1)/2)*px*1.08+px*.03,px,WH));for(let i=0;i<34;i++)disc((h1(i+px)-.5)*w,(h1(i*2.7+px)-.5)*h,1.5+h1(i*4)*3.5,'rgba(255,248,232,.75)')})};
const plate=(s,x,y,px,k=1,o={})=>by(x,y,k,o.r??0,()=>{g.font=F(px);const w=o.v?px*1.55:g.measureText(s).width+px*.7,h=o.v?s.length*px*1.06+px*.6:px*1.5;box(-w/2+9,-h/2+12,w,h,'rgba(0,0,0,.35)');ink([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],o.f??C,px*.09,{c:o.s??K});o.v?VT(s,0,px*.03,px,o.c??K):T(s,0,px*.03,px,o.c??K)});
const letter=(x,y,s,r=0,s2='果たし状')=>by(x,y,s,r,()=>{box(-118,-318,260,660,'rgba(0,0,0,.35)');ink([[-130,-330],[130,-330],[130,330],[-130,330]],WH,11);ink([[-130,-330],[130,-330],[60,-262],[-130,-285]],C,7);br([[92,-280],[96,0],[92,320]],6,C2);VT(s2,-14,22,128,K)});
const bubble=(s,x,y,px,k,o={})=>by(x,y,k,o.r??0,()=>{g.font=F(px);const w=g.measureText(s).width/2+px*.7,h=px*1.05,n=18,p=[];for(let i=0;i<n*2;i++){const a=i/n*PI,q=i%2?1:o.soft?1.03:1.22;p.push([Math.cos(a)*w*q,Math.sin(a)*h*q])}ink([[o.tx*.4-30,h*.5],[o.tx,o.ty],[o.tx*.4+40,h*.5]],o.f??WH,9);ink(p,o.f??WH,9,{cv:o.soft});T(s,0,px*.03,px,o.c??K)});
// 人物。腰が原点、頭のてっぺんは約-610、足元は430
function man(x,y,s,t,o={}){by(x,y,[s*(o.flip?-1:1),s],o.r??0,()=>{const S=o.sil,c=q=>S||q,rb=c(o.c??K),dk=(o.c??K)==K,ed=S||(dk?C2:K),L=S||K,d=o.look??0,m=o.mood??'calm';
 ink([[-150,-30],[150,-30],[225,425],[14,425],[0,300],[-14,425],[-225,425]],c(o.h??K2),9,{c:L});if(!S)for(const q of[-90,-34,34,90])br([[q*.8,0],[q*1.3,200],[q*1.6,400]],6,C2);
 g.translate(0,Math.sin(t*2.6+(o.ph??0))*5);
 if(o.sword){line([[-330,110],[-90,-15]],34,L);line([[-70,-26],[70,-98]],30,c(R2));disc(-80,-20,30,c(Y),7,L,26)}
 ink([[-175,0],[-205,-190],[-172,-300],[-60,-346],[60,-346],[172,-300],[205,-190],[175,0]],rb,11,{cv:1,c:L});
 if(!S){ink([[-62,-350],[62,-350],[14,-190]],WH,6);br([[-76,-352],[-10,-230],[58,-80]],24,ed);br([[76,-352],[14,-250],[-50,-84]],24,ed)}
 box(-172,-74,344,66,c(o.obi??(dk?R:K)),S?0:6);
 if(o.sword){line([[-70,-26],[70,-98]],30,c(R2));if(!S)for(let i=0;i<5;i++)disc(-50+i*26,-37-i*13,5,Y)}
 box(-36,-380,72,54,c(SK));for(const q of[-98,98])disc(q,-440,20,c(SK),S?0:7);
 ink([[-96,-480],[-88,-398],[-46,-346],[0,-334],[46,-346],[88,-398],[96,-480],[70,-555],[0,-578],[-70,-555]],c(SK),9,{cv:1,c:L});
 const hr=o.hair??'mage',HC=c(K);
 if(hr=='hat'){ink([[-104,-455],[-106,-530],[106,-530],[104,-455],[84,-500],[-84,-500]],HC,4,{c:L});ink([[-92,-530],[-96,-620],[-50,-672],[50,-672],[96,-620],[92,-530]],HC,6,{cv:1,c:L});disc(0,-530,150,HC,0,L,24);if(!S)line([[-90,-560],[90,-560]],16,R)}
 else{ink([[-106,-440],[-112,-530],[-70,-598],[0,-614],[70,-598],[112,-530],[106,-440],[86,-492],[40,-520],[-40,-520],[-86,-492]],HC,5,{cv:1,c:L});
  if(hr=='mage'){if(!S)disc(0,-556,50,SK,0,K,30);ink([[-22,-580],[-28,-650],[0,-676],[28,-650],[22,-580]],HC,5,{cv:1,c:L});if(!S)line([[-20,-606],[20,-606]],9,WH)}
  if(hr=='bun'){disc(0,-640,50,HC);if(!S)line([[-80,-660],[80,-620]],9,Y)}
  if(hr=='ebo')ink([[-74,-578],[-58,-740],[30,-770],[80,-720],[74,-578]],HC,6,{c:L});
  if(hr=='tuft')for(let i=-2;i<3;i++)ink([[i*36-26,-590],[i*48,-650+Math.abs(i)*16],[i*36+26,-590]],HC,3,{c:L})}
 if(!S&&!o.noface){const e=(f)=>{for(const q of[-1,1])f(q*42+d,q)};
  if(m=='angry'){e((a,q)=>{disc(a,-442,20,WH,5);disc(a+d*.3,-442,8,K);br([[a+q*34,-492],[a,-474],[a-q*30,-458]],20)});br([[-34+d,-384],[d,-396],[34+d,-384]],13)}
  if(m=='calm'){e(a=>{disc(a,-442,9,K,0,K,12);br([[a-26,-480],[a,-487],[a+26,-480]],13)});br([[-22+d,-388],[d,-386],[24+d,-390]],10)}
  if(m=='smile'){e(a=>{g.beginPath();g.arc(a,-432,21,PI*1.1,PI*1.9);g.lineWidth=10;g.strokeStyle=K;g.stroke();br([[a-24,-484],[a,-494],[a+24,-484]],11)});ink([[-42+d,-408],[42+d,-408],[24+d,-368],[-24+d,-368]],R,7,{cv:1})}
  if(m=='shock'){e(a=>{disc(a,-446,27,WH,7);disc(a,-446,6,K);br([[a-24,-498],[a,-510],[a+24,-498]],12)});disc(d,-378,17,K,0,K,23);ink([[128,-520],[146,-480],[128,-462],[110,-480]],WH,6,{cv:1})}
  if(m=='smug'){e((a,q)=>{line([[a-22,-448],[a+22,-448]],9);disc(a+d*.4,-440,9,K);br([[a-24,-480-q*6],[a,-492-q*4],[a+24,-482+q*6]],14)});ink([[-40+d,-404],[46+d,-414],[26+d,-376],[-12+d,-378]],WH,7)}}
 const arm=(sx,el,ha,kind)=>{const w=[mix(el[0],ha[0],.55),mix(el[1],ha[1],.55)];line([el,ha],52,L);line([el,ha],38,c(SK));
  const a=Math.atan2(ha[1]-el[1],ha[0]-el[0]);
  ink([el,w,[w[0]+(w[0]>el[0]?8:-8),w[1]+118],[el[0],el[1]+96]],rb,8,{c:ed});line([[sx,-270],el,w],108,ed);line([[sx,-270],el,w],95,rb);
  by(...ha,1,a,()=>{if(kind=='palm'){for(const q of[-26,-9,9,26]){line([[10,q],[62,q*1.3]],23,L);line([[10,q],[62,q*1.3]],13,c(SK))}line([[0,30],[24,56]],23,L);line([[0,30],[24,56]],13,c(SK))}if(kind=='point'){line([[10,-8],[86,-8]],28,L);line([[10,-8],[86,-8]],16,c(SK))}disc(0,0,37,c(SK),S?0:7)})};
 const A=o.a??[[-232,-150],[-150,-40]],B=o.b??[[232,-150],[150,-40]];if(A!=1)arm(-158,...A);if(B!=1)arm(158,...B)})}
// 和とじの「法律」の本。見張り役
function law(x,y,s,t,o={}){by(x,y,s,(o.r??0)+Math.sin(t*3)*.02,()=>{const arm=p=>{line(p,46,K);line(p,30,SK);disc(...p.at(-1),34,SK,7)};if(o.a)arm(o.a);if(o.b&&!o.front)arm(o.b);
 for(let i=4;i>0;i--)ink([[-190+i*9,-250-i*7],[200+i*9,-250-i*7],[200+i*9,250-i*7],[-190+i*9,250-i*7]],WH,4);ink([[-200,-250],[200,-250],[200,250],[-200,250]],R2,13);
 line([[158,-240],[158,240]],7,C);for(const q of[-190,-65,65,190])line([[158,q],[196,q]],7,C);ink([[-165,-215],[-45,-215],[-45,95],[-165,95]],WH,6);VT('法律',-105,-58,104);
 for(const q of[10,100]){disc(q,-90,34,WH,7);disc(q+(o.look??0),-88,13,K);br([[q-36,-150+(q>50?0:-14)],[q,-142],[q+36,-150+(q>50?-14:0)]],17)}
 o.smile?ink([[20,-20],[92,-20],[56,20]],WH,7,{cv:1}):br([[24,-8],[56,-18],[90,-8]],13);line([[-80,250],[-86,320],[-120,324]],26);line([[80,250],[86,320],[120,324]],26);if(o.b&&o.front)arm(o.b)})}
const card=(x,y,s,r,q,c=WH)=>by(x,y,s,r,()=>{box(-84,-122,180,256,'rgba(0,0,0,.3)',0,16);box(-90,-128,180,256,c,9,16);if(q){box(-70,-108,140,216,null,4,8,R);T(q,0,6,104,K)}else{for(let i=-3;i<4;i++)line([[i*22-14,-90],[i*22+14,90]],7,Y)}});
const glove=(x,y,s,c,f,r=0)=>by(x,y,[s*f,s],r,()=>{ink([[-420,-88],[-150,-84],[-150,84],[-420,88]],WH,13);for(const q of[-360,-290,-220])br([[q,-84],[q+16,0],[q,84]],8,C2);ink([[-170,-120],[0,-176],[150,-130],[186,10],[140,130],[-20,160],[-170,120]],c,16,{cv:1});ink([[-90,-150],[20,-200],[110,-150],[60,-84],[-60,-90]],c,13,{cv:1});br([[110,-70],[136,0],[116,70]],14,WH)});
const ring=(t)=>{flat(C);g.fillStyle=K;g.fillRect(-60,-60,W+120,760);for(let i=0;i<46;i++)disc(i%12*98+h1(i)*30-20,420+Math.floor(i/12)*82+Math.abs(Math.sin(t*5+i))*-14,42,K2);ink([[-80,1010],[1160,1010],[1160,1990],[-80,1990]],WH,14);};
const ropes=()=>{[[640,R],[770,WH],[900,R]].forEach(([y,c])=>{line([[-40,y],[1120,y]],26);line([[-40,y],[1120,y]],15,c)})};
const boxer=(x,y,s,t,o)=>by(x,y,[s*(o.flip?-1:1),s],0,()=>{const b=Math.sin(t*7+(o.ph??0))*10;for(const q of[-60,60]){line([[q,0],[q*1.5,210],[q*1.4,380]],76);line([[q,0],[q*1.5,210],[q*1.4,380]],60,SK);line([[q*1.4,390],[q*1.4+40,392]],50,o.c)}ink([[-130,-40],[130,-40],[150,150],[10,150],[0,90],[-10,150],[-150,150]],o.c,11);g.translate(0,b);ink([[-120,-20],[-165,-250],[-60,-310],[60,-310],[165,-250],[120,-20]],SK,11,{cv:1});
 disc(10,-390,88,SK,9);ink([[-82,-390],[-80,-470],[10,-500],[100,-470],[96,-420],[10,-440]],K,4,{cv:1});disc(30,-390,8,K);disc(74,-390,8,K);line([[22,-414],[44,-406]],10);line([[62,-406],[86,-414]],10);line([[36,-348],[66,-350]],8);
 for(const[p,q]of[[[-120,-240],[-60,-130]],[[130,-240],[190,-150]]]){const h=[q[0]+110,q[1]-150];line([p,q,h],66);line([p,q,h],50,SK);disc(...h,62,o.c,10);line([[h[0]-50,h[1]+52],[h[0]+14,h[1]+62]],22,WH)}});
const A1=at('a',1),B=at('b'),C0=at('c'),C1=at('c',1),CC=at('c2'),D=at('d'),E=at('e'),E2=at('e2'),Fq=at('f'),G=at('g'),Hh=at('h'),I=at('i'),I1=at('i',1),J=at('j'),Ka=at('k'),K1=at('k',1),KK=at('k2'),KN=at('k2',1),K3=at('k3'),K4=at('k4'),K5=at('k4',1),L=at('l'),L2=at('l2'),M=at('m');
await run({scenes:[
 // 1コマ目: 果たし状と大見出し
 [0,A1,(t,k)=>{washi();focus(t,540,760,520,R,80,600);letter(238,735,mix(1.2,1.27,k),-.07+Math.sin(t*3)*.01);by(700,0,mix(1,1.04,k),0,()=>{T('申し込んだ',0,430,126,K,WH);T('だけで',0,585,140,K,WH)});by(705,880,1+.03*Math.sin(t*6),-.06,()=>{T('犯罪',0,0,310,R,WH,.13);});br([[460,1075],[700,1050],[980,1072]],34,K,P(t,.1,.6))}],
 // 夕日を背に向かい合う影
 [A1,B,(t,k)=>{flat(C);disc(540,700,mix(390,420,k),R);for(let i=0;i<7;i++)br([[-60+i*30,420+i*95],[500,400+i*97],[1120-i*20,428+i*93]],5,C2);ground(1180);const q=mix(60,0,eo(cl(k*2)));
  man(225-q,830,.8,t,{sil:K,sword:1,ph:1,b:[[250,-190],[300,-250]]});man(855+q,830,.8,t,{sil:K,sword:1,flip:1,b:[[235,-130],[140,-60]]});for(let i=0;i<9;i++){const u=(t*.35+h1(i))%1;by(1120-u*1300,420+h1(i*3)*600+u*180,1,t*3+i,()=>disc(0,0,15,K,0,K,6))}
  letter(540,500,.5,.08);stamp('犯罪',540,820,190,sl(t,A1+.75))}],
 // 鞘のままの刀
 [B,C0,(t,k)=>{washi(Y,.55);focus(t,540,690,540,K,70,420);by(540,640,1,-.3+.008*Math.sin(t*9),()=>{ink([[-60,-36],[500,-10],[512,28],[-60,40]],K,10);line([[20,2],[470,10]],8,K2);line([[-450,0],[-90,0]],82);line([[-450,0],[-90,0]],64,R2);for(let i=0;i<8;i++)ink([[-420+i*43,0],[-400+i*43,-22],[-380+i*43,0],[-400+i*43,22]],Y,4);disc(-72,0,30,Y,10,K,80);for(const q of[60,100,140])line([[q,-52],[q-16,58]],17,WH);ink([[100,-50],[40,-130],[90,-140],[110,-60],[170,-140],[200,-110],[120,-44]],WH,8,{cv:1})});
  plate('抜いてない',330,370,84,pop(t,B),{r:-.04});stamp('アウト',560,960,230,sl(t,B+.85))}],
 // 明治の高札
 [C0,C1,(t,k)=>{washi();disc(830,450,130,R);br([[-60,980],[220,760],[430,930],[640,700],[900,960],[1150,820]],22,K2);br([[-60,1050],[300,900],[700,1030],[1150,930]],14,C2);ground(1200);by(540,1190,pop(t,C0,.4),0,()=>{for(const q of[-170,170])ink([[q-26,0],[q-26,-800],[q+26,-800],[q+26,0]],C2,10);ink([[-370,-800],[0,-900],[370,-800],[330,-770],[0,-858],[-330,-770]],K,12);ink([[-315,-760],[315,-760],[315,-270],[-315,-270]],C,16);VT('明治',140,-520,190,R2);VT('決闘',-50,-520,150);VT('禁止',-215,-520,150)});wipe(t,C0)}],
 // 明治から今へ巻物が伸びる
 [C1,CC,(t,k)=>{flat(K);splash(200,380,1.1,K2,2);splash(880,1120,1.2,K2,3);const q=eio(P(t,C1,C1+.95)),x=mix(190,960,q);ink([[120,390],[x,390],[x,900],[120,900]],WH,10);g.save();g.beginPath();g.rect(120,380,x-120,520);g.clip();VT('明治',225,645,130,R2);br([[310,620],[450,598],[620,628],[760,612]],38,K,1);ink([[735,562],[808,612],[735,662]],K,8);T('130年以上',545,495,96);VT('今',885,645,150,K);g.restore();for(const a of[115,x]){ink([[a-34,345],[a+34,345],[a+34,945],[a-34,945]],C2,12);disc(a,330,26,K);disc(a,960,26,K)}stamp('今も/有効',540,915,165,sl(t,C1+1.55))}],
 // 法律の本が手錠を持って出動
 [CC,D,(t,k)=>{rays(t,R,R2,540,760);const x=mix(-300,500,back(P(t,CC,CC+.5))),j=Math.abs(Math.sin(t*7))*-26*(1-P(t,CC+1.2,CC+1.5));law(x,770+j,1.25,t,{look:10,a:[[-180,60],[-270,120],[-230,210]],b:[[180,40],[290,0],[300,-110]]});by(x+385,600+j,1.1,Math.sin(t*8)*.14,()=>{for(const q of[-1,1]){disc(q*72,74,62,null,30);disc(q*72,74,62,null,16,C2)}line([[-20,20],[0,0],[20,20]],16,C)});plate('最近も 出動中',540,380,92,pop(t,CC+.35),{f:Y,r:-.03});br([[60,1190],[500,1176],[1020,1192]],26)}],
 // 1人 → 何人も
 [D,E,(t,k)=>{flat(K);const q=pop(t,D+1.35,.35),sp=(x,a)=>{g.globalAlpha=a;g.fillStyle=Y;g.beginPath();g.moveTo(x-40,-60);g.lineTo(x+40,-60);g.lineTo(x+150,1150);g.lineTo(x-150,1150);g.fill();g.globalAlpha=1;disc(x,1150,150,Y,0,K,34)};
  sp(540,.9);if(q)for(const x of[165,350,730,915])sp(x,.55*cl(q));if(q){man(165,880,.58*q,t,{sil:K,hair:'bun',ph:1});man(915,880,.58*q,t,{sil:K,hair:'hat',ph:2});man(350,870,.62*q,t,{sil:K,hair:'ebo',ph:3});man(730,870,.62*q,t,{sil:K,ph:4})}man(540,850,.7,t,{c:WH,obi:R,mood:q?'shock':'calm',sword:1});q?T('ほかにも?',540,345,130,Y,K):T('1人だけ?',540,345,130,WH,K);wipe(t,D,R)}],
 // 上下の段: 申し込んだ人/受けた人
 [E,E2,(t,k)=>{flat(C);const a=pop(t,E,.3),b=pop(t,E+.85,.3);g.save();g.beginPath();g.moveTo(-60,-60);g.lineTo(1140,-60);g.lineTo(1140,660);g.lineTo(-60,790);g.fillStyle=Y;g.fill();g.clip();focus(t,330,540,330,K,50,260);man(mix(-200,300,a),1010,1.05,t,{mood:'angry',look:16,sword:1,b:[[250,-280],[236,-440]]});letter(mix(300,552,a),500,.36,.08);g.restore();
  g.save();g.beginPath();g.moveTo(-60,800);g.lineTo(1140,670);g.lineTo(1140,1990);g.lineTo(-60,1990);g.fillStyle=R;g.fill();g.clip();man(mix(1300,780,b),1480,1.05,t,{c:C,h:K,mood:'angry',look:16,flip:1,sword:1,ph:2});g.restore();ink([[-60,780],[1140,650],[1140,676],[-60,806]],K,10);
  plate('申し込んだ人',740,370,76,a,{});plate('受けた人',300,900,86,b,{});stamp('アウト',845,550,120,sl(t,E+1.62),.06);stamp('アウト',330,1080,150,sl(t,E+1.78),-.08)}],
 // 牢の格子と札
 [E2,Fq,(t,k)=>{washi(K,.35);ground(1200);man(285,870,.8,t,{mood:'shock',c:C,h:K});man(797,870,.8,t,{mood:'shock',flip:1,ph:2});const y=mix(-1400,0,back(P(t,E2+.05,E2+.4)));by(0,y,1,0,()=>{for(let i=0;i<7;i++)ink([[i*170+5,-400],[i*170+55,-400],[i*170+55,1215],[i*170+5,1215]],C2,11);for(const q of[690,1140])ink([[-60,q],[1140,q],[1140,q+54],[-60,q+54]],C2,11)});const z=pop(t,E2+.3),w=pop(t,E2+.85);plate('半年',275,910,170,z,{r:-.05,f:WH});T('〜',540,910,150,WH,K);plate('2年',810,910,180,w,{r:.05,f:Y,c:R2})}],
 // 立会人
 [Fq,G,(t,k)=>{washi();disc(540,640,430,Y);focus(t,540,660,620,K,60,700);man(60,860,.72,t,{sil:K2,sword:1,b:[[235,-130],[140,-60]]});man(1020,860,.72,t,{sil:K2,sword:1,flip:1,ph:2,b:[[235,-130],[140,-60]]});const f=Math.sin(t*4)*14;man(540,940,.98,t,{c:R,h:K,obi:Y,hair:'ebo',mood:t>Fq+1.7?'shock':'calm',b:[[260,-250],[270,-400+f]]});by(810,480+f,1.05,.15,()=>{line([[0,80],[0,-20]],20);ink([[0,20],[-95,-40],[-80,-130],[0,-160],[80,-130],[95,-40]],K,10,{cv:1});disc(0,-70,44,R)});plate('立会人',225,410,110,pop(t,Fq+.5),{r:-.04});stamp('アウト',540,1050,190,sl(t,Fq+1.75),-.09)}],
 // 場所を貸した人
 [G,Hh,(t,k)=>{flat(C);g.fillStyle=K;g.fillRect(-60,-60,W+120,400);const x=345;ink([[x-330,640],[x,420],[x+330,640]],K,16);ink([[x-270,640],[x+270,640],[x+270,1190],[x-270,1190]],C2,14);ink([[x-130,790],[x+130,790],[x+130,1190],[x-130,1190]],K,10);for(const q of[-230,175])ink([[x+q,800],[x+q+60,800],[x+q+60,960],[x+q,960]],WH,9);T('道場',x,715,104,K);ground(1200);by(x-30,1010,pop(t,G+.25),-.06,()=>{ink([[-150,-80],[150,-80],[150,80],[-150,80]],WH,11);T('貸します',0,4,70,R)});
  man(820,900,.86,t,{c:Y,h:K2,obi:K,hair:'bun',mood:t>G+2.1?'shock':'smug',look:-12,a:[[-230,-220],[-240,-370]]});by(614,548,1,.25+Math.sin(t*6)*.16,()=>{disc(0,34,34,null,24);disc(0,34,34,null,12,Y);line([[0,70],[0,190],[36,190]],26);line([[0,70],[0,190],[36,190]],14,Y);line([[0,150],[28,150]],12,Y)});plate('場所を貸した人',610,350,86,pop(t,G+.9),{f:WH});stamp('アウト',790,1020,148,sl(t,G+2.1),.07)}],
 // 断った人
 [Hh,I,(t,k)=>{rays(t,C,WH,540,720,18);const w=Math.sin(t*11)*34;man(540,1065,1.16,t,{c:WH,h:K,obi:Y,hair:'tuft',mood:'calm',b:[[265,-250],[250+w,-385],'palm'],a:[[-250,-230],[-240+w,-365],'palm']});br([[905+w,470],[950+w,520],[945+w,590]],12);br([[175+w,500],[130+w,550],[135+w,620]],12);bubble('やりません',540,335,84,pop(t,Hh+.3),{soft:1,tx:30,ty:120});plate('断った人',540,1120,104,pop(t,Hh+1.25),{f:Y});wipe(t,Hh)}],
 // 陰口
 [I,I1,(t,k)=>{flat(Y);g.fillStyle=C2;g.beginPath();g.moveTo(-60,1060);g.lineTo(1140,1060);g.lineTo(1140,1990);g.lineTo(-60,1990);g.fill();ground(1080);man(mix(830,880,k),860,.66,t,{c:WH,h:K,obi:Y,hair:'tuft',noface:1,mood:'calm'});disc(mix(830,880,k),575,72,K,0,K,84);
  man(210,1060,.9,t,{mood:'smug',look:18,b:[[260,-250],[330,-330]],a:1});man(470,1110,.82,t,{c:R,mood:'smug',look:18,ph:2,hair:'short',b:1});bubble('弱虫!',260,365,100,pop(t,I+.5)*(1+.03*Math.sin(t*9)),{tx:10,ty:150,r:-.05});bubble('逃げた!',700,375,84,pop(t,I+1.15)*(1+.03*Math.sin(t*8)),{tx:-120,ty:130,r:.05,f:R,c:WH})}],
 // 言った側に判子
 [I1,J,(t,k)=>{rays(t,K,K2,540,700,20);const s=t>I1+.95;man(540,1090,1.35,t,{mood:s?'shock':'smug',c:R,hair:'short',obi:K,a:s?[[-250,-210],[-130,-330]]:undefined,b:s?[[250,-210],[130,-330]]:undefined});plate('言った側',250,370,100,pop(t,I1),{r:-.05});stamp('アウト',540,1000,240,sl(t,I1+1.0),-.08)}],
 // 法律の盾
 [J,Ka,(t,k)=>{washi(Y,.25);ground(1200);man(200,880,.76,t,{c:WH,h:K,obi:Y,hair:'tuft',mood:t>J+1.3?'smile':'shock'});law(455,790,1.05,t,{look:12,smile:t>J+1.3,a:[[-180,60],[-250,140],[-200,210]],b:[[150,60],[230,70],[240,20]],front:1});const h=back(P(t,J+.5,J+.8));by(mix(560,815,h),780,mix(.5,1.02,h),0,()=>{ink([[0,-300],[150,-240],[140,60],[0,270],[-140,60],[-150,-240]],R,20);ink([[0,-245],[105,-200],[98,45],[0,205],[-98,45],[-105,-200]],null,9,{c:Y});T('守',0,-30,190,WH)});
  ['弱虫','逃げた','弱虫'].forEach((s,i)=>{const a=J+.45+i*.62,q=(t-a)/.42;if(q<0)return;const v=q-1;const x=q<1?mix(1250,940,q):940+v*190,y=q<1?560+i*190:560+i*190-v*150+v*v*130;by(x,y,1,q<1?0:v*1.6,()=>T(s,0,0,84,K,WH))});for(let i=0;i<3;i++){const q=P(t,J+.87+i*.62,J+1.1+i*.62);if(q>0&&q<1)by(925,560+i*190,1,i,()=>{for(let n=0;n<8;n++){const a=n*PI/4;line([[Math.cos(a)*40*q,Math.sin(a)*40*q],[Math.cos(a)*100*q,Math.sin(a)*100*q]],12,R)}})}plate('断る人を守る',540,370,104,pop(t,J+1.3),{f:WH})}],
 // さかのぼる時計
 [Ka,K1,(t,k)=>{flat(K);const q=eio(k);for(let i=0;i<6;i++){g.beginPath();g.arc(540,740,470+i*80,-t*2+i,-t*2+i+2.4);g.lineWidth=14-i*2;g.strokeStyle=i%2?R:K2;g.stroke()}disc(540,740,390,C,26,C2);disc(540,740,345,null,7);const n='子丑寅卯辰巳午未申酉戌亥';[...n].forEach((s,i)=>{const a=i*PI/6-PI/2;T(s,540+Math.cos(a)*285,740+Math.sin(a)*285,70)});by(540,740,1,-q*14,()=>ink([[-16,40],[0,-235],[16,40]],R,8));by(540,740,1,-q*1.6,()=>ink([[-22,40],[0,-150],[22,40]],K,8));disc(540,740,30,K);ink([[300,360],[180,440],[310,500]],R,10);br([[300,430],[420,350],[560,325],[700,350]],34,R);plate('明治へ',540,1160,96,pop(t,Ka+1.1),{f:Y});wipe(t,Ka,R)}],
 // 記者の机に手紙が届く
 [K1,KK,(t,k)=>{washi(C2,.5);for(const x of[70,770]){ink([[x,330],[x+250,330],[x+250,700],[x,700]],WH,14);line([[x+125,330],[x+125,700]],10);line([[x,515],[x+250,515]],10)}man(540,940,.95,t,{c:K2,h:K,hair:'hat',noface:1,obi:K,mood:'shock',a:[[-250,-130],[-200,-20]],b:[[250,-130],[200,-20]]});
  ink([[-60,960],[1140,960],[1140,1040],[-60,1040]],C2,14);ink([[-60,1040],[1140,1040],[1140,1990],[-60,1990]],K2,10);for(let i=0;i<5;i++)ink([[90,945-i*20],[290,940-i*20],[300,958-i*20],[95,962-i*20]],WH,6);ink([[860,960],[850,890],[960,890],[950,960]],K,9);br([[905,890],[960,760],[1000,690]],16,R2);const q=P(t,K1+.05,K1+.5);by(mix(1250,540,eo(q)),mix(300,1010,q*q),mix(.5,1,q),mix(3,PI/2+.06,eo(q)),()=>letter(0,0,.6,0));if(q>=1)for(let i=0;i<7;i++){const a=PI+i*PI/6,r=P(t,K1+.5,K1+.8);if(r<1)line([[540+Math.cos(a)*(230+90*r),960+Math.sin(a)*(120+90*r)],[540+Math.cos(a)*(290+130*r),960+Math.sin(a)*(170+130*r)]],12,R)}plate('記者',185,810,100,pop(t,K1+.35));small('※イメージ',1)}],
 // 大筆で「断」
 [KK,KN,(t,k)=>{washi();const q=eio(P(t,KK+.1,KK+.75));g.save();g.beginPath();g.moveTo(0,200);g.lineTo(1100*q*1.25,200);g.lineTo(1100*q*1.25-260,1250);g.lineTo(0,1250);g.clip();T('断',540,740,780,K);g.restore();if(q>=1)splash(800,1040,1.1,K,4);if(q<1)by(1100*q*1.1-40,mix(560,960,Math.abs(Math.sin(q*9))),1,.5,()=>{ink([[-34,0],[0,140],[34,0]],K,8,{cv:1});line([[0,-10],[0,-520]],52);line([[0,-10],[0,-520]],36,C2)});const u=P(t,KK+.75,KK+1.3);if(u>0){by(mix(540,1000,eo(u)),mix(760,400,u),1,u*2.6,()=>letter(0,0,.42))}small('※イメージ',1)}],
 // 肖像額(顔は描かない)
 [KN,K3,(t,k)=>{flat(R2);for(let i=0;i<9;i++)line([[i*140-20,-60],[i*140-20,1990]],5,R);const z=mix(1,1.04,k);by(540,640,z,0,()=>{disc(14,20,345,'rgba(0,0,0,.4)',0,K,385);disc(0,0,340,Y,16,K,380);disc(0,0,288,C,12,K,326);g.save();g.beginPath();g.ellipse(0,0,282,320,0,0,7);g.clip();man(0,385,.94,0,{sil:K,hair:'hat'});g.restore()});line([[540,200],[540,262]],12,K);plate('犬養毅',540,1050,150,pop(t,KN+1.25),{f:WH});plate('のちの総理大臣',540,870,76,pop(t,KN+.1),{f:Y});small('※イメージ',1)}],
 // グローブがぶつかる寸前
 [K3,K4,(t,k)=>{washi(Y,.6);focus(t,540,690,300,K,80,360);const q=eo(P(t,K3,K3+.35)),b=Math.sin(t*8)*10;glove(mix(-250,330,q)+b,700,1.05,R,1,-.06);glove(mix(1330,750,q)-b,700,1.05,K,-1,.06);T('これは?',540,380,mix(150,164,k),R,WH);const s=pop(t,K3+1.3);by(540,1060,s,-.06,()=>T('?',0,0,300,K,WH));wipe(t,K3)}],
 // リングとレフェリー
 [K4,K5,(t,k)=>{ring(t);ropes();boxer(210,830,.78,t,{c:R});boxer(870,830,.78,t,{c:Y,flip:1,ph:2});by(0,0,1,0,()=>man(540,860,.72,t,{c:WH,h:K,obi:K,hair:'short',mood:'calm',a:[[-240,-250],[-300,-260]],b:[[240,-250],[250,-420]]}));plate('ルールあり',540,350,108,pop(t,K4+.3),{f:Y})}],
 // 大きな丸
 [K5,L,(t,k)=>{rays(t,WH,C,540,720,18);glove(385,720+Math.sin(t*6)*8,.8,R,1,-.25);glove(695,720+Math.sin(t*6)*8,.8,K,-1,.25);const q=eio(P(t,K5+.45,K5+.95));const p=[];for(let i=0;i<=24;i++){const a=-PI/2+i/24*2*PI;p.push([540+Math.cos(a)*385,720+Math.sin(a)*385])}br(p,74,R,q);if(q>=1)splash(800,1000,.6,R,5);plate('試合はスポーツ',540,1160,84,pop(t,K5+1),{f:WH})}],
 // カードの扇
 [L,L2,(t,k)=>{flat(R);focus(t,540,760,500,R2,70,560);const q=back(P(t,L,L+.45));['火','水','風','山','光'].forEach((s,i)=>{const a=(i-2)*.27*q;by(540,1330,1,a,()=>card(0,-560,1.55,0,s,i==2?Y:WH))});ink([[380,1290],[420,1120],[540,1070],[660,1120],[700,1290],[680,1990],[400,1990]],SK,14,{cv:1});for(const x of[430,500,570,640])br([[x,1200],[x+3,1110],[x+14,1085]],11);T('デュエル?',540,370,170,Y,K);wipe(t,L,Y)}],
 // 法律での決闘: 約束+体
 [L2,M,(t,k)=>{washi();const a=pop(t,L2+.75),b=pop(t,L2+1.6),c=sl(t,L2+2.75);plate('法律の「決闘」とは',540,340,88,pop(t,L2),{f:K,c:WH,s:K2});
  by(285,665,a,-.02,()=>{ink([[-215,-240],[215,-240],[215,240],[-215,240]],Y,14);letter(0,-45,.42,.08);T('約束',0,170,110,K,WH)});T('+',540,665,a?150:1,R,WH);by(795,665,b,.02,()=>{ink([[-215,-240],[215,-240],[215,240],[-215,240]],R,14);focus(t,0,0,1e4,R2,1);for(const f of[-1,1])by(f*(118+Math.sin(t*9)*8),-55,[-f,1],0,()=>{line([[-90,10],[-20,6]],78);line([[-96,10],[-20,6]],62,SK);ink([[-40,-62],[50,-66],[72,0],[50,62],[-40,58]],SK,11,{cv:1});for(const q of[-32,0,32])br([[20,q-14],[62,q-10]],9);ink([[-20,10],[30,14],[20,46],[-24,40]],SK,8,{cv:1})});T('体',0,170,120,WH,K)});
  if(c>0){by(330,1025,1,0,()=>{card(-60,0,.72,-.12,'火');card(60,0,.72,.12,'水')});T('体は無事',690,1025,110,K,WH);}}],
 // カードを構える2人の笑顔
 [M,DUR+.1,(t,k)=>{rays(t,Y,'#fbd75f',540,760,18);const s=t>M+1.1;man(255,960,.85,t,{mood:'smile',look:14,b:[[235,-190],[200,-330]]});man(825,960,.85,t,{c:R,h:K,obi:K,mood:'smile',look:14,flip:1,ph:2,hair:'bun',b:[[235,-190],[200,-330]]});const j=Math.sin(t*3)*6;for(const f of[-1,1])for(let i=0;i<3;i++)card(540+f*112+f*(i-1)*-36,675+j+Math.abs(i-1)*9,.56,f*(i-1)*-.24,'');
  ink([[-60,1010],[1140,1010],[1140,1090],[-60,1090]],C2,14);ink([[-60,1090],[1140,1090],[1140,1990],[-60,1990]],K2,10);if(s)[['火',330],['風',470],['水',610],['光',750]].forEach(([q,x],i)=>{const u=eo(P(t,M+1.1+i*.18,M+1.35+i*.18));if(u>0)by(x,mix(700,1020,u),[u,u*.62],0,()=>card(0,0,.62,0,q))});stamp('安心',540,425,150,sl(t,M+1.0),-.06);for(let i=0;i<22;i++){const u=(h1(i)+t*.16)%1;by(h1(i*3)*1080,300+u*700,1,t*2+i,()=>box(-12,-7,24,14,[R,WH,K][i%3]))}}]],
 shakes:[0,A1+.85,B+.95,C1+1.65,E+1.72,E+1.9,E2+.3,Fq+1.85,G+2.2,I1+1.1,J+.87,K1+.5,M+1.1]});
