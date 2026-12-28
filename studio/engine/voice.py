"""script.txt -> voice.npy + timeline.json。読みと尺の問題だけを短く表示する。voice.py 話フォルダ 出力 [--kana]"""
import json,urllib.request,urllib.parse,wave,io,re,sys,os,hashlib,pickle,numpy as np
from concurrent.futures import ThreadPoolExecutor
D,O=sys.argv[1:3];B='http://127.0.0.1:50021';ST={'ふつう':13,'熱血':81,'不機嫌':82,'喜び':83,'しっとり':84,'かなしみ':85,'囁き':86}
os.makedirs(O+'/cache',exist_ok=True);bad=[]
def post(p,body=None,**q):
    r=urllib.request.Request(B+p+'?'+urllib.parse.urlencode(q),data=json.dumps(body).encode() if body is not None else b'',headers={'Content-Type':'application/json'});return urllib.request.urlopen(r).read()
def parse():
    dur=None;L=[]
    for n,s in enumerate(open(D+'/script.txt'),1):
        s=s.strip()
        if s.startswith('#尺'):
            m=re.match(r'#尺 ([\d.]+)$',s);dur=float(m[1]) if m else None;continue
        if not s or s[0]=='#':continue
        if s[0]=='@':
            w=s[1:].split();o=dict(id=w[0],style=ST[w[1]],速=1.18,抑=1.2,間=.3,読点=.6,音量=1,c=[])
            for x in w[2:]:
                k=re.match(r'(速|抑|間|読点|音量|直し|開始)(.+)',x);assert k,f'{n}行目: {x}'
                o[k[1]]=[p.split('>') for p in k[2].split('|')] if k[1]=='直し' else float(k[2])
            L.append(o)
        else:
            d,_,y=s.partition(' = ');L[-1]['c'].append([d,y or re.sub(r'[\[\]/]','',d)+'、'])
    ids=[l['id'] for l in L];assert len(ids)==len(set(ids)),'idが重複';assert dur,'#尺 が必要';return dur,L
def moras(q):
    o=[]
    for a in q['accent_phrases']:
        o+=[((m['consonant_length'] or 0)+m['vowel_length'],0) for m in a['moras']]
        if a['pause_mora']:o.append((a['pause_mora']['vowel_length'],1))
    return o
def make(l):
    q=json.loads(post('/audio_query',text=''.join(c[1] for c in l['c']),speaker=l['style']))
    if '直し' in l:
        for a,b in l['直し']:
            assert a in q['kana'],f"{l['id']}: 直し元がない {q['kana']}"
            q['kana']=q['kana'].replace(a,b)
        q['accent_phrases']=json.loads(post('/accent_phrases',text=q['kana'],speaker=l['style'],is_kana='true'))
    q.update(speedScale=l['速'],intonationScale=l['抑'],pauseLengthScale=l['読点'],prePhonemeLength=.04,postPhonemeLength=.08,outputSamplingRate=48000)
    w=wave.open(io.BytesIO(post('/synthesis',q,speaker=l['style'])));a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f4')/32768;a=a[::w.getnchannels()]
    n=[sum(1 for m in moras(json.loads(post('/audio_query',text=c[1],speaker=l['style']))) if not m[1]) for c in l['c']]
    t=.04;s=[]
    for d,p in moras(q):
        if not p:s.append(t/l['速'])
        t+=d*(l['読点'] if p else 1)
    i=0;caps=[]
    for m in n:caps.append(s[min(i,len(s)-1)]);i+=m
    return dict(a=a,caps=caps,kana=q['kana'],ok=i==len(s))
def cached(l): # 変えていない行は作り直さない
    k=hashlib.sha1(json.dumps({k:v for k,v in l.items() if k not in('id','間','音量','開始')},ensure_ascii=False).encode()).hexdigest();f=f'{O}/cache/{k}.pkl'
    if os.path.exists(f):return pickle.load(open(f,'rb'))
    r=make(l);pickle.dump(r,open(f,'wb'));return r
dur,L=parse()
with ThreadPoolExecutor(4) as ex:R=list(ex.map(cached,L))
t=.05;tl=[];out=np.zeros(int(48000*dur),'f4')
for l,r in zip(L,R):
    t=l.get('開始',t);s=int(t*48000);n=min(len(r['a']),len(out)-s);d=len(r['a'])/48000
    if n>0:out[s:s+n]+=r['a'][:n]*l['音量']
    tl.append(dict(id=l['id'],s=round(t,3),e=round(t+d,3),caps=[[round(t+c,3),x[0]] for c,x in zip(r['caps'],l['c'])]))
    if not r['ok']:bad.append(f"{l['id']}: 字幕の区切りがずれるかも")
    if '--kana' in sys.argv:print(l['id'],r['kana'].replace('_',''))
    for x in l['c']:
        if max(len(re.sub(r'[\[\]]','',p)) for p in x[0].split('/'))>10:bad.append(f"{l['id']}: 1行10文字超「{x[0]}」 / で改行を")
    t+=d+l['間']
end=tl[-1]['e']
if end>dur-.3:bad.append(f'声が{end:.1f}秒まで。尺{dur}秒に入るよう文を約{int((end-dur+.6)*6)}文字削る')
if end<dur-2.5:bad.append(f'最後が{dur-end:.1f}秒余る')
if dur<61:bad.append('尺が61秒未満(TikTokの報酬は1分超が対象)')
tl[-1]['total']=dur;json.dump(tl,open(D+'/timeline.json','w'),ensure_ascii=False);np.save(O+'/voice.npy',out)
print(f'声 {end:.1f}/{dur}秒',*(['問題:']+bad if bad else ['問題なし']),sep='\n ')
