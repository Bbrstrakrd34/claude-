// 共通エンジン: 計算・3D・字幕・見出し・質感。話ごとの絵は episodes/<話>/scene.js に書く
import * as T from '/assets/three.module.min.js';
export const EP='/episodes/'+new URLSearchParams(location.search).get('ep')+'/';
const W=1080,H=1920,cv=document.getElementById('c'),g=cv.getContext('2d');
const RED='#d8281c',PAPER='#e8dcc0',INK='#1b1813',BONE='#f3ead6';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const h1=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const F=(px,f='"Shippori Mincho B1"',w=800)=>`${w} ${px}px ${f},serif`,MONO='"Courier Prime"';
const V=(x,y,z)=>new T.Vector3(x,y,z);
/* ---------- three ---------- */
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const L=new T.TextureLoader(),tx=(u)=>L.loadAsync(u).then(t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
const [eN,eD,sky,stars,lines,TL]=await Promise.all([tx('/assets/earth-night.jpg'),tx('/assets/earth-blue-marble.jpg'),tx('/assets/night-sky.png'),...['/assets/stars.6.json','/assets/constellations.lines.json',EP+'timeline.json'].map(u=>fetch(u).then(r=>r.json()))]);
sky.mapping=T.EquirectangularReflectionMapping;
const cam=new T.PerspectiveCamera(38,W/H,.1,4000);
function shot(s){R.render(s,cam);g.drawImage(R.domElement,0,0)}
/* earth */
const ES=new T.Scene();ES.background=sky;ES.backgroundIntensity=.55;
const earthMat=new T.ShaderMaterial({uniforms:{d:{value:eD},n:{value:eN},s:{value:V(1,0,0)},boost:{value:0}},
 vertexShader:'varying vec2 u;varying vec3 N,P;void main(){u=uv;N=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform sampler2D d,n;uniform vec3 s;uniform float boost;varying vec2 u;varying vec3 N,P;void main(){float l=dot(normalize(N),normalize(s));float k=smoothstep(-.12,.25,l);
 vec3 D=pow(texture2D(d,u).rgb,vec3(1.15));vec3 q=texture2D(n,u).rgb;vec3 c=D*max(l,0.)*1.5*k+ (pow(q,vec3(1.5))*vec3(2.0,1.4,.8)*(2.2+boost))*(1.-k);
 float f=pow(1.-max(dot(normalize(cameraPosition-P),normalize(N)),0.),3.);c+=vec3(.16,.34,.6)*f*(.12+k*1.0);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const earth=new T.Mesh(new T.SphereGeometry(10,128,96),earthMat);const eg=new T.Group();eg.add(earth);ES.add(eg);
const atm=new T.Mesh(new T.SphereGeometry(10.35,96,64),new T.ShaderMaterial({transparent:true,side:T.BackSide,blending:T.AdditiveBlending,depthWrite:false,uniforms:{s:earthMat.uniforms.s},
 vertexShader:'varying vec3 N,P;void main(){N=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform vec3 s;varying vec3 N,P;void main(){float r=pow(max(-dot(normalize(cameraPosition-P),normalize(N)),0.)*3.2,2.2);float k=.18+.9*smoothstep(-.4,.5,dot(N,normalize(s)));gl_FragColor=vec4(vec3(.25,.5,.9)*r*k,min(r,1.));}'}));ES.add(atm);
const ll=(lat,lon,r=10)=>{const a=(90-lat)*Math.PI/180,b=(lon+180)*Math.PI/180;return V(-r*Math.sin(a)*Math.cos(b),r*Math.cos(a),r*Math.sin(a)*Math.sin(b))};
const props=[]; // 話ごとの3D小物。earthShot のたびに隠れる
function earthShot(t,o){earthMat.uniforms.boost.value=o.boost??0;eg.rotation.set(0,0,0);earth.rotation.y=o.ry??0;earthMat.uniforms.s.value.copy(o.sun);props.forEach(p=>p.visible=false);cam.fov=o.fov??38;cam.near=.1;cam.far=4000;cam.up.copy(o.up??V(0,1,0));cam.position.copy(o.p);cam.lookAt(o.l);cam.updateProjectionMatrix();o.pre?.();shot(ES)}
/* 水素の雲 */
const HS=new T.Scene(),HC=new T.OrthographicCamera(-1,1,1,-1,0,1),hm=new T.ShaderMaterial({uniforms:{t:{value:0},f:{value:0}},vertexShader:'varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position,1.);}',
 fragmentShader:`uniform float t,f;varying vec2 u;float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
 float n(vec3 p){vec3 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);float r=0.;for(int k=0;k<8;k++){vec3 o=vec3(float(k&1),float((k>>1)&1),float((k>>2)&1));vec3 w=mix(1.-q,q,o);r+=h(i+o)*w.x*w.y*w.z;}return r;}
 float b(vec3 p){float a=.5,s=0.;for(int k=0;k<6;k++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
 void main(){vec2 p=u*vec2(.5625,1.)*2.4;p.y-=.35;vec3 q=vec3(p,t*.05);float w=b(q*1.3+3.);float d=b(q*1.5+vec3(w*2.2,w*1.6,0.));float r=length(p*vec2(1.,.85));float D=smoothstep(.38,.82,d+.28-r*.24);float e=smoothstep(.46,.60,b(q*3.1+vec3(w*3.)));
 vec2 S=vec2(.55,.75);float ds=length(p-S);float wave=f*2.6;float lit=exp(-abs(ds-wave)*2.2)*step(.001,f)*(1.4-f*.8)+smoothstep(0.,1.,f)*.55;
 vec3 c=vec3(.018,.020,.030)+D*mix(vec3(.10,.075,.075),vec3(.30,.17,.13),e)*(.55+.5*e);c+=D*lit*mix(vec3(.75,.12,.07),vec3(1.25,.62,.36),e)*1.25;
 vec2 g=floor((u*vec2(.5625,1.)+2.)*230.);float s=h(vec3(g,1.));c+=vec3(1.,.93,.82)*step(.9972,s)*(1.-D*.85)*(.25+.8*h(vec3(g,4.)));
 c+=vec3(1.,.92,.8)*(exp(-ds*48.)*1.4+exp(-ds*9.)*2.6*exp(-f*5.)*step(.001,f)+exp(-abs(p.y-S.y)*140.)*exp(-abs(p.x-S.x)*3.)*1.6*exp(-f*4.)*step(.001,f));gl_FragColor=vec4(pow(c,vec3(.75)),1.);}`});
HS.add(new T.Mesh(new T.PlaneGeometry(2,2),hm));
/* ---------- 2D 部品 ---------- */
const noise=[...Array(6)].map((_,k)=>{const c=document.createElement('canvas');c.width=c.height=540;const q=c.getContext('2d'),d=q.createImageData(540,540);let s=k*7919+13;for(let i=0;i<d.data.length;i+=4){s=(s*1664525+1013904223)>>>0;const v=(s>>>24);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}q.putImageData(d,0,0);return c});
const paperTex=(()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const q=c.getContext('2d');q.fillStyle=PAPER;q.fillRect(0,0,W,H);for(let i=0;i<9000;i++){q.strokeStyle=`rgba(${h1(i)>.5?'90,70,40':'255,250,235'},${.03+h1(i+.2)*.06})`;const x=h1(i+.4)*W,y=h1(i+.6)*H,a=h1(i+.8)*6.28,l=5+h1(i+.9)*22;q.beginPath();q.moveTo(x,y);q.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);q.stroke()}const r=q.createRadialGradient(540,900,300,540,960,1250);r.addColorStop(0,'rgba(80,50,20,0)');r.addColorStop(1,'rgba(70,42,16,.55)');q.fillStyle=r;q.fillRect(0,0,W,H);return c})();
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d'),r=q.createRadialGradient(540,900,520,540,960,1240);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.62)');q.fillStyle=r;q.fillRect(0,0,W,H);const l=q.createLinearGradient(0,0,0,420);l.addColorStop(0,'rgba(0,0,0,.72)');l.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=l;q.fillRect(0,0,W,420);return c})();
const txt=(s,x,y,f,c,al='center')=>{g.font=f;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)};
function pen(pts,k,w,c=RED){ // 手描き線: 点列を k まで
 const n=Math.max(1,pts.length-1)*k;g.lineCap=g.lineJoin='round';g.strokeStyle=c;for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1],f=Math.min(1,n-i);g.lineWidth=w*(.8+.4*h1(Math.floor(i/6)+pts.length));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(mix(a[0],b[0],f),mix(a[1],b[1],f));g.stroke()}}
