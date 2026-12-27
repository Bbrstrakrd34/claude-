"""sound.txt + voice.npy -> mix.wav / bed.wav。sound.py 話フォルダ 出力
 時刻は 秒 か @行id[.字幕番号][+-秒]  例: @g2.1+0.05
 曲 時刻 音量 時刻 音量 ...  / 拍 開始 終了 / 旋律 開始 終了 / 雑音 時刻 音量 ... / 風 時刻 音量 ... / 音 種類 時刻 音量 [長さや高さ]
 種類: boom ドン / hit 低い打音 / whoosh 切替 / pen 書く / click カチ / ping 高さ / birds 鳥 / rain 粒の音(長さ)"""
import sys,json,re,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
D,O=sys.argv[1:3];sr=48000;v=np.load(O+'/voice.npy').astype(float);N=len(v);t=np.arange(N)/sr;DUR=N/sr;rng=np.random.default_rng(7);TL={l['id']:l for l in json.load(open(D+'/timeline.json'))}
def tm(s):
    if s[0]!='@':return float(s)
    m=re.match(r'@([^.+-]+)(?:\.(\d+|end))?([+-][\d.]+)?$',s);l=TL[m[1]];return (l['e'] if m[2]=='end' else l['caps'][int(m[2] or 0)][0])+float(m[3] or 0)
def filt(x,f,k,o=2):return sosfilt(butter(o,f,k,fs=sr,output='sos'),x)
bp=lambda x,a,b:filt(x,[a,b],'band');lp=lambda x,f:filt(x,f,'low');hp=lambda x,f:filt(x,f,'high');nz=lambda n:rng.standard_normal(int(n))
mus=np.zeros((2,N));fx=np.zeros((2,N))
def put(b,s,at,g=1,pan=0):
    i=int(at*sr);a=max(0,-i);i=max(i,0);n=min(len(s)-a,N-i)
    if n>0:b[0,i:i+n]+=s[a:a+n]*g*(1-max(pan,0));b[1,i:i+n]+=s[a:a+n]*g*(1+min(pan,0))
def tone(f,d,a=.01,r=3.,h=(1,)):
    x=np.arange(int(d*sr))/sr;return sum(k*np.sin(2*np.pi*f*(i+1)*x) for i,k in enumerate(h))*np.minimum(1,x/a)*np.exp(-x*r)
def kick(a=95,b=42,d=.42):
    x=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*(b*x+(a-b)*.035*(1-np.exp(-x/.035))))*np.exp(-x*9)
def boom(d=2.0):
    x=np.arange(int(d*sr))/sr;return np.tanh(2.2*np.sin(2*np.pi*(34*x+3.2*(1-np.exp(-x/.06))))*np.exp(-x*2.2))+lp(nz(len(x)),900)*np.exp(-x*14)*.9
def whoosh(d=.45):
    x=np.linspace(0,1,int(d*sr));return bp(nz(len(x)),300,3000)*x**2.5*np.minimum(1,(1-x)*18)
def pen(d=.3):
    x=np.arange(int(d*sr))/sr;return bp(nz(len(x)),1800,7500)*(.4+.6*np.abs(np.sin(x*31)))*np.minimum(1,x*60)*np.minimum(1,(d-x)*40)
def click(_=0):return hp(nz(1800)*np.exp(-np.arange(1800)/110),1500)+tone(170,.0375,.001,60)*1.5
curve={k:np.zeros(N) for k in('曲','雑音','風')};beat=[];mel=[];cues=[]
for n,s in enumerate(open(D+'/sound.txt'),1):
    w=s.split('#')[0].split()
    if not w:continue
    try:
        if w[0] in curve:curve[w[0]]=np.interp(t,[tm(x) for x in w[1::2]],[float(x) for x in w[2::2]])
        elif w[0]=='拍':beat.append((tm(w[1]),tm(w[2])))
        elif w[0]=='旋律':mel.append((tm(w[1]),tm(w[2])))
        elif w[0]=='音':cues.append((w[1],tm(w[2]),float(w[3]),float(w[4]) if len(w)>4 else None))
        else:raise ValueError(w[0])
    except Exception as e:sys.exit(f'sound.txt {n}行目: {e!r}')
