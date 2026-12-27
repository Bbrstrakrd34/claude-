#!/usr/bin/env python3
"""Gemini を使う。鍵はコードにも環境変数にも置かない(環境の「ネットワークシークレット」が通信時に付ける)
 gemini.py models                     使えるモデル一覧
 gemini.py ask "質問" [--search]        別会社のAIとしての事実確認 (--search でGoogle検索つき)
 gemini.py image 話 名前 "英語の指示"     縦長画像を episodes/話/名前.jpg に保存 (有料。1話6枚まで)"""
import json,sys,os,base64,subprocess,urllib.request as u,urllib.error
B='https://generativelanguage.googleapis.com/v1beta/';TXT=os.environ.get('GEMINI_TEXT','gemini-3-flash-preview');IMG=os.environ.get('GEMINI_IMAGE','gemini-3.1-flash-image')
def call(p,b=None):
    try:return json.load(u.urlopen(u.Request(B+p,data=json.dumps(b).encode() if b else None,headers={'Content-Type':'application/json','x-goog-api-key':'set-by-network-secret'}),timeout=120))
    except urllib.error.HTTPError as e:
        m=e.read().decode()[:300];sys.exit(f'Gemini {e.code}: {m}\n'+{400:'鍵が未登録か無効',401:'鍵が未登録か無効',403:'鍵が未登録か無効',404:'モデル名が変わったかも。models で確認し GEMINI_TEXT / GEMINI_IMAGE で指定',429:'無料枠の上限か、画像は課金の設定が必要。画像なしで進める'}.get(e.code,''))
a=sys.argv[1:]
if not a:sys.exit(__doc__)
if a[0]=='models':print(*[m['name'][7:] for m in call('models?pageSize=200')['models'] if 'generateContent' in m.get('supportedGenerationMethods',[])],sep='\n')
elif a[0]=='ask':
    b={'contents':[{'parts':[{'text':a[1]}]}]}
    if '--search' in a:b['tools']=[{'google_search':{}}]
    c=call(f'models/{TXT}:generateContent',b)['candidates'][0];print(''.join(p.get('text','') for p in c['content']['parts']))
    for g in c.get('groundingMetadata',{}).get('groundingChunks',[])[:8]:print('-',g.get('web',{}).get('title'),g.get('web',{}).get('uri'))
elif a[0]=='image':
    d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'episodes',a[1]);log=d+'/images.txt';n=len(open(log).readlines()) if os.path.exists(log) else 0
    if n>=6:sys.exit('この話はもう6枚作った(費用の上限)')
    r=call(f'models/{IMG}:generateContent',{'contents':[{'parts':[{'text':a[3]+' Vertical 9:16. No text, no letters, no logos, no real identifiable person.'}]}],'generationConfig':{'responseModalities':['TEXT','IMAGE'],'imageConfig':{'aspectRatio':'9:16'}}})
    x=next((p['inlineData'] for p in r['candidates'][0]['content']['parts'] if 'inlineData' in p),None)
    if not x:sys.exit('画像が返らなかった')
    open(log,'a').write(f'{a[2]}\t{IMG}\t{a[3]}\n')
    subprocess.run(['ffmpeg','-y','-v','error','-i','-','-vf','scale=1296:-2','-q:v','4','-update','1',f'{d}/{a[2]}.jpg'],input=base64.b64decode(x['data']),check=True);print(f'{d}/{a[2]}.jpg')
else:sys.exit(__doc__)