const spl=(p,n=14)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3)))}}o.push(p[p.length-1]);return o};
function starfield(t,o={}){ // 実際の星座座標(いて座周辺) RA/Dec -> 平面
 g.fillStyle='#04060a';g.fillRect(0,0,W,H);const ra0=o.ra??284,de0=o.de??-29,s=o.s??30,rot=o.rot??0;
 const pr=(ra,de)=>{const d=Math.PI/180;let a=(ra-ra0)*d,e=de*d,e0=de0*d,k=Math.sin(e0)*Math.sin(e)+Math.cos(e0)*Math.cos(e)*Math.cos(a);if(k<.3)return null;const X=-Math.cos(e)*Math.sin(a)/k/d*s,Y=-(Math.cos(e0)*Math.sin(e)-Math.sin(e0)*Math.cos(e)*Math.cos(a))/k/d*s;return[540+X*Math.cos(rot)-Y*Math.sin(rot),800+X*Math.sin(rot)+Y*Math.cos(rot)]};
 // 天の川
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<150;i++){const l=(i-75)*.55,b=(h1(i)-.5)*13,q=pr(266.4+l*.42+b*.8,-28.9+l*.88-b*.42);if(!q)continue;const r=(70+h1(i+.4)*150)*s/30,G=g.createRadialGradient(q[0],q[1],0,q[0],q[1],r),a=.035+.05*h1(i+.9);G.addColorStop(0,`rgba(150,128,108,${a})`);G.addColorStop(1,'rgba(90,90,110,0)');g.fillStyle=G;g.fillRect(q[0]-r,q[1]-r,2*r,2*r)}
 for(let i=0;i<2600;i++){const w=h1(i+.11),l=(h1(i*1.7)-.5)*90,b=(h1(i*2.3)+h1(i*3.1)-1)*(w>.35?14:60),q=pr(266.4+l*.42+b*.8,-28.9+l*.88-b*.42);if(!q||q[0]<0||q[0]>W||q[1]<0||q[1]>H)continue;g.globalAlpha=.12+.4*h1(i+.7);g.fillStyle='#d9d4c8';const r=.7+h1(i+.3)*1.1;g.fillRect(q[0],q[1],r,r)}g.restore();
 for(const f of stars.features){const[a,b]=f.geometry.coordinates,m=f.properties.mag,q=pr(a,b);if(!q||q[0]<-20||q[0]>1100||q[1]<-20||q[1]>1940)continue;const r=Math.max(.7,(6.3-m)*.95)*(1+.06*Math.sin(t*5+a));const G=g.createRadialGradient(q[0],q[1],0,q[0],q[1],r*3.2),bv=+f.properties.bv||0,c=bv>1?'255,214,170':bv<.1?'205,222,255':'255,244,226';G.addColorStop(0,`rgba(${c},1)`);G.addColorStop(.26,`rgba(${c},.95)`);G.addColorStop(.4,`rgba(${c},.22)`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(q[0]-r*4,q[1]-r*4,r*8,r*8)}
 if(o.sgr){const f=lines.features.find(f=>f.id=='Sgr');g.strokeStyle=`rgba(232,220,192,${.7*o.sgr})`;g.lineWidth=2.5;for(const s0 of f.geometry.coordinates)for(let i=0;i<s0.length-1;i++){const a=pr(...s0[i]),b=pr(...s0[i+1]);if(!a||!b)continue;const k=cl(o.sgr*2-i/s0.length);g.beginPath();g.moveTo(...a);g.lineTo(mix(a[0],b[0],k),mix(a[1],b[1],k));g.stroke()}}
 return pr}
