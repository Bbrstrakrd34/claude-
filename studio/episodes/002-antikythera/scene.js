// 002 アンティキティラ: 緑青の青銅と深い海。歯車は THREE で作り、三角の歯を1本ずつ刻む
import {T,W,H,g,RED,PAPER,INK,BONE,cl,P,mix,eo,eio,h1,F,V,R,cam,txt,pen,spl,small,at,DUR,run} from '/engine/lib.js';
const YEL='#ffd23c',PI=Math.PI,TAU=PI*2,GK='ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ';
await document.fonts.load(F(40),GK);
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),c);return c};
R.setSize(864,1536,false); // 3Dは少し小さく描いて拡大(書き出しを速くする)
/* ---------- 質感 ---------- */
const vn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),q=(m,n)=>h1(((m%p)+p)%p*1.37+((n%p)+p)%p*57.31+s);return mix(mix(q(i,j),q(i+1,j),u),mix(q(i,j+1),q(i+1,j+1),u),v)};
const fb=(x,y,p,s)=>{let r=0,a=.5;for(let o=0;o<5;o++){r+=a*vn(x*p,y*p,p,s+o*9.7);p*=2;a*=.5}return r/.97};
function patina(seed,amt,extra){const n=512,col=[],orm=[],bmp=[];const mk=()=>{const c=document.createElement('canvas');c.width=c.height=n;return[c,c.getContext('2d'),new ImageData(n,n)]};const A=mk(),B=mk(),C=mk();
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n,a=fb(u,v,4,seed),b=fb(u,v,9,seed+40),c=fb(u,v,24,seed+80),k=cl((a*.7+b*.3-(1-amt))*7+.5),d=cl((c-.42)*3),i=(y*n+x)*4;
  const br=[mix(104,206,b*.6+c*.4),mix(66,140,b*.6+c*.4),mix(30,66,b)],gr=[mix(34,128,d),mix(104,196,d*.8+b*.2),mix(92,168,d)],e=1-.45*cl(1-Math.abs(k-.5)*3);
  for(let q=0;q<3;q++)A[2].data[i+q]=mix(br[q],gr[q],k)*e;
  B[2].data[i]=255;B[2].data[i+1]=mix(84+c*70,225,k);B[2].data[i+2]=mix(245,25,k);const m=mix(120+c*40,110+d*130,k);C[2].data[i]=C[2].data[i+1]=C[2].data[i+2]=m;A[2].data[i+3]=B[2].data[i+3]=C[2].data[i+3]=255}
 const t=[A,B,C].map((q,i)=>{q[1].putImageData(q[2],0,0);const t=new T.CanvasTexture(q[0]);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.22,.22);t.anisotropy=4;if(!i)t.colorSpace=T.SRGBColorSpace;return t});
 const m=new T.MeshStandardMaterial({map:t[0],roughnessMap:t[1],metalnessMap:t[1],roughness:1,metalness:1,bumpMap:t[2],bumpScale:3,...extra});m.cv=A[0];return m}
const OLD=patina(3,.6),NEW=patina(21,.36),RAW=patina(50,.68,{bumpScale:8});
const IRON=new T.MeshStandardMaterial({color:'#7d8b90',metalness:.8,roughness:.45}),WOOD=new T.MeshStandardMaterial({color:'#2a1a10',roughness:.85}),SAND=new T.MeshStandardMaterial({color:'#4f7f78',roughness:1}),DARKB=new T.MeshStandardMaterial({color:'#241a10',roughness:.8,metalness:.3}),CLAY=new T.MeshStandardMaterial({color:'#8a6a4c',roughness:.95}),HAND=new T.MeshStandardMaterial({color:'#9a6748',roughness:.75}),CLOTH=new T.MeshStandardMaterial({color:'#7c1d15',roughness:1}),REDM=new T.MeshStandardMaterial({color:'#d8281c',roughness:.45,emissive:'#6a0d06'});
/* 映り込み用の簡単な部屋 */
const ENV=(()=>{const s=new T.Scene(),b=(c,k,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};s.background=new T.Color('#0a2e33');b('#ffe2b0',9,-6,7,5,6,4);b('#8fe6dc',4,8,3,3,3,8);b('#ffb060',3,0,-6,7,9,3);b('#cfeee6',3,2,9,-2,8,3);return new T.PMREMGenerator(R).fromScene(s,.03).texture})();
const grad=(a,b,c)=>{const t=new T.CanvasTexture(cvs(8,512,q=>{const l=q.createLinearGradient(0,0,0,512);l.addColorStop(0,a);l.addColorStop(.5,b);l.addColorStop(1,c);q.fillStyle=l;q.fillRect(0,0,8,512)}));t.colorSpace=T.SRGBColorSpace;return t};
function stage(bg,o={}){const s=new T.Scene();s.background=bg;s.environment=ENV;s.environmentIntensity=o.env??.7;if(o.fog)s.fog=new T.Fog(o.fog[0],o.fog[1],o.fog[2]);
 const k=new T.DirectionalLight(o.key??'#ffe6bf',o.ki??3.2);k.position.set(...(o.kp??[-5,8,9]));k.castShadow=true;k.shadow.mapSize.set(1024,1024);const b=o.sb??7;Object.assign(k.shadow.camera,{left:-b,right:b,top:b,bottom:-b,near:.5,far:40});k.shadow.bias=-.0006;k.shadow.normalBias=.03;k.shadow.radius=3;s.add(k);s.key=k;
 const r=new T.DirectionalLight(o.rim??'#5fe0d0',o.ri??1.6);r.position.set(6,2,-5);s.add(r);return s}
