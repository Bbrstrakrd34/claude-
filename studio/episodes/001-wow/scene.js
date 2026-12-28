// 001 WOW!シグナル (返事はほとんど反対側に送られた)
import {T,W,H,g,RED,PAPER,INK,BONE,cl,P,mix,eo,eio,h1,F,MONO,V,R,cam,shot,sky,ES,ll,props,earthShot,HS,HC,hm,paperTex,txt,pen,spl,starfield,tag,small,at,DUR,run} from '/engine/lib.js';
// 送信パルス
const pulses=[];for(let i=0;i<9;i++){const m=new T.Mesh(new T.RingGeometry(.955,1,128),new T.MeshBasicMaterial({color:0xff4a35,transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));ES.add(m);pulses.push(m)}
// ツイート
const bub=(()=>{const c=document.createElement('canvas');c.width=186;c.height=120;const q=c.getContext('2d');q.fillStyle='#efe6d2';q.beginPath();q.roundRect(4,4,178,88,20);q.fill();q.beginPath();q.moveTo(34,86);q.lineTo(30,116);q.lineTo(66,88);q.fill();q.fillStyle='#d8281c';q.fillRect(22,24,26,26);q.fillStyle='#5b5347';q.fillRect(60,26,104,9);q.fillRect(60,44,84,9);q.fillRect(22,64,132,9);return c})(),bubT=new T.CanvasTexture(bub);bubT.colorSpace=T.SRGBColorSpace;
const TN=1100,tw=new T.InstancedMesh(new T.PlaneGeometry(.62,.4),new T.MeshBasicMaterial({map:bubT,transparent:true,alphaTest:.3,side:T.DoubleSide}),TN);tw.frustumCulled=false;ES.add(tw);
/* 望遠鏡 (単位 = 約3m) */
const NS=new T.Scene();const domeMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{d:{value:0},m:{value:sky}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float d;uniform sampler2D m;varying vec3 p;void main(){float h=max(p.y,0.);
 float a=.95,c=cos(a),s=sin(a);vec3 q=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);vec2 u=vec2(atan(q.z,q.x)/6.28318+.5,asin(clamp(q.y,-1.,1.))/3.14159+.5);
 vec3 st=texture2D(m,u).rgb;st=pow(st,vec3(1.25))*2.1;
 vec3 n=mix(vec3(.030,.042,.058),vec3(.004,.007,.013),smoothstep(0.,.45,h))+st*smoothstep(.0,.16,h);n+=vec3(.10,.055,.025)*exp(-h*16.);
 vec3 D=mix(vec3(.95,.60,.36),vec3(.30,.42,.50),smoothstep(0.,.30,h));D=mix(D,vec3(.13,.21,.31),smoothstep(.2,.8,h));D+=vec3(.9,.45,.18)*exp(-length(p-normalize(vec3(.86,.05,-.62)))*7.);
 gl_FragColor=vec4(mix(n,D,d),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const dome=new T.Mesh(new T.SphereGeometry(1500,48,32),domeMat);NS.add(dome);
NS.fog=new T.Fog(0x0a0e13,60,420);
const moon=new T.DirectionalLight(0xa9c2e0,1.5);moon.position.set(-50,60,45);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:220});NS.add(moon);
const hemi=new T.HemisphereLight(0x3a4c66,0x0c0f0a,.7);NS.add(hemi);
const grassMat=new T.MeshStandardMaterial({color:0x37452a,roughness:1});grassMat.onBeforeCompile=s=>{s.uniforms.gd=gd;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 uniform float gd;varying vec3 wp;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
 float nz=nn(wp.xz*.35)*.5+nn(wp.xz*2.3)*.3+nn(wp.xz*11.)*.35;diffuseColor.rgb*=.55+nz*.75;
 float st=smoothstep(-.12,.12,sin(wp.x*.62+wp.z*.12));vec3 fw=mix(vec3(.12,.22,.055),vec3(.18,.30,.08),st)*(.75+nz*.45);
 float gr=length((wp.xz-vec2(-30.,26.))*vec2(.8,1.));vec3 gn=vec3(.21,.36,.11)*(.88+nz*.22);
 float bk=length((wp.xz-vec2(-8.,23.))*vec2(.55,1.))+nn(wp.xz*.5)*1.4;fw=mix(fw,gn,1.-smoothstep(9.,9.5,gr+nn(wp.xz*.3)));fw=mix(fw,vec3(.72,.62,.44)*(.8+nz*.3),1.-smoothstep(4.,4.3,bk));diffuseColor.rgb=mix(diffuseColor.rgb,fw,gd);`)};
const gd={value:0};
const gG=new T.PlaneGeometry(900,900,220,220);gG.rotateX(-Math.PI/2);{const p=gG.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),k=cl((Math.hypot(x,z)-42)/60);p.setY(i,k*(Math.sin(x*.03)*1.6+Math.cos(z*.026+x*.012)*2.2))}gG.computeVertexNormals()}
const ground=new T.Mesh(gG,grassMat);ground.receiveShadow=true;NS.add(ground);
{ // 林
 const g1=new T.IcosahedronGeometry(1,3),p=g1.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)),k=.72+.5*h1(Math.round(v.x*50)+Math.round(v.y*50)*7+Math.round(v.z*50)*13);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}g1.computeVertexNormals();
 const n=3600,m=new T.InstancedMesh(g1,new T.MeshStandardMaterial({color:0x1d2a17,roughness:1}),n),o=new T.Object3D();
 for(let i=0;i<n;i++){const a=-Math.PI*1.05+h1(i)*Math.PI*1.1,r=95+h1(i+.3)*85,s=1.5+h1(i+.7)*2.6;o.position.set(Math.cos(a)*r,s*.7+(i%4)*2.1,Math.sin(a)*r);o.scale.set(s*.9,s*(1+h1(i+.1)*.5),s*.9);o.rotation.y=i;o.updateMatrix();m.setMatrixAt(i,o.matrix)}NS.add(m)}
const steel=new T.MeshStandardMaterial({color:0xb9bfc2,roughness:.5,metalness:.35}),bars=[];
const bar=(a,b,r=.09)=>bars.push([a,b,r]);
const slabs=[];// 反射面の細い縦線
const FX=-21,PX=21; // 平面鏡は左、放物面は右 (実機と同じ「向かい合わせ」)
for(let i=0;i<=80;i++){const z=-17+34*i/80,t=.95;bar(V(FX+Math.cos(t)*0,.8,z),V(FX-Math.cos(t)*10.2,.8+Math.sin(t)*10.2,z),.045)}
for(let i=0;i<=10;i++){const z=-17+3.4*i,t=.95,top=V(FX-Math.cos(t)*10.2,.8+Math.sin(t)*10.2,z),mid=V(FX-Math.cos(t)*5,.8+Math.sin(t)*5,z);bar(top,V(FX-13,0,z),.13);bar(mid,V(FX-13,0,z),.1);bar(V(FX,.8,z),V(FX,0,z),.13);bar(mid,V(FX-5,0,z),.1);if(i<10){const z2=z+3.4;bar(top,V(top.x,top.y,z2),.13);bar(mid,V(mid.x,mid.y,z2),.1);bar(V(FX-13,0,z),V(top.x,top.y,z2),.06)}}
const pz=z=>PX+3-(z*z)/(4*42);
for(let i=0;i<=96;i++){const z=-18+36*i/96;bar(V(pz(z),.3,z),V(pz(z)+.0,7.6,z),.045)}
for(let i=0;i<=12;i++){const z=-18+3*i,x=pz(z);bar(V(x,0,z),V(x,7.9,z),.14);bar(V(x,7.6,z),V(x+4,0,z),.12);bar(V(x,4,z),V(x+2.2,0,z),.09);if(i<12){const z2=z+3,x2=pz(z2);for(const y of[.4,2.8,5.2,7.6])bar(V(x,y,z),V(x2,y,z2),.09);bar(V(x+.1,0,z),V(x2+.1,7.6,z2),.06)}}
bar(V(FX+5,0,-1),V(FX+5,2.4,-1),.12);bar(V(FX+5,0,1),V(FX+5,2.4,1),.12);bar(V(FX+5,2.4,-1),V(FX+5,2.4,1),.12);
const BM=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,6),steel,bars.length);BM.castShadow=true;NS.add(BM);BM.frustumCulled=false;
const bo=new T.Object3D(),UP=V(0,1,0);const bd=bars.map(([a,b,r])=>{const d=b.clone().sub(a),l=d.length();return{m:a.clone().add(b).multiplyScalar(.5),q:new T.Quaternion().setFromUnitVectors(UP,d.normalize()),l,r,o:h1(a.x*3.3+a.z*7.7+b.y)}});
function setBars(k){bd.forEach((b,i)=>{const f=cl((k*1.35-b.o)/.35);bo.position.copy(b.m);bo.position.y-=f*f*3;bo.quaternion.copy(b.q);const s=1-f;bo.scale.set(b.r*s,b.l*(1-f*.6)*(s>0?1:0),b.r*s);bo.updateMatrix();BM.setMatrixAt(i,bo.matrix)});BM.instanceMatrix.needsUpdate=true;BM.visible=k<1}
const pad=new T.Mesh(new T.BoxGeometry(37,.12,32),new T.MeshStandardMaterial({color:0x7d8385,roughness:.35,metalness:.5}));pad.position.set(1.5,.06,0);pad.receiveShadow=true;NS.add(pad);
const hut=new T.Group();{const a=new T.Mesh(new T.BoxGeometry(3,1.6,4),new T.MeshStandardMaterial({color:0x5b5348,roughness:.9}));a.position.y=.8;a.castShadow=true;const w=new T.Mesh(new T.PlaneGeometry(1.1,.7),new T.MeshBasicMaterial({color:0xffb45e}));w.position.set(0,.95,2.02);const l=new T.PointLight(0xffa550,38,18);l.position.set(0,1.4,4);hut.add(a,w,l);hut.position.set(-9,0,18.5)}NS.add(hut);
const CN={n:new T.Color(0x0a0e13),d:new T.Color(0xb98a68)};
function field(day,brk,campos,look,fov){pad.visible=hut.visible=day<.5&&brk<.98;pad.scale.setScalar(1);gd.value=day;domeMat.uniforms.d.value=day;NS.fog.color.copy(CN.n).lerp(CN.d,day);NS.fog.far=day?300:420;NS.fog.near=day?50:60;
 moon.color.set(day?0xffc48a:0xa9c2e0);moon.intensity=day?3.2:2.5;moon.position.set(...(day?[46,20,-22]:[-50,60,45]));hemi.intensity=day?1.7:.7;hemi.color.set(day?0x9fb4c8:0x3a4c66);setBars(brk);
 cam.fov=fov;cam.near=.1;cam.far=4000;cam.up.set(0,1,0);cam.position.copy(campos);cam.lookAt(look);cam.updateProjectionMatrix();R.toneMappingExposure=day?1:1.65;shot(NS);R.toneMappingExposure=1}
props.push(...pulses,tw);
const CH='6EQUJ5';
/* 記録用紙 */
const COL=26,ROW=34,PR=(r,c)=>{const v=h1(r*61.7+c*17.3);if(c==10&&r>=40&&r<46)return CH[r-40];if(r>=36&&r<50&&Math.abs(c-10)<2)return v>.8?'1':'';return v>.965?'4':v>.93?'3':v>.86?'2':v>.68?'1':''};
const cx0=10*COL+COL/2,cy0=43*ROW;
function sheet(cx,cy,z,rot){g.save();g.drawImage(paperTex,0,0);g.translate(540,900);g.rotate(rot);g.scale(z,z);g.translate(-cx,-cy);
 const x0=cx-1300/z,x1=cx+1300/z,y0=cy-1500/z,y1=cy+1500/z;
 for(let r=Math.max(-20,Math.floor(y0/ROW));r<Math.min(110,y1/ROW);r++){const y=r*ROW+ROW/2;if(((r+200)>>1)%2){g.fillStyle='rgba(70,95,70,.09)';g.fillRect(-60,r*ROW,1700,ROW)}
  for(let c=0;c<50;c++){const X=c*COL+COL/2;if(X<x0||X>x1)continue;const s=PR(r,c);if(s){g.globalAlpha=.72+.28*h1(r*3+c);txt(s,X+(h1(r+c*9)-.5)*1.2,y+(h1(r*5+c)-.5)*1.4,F(27,MONO,700),INK)}}g.globalAlpha=.8;
  if(x1>1330){const m=16+Math.floor((r+20)*12/60)%60,sc=(r+20)*12%60;txt(`22 ${String(m).padStart(2,'0')} ${String(sc).padStart(2,'0')}   ${(1420+h1(r)*.9).toFixed(3)}`,1350,y,F(25,MONO,400),INK,'left')}g.globalAlpha=1}
 for(let r=-20;r<110;r+=2){g.fillStyle='rgba(30,20,10,.75)';g.beginPath();g.arc(-88,r*ROW,9,0,7);g.fill()}
 g.strokeStyle='rgba(60,40,20,.35)';g.lineWidth=1;g.setLineDash([5,5]);g.beginPath();g.moveTo(-60,-900);g.lineTo(-60,4000);g.stroke();g.setLineDash([]);}
const RING=spl([[cx0+14,cy0-126],[cx0-20,cy0-118],[cx0-31,cy0-30],[cx0-29,cy0+70],[cx0-6,cy0+124],[cx0+24,cy0+104],[cx0+32,cy0],[cx0+26,cy0-96],[cx0-8,cy0-134]]);
const wx=cx0-238,wy=cy0-44,WOW=[spl([[0,0],[14,42],[27,84],[42,44],[54,14],[64,48],[77,86],[92,40],[108,-8]]),spl([[136,36],[116,46],[114,72],[130,84],[148,70],[148,46],[132,36]]),spl([[160,38],[166,62],[174,84],[184,60],[190,46],[196,64],[205,84],[214,58],[222,34]].map(p=>[p[0]*.93+4,p[1]]))].map(s=>s.map(p=>[p[0]*.8+wx+14,p[1]*.92+wy]));
/* ---------- 2D 部品 ---------- */
const YEL='#ffd23c',PI=Math.PI,back=k=>{k=cl(k);return 1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2)};
const by=(x,y,s,r,f)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
const fill=c=>{g.fillStyle=c;g.fillRect(-40,-40,W+80,H+80)};
const disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
function lab(s,x,y,f,c=BONE,o='#0a0808'){g.font=F(f);g.textAlign='center';g.textBaseline='middle';if(o){g.lineJoin='round';g.lineWidth=f*.16;g.strokeStyle=o;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
function arrow(x0,y0,x1,y1,k,w,c){if(k<=0)return;const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0)*k,h=Math.min(l,w*1.5);g.save();g.translate(x0,y0);g.rotate(a);g.beginPath();g.moveTo(0,-w/2);g.lineTo(l-h,-w/2);g.lineTo(l-h,-w*1.15);g.lineTo(l,0);g.lineTo(l-h,w*1.15);g.lineTo(l-h,w/2);g.lineTo(0,w/2);g.closePath();g.lineJoin='round';g.lineWidth=12;g.strokeStyle='#0a0808';g.stroke();g.fillStyle=c;g.fill();g.restore()}
function glow(x,y,r,c,a=1){const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(255,255,255,'+a+')');G.addColorStop(.12,`rgba(255,245,230,${a})`);G.addColorStop(.25,`rgba(${c},${a*.45})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
// 地球を画面の(x,y)に半径rで置く。正面はアメリカ
function globe(t,x,y,r){const u=r/10,D=960/Math.tan(19*PI/180)/u,X=(540-x)/u,Y=(y-960)/u;earthShot(t,{sun:V(-.35,.45,1),p:V(X,Y,D),l:V(X,Y,0),fov:38,boost:2})}
function balloon(x,y,w,h,s,c=BONE,tail=-1){by(x,y,s,0,()=>{g.fillStyle=c;g.beginPath();g.roundRect(-w/2,-h/2,w,h,Math.min(60,h*.35));g.fill();g.beginPath();g.moveTo(tail*w*.12,h/2-6);g.lineTo(tail*w*.3,h/2+62);g.lineTo(tail*w*.32,h/2-6);g.fill()})}
function alien(x,y,s,r=0){by(x,y,s,r,()=>{g.fillStyle='#e0a92a';g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(0,105);g.bezierCurveTo(-60,95,-105,10,-95,-40);g.bezierCurveTo(-85,-120,85,-120,95,-40);g.bezierCurveTo(105,10,60,95,0,105);g.fill();g.stroke();g.fillStyle=INK;for(const m of[-1,1]){g.beginPath();g.ellipse(m*42,-8,22,38,m*.5,0,7);g.fill();disc(m*36,-22,7,BONE);g.fillStyle=INK}g.fillRect(-16,64,32,7)})}
function envelope(x,y,s,r){by(x,y,s,r,()=>{g.lineJoin='round';g.lineWidth=9;g.strokeStyle=INK;g.fillStyle=BONE;g.beginPath();g.roundRect(-330,-220,660,440,16);g.fill();g.stroke();g.fillStyle='#d9c9a2';g.beginPath();g.moveTo(-330,-214);g.lineTo(0,20);g.lineTo(330,-214);g.closePath();g.fill();g.stroke();disc(0,10,62,RED);g.strokeStyle='#8f1a12';g.lineWidth=6;g.beginPath();g.arc(0,10,46,0,7);g.stroke()})}
function redpen(x,y){by(x,y,1,-.62,()=>{g.fillStyle='#e9cfa0';g.beginPath();g.moveTo(0,0);g.lineTo(-7,17);g.lineTo(7,17);g.fill();g.fillStyle=RED;g.beginPath();g.moveTo(0,0);g.lineTo(-3,7);g.lineTo(3,7);g.fill();g.fillRect(-7,17,14,190);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(2,17,5,190)})}
const tip=(p,k)=>p[Math.min(p.length-1,Math.floor(k*(p.length-1)))];
/* ---------- 時刻 ---------- */
const a1=at('a',1),b=at('b'),b1=at('b',1),c=at('c'),d=at('d'),d1=at('d',1),d2=at('d2'),e=at('e'),e1=at('e',1),f=at('f'),f1=at('f',1),i0=at('i'),i1=at('i',1),i2=at('i',2),n=at('i2'),j=at('j'),q=at('j2'),q1=at('j2',1),G=at('g'),h=at('h'),h2=at('h',1),h3=at('h',2),k0=at('k'),m=at('m');
const PRICO=[18.34,-66.75],SPIKE=c+.55,NG=[[250,520],[800,480],[330,930],[790,880]];
/* ---------- 場面 ---------- */
function dish(t,p,wide){ // 地面の穴に作られた望遠鏡の断面 (開口の中心 400,1080)
 fill('#0c1119');for(let i=0;i<110;i++){g.globalAlpha=.35+.5*h1(i+.7);disc(h1(i)*W,h1(i+.3)*1000,1+2.4*h1(i+.6),BONE)}g.globalAlpha=1;
 const X=400,Y=1080;if(wide){
  const fk=eo(P(t,q1+.05,q1+.5)),L=650*fk,s=19.5*PI/180;g.fillStyle='rgba(84,190,110,.5)';g.strokeStyle='#7fe09a';g.lineWidth=6;g.beginPath();g.moveTo(X,Y+60);g.arc(X,Y+60,L,-PI/2-s,-PI/2+s);g.closePath();g.fill();g.stroke();
  if(fk>.9){lab('向ける',X,570,96);lab('範囲',X,680,96)}}
 g.fillStyle='#4b4032';g.beginPath();g.moveTo(-60,Y);g.lineTo(X-290,Y);g.quadraticCurveTo(X,Y+250,X+290,Y);g.lineTo(W+60,Y);g.lineTo(W+60,H+60);g.lineTo(-60,H+60);g.fill();
 g.strokeStyle='#e9e4d8';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(X-290,Y);g.quadraticCurveTo(X,Y+250,X+290,Y);g.stroke();
 g.strokeStyle='#8c8577';g.lineWidth=15;for(const m of[-1,1]){g.beginPath();g.moveTo(X+m*340,Y);g.lineTo(X+m*340,Y-270);g.stroke()}g.lineWidth=5;g.beginPath();g.moveTo(X-340,Y-270);g.lineTo(X,Y-190);g.lineTo(X+340,Y-270);g.stroke();
 g.fillStyle='#cfc8b8';g.fillRect(X-62,Y-205,124,24);g.beginPath();g.arc(X,Y-181,38,0,PI);g.fill()}
const S=[
// a 宇宙から電波が届く
[0,a1,t=>{const n=ll(...PRICO).normalize(),side=V(0,1,0).cross(n).normalize(),k=t/a1*.75;
 earthShot(t,{sun:side.clone().multiplyScalar(-.8).add(n.clone().multiplyScalar(.75)).add(V(0,.3,0)),p:n.clone().multiplyScalar(13+k*2.4).add(side.clone().multiplyScalar(-13-k*3)).add(V(0,-6,0)),l:n.clone().multiplyScalar(11.6+k*1.2),up:n.clone().multiplyScalar(.93).add(side.clone().multiplyScalar(.36)).normalize(),fov:50,boost:5,pre(){pulses.forEach((m,i)=>{const u=1-((t*.42+i/9+.35)%1);m.visible=true;m.position.copy(n).multiplyScalar(10.05+u*17);m.quaternion.setFromUnitVectors(V(0,0,1),n);m.scale.setScalar(.15+u*4.2);m.material.opacity=Math.pow(1-u,1.1)*.95;m.material.color.set(0xff5a3c)})}});pulses.forEach(m=>m.material.color.set(0xff4a35));const pj=r=>{const v=n.clone().multiplyScalar(r).project(cam);return[540+v.x*540,960-v.y*960]};g.save();g.globalCompositeOperation='lighter';const A=pj(10),B=pj(19),G2=g.createLinearGradient(...A,...B);G2.addColorStop(0,'rgba(255,95,65,.75)');G2.addColorStop(1,'rgba(255,95,65,.12)');for(const[w,z]of[[60,.35],[16,1]]){g.globalAlpha=z;g.strokeStyle=G2;g.lineWidth=w;g.beginPath();g.moveTo(...A);g.lineTo(...B);g.stroke()}g.globalAlpha=1;for(let i=0;i<4;i++){const u=(t*.5+i/4)%1;glow(...pj(20-u*10),mix(60,120,u),'255,95,65',.5+u*.5)}glow(...A,190,'255,95,65',1);g.restore();small('※イメージ')}],
// a2 連絡が来て、返事も送った(方向の種明かしは j まで見せない)
[a1,b,t=>{globe(t,540,780,185);const r=P(t,a1+.05,a1+.4),y=P(t,a1+.75,a1+1.15);arrow(-30,780,325,780,eo(r),84,RED);lab('連絡',180,610,mix(90,120,eo(r)),'#ff6a55');if(y>0){arrow(540,560,540,330,eo(y),84,YEL);lab('返事',780,450,mix(100,140,back(y)),YEL)}small('※模式図')}],
// b 望遠鏡
[b,b1,(t,k)=>{field(0,0,V(mix(-46,-40,k),mix(4.5,3.6,k),mix(43,39,k)),V(-1,mix(12,11,k),0),58);small('※再現CG');lab('1977年',540,500,mix(225,240,eo(k)))}],
[b1,c,(t,k)=>{field(0,0,V(mix(6,1,k),mix(1.6,2.1,k),mix(23,20,k)),V(FX-3,mix(8,9.5,k),-3),56);const a=P(t,at('b',2)-.5,at('b',2)+.1);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const u=(t*.5+i/7)%1;g.strokeStyle=`rgba(255,70,45,${.95*Math.sin(u*PI)*a})`;g.lineWidth=16;g.beginPath();g.arc(700,120,90+u*900,1.45,2.45);g.stroke()}g.restore();const v=back(P(t,b1+.15,b1+.4));if(v>0&&t<at('b',2))by(540,930,v,0,()=>lab('望遠鏡',0,0,170));const s=back(P(t,at('b',2),at('b',2)+.3));if(s>0)by(700,470,s,0,()=>lab('電波',0,0,170,'#ff5a44'));small('※再現CG')}],
// c 30倍
[c,d,t=>{g.drawImage(paperTex,0,0);const Y=1140,k=eo(P(t,SPIKE,SPIKE+.28));for(let i=0;i<22;i++){const x=75+i*43;if(i==16)continue;const v=16+13*h1(i+Math.floor(t*10)*.37);g.fillStyle='rgba(27,24,19,.62)';g.fillRect(x,Y-v,28,v)}
 const v=mix(20,750,k);g.fillStyle=RED;g.fillRect(75+16*43-8,Y-v,44,v);g.fillStyle=INK;g.fillRect(60,Y,960,6);txt('いつもの強さ',330,1055,F(64),INK);if(k>0)by(400,650,mix(1.6,1,k),-.05,()=>{g.globalAlpha=k;txt('30倍',0,0,F(290),RED)});small('※模式図',1)}],
// d 記録用紙に赤ペン
[d,e,t=>{const k=eio(P(t,d,d1-.3)),z=mix(1.5,2.75,k)*(1+.05*P(t,d1,e));sheet(mix(620,cx0-62,k),mix(700,cy0+30,k),z,mix(-.12,-.035,k));
 const r=P(t,d1+.05,d1+.7);pen(RING,eio(r),4.6);const w=d1+.95,l=(d2-.1-w)/3;let tp=r>0?tip(RING,eio(r)):null;WOW.forEach((s,i)=>{const a=P(t,w+i*l,w+i*l+l*.9);if(a>0){pen(s,a,7.4);tp=tip(s,a)}});const x=wx+203,y=wy,a=P(t,d2-.02,d2+.08);if(a>0){pen([[x+6,y-16],[x-2,y+56]],a,7.8);tp=[x,y+80]}if(t>d2+.1)disc(x-5,y+80,5.4,RED);if(tp&&t<d2+.3)redpen(...tp);g.restore();
 const s=eo(P(t,d2+.12,d2+.3));if(s>0)by(310,520,mix(1.5,1,s),-.05,()=>{g.globalAlpha=s;g.fillStyle=RED;g.fillRect(-245,-78,490,156);txt('すごい！',28,4,F(120),BONE)});small('※記録用紙の再現',1)}],
// e 探しても、ない
[e,e1,t=>{starfield(t,{ra:285,de:-28,s:mix(27,30,P(t,e,e1)),sgr:0});const D=(e1-e)/4,i=Math.min(3,Math.floor((t-e)/D)),u=(t-e)/D-i,A=i?NG[i-1]:[540,700],B=NG[i],z=eio(cl(u/.5)),x=mix(A[0],B[0],z),y=mix(A[1],B[1],z);NG.forEach((p,w)=>{if(w<i||(w==i&&u>.55))by(p[0],p[1],w==i?back(P(u,.55,.8)):1,0,()=>lab('なし',0,0,110,w==i?'#ff5a44':'#b3aa98'))});g.strokeStyle=YEL;g.lineWidth=10;g.beginPath();g.arc(x,y,165,0,7);g.stroke();for(let w=0;w<4;w++){const a=w*PI/2;g.beginPath();g.moveTo(x+Math.cos(a)*165,y+Math.sin(a)*165);g.lineTo(x+Math.cos(a)*215,y+Math.sin(a)*215);g.stroke()}small('※イメージ')}],
[e1,f,(t,k)=>{starfield(t,{ra:285,de:-28,s:mix(30,33,k)});g.fillStyle='rgba(0,0,0,.45)';fill('rgba(0,0,0,.45)');lab('50回探した',540,480,112);const s=eo(P(t,e1+.3,e1+.5));if(s>0)by(540,820,mix(1.6,1,s),-.05,()=>{g.globalAlpha=s;lab('なし',0,0,400,'#ff4a35')})}],
// f 噂
[f,i0,t=>{fill('#8f1a12');for(let i=0;i<7;i++){g.fillStyle='rgba(0,0,0,.1)';g.beginPath();g.arc(540,1250,1250-i*170,0,7);g.fill()}
 const s=back(P(t,f+.25,f+.55));if(s>0){balloon(540,650,900,430,s);by(540,650,s,0,()=>{alien(-270,0,1.5,.05*Math.sin(t*5));txt('宇宙人？',150,0,F(136),INK)})}
 [[400,365,300],[850,350,330],[850,985,300]].forEach(([x,y,w],i)=>{const u=back(P(t,f1+i*.2,f1+.25+i*.2));if(u>0){balloon(x,y,w,150,u,YEL,i==1?1:-1);by(x,y,u,0,()=>txt(['マジ？','ほんと？','へえ！'][i],0,0,F(76),INK))}});
 [150,410,670,930].forEach((x,i)=>{const y=1150+Math.abs(Math.sin(t*4+i*1.4))*-16;g.fillStyle=INK;disc(x,y,86,INK);g.beginPath();g.ellipse(x,y+270,150,200,0,0,7);g.fill()});small('※イメージ')}],
// i 2012年 スマホ
[i0,i1,t=>{fill('#d79f25');lab('2012年',560,455,170,INK,null);const r=eo(P(t,i0,i0+.35));by(540,870+500*(1-r),1,.02*Math.sin(t*2),()=>{g.fillStyle=INK;g.beginPath();g.roundRect(-270,-310,540,1000,60);g.fill();g.fillStyle='#f3ead6';g.beginPath();g.roundRect(-242,-270,484,920,34);g.fill();
 ['こんにちは！','地球より','宇宙人へ'].forEach((s,i)=>{const u=back(P(t,i0+.6+i*.55,i0+.85+i*.55));if(u>0)by(i%2?25:-25,-185+i*165,u,0,()=>{g.fillStyle=i%2?'#e8c15a':RED;g.beginPath();g.roundRect(-205,-62,410,124,34);g.fill();txt(s,0,3,F(62),i%2?INK:BONE)})})});small('※イメージ',1)}],
[i1,i2,t=>{fill('#0b0a0c');const u=t-i1;for(let i=0;i<190;i++){const p=(h1(i)+u*.42)%1,a=h1(i+.3)*6.28+p*1.5,r=1150*(1-p)*(1-p*.35)+20,s=mix(1.25,.25,p);g.save();g.globalAlpha=cl(p*8);g.translate(540+Math.cos(a)*r,760+Math.sin(a)*r);g.rotate((h1(i+.5)-.5)*.6);g.drawImage(bub,-93*s,-60*s,186*s,120*s);g.restore()}glow(540,760,420,'255,190,90',.55);const w=eo(P(t,i1+.1,i1+.35));by(540,760,mix(1.5,1,w)*(1+.03*u),-.04,()=>lab('1万件',0,0,310,YEL));small('※イメージ')}],
[i2,n,t=>{const o=ll(...PRICO).normalize(),s=V(0,1,0).cross(o).normalize(),kk=eio(P(t,i2-.8,n+.4)),go=t-i2+1.6;
 earthShot(t,{sun:s.clone().add(o.clone().multiplyScalar(.5)).add(V(0,.4,0)),p:o.clone().multiplyScalar(mix(17,34,kk)).add(s.clone().multiplyScalar(-mix(15,24,kk))).add(V(0,-9,0)),l:o.clone().multiplyScalar(mix(13,24,kk)),up:o.clone().multiplyScalar(.9).add(s.clone().multiplyScalar(.42)).normalize(),fov:48,pre(){
 pulses.forEach((m,i)=>{const u=((t*.45+i/9)%1);m.visible=true;m.position.copy(o).multiplyScalar(10.05+u*30);m.quaternion.setFromUnitVectors(V(0,0,1),o);m.scale.setScalar(.3+u*7);m.material.opacity=Math.pow(1-u,1.1)*.8});
 tw.visible=true;const q=new T.Object3D(),b=V(0,0,1).cross(o).normalize(),c=o.clone().cross(b);for(let i=0;i<TN;i++){const u=(go-h1(i)*3.6)*9,a=h1(i+.31)*6.283,r=Math.sqrt(h1(i+.77))*(.35+Math.max(u,0)*.3);q.position.copy(o).multiplyScalar(10+u).addScaledVector(b,Math.cos(a)*r).addScaledVector(c,Math.sin(a)*r);q.quaternion.copy(cam.quaternion);q.rotateZ((h1(i+.5)-.5)*.5);q.scale.setScalar(u>0?.75+h1(i+.9)*.9:0);q.updateMatrix();tw.setMatrixAt(i,q.matrix)}tw.instanceMatrix.needsUpdate=true}});small('※イメージ')}],
// i2 返事の手紙
[n,j,(t,k)=>{starfield(t*1,{ra:250-10*k,de:10,s:mix(26,34,k)});const s=back(P(t,n,n+.3));for(let i=0;i<5;i++){const u=(t*.8+i/5)%1;g.strokeStyle=`rgba(255,210,60,${.7*(1-u)})`;g.lineWidth=12;g.beginPath();g.arc(540,850,300+u*560,0,7);g.stroke()}envelope(540,850,mix(.7,1.12-.12*k,s),-.08+.03*Math.sin(t*3));by(540,480,s,0,()=>lab('返事',0,0,260,YEL));small('※イメージ')}],
// j 山場 ほぼ反対側
[j,q,t=>{globe(t,540,850,155);const r=eo(P(t,j+.1,j+.45)),y=eo(P(t,j+1.3,j+1.75)),z=eo(P(t,j+2.4,j+2.6));glow(125,718,130+14*Math.sin(t*6),'255,60,40',r);arrow(185,737,378,798,r,66,RED);if(r>0)lab('来た方向',200,632,72,'#ff6a55');if(y>0){arrow(705,830,mix(705,1040,y),mix(830,790,y),1,66,YEL);g.globalAlpha=y;lab('送った方向',845,660,76,YEL);g.globalAlpha=1}
 if(z>0)by(540,478,mix(1.6,1,z),-.02,()=>{g.globalAlpha=z;g.fillStyle=RED;g.fillRect(-470,-92,940,184);txt('ほぼ反対側',0,5,F(170),BONE)});small('※模式図')}],
// j2 向けなかった
[q,q1,(t,k)=>{const z=mix(1.18,1.1,k);g.save();g.translate(540,800);g.scale(z,z);g.translate(-430,-870);dish(t,0,0);g.restore();lab('地面に固定',540,480,170);const a=eo(P(t,q+.5,q+.9));arrow(510,600,510,600+150*a,a>0?1:0,54,YEL);small('※模式図')}],
[q1,G,t=>{dish(t,0,1);const r=eo(P(t,q1+.75,q1+1.1)),z=eo(P(t,q1+1.2,q1+1.4));if(r>0){glow(950,590,150+12*Math.sin(t*6),'255,60,40',r);arrow(900,640,665,875,r,62,RED);lab('電波',870,430,150,'#ff5a44')}if(z>0)by(735,805,mix(1.4,.72,z),0,()=>{g.globalAlpha=z;g.lineCap='round';for(const[w,c]of[[62,'#0a0808'],[38,BONE]]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-105,-105);g.lineTo(105,105);g.moveTo(105,-105);g.lineTo(-105,105);g.stroke()}});small('※模式図')}],
// g 正体は?
[G,h,(t,k)=>{fill('#070606');g.save();g.globalCompositeOperation='lighter';for(let w=0;w<3;w++){g.strokeStyle=`rgba(216,40,28,${.75-.22*w})`;g.lineWidth=9-w*2;g.beginPath();for(let x=-20;x<=W+20;x+=6){const y=800+Math.sin(x*.022+t*7+w)*(330-w*70)*Math.exp(-Math.pow((x-540)/330,2))*(.6+.4*Math.sin(t*3+w));x>-20?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}g.restore();lab('正体は',540,440,200);by(540,840,1+.05*Math.sin(t*4)+.06*k,0,()=>lab('？',0,0,600,YEL))}],
// h ガスの雲
[h,k0,t=>{hm.uniforms.t.value=(t-h)*2+105;hm.uniforms.f.value=P(t,h2+.35,h2+2.6);R.render(HS,HC);g.drawImage(R.domElement,0,0);small('※イメージ');if(t<h2){const a=eo(P(t,h+1.1,h+1.4));g.globalAlpha=a;lab('ガスの雲',540,460,180);g.globalAlpha=1}
 const k=eo(P(t,h3+.35,h3+.52));if(k>0)by(540,720,mix(1.7,1,k),-.08,()=>{g.globalAlpha=k;g.strokeStyle=RED;g.lineWidth=16;g.fillStyle='rgba(243,234,214,.94)';g.fillRect(-460,-130,920,260);g.strokeRect(-460,-130,920,260);txt('証明はまだ',0,6,F(170),RED)})}],
// k m ひとりで光る星
[k0,m,(t,k)=>{lone(t,mix(.8,1,k));small('※イメージ')}],
[m,DUR+.1,t=>{lone(t,1);const s=back(P(t,m+.1,m+.4));if(s>0){balloon(600,480,500,270,s,BONE,-1);if(s>.8)for(let i=0;i<3;i++)disc(470+i*130,480,34,Math.floor((t-m-.4)/.4)%4>i?INK:'#cdc3ab')}small('※イメージ');g.globalAlpha=P(t,at('m','end')+.2,at('m','end')+.6);txt('音声 VOICEVOX:青山龍星',540,1480,F(34),'rgba(243,234,214,.85)');g.globalAlpha=1}]];
function lone(t,z){fill('#030408');for(let i=0;i<130;i++){g.globalAlpha=.15+.3*h1(i+.7);disc(540+(h1(i)-.5)*1300*z,900+(h1(i+.3)-.5)*2100*z,1+1.6*h1(i+.6),'#cfd6e6')}g.globalAlpha=1;const p=.8+.2*Math.sin(t*3.2);for(let i=0;i<3;i++){const u=(t*.33+i/3)%1;g.strokeStyle=`rgba(255,210,60,${.55*(1-u)})`;g.lineWidth=5;g.beginPath();g.arc(440,850,50+u*330,0,7);g.stroke()}glow(440,850,(230+70*p)*z,'255,205,110',1)}
await run({scenes:S,hook:{rows:[['宇宙人から？'],['連絡が届いた',1]],end:a1},shakes:[0,SPIKE,d2,e1+.32,j+2.42,q1+1.22,h3+.37]});