function ringMark(q,t,k){g.save();g.strokeStyle=RED;g.lineWidth=5;g.globalAlpha=k;g.beginPath();g.arc(q[0],q[1],mix(170,46,eo(k)),0,7);g.stroke();for(let i=0;i<4;i++){const a=i*Math.PI/2+.785;g.beginPath();g.moveTo(q[0]+Math.cos(a)*58,q[1]+Math.sin(a)*58);g.lineTo(q[0]+Math.cos(a)*82,q[1]+Math.sin(a)*82);g.stroke()}const p=(t*.9)%1;g.globalAlpha=k*(1-p)*.7;g.beginPath();g.arc(q[0],q[1],46+p*120,0,7);g.stroke();g.restore()}
function tag(a,b,k){g.save();g.globalAlpha=k;g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=16;txt(a,70,372,F(64,MONO,700),BONE,'left');txt(b,72,428,F(32),BONE,'left');g.restore()}
function small(s,dark){g.save();if(!dark){g.shadowColor='#000';g.shadowBlur=8}else{g.fillStyle='rgba(20,16,12,.78)';g.fillRect(56,322,s.length*28+28,48)}txt(s,70,347,F(28),BONE,'left');g.restore()}
/* 字幕: [ ]が強調、/が改行 */
const at=(id,i=0)=>{const l=TL.find(l=>l.id==id);if(!l)throw Error('台本に無いid: '+id);return i=='end'?l.e:l.caps[i][0]}; // 台本の時刻
let EPI={},hookEnd=0;const DUR=TL.at(-1).total;
const caps=[];TL.forEach((l,i)=>l.caps.forEach((c,j)=>caps.push([i+j==0?0:c[0]-.04,Math.min(l.caps[j+1]?.[0]??(l.e+.12),TL[i+1]?.s??72)-.04,c[1]])));
function caption(t){const c=caps.find(c=>t>=c[0]&&t<c[1]);if(!c)return;let s=EPI.captionText?.(c[2],t)??c[2];const n=EPI.bigCaption?.(c[2])?1:null;
 const hook=t<hookEnd,dy=n!=null?70:0,ls=s.split('/');let fs=n!=null?170:hook?96:104;const ms=()=>Math.max(...ls.map(l=>{g.font=F(fs);return g.measureText(l.replace(/[\[\]]/g,'')).width}));while(ms()>930)fs-=2;
 const k=eo(P(t,c[0]-.001,c[0]+.13)),lh=fs*1.24,y0=(hook?1190:1345)+dy-(ls.length-1)*lh/2;g.save();g.translate(540,y0);g.scale(.93+.07*k,.93+.07*k);g.globalAlpha=t<.12?1:.35+.65*k;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';
 for(const pass of[0,1])ls.forEach((l,i)=>{g.font=F(fs);let x=-g.measureText(l.replace(/[\[\]]/g,'')).width/2;l.split(/(\[[^\]]*\])/).forEach(p=>{if(!p)return;const e=p[0]=='[',q=p.replace(/[\[\]]/g,''),y=i*lh;if(!pass){g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=26;g.strokeStyle='#0a0808';g.lineWidth=fs*.17;g.strokeText(q,x,y);g.shadowBlur=0}else{g.fillStyle=e?'#ffd23c':'#fffaf0';g.fillText(q,x,y)}x+=g.measureText(q).width})});g.restore()}
