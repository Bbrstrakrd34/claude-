// 001 WOW!シグナル (宇宙から72秒だけ届いた電波)
import {T,W,H,g,RED,PAPER,INK,BONE,cl,P,mix,eo,eio,h1,F,MONO,V,R,cam,shot,sky,ES,eg,ll,props,earthShot,HS,HC,hm,paperTex,txt,pen,spl,starfield,ringMark,tag,small,run} from '/engine/lib.js';
// 送信パルス
const pulses=[];for(let i=0;i<9;i++){const m=new T.Mesh(new T.RingGeometry(.955,1,128),new T.MeshBasicMaterial({color:0xff4a35,transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));ES.add(m);pulses.push(m)}
// ツイート
const bub=(()=>{const c=document.createElement('canvas');c.width=186;c.height=120;const q=c.getContext('2d');q.fillStyle='#efe6d2';q.beginPath();q.roundRect(4,4,178,88,20);q.fill();q.beginPath();q.moveTo(34,86);q.lineTo(30,116);q.lineTo(66,88);q.fill();q.fillStyle='#d8281c';q.fillRect(22,24,26,26);q.fillStyle='#5b5347';q.fillRect(60,26,104,9);q.fillRect(60,44,84,9);q.fillRect(22,64,132,9);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const TN=1100,tw=new T.InstancedMesh(new T.PlaneGeometry(.62,.4),new T.MeshBasicMaterial({map:bub,transparent:true,alphaTest:.3,side:T.DoubleSide}),TN);tw.frustumCulled=false;ES.add(tw);
// 視野ビーム
const beam=new T.Mesh(new T.CylinderGeometry(1.5,.12,46,48,1,true),new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,uniforms:{k:{value:1}},
 vertexShader:'varying float y;varying vec3 n,e;void main(){y=position.y/46.+.5;vec4 m=modelViewMatrix*vec4(position,1.);e=normalize(-m.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}',
 fragmentShader:'uniform float k;varying float y;varying vec3 n,e;void main(){float f=.35+.65*pow(1.-abs(dot(n,e)),1.5);gl_FragColor=vec4(vec3(1.,.32,.2)*f*k*(1.-y*.75)*.75,1.);}'}));
const bg=new T.Group();eg.add(bg);bg.add(beam);beam.position.y=33;
const starS=new T.Sprite();{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),r=q.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.12,'#fff');r.addColorStop(.3,'rgba(255,230,190,.35)');r.addColorStop(1,'rgba(255,220,180,0)');q.fillStyle=r;q.fillRect(0,0,128,128);starS.material=new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,depthWrite:false})}ES.add(starS);
/* 望遠鏡とゴルフ場 (単位 = 約3m) */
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
const golf=new T.Group();{const p=new T.Mesh(new T.CylinderGeometry(.045,.045,4.6,8),new T.MeshStandardMaterial({color:0xf5efe0,roughness:.5}));p.position.y=2.3;p.castShadow=true;golf.add(p);
 const fl=new T.PlaneGeometry(1.7,1,16,6);fl.translate(.85,0,0);const fm=new T.Mesh(fl,new T.MeshStandardMaterial({color:0xd8281c,emissive:0x8a140c,side:T.DoubleSide,roughness:.8}));fm.position.y=4.05;fm.castShadow=true;fm.name='f';golf.add(fm);
 const h=new T.Mesh(new T.CircleGeometry(.26,24),new T.MeshBasicMaterial({color:0x050604}));h.rotation.x=-Math.PI/2;h.position.y=.02;golf.add(h);
 const b=new T.Mesh(new T.SphereGeometry(.17,20,16),new T.MeshStandardMaterial({color:0xffffff,roughness:.4}));b.position.set(1.7,.17,1.9);b.castShadow=true;golf.add(b);golf.position.set(-30.5,0,26.5)}NS.add(golf);