const add=(s,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;s.add(o);return o};
/* cy: 世界の注視点を画面のどの高さに置くか */
function look(p,l,fov=30,cy=720,s){cam.fov=fov;cam.near=.1;cam.far=300;cam.up.set(0,1,0);cam.position.copy(p);cam.lookAt(l);cam.setViewOffset(W,H,0,960-cy,W,H);cam.updateProjectionMatrix();R.render(s,cam);g.drawImage(R.domElement,0,0,W,H)}
const pj=v=>{const q=v.clone().project(cam);return[540+q.x*540,960-q.y*960]};
/* ---------- 歯車 ---------- */
function gearGeo(N,r,o={}){const th=o.th??r*1.5/N,s=new T.Shape(),cut=o.cut??N,j=o.wear??.1;
 for(let i=0;i<N;i++){const a=i/N*TAU,q=PI/N,w=o.lost?.(i)?-.4:1-j*h1(i+N),pt=(x,y)=>[Math.cos(y)*x,Math.sin(y)*x];const p=i<cut?[pt(r-th,a-q),pt(r+th*w,a+q*j*(h1(i+.3)-.5))]:[pt(r+th,a-q),pt(r+th,a)];if(!i)s.moveTo(...p[0]);else s.lineTo(...p[0]);s.lineTo(...p[1])}s.closePath();
 const hub=o.hub??r*.1,h=new T.Path();h.absarc(0,0,hub,0,TAU,true);s.holes.push(h);
 if(o.sp){const n=o.sp,ri=r*.27,ro=r*.8,hw=r*.075;for(let i=0;i<n;i++){const p=[],a0=i/n*TAU,a1=(i+1)/n*TAU,d0=Math.asin(hw/ro),d1=Math.asin(hw/ri);for(let k=0;k<=14;k++){const a=mix(a0+d0,a1-d0,k/14);p.push(new T.Vector2(Math.cos(a)*ro,Math.sin(a)*ro))}for(let k=0;k<=6;k++){const a=mix(a1-d1,a0+d1,k/6);p.push(new T.Vector2(Math.cos(a)*ri,Math.sin(a)*ri))}s.holes.push(new T.Path(p))}}
 const d=o.d??.22,b=Math.min(.03,th*.25),G=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:20});G.translate(0,0,-d/2);return G}
const M=.085; // 歯の大きさ(かみ合う歯車で共通)
function train(par,defs,mat=NEW){const L=[];for(const[n,pi,ph,z,sp]of defs){const r=M*n/2,p=L[pi],m=add(par,gearGeo(n,r,{th:M*.82,sp,d:.2,wear:.04}),mat);if(p){const D=p.r+r;m.position.set(p.m.position.x+Math.cos(ph)*D,p.m.position.y+Math.sin(ph)*D,z)}else m.position.set(0,0,z);
  add(m,new T.CylinderGeometry(r*.13+.05,r*.13+.05,.5,20).rotateX(PI/2),mat);L.push({m,r,n,p,ph})}
 return a=>L.forEach(q=>{q.a=q.p?q.ph+PI+PI/q.n-(q.p.a-q.ph)*q.p.n/q.n:a;q.m.rotation.z=q.a})}
/* ---------- かたまり ---------- */
const n3=(x,y,z,s)=>{const i=Math.floor(z),f=z-i,u=f*f*(3-2*f);return mix(vn(x+60,y+60,997,s+i*3.3),vn(x+60,y+60,997,s+i*3.3+3.3),u)};
function rock(sx,sy,sz,seed,side,flat){const G=new T.SphereGeometry(1,150,100),p=G.attributes.position,uv=G.attributes.uv;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const d=.74+.36*n3(x*1.6,y*1.6,z*1.6,seed)+.2*n3(x*4,y*4,z*4,seed+5)+.07*n3(x*11,y*11,z*11,seed+9);x*=d*sx;y*=d*sy;z*=d*sz;if(flat)z=Math.min(z,flat+.35*n3(x*1.3,y*1.3,2,seed)+.1*n3(x*5,y*5,1,seed));
  if(side){const c=(n3(y*1.2,z*1.2,1,31)-.5)*1.1+(n3(y*4,z*4,1,37)-.5)*.35;x=side>0?Math.max(x,c):Math.min(x,c)}p.setXYZ(i,x,y,z);uv.setXY(i,x+z*.6,y+z*.4)}G.computeVertexNormals();return G}
/* ---------- 海底 ---------- */
const FOG='#0b4a50',US=stage(grad('#178a8a','#0c535a','#062a31'),{fog:[FOG,9,34],key:'#d8fff0',ki:3.4,kp:[-4,10,6],env:.55,sb:9});
const bed=(()=>{const G=new T.PlaneGeometry(70,50,140,100).rotateX(-PI/2),p=G.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,(n3(x*.35,z*.35,0,3)-.5)*1.3+(n3(x*1.4,z*1.4,0,8)-.5)*.3+Math.sin(z*3+x*.4+n3(x*.5,z*.5,0,4)*5)*.04)}G.computeVertexNormals();return add(US,G,SAND,0,-2.6,0)})();
const LA=new T.Group(),LB=new T.Group(),WR=new T.Group();US.add(LA,LB,WR);
add(LA,rock(3.5,3.2,1.5,12,0,.55),RAW);const gA=add(LA,gearGeo(72,2.35,{sp:4,d:.26,wear:.3,th:.12,lost:i=>i>8&&i<12||i==40}),NEW,0,.1,.98);add(gA,new T.CylinderGeometry(.36,.36,.5,24).rotateX(PI/2),NEW);add(LA,gearGeo(26,.72,{d:.2,th:.1,wear:.3}),NEW,-1.95,-1.75,.92);
for(let i=0;i<9;i++){const a=h1(i+.7)*TAU,m=add(LA,new T.IcosahedronGeometry(.16+.2*h1(i+.2),1),RAW,Math.cos(a)*(2.2+h1(i)),.1+Math.sin(a)*(2.1+h1(i+5)*.7),.95);m.scale.z=.5}
const gl=new T.PointLight('#ffc256',0,9,1.4);gl.position.set(0,.2,2.4);US.add(gl);
const hL=add(LB,rock(2.7,2.3,1.7,40,-1),RAW),hR=add(LB,rock(2.7,2.3,1.7,40,1),RAW),gB=add(LB,gearGeo(54,1.75,{sp:4,d:.24,wear:.22,th:.12}),NEW);add(gB,new T.CylinderGeometry(.27,.27,.45,24).rotateX(PI/2),NEW);
/* 沈没船: 肋材と壺 */
const amph=new T.LatheGeometry([[0,-1.3],[.12,-1.25],[.2,-1],[.5,-.3],[.58,.15],[.46,.55],[.2,.8],[.17,1.2],[.26,1.28],[.26,1.36],[.14,1.36]].map(p=>new T.Vector2(...p)),24);
for(let i=0;i<8;i++){const m=add(WR,new T.TorusGeometry(3.3-.1*Math.abs(i-3),.15,8,26,PI*(.86-.2*h1(i))),WOOD,0,.5,-i*1.35);m.rotation.z=PI+.1*(h1(i+.3)-.5)+.18}
add(WR,new T.BoxGeometry(.4,.4,12),WOOD,.3,-2.7,-5);for(let i=0;i<4;i++){const m=add(WR,new T.BoxGeometry(.12,.55,9+h1(i)*2),WOOD,-3.1+.2*i,-.4-i*.62,-5);m.rotation.z=.2+i*.13}
for(let i=0;i<15;i++){const q=new T.Group();add(q,amph,CLAY);for(const s of[-1,1]){const h=add(q,new T.TorusGeometry(.26,.05,6,12,PI),CLAY,s*.28,.85,0);h.rotation.z=-s*PI/2}q.position.set((h1(i)-.5)*4.6,-2.15+.3*h1(i+.4),2.4-h1(i+.6)*7);q.rotation.set(1.2+h1(i+.1)*.6,h1(i+.8)*6,h1(i+.5)*2);q.scale.setScalar(.75);WR.add(q)}
const only=o=>[LA,LB,WR].forEach(x=>x.visible=x===o);
function motes(t,k=1){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=80+i*230+Math.sin(t*.35+i*2)*60,w=70+60*h1(i),l=g.createLinearGradient(0,0,0,1300);l.addColorStop(0,`rgba(150,240,220,${.2*k*(.6+.4*Math.sin(t*.7+i*1.9))})`);l.addColorStop(1,'rgba(90,200,190,0)');g.fillStyle=l;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w*2.4-260,1300);g.lineTo(x-w-260,1300);g.fill()}
 for(let i=0;i<70;i++){const s=1+h1(i)*3.2,x=(h1(i+.3)*W+Math.sin(t*.5+i)*26+t*7)%W,y=(h1(i+.6)*H+t*(7+13*h1(i+.9)))%H;g.fillStyle=`rgba(190,240,225,${k*(.12+.3*h1(i+.2))})`;g.beginPath();g.arc(x,y,s,0,7);g.fill()}g.restore()}