// 生成画像・写真をゆっくり寄せて見せる: photo(img,進み0..1,{z:[1,1.12],x:[0,0],y:[0,0]})
const img=u=>new Promise((ok,ng)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ng(Error('画像なし '+u));i.src=EP+u});
function photo(i,k,o={}){const z=mix(...(o.z??[1.02,1.12]),k),s=Math.max(W/i.width,H/i.height)*z,x=mix(...(o.x??[0,0]),k),y=mix(...(o.y??[0,0]),k);g.drawImage(i,540-i.width*s/2+x,960-i.height*s/2+y,i.width*s,i.height*s)}
function headline(t,rows,end){const z=1+.05*t/end,o=1-P(t,end-.22,end);g.save();g.globalAlpha=o;g.translate(540,640);g.rotate(-.035);g.scale(z,z);g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';const mid=rows.length>1?[-125,75,235]:[0];rows.forEach(([q,c],i)=>{let f=c?236:150;g.font=F(f);while(g.measureText(q).width>960){f-=4;g.font=F(f)}g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=30;g.strokeStyle='#0a0808';g.lineWidth=f*.15;g.strokeText(q,0,mid[i]);g.shadowBlur=0;g.fillStyle=c?'#ffd23c':'#fffaf0';g.fillText(q,0,mid[i])});g.restore()}
// 話の登録。scenes:[[開始,終了,描く関数]], hook:{rows:[[文字,強調?]],end}, shakes:[秒], hud:関数
const CREDIT='音声 VOICEVOX:青山龍星';
async function run(e){EPI=e;hookEnd=e.hook?.end??0;const S=e.scenes;S.forEach((s,i)=>{if(i&&Math.abs(s[0]-S[i-1][1])>.001)console.error('場面の間が空いている: '+S[i-1][1]+' -> '+s[0])});if(S.at(-1)[1]<DUR)console.error('最後の場面が短い');
 window.frame=t=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);
 const fr=Math.round(t*30),s=S.find(s=>t>=s[0]&&t<s[1])??S.at(-1);
 let q=0;for(const h of e.shakes??[])q+=t>=h&&t<h+.35?(1-(t-h)/.35):0;g.save();const j=q*q*14;g.translate(540+(h1(fr)-.5)*j,960+(h1(fr+.5)-.5)*j);const z=1+q*.022;g.scale(z,z);g.translate(-540,-960);s[2](t,P(t,s[0],s[1]));g.restore();
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(vig,0,0);e.hud?.(t);if(e.hook&&t<hookEnd)headline(t,e.hook.rows,hookEnd);caption(t);
 g.globalCompositeOperation='overlay';g.globalAlpha=.10;const n=noise[fr%6],ox=h1(fr)*200,oy=h1(fr+9)*200;for(let y=-oy;y<H;y+=810)for(let x=-ox;x<W;x+=810)g.drawImage(n,x,y,810,810);
 g.globalCompositeOperation='source-over';g.globalAlpha=1;if(t>DUR-2.2){/* 声のクレジット(利用ルールで必須。投稿文には書かないので消さない) */g.save();g.globalAlpha=P(t,DUR-2.2,DUR-1.9);g.lineJoin='round';g.font=F(36);g.textAlign='center';g.textBaseline='middle';g.strokeStyle='#0a0808';g.lineWidth=8;g.strokeText(CREDIT,540,250);g.fillStyle='#fffaf0';g.fillText(CREDIT,540,250);g.restore()}
 if(t>DUR-.2){g.fillStyle=`rgba(0,0,0,${P(t,DUR-.2,DUR-.05)})`;g.fillRect(0,0,W,H)}};
 const src=(await(await fetch(EP+'scene.js')).text())+JSON.stringify(TL)+CREDIT+'0123456789+,.';
 await Promise.all([document.fonts.load(F(100),src),document.fonts.load(F(40,MONO,700),'0AZ'),document.fonts.load(F(40,MONO,400),'0AZ')]);window.duration=DUR;window.ready=true}
export {T,W,H,g,RED,PAPER,INK,BONE,cl,P,mix,eo,eio,h1,F,MONO,V,R,cam,shot,sky,eN,eD,ES,earth,eg,earthMat,ll,props,earthShot,HS,HC,hm,paperTex,vig,txt,pen,spl,starfield,ringMark,tag,small,at,TL,DUR,img,photo,run};