const CN={n:new T.Color(0x0a0e13),d:new T.Color(0xb98a68)};
function field(day,brk,campos,look,fov){golf.visible=day>0;pad.visible=hut.visible=day<.5&&brk<.98;pad.scale.setScalar(1);gd.value=day;domeMat.uniforms.d.value=day;NS.fog.color.copy(CN.n).lerp(CN.d,day);NS.fog.far=day?300:420;NS.fog.near=day?50:60;
 moon.color.set(day?0xffc48a:0xa9c2e0);moon.intensity=day?3.2:2.5;moon.position.set(...(day?[46,20,-22]:[-50,60,45]));hemi.intensity=day?1.7:.7;hemi.color.set(day?0x9fb4c8:0x3a4c66);setBars(brk);
 cam.fov=fov;cam.near=.1;cam.far=4000;cam.up.set(0,1,0);cam.position.copy(campos);cam.lookAt(look);cam.updateProjectionMatrix();R.toneMappingExposure=day?1:1.65;shot(NS);R.toneMappingExposure=1}
props.push(...pulses,tw,bg,starS);
const VAL=[6,14,26,30,19,5],CH='6EQUJ5',LT=[24.716,25.381,25.979,26.708,27.417,28.128];
/* 上のバー */
function hud(t,x=250,y=262,w=580,hh=96,a=1){g.save();g.globalAlpha=a;const cw=w/6,gp=w*.017;for(let i=0;i<6;i++){const bh=hh*VAL[i]/30,X=x+i*cw+gp,k=P(t,i*12,i*12+12);g.fillStyle='rgba(243,234,214,.26)';g.fillRect(X,y-bh,cw-gp*2,bh);if(k>0){g.fillStyle=RED;g.fillRect(X,y-bh,(cw-gp*2)*k,bh)}}
 g.fillStyle='rgba(243,234,214,.6)';g.fillRect(x,y+5,w,2);const hx=x+w*t/72;g.fillStyle=BONE;g.fillRect(hx-1.5,y-hh-4,3,hh+14);g.restore()}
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
/* ---------- シーン ---------- */
const TX=291.3,TY=-26.95; // 電波が来た方角(赤経19h25m 赤緯-27°)
const PRICO=[18.34,-66.75],OHIO=[40.25,-83.05];
const S=[
// A 人類はもう返事を送った
[0,4.72,t=>{const o=ll(...PRICO),n=o.clone().normalize(),side=V(0,1,0).cross(n).normalize(),k=t/4.72;
 const up=n.clone().multiplyScalar(.93).add(side.clone().multiplyScalar(.36)).normalize();
 const p=n.clone().multiplyScalar(13+k*2.4).add(side.clone().multiplyScalar(-13-k*3)).add(V(0,-6,0));
 earthShot(t,{sun:side.clone().multiplyScalar(1).add(n.clone().multiplyScalar(-.25)).add(V(0,.5,0)),p,l:n.clone().multiplyScalar(11.6+k*1.2),up,fov:50,boost:5,pre(){const dir=n;pulses.forEach((m,i)=>{const u=((t*.42+i/9+.35)%1);m.visible=true;m.position.copy(dir).multiplyScalar(10.05+u*17);m.quaternion.setFromUnitVectors(V(0,0,1),dir);m.scale.setScalar(.15+u*4.2);m.material.opacity=Math.pow(1-u,1.1)*.95})}})}],
// B 望遠鏡
[4.72,9.78,t=>{const k=P(t,4.72,9.78);field(0,0,V(mix(-46,-38,k),mix(4.5,3.4,k),mix(43,38,k)),V(-1,mix(12,10.5,k),0),58);tag('1977.8.15','アメリカ・オハイオ州  ※再現CG',P(t,4.9,5.3))}],
// C 72秒
[9.78,12.9,t=>{g.fillStyle='#0a0908';g.fillRect(0,0,W,H);const k=eo(P(t,9.78,10.3)),z=1+P(t,9.8,12.9)*.05;g.save();g.translate(540,800);g.scale(z,z);const r=72-t;txt(r.toFixed(1),0,-40,F(330,MONO,700),BONE);txt('この動画の残り時間',0,-250,F(46),'rgba(243,234,214,.75)');
 g.restore();hud(t,140,1130,800,170*k)}],
// D1 受信
[12.9,15.72,t=>{const k=P(t,12.9,15.72);field(0,0,V(mix(6,1,k),mix(1.6,2.1,k),mix(23,20,k)),V(FX-3,mix(8,9.5,k),-3),56);
 g.save();g.globalCompositeOperation='lighter';const cx=540-80,cy=-250;for(let i=0;i<9;i++){const u=(t*.55+i/9)%1,r=180+u*1500;g.strokeStyle=`rgba(255,80,55,${.55*Math.sin(u*Math.PI)*P(t,13.6,14.6)})`;g.lineWidth=5;g.beginPath();g.arc(cx,cy,r,.9,2.25);g.stroke()}g.restore()}],
// D2 記録計
[15.72,18.2,t=>{g.drawImage(paperTex,0,0);const off=(t-15.72)*170;g.save();g.strokeStyle='rgba(150,60,40,.22)';g.lineWidth=2;for(let x=-off%54;x<W;x+=54){g.beginPath();g.moveTo(x,330);g.lineTo(x,1250);g.stroke()}for(let y=330;y<=1250;y+=46){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 const base=1130,hx=790,at=16.12;g.strokeStyle=INK;g.lineWidth=5;g.lineJoin='round';g.beginPath();let ly;for(let x=0;x<=hx;x+=3){const T0=t-(hx-x)/300,n=Math.floor(T0*90);const nz=(h1(n)-.5)*26,s=Math.exp(-Math.pow((T0-at-.55)/.24,2));ly=base-nz*.9-s*(735+h1(n+.5)*14);x?g.lineTo(x,ly):g.moveTo(x,ly)}g.stroke();
 g.fillStyle='#2b2620';g.beginPath();g.moveTo(hx,ly);g.lineTo(hx+60,ly-14);g.lineTo(W+40,ly-22);g.lineTo(W+40,ly+22);g.lineTo(hx+60,ly+14);g.fill();
 const k=eo(P(t,16.35,16.6));if(k>0){g.globalAlpha=k;g.save();g.translate(330,560);const z=mix(1.5,1,k);g.scale(z,z);g.rotate(-.05);txt('×30',0,0,F(230),RED);g.restore();txt('いつもの雑音',215,1062,F(40),INK)}g.restore()}],
// E 記録用紙 Wow!
[18.2,22.75,t=>{const k=eio(P(t,18.2,20.2)),k2=eio(P(t,20.2,21.1));let z=mix(1.15,2.0,k);z=mix(z,2.75,k2);z*=1+P(t,21.1,22.75)*.05;sheet(mix(mix(880,420,k),cx0-62,k2),mix(mix(500,cy0-150,k),cy0+30,k2),z,mix(-.12,-.035,k));
 pen(RING,eio(P(t,20.45,21.15)),4.2);const q=[[21.2,21.5],[21.5,21.66],[21.66,21.9]];WOW.forEach((s,i)=>{const a=P(t,...q[i]);if(a>0)pen(s,a,6.2)});const x=wx+203,y=wy;const a=P(t,21.92,22.0);if(a>0)pen([[x+6,y-16],[x-2,y+56]],a,6.6);if(t>22.03){g.fillStyle=RED;g.beginPath();g.arc(x-5,y+80,4.6,0,7);g.fill()}g.restore();small('※記録用紙の再現',1)}],
// F 6文字
[22.75,28.45,t=>{let z,y,x=cx0,i=-1;const k0=eio(P(t,22.75,24.4));if(t<LT[0]-.12){z=mix(2.8,4.6,k0);y=cy0+mix(30,12,k0);x=mix(cx0-62,cx0,k0)}else{for(let j=0;j<6;j++)if(t>=LT[j]-.12)i=j;const a=eo(P(t,LT[i]-.12,LT[i]+.1));y=mix(i?(40.5+i-1)*ROW:cy0,(40.5+i)*ROW,a);z=mix(i?15:4.6,15,a)*(1+(t-LT[i])*.03)}
 sheet(x,y,z,-.035);pen(RING,1,t<LT[0]?4:2);g.restore()}],
// G 暗号？
[28.45,33.55,t=>{const st=t>32.05;g.fillStyle='#070606';g.fillRect(0,0,W,H);const n=Math.floor(t*(st?0:11)),A='6EQUJ5宇暗号星人謎信来侵告地球返警秘';
 for(let r=0;r<17;r++)for(let c=0;c<9;c++){const v=h1(r*31+c*7+n*(h1(r+c*3)>.6?1:0)*1.3),f=.05+.22*h1(r*5+c*11+Math.floor(t*6));g.globalAlpha=f*(st?.45:1);txt(A[Math.floor(v*A.length)],60+c*120,340+r*98,F(78),h1(r*9+c)>.9?RED:BONE)}g.globalAlpha=1;
 const G=g.createRadialGradient(540,800,60,540,800,620);G.addColorStop(0,'rgba(7,6,6,.96)');G.addColorStop(.55,'rgba(7,6,6,.8)');G.addColorStop(1,'rgba(7,6,6,0)');g.fillStyle=G;g.fillRect(0,100,W,1500);
 const j=st?0:(h1(Math.floor(t*14))-.5)*7,z=1+P(t,28.45,32)*.06;g.save();g.translate(540+j,790);g.scale(z,z);txt('暗号',0,0,F(400),st?'rgba(243,234,214,.42)':BONE);if(!st)txt('？',340,-190,F(150),RED);g.restore();
 if(st){pen(spl([[120,930],[330,840],[620,760],[960,640]],20),eo(P(t,32.08,32.26)),30);pen(spl([[170,650],[400,740],[700,860],[950,960]],20),eo(P(t,32.3,32.48)),30)}}],
// H 強さの目盛り
[33.55,40.45,t=>{g.drawImage(paperTex,0,0);const X=215,base=1180,hp=27.5,a=eio(P(t,35.5,37.9)),b=eio(P(t,38.55,39.25));let lv=mix(1,21,a);lv=mix(lv,30,b);if(t<35.4)lv=mix(0,1,eo(P(t,33.8,34.5)))+(t>33.8&&t<35.4?Math.max(0,Math.sin((t-33.8)*9))*2.5*(1-P(t,33.8,35.4)):0);
 for(let i=1;i<=30;i++){const y=base-i*hp,s=i<10?''+i:String.fromCharCode(55+i),on=i<=lv+.01,big=Math.abs(i-lv)<.6&&t>35.3;g.fillStyle=on?RED:'rgba(27,24,19,.13)';g.fillRect(X+120,y+3,300,hp-6);txt(s,X+66,y+hp/2,F(big?54:28,MONO,700),big?RED:on?INK:'rgba(27,24,19,.42)')}
 const y=base-lv*hp+hp/2,l=Math.round(lv),s=l<10?''+Math.max(1,l):String.fromCharCode(55+l);if(t>35.2){txt(s,812,Math.max(610,y),F(b>=1?300:230,MONO,700),INK)}
 if(b>0){g.globalAlpha=b;txt('雑音の約30倍',812,800,F(46),RED);g.globalAlpha=1}g.globalAlpha=P(t,33.7,34);txt('電波の強さ',812,420,F(54),INK);g.globalAlpha=1}],
// I 山の形
[40.45,43.75,t=>{g.drawImage(paperTex,0,0);const x=110,w=860,cw=w/6,b=1080,hh=590;g.fillStyle=INK;g.fillRect(x-10,b,w+20,4);const pts=[];for(let i=0;i<6;i++){const k=eo(P(t,40.55+i*.3,40.9+i*.3)),bh=hh*VAL[i]/30*k;g.fillStyle=RED;g.fillRect(x+i*cw+10,b-bh,cw-20,bh);if(k>0)txt(CH[i],x+i*cw+cw/2,b-bh-62,F(100,MONO,700),INK);txt(`${i*12}〜${i*12+12}秒`,x+i*cw+cw/2,b+38,F(26),INK)}
 for(let i=0;i<=80;i++){const u=i/80*6,m=Math.exp(-Math.pow((u-3.18)/1.72,2));pts.push([x+u*cw,b-hh*m*1.01])}g.globalAlpha=.9;pen(pts,eio(P(t,42.45,43.1)),9,INK);g.globalAlpha=1;const a=P(t,42.6,42.9);if(a>0){g.globalAlpha=a;txt('↑ この動画のバーも、同じ形',540,332,F(42),INK);g.globalAlpha=1}}],
// J 自転
[43.75,49.15,t=>{const k=(t-46.45)/2.7,an=k*.5; // 緯度経度をカメラ正面へ
 const o=ll(...OHIO),n=o.clone().normalize();const lon0=Math.atan2(n.x,n.z);const up=V(0,1,0);
 const star=V(0,Math.sin(.25)*25,Math.cos(.25)*25).applyAxisAngle(up,1.45);const f=Math.exp(-Math.pow(an/.055,2));
 earthShot(t,{ry:0,sun:V(-.1,.6,1),p:V(6,30,58).multiplyScalar(1-P(t,43.75,49.15)*.05),l:V(12,-5,3),fov:50,pre(){const ry=1.45-lon0+an;eg.rotation.y=ry;bg.visible=true;const d=V(Math.sin(lon0)*Math.cos(.25),Math.sin(.25),Math.cos(lon0)*Math.cos(.25));bg.position.copy(n.clone().multiplyScalar(0));bg.quaternion.setFromUnitVectors(V(0,1,0),d);starS.visible=true;starS.position.copy(star);starS.scale.setScalar(3.4+f*8);starS.material.color.setRGB(1,1-.35*f,1-.5*f)}});
 // 下のグラフ
 const gx=170,gw=740,gy=1130,gh=190;g.fillStyle='rgba(6,6,8,.62)';g.fillRect(gx-30,gy-gh-70,gw+60,gh+120);txt('受信した強さ',gx,gy-gh-38,F(34),BONE,'left');g.fillStyle='rgba(243,234,214,.5)';g.fillRect(gx,gy,gw,2);const p=[];for(let i=0;i<=120;i++){const u=i/120*2-1;p.push([gx+gw*i/120,gy-gh*Math.exp(-Math.pow(u*.5/.13,2))])}pen(p,cl((k+1)/2),6);
 const w0=gx+gw*.5-gw*.235,w1=gx+gw*.5+gw*.235;const q=P(t,47.6,48);if(q>0){g.globalAlpha=q;g.strokeStyle=BONE;g.lineWidth=3;g.beginPath();g.moveTo(w0,gy+10);g.lineTo(w0,gy+34);g.lineTo(w1,gy+34);g.lineTo(w1,gy+10);g.stroke();g.fillStyle='#0a0908';g.fillRect(540-74,gy+14,148,40);txt('72秒',540,gy+35,F(44),BONE);g.globalAlpha=1}}],
// K いて座
[49.15,52.62,t=>{const k=P(t,49.15,52.62),pr=starfield(t,{ra:285,de:-30,s:mix(25,31,eo(k)),rot:mix(-.08,.02,k),sgr:P(t,49.3,50.6)});const q=pr(TX,TY),a=P(t,50.4,50.9);if(a>0)ringMark(q,t,a);g.globalAlpha=a;txt('電波が来た方角',q[0]+30,q[1]-130,F(48),BONE);g.globalAlpha=P(t,49.6,50);txt('いて座',640,1120,F(60),'rgba(243,234,214,.85)');g.globalAlpha=1}],
// L 水素の雲
[52.62,57.75,t=>{hm.uniforms.t.value=t*2;hm.uniforms.f.value=P(t,53.95,56.4);R.render(HS,HC);g.drawImage(R.domElement,0,0);small('※イメージ');const k=eo(P(t,56.35,56.52));if(k>0){g.save();g.translate(540,720);g.rotate(-.12);const z=mix(1.7,1,k);g.scale(z,z);g.globalAlpha=k*.96;g.strokeStyle=RED;g.lineWidth=14;g.fillStyle='rgba(8,6,6,.55)';g.fillRect(-300,-120,600,240);g.strokeRect(-300,-120,600,240);txt('未証明',0,6,F(168),RED);g.restore()}}],
// M ツイート
[57.75,63.42,t=>{const o=ll(...PRICO),n=o.clone().normalize(),side=V(0,1,0).cross(n).normalize(),k=P(t,57.75,63.42),kk=eio(k);const go=t-59.2;
 earthShot(t,{sun:side.clone().add(n.clone().multiplyScalar(.5)).add(V(0,.4,0)),p:n.clone().multiplyScalar(mix(17,34,kk)).add(side.clone().multiplyScalar(-mix(15,24,kk))).add(V(0,-9,0)),l:n.clone().multiplyScalar(mix(13,24,kk)),up:n.clone().multiplyScalar(.9).add(side.clone().multiplyScalar(.42)).normalize(),fov:48,pre(){tw.visible=go>0;const q=new T.Object3D(),b=V(0,0,1).cross(n).normalize(),c=n.clone().cross(b);for(let i=0;i<TN;i++){const u=(go-h1(i)*3.6)*9;const a=h1(i+.31)*6.283,r=Math.sqrt(h1(i+.77))*(.35+Math.max(u,0)*.3);q.position.copy(n).multiplyScalar(10+u).addScaledVector(b,Math.cos(a)*r).addScaledVector(c,Math.sin(a)*r);q.quaternion.copy(cam.quaternion);q.rotateZ((h1(i+.5)-.5)*.5);q.scale.setScalar(u>0?.75+h1(i+.9)*.9:0);q.updateMatrix();tw.setMatrixAt(i,q.matrix)}tw.instanceMatrix.needsUpdate=true}});
 const a=P(t,59.9,60.2);if(a>0){const v=Math.floor(eo(P(t,60,61.5))*10000);g.globalAlpha=a;g.lineJoin='round';g.strokeStyle='#0a0808';for(const[q,y,f,w]of[[v.toLocaleString('en-US')+(v>=10000?'+':''),520,F(160,MONO,700),30],['件のツイート',650,F(60),18]]){g.lineWidth=w;g.font=f;g.textAlign='center';g.textBaseline='middle';g.strokeText(q,540,y);txt(q,540,y,f,'#fffaf0')};g.globalAlpha=1}else tag('2012.8.15','アレシボ天文台から送信',P(t,58,58.4))}],
// N 静寂
[63.42,65.95,t=>{const k=P(t,63.42,65.95),pr=starfield(t,{ra:TX,de:TY,s:mix(44,50,k)});g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,H);g.strokeStyle='rgba(216,40,28,.9)';g.lineWidth=4;g.beginPath();for(let x=130;x<=950;x+=4){const y=1040+(h1(x+Math.floor(t*24)*3)-.5)*5;x>130?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();txt('受信なし',540,1090,F(36),'rgba(243,234,214,.6)')}],
// O 望遠鏡が消える
[65.95,69.4,t=>{const k=P(t,65.95,69.4);field(0,eio(P(t,66.9,69.1)),V(mix(-46,-43.5,k),mix(4.4,4.1,k),mix(43,40.7,k)),V(-1,11.5,0),60)}],
// P ゴルフ場
[69.4,72.1,t=>{const f=golf.getObjectByName('f'),p=f.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*3.4-t*7)*.13*p.getX(i));p.needsUpdate=true;f.geometry.computeVertexNormals();const k=P(t,69.4,72);field(1,1,V(mix(-43.5,-42,k),mix(4.1,3.9,k),mix(40.7,39.3,k)),V(-1,11.5,0),60);g.globalAlpha=P(t,70.2,70.6);txt('音声 VOICEVOX:青山龍星',540,1500,F(30),'rgba(243,234,214,.8)');g.globalAlpha=1}]];
await run({scenes:S,hook:{rows:[['宇宙人？に'],['返信済み',1]],end:4.72},shakes:[0,16.6,21.95,32.08,56.38],
 hud:t=>{if(!(t>=9.78&&t<12.9))hud(t)},
 captionText:(s,t)=>s=='6EQUJ5'?'['+CH.slice(0,LT.filter(x=>t>=x-.05).length)+']':null,bigCaption:s=>s=='6EQUJ5'});