/* ---------- 明るい工房(復元)と暗い台 ---------- */
const TEAL=grad('#0d5257','#0a3b41','#04181c'),WS=stage(TEAL,{ki:3.6,sb:10,env:1.5}),back=add(WS,new T.PlaneGeometry(60,60),new T.MeshStandardMaterial({color:'#12555a',roughness:.95}),0,0,-1.6);
const G30=new T.Group(),MAC=new T.Group(),PL=new T.Group(),DV=new T.Group(),TR=new T.Group(),ONE=new T.Group(),grp=[G30,MAC,PL,DV,TR,ONE];WS.add(...grp);const show=(o,z=-1.6)=>{grp.forEach(x=>x.visible=x===o);back.position.z=z};
const thirty=[...Array(30)].map((_,i)=>{const n=[22,48,30,60,26,38,54,20,44,32][(i*7)%10],r=.3+n/60*.52,m=add(G30,gearGeo(n,r,{sp:n>40?4:0,d:.16,th:r*1.7/n,wear:.15,hub:r*.13}),i%3?NEW:OLD);m.position.set((i%5-2)*1.72,(2.5-Math.floor(i/5))*1.45,0);return m});
const cuts=[...Array(7)].map((_,i)=>{const m=add(MAC,gearGeo(40,4,{cut:20+i,d:.7,th:.3,wear:.1,sp:4}),NEW);return m});
const file=new T.Group();MAC.add(file);add(file,new T.CylinderGeometry(.24,.24,3.6,3).rotateX(PI/2),IRON,0,0,0);add(file,new T.CylinderGeometry(.3,.2,1.8,16).rotateX(PI/2),WOOD,0,0,2.5);
/* 文字の板 */
{const c=cvs(1024,1280,(q,c)=>{q.fillStyle='#fff';q.fillRect(0,0,1024,1280);q.fillStyle='#000';q.font=F(50);q.textAlign='center';q.textBaseline='middle';for(let y=0;y<21;y++)for(let x=0;x<21;x++){if(h1(y*31+x+.2)<.05)continue;q.fillText(GK[Math.floor(h1(y*77+x*3.1)*24)],34+x*48+(h1(x+y*9)-.5)*7,44+y*60+(h1(x*5+y)-.5)*6)}});
 const mp=cvs(1024,1280,q=>{q.fillStyle=q.createPattern(RAW.cv,'repeat');q.scale(1.4,1.4);q.fillRect(0,0,1024,1280);q.setTransform(1,0,0,1,0,0);q.fillStyle='rgba(120,70,20,.28)';q.fillRect(0,0,1024,1280);q.globalCompositeOperation='multiply';q.filter='blur(1px)';q.globalAlpha=.88;q.drawImage(c,0,0)}),bp=cvs(1024,1280,q=>{q.filter='blur(1.5px)';q.drawImage(c,0,0)});
 const tx=(c,s)=>{const t=new T.CanvasTexture(c);t.anisotropy=8;if(s)t.colorSpace=T.SRGBColorSpace;return t};const m=new T.MeshStandardMaterial({map:tx(mp,1),bumpMap:tx(bp),bumpScale:9,metalness:.45,roughness:.5});
 const e=[];for(let i=0;i<64;i++){const a=i/64*TAU,c=Math.cos(a),s=Math.sin(a),k=1/Math.max(Math.abs(c)/3.5,Math.abs(s)/4.4)*(.9+.1*h1(i));e.push(new T.Vector2(c*k,s*k))}
 const G=new T.ExtrudeGeometry(new T.Shape(e),{depth:.25,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1}),p=G.attributes.position,u=G.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/7.2+.5,p.getY(i)/9+.5);add(PL,G,m)}