bar=2.4;roots=[(36.71,(146.8,174.6,220)),(36.71,(146.8,174.6,233.1)),(29.14,(116.5,146.8,174.6)),(32.7,(130.8,164.8,196))]
for i in range(int(DUR/bar)+1):
    b,ch=roots[(i//2)%4];x=np.arange(int(sr*(bar+1.2)))/sr;e=np.minimum(1,x/.8)*np.minimum(1,(bar+1.2-x)/1.2)
    for c in(0,1):
        s=sum(np.sin(2*np.pi*f*(1+(c*2-1)*.0018)*x+k)+.35*np.sin(2*np.pi*f*2.003*x)*(.6+.4*np.sin(x*2+k)) for k,f in enumerate(ch))*.028
        s+=(np.sin(2*np.pi*b*2*x)+.4*np.sin(2*np.pi*b*4*x+.5*np.sin(2*np.pi*.4*x)))*.075
        j=int(i*bar*sr);n=min(len(x),N-j)
        if n>0:mus[c,j:j+n]+=(s*e)[:n]
on=lambda R,a:any(p<=a<q for p,q in R)
for i in range(int(DUR/.6)):
    a=i*.6
    if on(beat,a):
        if i%4==0 or(i%4==3 and a>DUR*.45):put(mus,kick(),a,.34)
        put(mus,hp(nz(2400)*np.exp(-np.arange(2400)/260),5000),a+.3,.035,.35)
A=[293.7,349.2,440,349.2,587.3,440,349.2,440]
for i in range(int(DUR/.3)):
    if on(mel,i*.3):put(mus,lp(tone(A[i%8]/2,.6,.004,8,(1,.4,.2)),2600),i*.3,.05,(-1)**i*.5)
mus*=curve['曲'];hiss=np.stack([bp(nz(N),500,3800)*curve['雑音'] for _ in(0,1)]);fx+=lp(nz(N),420)*curve['風']
for k,a,g,p in cues:
    if k=='boom':put(fx,boom(p or 2.),a,g)
    elif k=='hit':put(fx,kick(120,46,.5),a,g)
    elif k=='whoosh':put(fx,whoosh(),a-.4,g)
    elif k=='pen':put(fx,pen(p or .3),a,g)
    elif k=='click':put(fx,click(),a,g)
    elif k=='ping':put(fx,tone(p or 440,.7,.004,6,(1,.5,.25)),a,g)
    elif k=='rain':
        for _ in range(int((p or 2)*30)):put(fx,tone(900+900*rng.random(),.05,.002,60),a+(p or 2)*rng.random(),g,rng.random()*1.6-.8)
    elif k=='birds':
        for d,f0 in[(0,3300),(.2,3700),(1.1,3100),(1.65,3600),(1.77,3900)]:
            x=np.arange(int(.11*sr))/sr;put(fx,np.sin(2*np.pi*(f0*x+260*np.sin(2*np.pi*19*x)/19))*np.sin(np.pi*x/.11),a+d,g,.5)
    else:sys.exit('知らない音: '+k)
n=int(1.8*sr);ir=np.stack([bp(nz(n)*np.exp(-np.arange(n)/sr*3.6),250,5000) for _ in(0,1)]);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
bed=mus+fx+hiss+.22*np.stack([fftconvolve((fx+mus*.4)[c],ir[c])[:N] for c in(0,1)])
v=hp(v,75);v+=.22*bp(v,120,260)+.18*bp(v,2500,5500);env=np.sqrt(lp(v**2,12).clip(1e-9));v*=np.minimum(1,(.13/np.maximum(env,1e-4))**.45);v*=.8/np.abs(v).max()
m=int(.35*sr);vo=np.stack([v+.05*fftconvolve(v,ir[c][:m]*np.exp(-np.arange(m)/sr*14))[:N] for c in(0,1)])
duck=1-.5*np.clip(lp((np.abs(v)>.03).astype(float),4),0,1)
def save(f,x):x=np.tanh(x*1.05);k=int(.03*sr);x[:,-k:]*=np.linspace(1,0,k);wavfile.write(f,sr,(np.clip(x*.89,-1,1)*32767).astype('<i2').T)
save(O+'/mix.wav',vo+bed*duck*.48);save(O+'/bed.wav',bed*.62)
rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);a=np.abs(v)>.03;d=rm(vo[:,a])-rm((bed*duck*.48)[:,a]);print(f'声とBGMの差 {d:.0f}dB','' if d>=8 else '(声が埋もれるかも。8以上に)')