/* 復元した装置 */
const ringG=(a,b,d)=>{const s=new T.Shape();s.absarc(0,0,b,0,TAU);const h=new T.Path();h.absarc(0,0,a,0,TAU,true);s.holes.push(h);return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:64})};
add(DV,new T.BoxGeometry(7.4,10.2,.5),WOOD,0,-1.1,-.75);for(const x of[-3.6,3.6])add(DV,new T.BoxGeometry(.3,10.2,2),WOOD,x,-1.1,0);for(const y of[-6.1,3.9])add(DV,new T.BoxGeometry(7.5,.3,2),WOOD,0,y,0);
const dvSpin=train(DV,[[64,0,0,.05,4],[30,0,-PI/2-.42,.05],[36,1,-.22,.05,4],[18,2,.9,.05]].map((d,i)=>i?d:[64,-1,0,.05,4]));
add(DV,ringG(2.95,3.42,.12),NEW,0,0,.6);for(let i=0;i<60;i++){const a=i/60*TAU,m=add(DV,new T.BoxGeometry(i%5?.16:.34,.035,.03),DARKB,Math.cos(a)*3.2,Math.sin(a)*3.2,.73);m.rotation.z=a}
const hand1=new T.Group();DV.add(hand1);hand1.position.z=.9;add(hand1,new T.BoxGeometry(3.4,.13,.07),REDM,1.45,0,0);add(hand1,new T.CylinderGeometry(.3,.3,.16,24).rotateX(PI/2),NEW);
const crank=new T.Group();DV.add(crank);crank.position.set(3.7,-2.6,.2);add(crank,new T.CylinderGeometry(.17,.17,1.2,16).rotateZ(PI/2),NEW,.5,0,0);add(crank,new T.BoxGeometry(.18,1.7,.34),NEW,1.1,.7,0);const knob=new T.Group();crank.add(knob);knob.position.set(1.1,1.4,0);add(knob,new T.CylinderGeometry(.17,.17,1.3,16).rotateZ(PI/2),WOOD,.7,0,0);
{const cap=(r,l,m,x,y,z,rx,ry,rz)=>{const o=add(knob,new T.CapsuleGeometry(r,l,6,12),m,x,y,z);o.rotation.set(rx,ry,rz);return o};for(let i=0;i<4;i++){cap(.16,.42,HAND,.42+i*.3,.12,.3,.35,0,0);cap(.15,.3,HAND,.42+i*.3,.3,.02,PI/2,0,0)}const p=cap(.42,.5,HAND,.88,-.1,-.28,0,0,PI/2);p.scale.set(1,1,.75);cap(.17,.5,HAND,.5,-.32,.2,0,.3,1.1);cap(.33,1.4,HAND,1.5,-1,-.45,0,0,.62);cap(.6,3.4,CLOTH,3.1,-3.2,-.6,0,0,.62)}
const trSpin=train(TR,[[64,-1,0,0,4],[26,0,.95,0],[48,1,1.9,0,4],[36,0,-1.0,0,4],[22,3,-2.2,0],[40,0,PI+.9,0,4],[20,5,PI*.62,0]]);
const one=add(ONE,gearGeo(56,2.3,{sp:4,wear:.25,th:.13,d:.3,lost:i=>i>20&&i<24}),OLD);add(one,new T.CylinderGeometry(.35,.35,.5,24).rotateX(PI/2),OLD);
/* ---------- 2D 部品 ---------- */
const big=(s,x,y,f,c=BONE,o='#04181c')=>{g.save();g.font=F(f);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=24;g.strokeStyle=o;g.lineWidth=f*.15;g.strokeText(s,x,y);g.shadowBlur=0;g.fillStyle=c;g.fillText(s,x,y);g.restore()};
const bgv=(...c)=>{const l=g.createLinearGradient(0,0,0,H);c.forEach((x,i)=>l.addColorStop(i/(c.length-1),x));g.fillStyle=l;g.fillRect(0,0,W,H)};
const pat=g.createPattern(NEW.cv,'repeat'),disc=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,b,0,TAU);if(a)g.arc(x,y,a,0,TAU,true);g.fill()};
const gear2=(x,y,r,n,a,c,hole=.2)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();for(let i=0;i<n;i++){const q=i/n*TAU,d=PI/n;g.lineTo(Math.cos(q-d)*r*.93,Math.sin(q-d)*r*.93);g.lineTo(Math.cos(q)*r*1.05,Math.sin(q)*r*1.05)}g.closePath();g.moveTo(r*hole,0);g.arc(0,0,r*hole,0,TAU,true);g.fill('evenodd');g.restore()};
const limb=(p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(q=>g.lineTo(...q));g.closePath();g.fill()};
const glow=(x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const wave=(y,a,l,sp,c,t,foam)=>{const f=x=>y+Math.sin(x/l+t*sp)*a+Math.sin(x/l*2.3-t*sp*1.4)*a*.35;g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=12)g.lineTo(x,f(x));g.lineTo(W,H);g.fill();if(foam){g.strokeStyle=foam;g.lineWidth=5;g.beginPath();for(let x=0;x<=W;x+=12)g.lineTo(x,f(x));g.stroke()}return f};
function boat(x,y,s,r,sail=1){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);poly([[-190,-30],[-150,40],[130,40],[205,-45],[120,-18],[-120,-14]],'#080f10');g.fillStyle=RED;g.fillRect(-150,-8,270,9);limb([[-10,-10],[0,-330]],11,'#080f10');limb([[-120,-60],[95,-320]],8,'#080f10');if(sail)poly([[-112,-66],[88,-312],[110,-50]],'#cfc4a6');limb([[190,-45],[0,-325],[-180,-30]],3,'#080f10');for(const a of[-80,40,85]){g.fillStyle='#080f10';g.beginPath();g.arc(a,-62,13,0,7);g.fill();limb([[a,-45],[a,-15]],22,'#080f10')}g.restore()}
function rain(t,n){g.strokeStyle='rgba(190,225,220,.32)';g.lineWidth=3;g.beginPath();for(let i=0;i<n;i++){const x=(h1(i)*1500+3000-t*700)%1500-100,y=(h1(i+.5)*2000+t*2100)%2000;g.moveTo(x,y);g.lineTo(x-24,y+74)}g.stroke()}
function clouds(t,a){for(let i=0;i<26;i++)glow((h1(i)*1500+t*40)%1500-200,60+h1(i+.4)*420,170+h1(i+.7)*190,i%2?'4,18,22':'40,82,84',a)}
const mane=(y,c)=>{g.strokeStyle=c;g.lineWidth=9;g.lineCap='butt';g.lineJoin='miter';g.beginPath();for(let x=-20;x<W+80;x+=80){g.moveTo(x,y+60);g.lineTo(x,y);g.lineTo(x+60,y);g.lineTo(x+60,y+42);g.lineTo(x+26,y+42);g.lineTo(x+26,y+22);g.moveTo(x,y+60);g.lineTo(x+80,y+60)}g.stroke()};
function runner(x,y,s,p){g.save();g.translate(x,y);g.scale(s,s);const c='#120d0a',S=Math.sin(p),C=Math.cos(p);g.fillStyle=c;g.beginPath();g.ellipse(34,-232,27,33,.15,0,7);g.fill();poly([[54,-238],[74,-222],[54,-214]],c);limb([[24,-200],[20,-165]],24,c);poly([[-26,-180],[62,-184],[24,-62],[-22,-66]],c);limb([[-14,-168],[-62-14*S,-118],[-24-40*S,-86]],20,c);limb([[48,-168],[92+12*S,-134],[118,-186+16*C]],20,c);limb([[2,-66],[78+16*S,-26],[52+30*S,64]],30,c);limb([[52+30*S,64],[92+30*S,70]],16,c);limb([[-4,-66],[-44-14*S,14],[-130,2+22*C]],30,c);limb([[-130,2+22*C],[-148,34+22*C]],16,c);limb([[2,-150],[22,-120],[14,-88]],3,'#c8402c');g.restore()}
/* 時刻 */
const q=(i,n)=>at(i,n)-.04,hE=at('hook','end'),t1=q('hook',1),b1=q('b',1),c0=q('c',0),d0=q('d',0),d1=q('d',1),d2=q('d',2),d3=q('d',3),e0=q('e',0),e2=q('e2',0),f0=q('f',0),f2=q('f2',0),g0=q('g',0),g2=q('g2',0),g3=q('g2',1),h0=q('h',0),hh=q('h',1),h2=q('h',2),i0=q('i',0),i1=q('i',1),j0=q('j',0),j1=q('j',1),k0=q('k',0),k1=q('k',1),l0=q('l',0),l1=q('l',1),m0=q('m',0),mE=at('m','end');
function sunk(t,p,l,o={}){only(LA);LA.position.set(0,o.y??0,0);LA.rotation.set(-.12,o.ry??0,.06);gA.rotation.z=o.a??.3;gl.intensity=o.g??0;US.key.intensity=o.k??3.4;look(p,l,34,o.cy??700,US);motes(t,o.m??1)}
await run({
 scenes:[
  [0,t1,(t,k)=>{sunk(t,V(mix(-1.2,.1,eio(k)),1.0,mix(18.8,16.4,eo(k))),V(0,.1,0),{ry:mix(-.22,-.05,k),a:.3+t*.12,g:42+8*eo(k)+6*Math.sin(t*5),k:2.1});small('※復元イメージ',1)}],
  [t1,hE,(t,k)=>{sunk(t,V(mix(2.6,1.4,k),-1.2,mix(11.5,10,k)),V(.3,.2,0),{ry:.16,a:.55+t*.12,g:38+12*Math.sin(t*4),k:2.1,cy:740});small('※復元イメージ',1)}],
  // 年表: 千年以上の空白
  [hE,b1,(t,k)=>{show(TR,-3);trSpin(t*.5);WS.key.intensity=3.6;look(V(mix(-3,-1,k),mix(-3,-1.5,k),mix(17,22,k)),V(0,.2,0),34,720,WS);small('※復元イメージ',1)}],
  [b1,c0,(t,k)=>{bgv('#0d5257','#0a3b41','#04181c');const o=eio(P(t,b1,b1+1.75)),X=x=>200+x-o*1750,y=760;g.strokeStyle='#c98f47';g.lineWidth=14;g.beginPath();g.moveTo(X(0),y);g.lineTo(X(2450),y);g.stroke();
    for(let i=0;i<=24;i++){const x=X(i*100);if(x<-60||x>W+60)continue;g.fillStyle='#c98f47';g.fillRect(x-3,y-(i%5?22:44),6,i%5?44:88)}
    gear2(X(0),y-190,130,36,t*.8,pat);big('2000年前',X(20),y+130,76,BONE);
    for(let i=0;i<6;i++){const x=X(420+i*290);if(x<-180||x>W+180)continue;g.save();g.globalAlpha=.75;g.strokeStyle=PAPER;g.lineWidth=5;g.setLineDash([16,14]);g.beginPath();g.arc(x,y-190,96,0,7);g.stroke();txt('未発見',x,y-190,F(50),PAPER);g.restore()}
    const e=X(2130);if(e<W+300){g.fillStyle='#0a0f0f';poly([[e-70,y-20],[e-70,y-300],[e,y-400],[e+70,y-300],[e+70,y-20]],'#071011');disc(e,y-250,0,48,PAPER);limb([[e,y-250],[e,y-284]],7,INK);limb([[e,y-250],[e+24,y-240]],7,INK);big('14世紀の塔時計',Math.min(e,790),y+130,62,BONE)}
    const kk=P(t,b1+.1,b1+1.75);g.globalAlpha=P(t,b1+.05,b1+.25);big('空白 '+Math.floor(eio(kk)*100)*10+'年'+(kk>=1?'以上':''),540,1060,kk>=1?118:104,YEL);g.globalAlpha=1}],
  // 影絵の歯車
  [c0,d0,(t,k)=>{bgv('#2a0906','#8f1c12','#2a0906');glow(540,700,760,'255,190,70',.95);const s=mix(1,1.09,k);g.save();g.translate(540,700);g.scale(s,s);gear2(0,0,440,56,t*.22,'#0a0705',.09);gear2(-475,-385,176,22,-t*.22*56/22+.07,'#0a0705',.2);gear2(440,440,166,21,-t*.22*56/21+.1,'#0a0705',.2);g.restore();big('誰が？',540,700,mix(270,250,eo(P(t,c0,c0+.25))),BONE,'#0a0705')}],
  // 1900年の嵐
  [d0,d1,(t,k)=>{bgv('#16393d','#2c6265','#0b2a2e');clouds(t,.5);const fl=Math.max(0,1-Math.abs(t-d0-.55)*7)+Math.max(0,1-Math.abs(t-d0-.8)*9);if(fl>0){g.fillStyle=`rgba(220,255,245,${fl*.55})`;g.fillRect(0,0,W,H);pen([[820,0],[770,150],[840,240],[760,390],[800,470],[730,640]],1,11,BONE)}
    wave(800,50,190,1.6,'#1d5a5e',t,'rgba(200,235,225,.3)');const f=wave(930,85,230,2.1,'#12474c',t,'rgba(215,240,230,.45)'),x=mix(500,580,k);boat(x,f(x)-10,1.25,Math.sin(t*2.6)*.24);wave(1020,75,170,2.8,'#0b363b',t,'rgba(215,240,230,.6)');wave(1220,60,210,3.2,'#06262a',t);rain(t,170);big('1900年',540,400,210,YEL)}],
  // 島かげへ
  [d1,d2,(t,k)=>{bgv('#527f7c','#9db6a2','#1c5257');clouds(t,.22);poly([[1090,960],[1090,330],[1010,350],[930,300],[850,390],[800,380],[740,520],[690,560],[660,720],[600,790],[560,960]],'#2a3a35');poly([[1090,960],[1090,470],[980,450],[900,560],[850,700],[790,800],[760,960]],'#172825');
    for(let i=0;i<14;i++){g.strokeStyle='rgba(200,210,180,.13)';g.lineWidth=5;g.beginPath();g.moveTo(690+i*27,900-h1(i)*330);g.lineTo(675+i*27,940);g.stroke()}
    const f=wave(935,16,150,1,'#1c6a6c',t,'rgba(230,245,235,.6)'),x=mix(180,500,eo(k));boat(x,f(x)-8,.82,Math.sin(t*1.5)*.05);wave(1030,24,190,1.3,'#114b50',t,'rgba(230,245,235,.35)');wave(1200,26,210,1.6,'#08343a',t);rain(t,45*(1-k)|0);
    const a=eo(P(t,d1+.25,d1+.55));g.globalAlpha=a;big('アンティキティラ島',540,mix(200,250,a)+150,92,BONE);pen([[860,470],[860,590]],a,10);disc(860,470,0,26,RED);g.globalAlpha=1}],
  // 潜水士
  [d2,d3,(t,k)=>{bgv('#36b0a4','#0e6468','#042229');motes(t,1.5);const y=mix(560,790,eo(k)*.5+k*.5),x=540+Math.sin(t*1.3)*14,c='#03171b';glow(x+70,y+280,460,'255,214,90',.22);
    pen(spl([[x+10,y-120],[x+60,y-330],[x-20,y-560],[x+60,-40]]),1,9,'#0a2226');g.save();g.translate(x,y);g.rotate(.12);g.scale(1.45,1.45);const s=Math.sin(t*3.4);
    limb([[-22,60],[-40-12*s,140],[-64-22*s,214]],46,c);limb([[24,60],[44+10*s,138],[26+24*s,212]],46,c);poly([[-100-22*s,206],[-40-22*s,206],[-36-22*s,240],[-110-22*s,240]],c);poly([[0+24*s,206],[56+24*s,206],[72+24*s,240],[0+24*s,240]],c);poly([[-62,-46],[62,-46],[54,80],[-54,80]],c);limb([[-50,-26],[-104,34],[-92,96]],36,c);limb([[50,-26],[112,10],[150,72]],36,c);
    disc(0,-88,0,58,'#a9783a');disc(0,-88,0,58,'rgba(5,30,32,.35)');poly([[-66,-52],[66,-52],[76,-24],[-76,-24]],'#8a5f2c');disc(8,-90,0,30,c);g.strokeStyle='#d9a75c';g.lineWidth=7;g.beginPath();g.arc(8,-90,31,0,7);g.stroke();disc(20,-100,0,9,YEL);disc(156,88,0,20,YEL);g.restore();glow(x+215,y+150,150,'255,220,110',.8);
    for(let i=0;i<22;i++){const p=(t*.55+h1(i))%1;g.strokeStyle=`rgba(225,255,245,${.75*(1-p)})`;g.lineWidth=4;g.beginPath();g.arc(x-80+Math.sin(i+p*9)*34,y-130-p*760,5+16*h1(i+.4)*(.5+p),0,7);g.stroke()}small('※イメージ',1)}],
  [d3,e0,(t,k)=>{only(WR);gl.intensity=130;gl.distance=16;gl.position.set(mix(-3,1.8,eio(k)),1.1,mix(4.2,1.5,k));US.key.intensity=1.5;look(V(mix(-2.6,.6,k),1.2,mix(15,12,k)),V(0,-1,-2),40,760,US);gl.distance=9;gl.position.set(0,.2,2.4);motes(t);small('※イメージ',1)}],
  // かたまり → 割れる
  [e0,e2,(t,k)=>{only(LB);gB.visible=false;hL.position.set(0,0,0);hR.position.set(0,0,0);hL.rotation.set(0,0,0);hR.rotation.set(0,0,0);LB.position.set(0,-.2+Math.sin(t*1.4)*.06,0);LB.rotation.set(.1,mix(-1,-.15,eo(k)),.05);gl.intensity=0;US.key.intensity=5;look(V(0,1.2,mix(19,16,k)),V(0,-.1,0),34,740,US);motes(t);gB.visible=true;small('※イメージ',1)}],
  [e2,f0,(t,k)=>{only(LB);const o=eo(P(t,e2+.35,e2+1.35)),r=k<.12?Math.sin(t*70)*.03:0;LB.position.set(r,-.1,0);LB.rotation.set(.04,0,0);hL.position.set(-.02-o*2.35,-.1*o,.3*o);hR.position.set(.02+o*2.35,-.2*o,.3*o);hL.rotation.set(0,o*.5,o*.2);hR.rotation.set(0,-o*.5,-o*.2);gB.rotation.z=t*.35;gB.position.set(0,0,o*1.2);gB.scale.setScalar(mix(.75,1.12,o));gl.intensity=o*46;gl.position.set(0,.5,4);US.key.intensity=4;look(V(0,.5,mix(17,14.5,k)),V(0,0,0),34,720,US);gl.position.set(0,.2,2.4);
    motes(t);for(let i=0;i<40;i++){const p=P(t,e2+.35,e2+1.7),a=h1(i)*TAU,d=eo(p)*(200+500*h1(i+.3));if(p>0&&p<1)disc(540+Math.cos(a)*d,720+Math.sin(a)*d+p*p*200,0,(3+9*h1(i+.8))*(1-p),i%3?'#7fc0a8':'#d9a75c')}small('※イメージ',1)}],
  // 30個
  [f0,f2,(t,k)=>{show(G30,-.5);thirty.forEach((m,i)=>{const p=P(t,f0-.05+i*.03,f0+.2+i*.03);m.scale.setScalar(Math.max(.001,eo(p)*(1+.25*Math.sin(p*PI))));m.rotation.z=(i%2?1:-1)*t*.7+i});WS.key.intensity=3.8;look(V(0,-1.5,mix(27.5,26.2,k)),V(0,0,0),34,710,WS);small('※大きさと並びはイメージ',1)}],
  // 歯を刻む
  [f2,g0,(t,k)=>{show(MAC,-2.5);const s=(t-f2)*2.3,n=Math.min(6,Math.floor(s)),u=s-n,st=TAU/40;cuts.forEach((m,i)=>{m.visible=i==n;m.rotation.z=PI*.5-(19.5+n-eio(cl(u*4))*0)*st+ (n?st*(1-eio(cl(u*5))):0)});file.position.set(0,4.02+.12*(1-cl(u*1.3)),Math.sin(t*17)*.85+.6);file.rotation.set(.12,0,PI);WS.key.intensity=4;look(V(mix(-6.2,-5.4,k),6.6,mix(9,8,k)),V(.1,3.6,.5),30,740,WS);
    const o=pj(V(0,3.9,.4));for(let i=0;i<26;i++){const p=(t*2.2+h1(i))%1,a=-PI*h1(i+.4);disc(o[0]+Math.cos(a)*p*230,o[1]+Math.sin(a)*p*150+p*p*330,0,5*(1-p)+1,i%2?YEL:'#d9a75c')}small('※再現イメージ',1)}],
  // 噂を消す
  [g0,g2,(t,k)=>{g.fillStyle='#f2b91e';g.fillRect(0,0,W,H);g.save();g.translate(540,620);for(let i=0;i<24;i++){g.rotate(TAU/24);g.fillStyle=i%2?'rgba(216,40,28,.0)':'rgba(255,232,140,.55)';g.beginPath();g.moveTo(0,0);g.lineTo(1500,-98);g.lineTo(1500,98);g.fill()}g.restore();const y=530+Math.sin(t*3)*16;poly([[430,y+40],[650,y+40],[840,1130],[240,1130]],'rgba(255,250,225,.85)');gear2(540,930+Math.sin(t*3)*20,120,26,t,INK,.25);
    g.fillStyle='#8fae9f';g.beginPath();g.ellipse(540,y-60,150,125,0,PI,TAU);g.fill();g.fillStyle=INK;g.beginPath();g.ellipse(540,y,370,82,0,0,7);g.fill();for(let i=-2;i<3;i++)disc(540+i*130,y+8,0,19,(Math.floor(t*6)+i)%2?RED:'#fff2b0');
    big('ウワサ',540,330,96,BONE,INK);const a=P(t,g0+.95,g0+1.2),b=P(t,g0+1.2,g0+1.45);if(a)pen(spl([[150,390],[420,640],[940,1130]]),a,46);if(b)pen(spl([[930,390],[640,690],[150,1130]]),b,46)}],
  // 文字の板
  [g2,g3,(t,k)=>{show(PL);PL.rotation.set(-.12,mix(-.62,-.12,eo(k)),.03);WS.key.position.set(mix(-9,7,k),5,5);WS.key.intensity=4.6;look(V(0,0,mix(29,25.5,k)),V(0,0,0),34,730,WS);small('※文字の並びはイメージ',1)}],
  [g3,h0,(t,k)=>{show(PL);PL.rotation.set(-.5,.35,.1);WS.key.position.set(mix(-8,6,k),4,4);WS.key.intensity=5;look(V(mix(-1.6,1.2,k),-2,8.5),V(mix(-1,.9,k),.5,0),34,720,WS);WS.key.position.set(-5,8,9);small('※文字の並びはイメージ',1)}],
  // 復元機
  [h0,hh,(t,k)=>{show(DV,-5);dvSpin(t*.25);hand1.rotation.z=1.1-t*.1;crank.rotation.x=.6;knob.rotation.x=-.6;WS.key.intensity=mix(1,4.2,eo(P(t,h0,h0+.5)));look(V(mix(-10,-3,eio(k)),2,mix(32,34,k)),V(1.1,-1.1,0),32,740,WS);small('※復元イメージ',1)}],
  [hh,h2,(t,k)=>{show(DV,-5);const a=(t-hh)*4.4+.6;dvSpin(-a*.35);hand1.rotation.z=1-a*.35;crank.rotation.x=a;knob.rotation.x=-a;WS.key.intensity=4.2;look(V(mix(9.5,8,k),1,25),V(3.3,-1.3,0),32,740,WS);small('※復元イメージ',1)}],
  // 日食
  [h2,i0,(t,k)=>{const e=eio(P(t,h2+.05,h2+1.55)),x=540,y=715,d=(1-e)*430;bgv('#0b3b42','#072a30','#03161a');if(e<1){g.fillStyle=`rgba(40,130,130,${.55*(1-e)})`;g.fillRect(0,0,W,H)}
    disc(x,y,392,475,pat);disc(x,y,392,475,'rgba(20,10,0,.18)');g.strokeStyle='rgba(20,12,4,.85)';for(let i=0;i<72;i++){const a=i/72*TAU,l=i%6?26:52;g.lineWidth=i%6?4:8;g.beginPath();g.moveTo(x+Math.cos(a)*394,y+Math.sin(a)*394);g.lineTo(x+Math.cos(a)*(394+l),y+Math.sin(a)*(394+l));g.stroke()}
    const ma=-PI/4,pu=e>.97?1+.12*Math.sin(t*14):1;g.save();g.translate(x+Math.cos(ma)*434,y+Math.sin(ma)*434);g.rotate(ma);g.fillStyle=RED;g.scale(pu,pu);g.beginPath();g.arc(0,0,36,0,7);g.fill();g.strokeStyle=BONE;g.lineWidth=6;g.stroke();g.restore();
    const f=eo(P(e,.9,1));glow(x,y,390,'255,214,110',.45+.35*f);if(f){g.save();g.globalAlpha=f;g.translate(x,y);for(let i=0;i<40;i++){g.rotate(TAU/40);const l=260+90*h1(i)+12*Math.sin(t*3+i);poly([[190,-13],[l,0],[190,13]],'rgba(255,240,200,.35)')}g.restore()}
    disc(x,y,0,212,YEL);g.save();g.beginPath();g.arc(x,y,390,0,7);g.clip();disc(x+d,y-d*.28,0,208,'#050d10');g.restore();
    const a=mix(-PI*2.05,ma,e);g.save();g.translate(x,y);g.rotate(a);poly([[222,-15],[352,-15],[352,-36],[396,0],[352,36],[352,15],[222,15]],RED);g.restore();small('※イメージ',1)}],
  // 4周らせん 223マス
  [i0,i1,(t,k)=>{bgv('#0d5257','#0a3b41','#04181c');const x=540,y=803,r0=120,dr=53,N=223,TT=4,p=eio(P(t,i0+.15,i0+2.6));disc(x,y+16,0,376,'rgba(0,0,0,.35)');disc(x,y,0,373,pat);disc(x,y,0,373,'rgba(18,10,2,.42)');
    for(let i=0;i<N;i++){const a0=i/N*TT*TAU-PI/2,a1=(i+1)/N*TT*TAU-PI/2,q0=r0+dr*i/N*TT,on=i<p*N;g.beginPath();g.arc(x,y,q0,a0,a1);g.arc(x,y,q0+dr-9,a1,a0,true);g.closePath();g.fillStyle=on?(i+1>p*N&&p<1?RED:'#ffd23c'):'rgba(232,220,192,.16)';g.fill();g.strokeStyle='#1d1206';g.lineWidth=3;g.stroke()}
    const an=p*TT*TAU-PI/2,rr=r0+dr*p*TT+26;limb([[x,y],[x+Math.cos(an)*rr,y+Math.sin(an)*rr]],11,RED);disc(x,y,0,34,RED);disc(x,y,0,12,BONE);const c=Math.round(p*N);big(c+'マス',540,298,c==N?116:104,YEL);big('4周のらせん　1マス＝1か月',540,398,54,BONE)}],
  [i1,j0,(t,k)=>{show(TR,-1);trSpin(t*.8);WS.key.intensity=4;look(V(mix(1.6,.2,k),mix(-6,-3,k),mix(9,20,eio(k))),V(mix(1.5,0,k),mix(1,.2,k),0),36,720,WS);small('※復元イメージ',1)}],
  // 4年の目盛り
  [j0,j1,(t,k)=>{bgv('#7d170e','#b3271a','#5c0f08');const x=540,y=700,r=400,p=eio(P(t,j0+.1,j1-.25))*4;disc(x,y,0,r+34,INK);for(let i=0;i<4;i++){const a=i*PI/2-PI/2,f=cl(p-i);g.fillStyle=PAPER;g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a,a+PI/2);g.fill();g.fillStyle=YEL;g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a,a+PI/2*f);g.fill()}
    g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);g.stroke();for(let i=0;i<4;i++){const a=i*PI/2-PI/4;txt((i+1)+'年目',x+Math.cos(a)*240,y+Math.sin(a)*240,F(84),INK)}const a=p*PI/2-PI/2;limb([[x,y],[x+Math.cos(a)*(r-20),y+Math.sin(a)*(r-20)]],20,RED);disc(x,y,0,44,INK);disc(x,y,0,16,RED);small('※模式図',1)}],
  [j1,k0,(t,k)=>{g.fillStyle='#c8623a';g.fillRect(0,0,W,H);g.globalAlpha=.12;g.fillStyle=pat;g.fillRect(0,0,W,H);g.globalAlpha=1;g.fillStyle='#120d0a';g.fillRect(0,0,W,300);g.fillRect(0,1120,W,800);mane(325,'#120d0a');mane(1030,'#120d0a');const o=mix(-120,60,k);for(let i=-1;i<4;i++)runner(130+i*390+o,840,1.45,t*9+i*1.9);limb([[0,958],[W,958]],10,'#120d0a');small('※イメージ(古代の競技)',1)}],
  // 空を見る人
  [k0,k1,(t,k)=>{bgv('#03151c','#0b4a52','#2b8a80');for(let i=0;i<900;i++){const r=60+Math.sqrt(h1(i*1.731+9))*1250,a=h1(i*3.17+2.4)*TAU+t*.05,x=640+Math.cos(a)*r,y=480+Math.sin(a)*r;if(y>1150||x<0||x>W||y<0)continue;const s=1.6+4.6*h1(i*2.3+.8)**4;disc(x,y,0,s*(1+.2*Math.sin(t*5+i)),h1(i+.2)>.85?YEL:BONE)}
    const c='#020c10';poly([[0,1130],[200,1080],[430,1050],[640,1060],[860,1110],[1080,1090],[1080,1920],[0,1920]],c);g.save();g.translate(480,1060);g.scale(1.25,1.25);disc(-6,-262,0,30,c);limb([[0,-236],[2,-200]],20,c);poly([[-38,-206],[36,-206],[58,10],[-56,10]],c);limb([[28,-190],[90,-236],[142,-306]],20,c);limb([[-30,-190],[-52,-120],[-38,-70]],20,c);g.restore()}],
  [k1,l0,(t,k)=>{const z=mix(1,1.08,k),c='#0b0604';bgv('#2b1408','#5a2a10','#1a0c05');g.save();g.translate(540,700);g.scale(z,z);g.translate(-540,-700);g.fillStyle='#062c33';g.fillRect(110,330,300,360);for(let i=0;i<34;i++)disc(120+h1(i)*280,340+h1(i+.4)*340,0,1.5+3*h1(i+.7)**2,BONE);g.strokeStyle=c;g.lineWidth=22;g.strokeRect(110,330,300,360);limb([[260,330],[260,690]],12,c);
    const fl=.9+.06*Math.sin(t*13)+.04*Math.sin(t*23);glow(800,640,640*fl,'255,176,60',.95);poly([[740,960],[860,960],[840,900],[760,900]],c);limb([[800,900],[800,720]],16,c);poly([[730,720],[870,720],[840,752],[760,752]],c);g.fillStyle='#fff3c0';g.beginPath();g.ellipse(800,672+4*fl,18,48*fl,0,0,7);g.fill();
    const s=Math.sin(t*11)*18;disc(330,560,0,72,c);poly([[394,568],[411,592],[390,600]],c);limb([[300,610],[270,690]],60,c);poly([[180,700],[262,640],[356,680],[400,1010],[120,1010]],c);gear2(610,856,112,30,Math.floor(t*2)*.105,'#ffbe55',.2);limb([[320,720],[420,850],[520+s,790]],46,c);limb([[470+s,812],[700+s,742]],13,'#05090a');limb([[260,740],[390,930],[520,920]],46,c);g.fillStyle=c;g.fillRect(-60,960,1200,46);g.fillRect(150,1000,60,400);g.fillRect(880,1000,60,400);g.restore();small('※イメージ',1)}],
  // 名札
  [l0,m0,(t,k)=>{show(ONE,-1.4);one.rotation.z=t*.06;WS.key.intensity=3.4;look(V(mix(-1.5,-.4,k),.6,20),V(0,0,0),30,560,WS);g.save();g.translate(540,970);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=40;g.shadowOffsetY=18;g.fillStyle=PAPER;g.fillRect(-400,-130,800,280);g.shadowColor='transparent';g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(-380,-110,760,240);txt('作った人',-345,-58,F(54),INK,'left');limb([[-330,92],[330,92]],5,INK);
    const o=eo(P(t,l1,l1+.2));if(o){g.globalAlpha=o;txt('？',0,18,F(mix(260,160,o)),RED)}else if(Math.floor(t*3)%2)limb([[-318,8],[-318,74]],7,INK);g.restore()}],
  // 海底へもどり、止まる
  [m0,DUR+.1,(t,k)=>{const s=P(t,m0,mE),a=.3+1.5*(1-(1-s)**2.2);sunk(t,V(mix(.6,-.5,eio(k)),1.2,mix(14,23,eio(k))),V(0,mix(.1,.4,k),0),{ry:mix(.1,-.12,k),a,g:mix(24,3,eio(P(t,m0+1.5,mE+.6))),k:mix(2.4,1.9,k),cy:700})}]],
 hook:{rows:[['2000年前の'],['計算機',1]],end:hE},
 shakes:[0,d0,e2+.35,g0+1.0,g0+1.25,h2+1.5,i0+2.6]});
