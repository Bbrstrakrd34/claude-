"""Docker Hub の公式イメージを docker なしで展開する: pull.py 名前 タグ 出力先 (OSの土台の層は飛ばす)"""
import json,sys,os,subprocess,urllib.request as u
repo,tag,out=sys.argv[1:4];B=f'https://registry-1.docker.io/v2/{repo}'
tok=json.load(u.urlopen(f'https://auth.docker.io/token?service=registry.docker.io&scope=repository:{repo}:pull'))['token']
AC='application/vnd.oci.image.index.v1+json,application/vnd.docker.distribution.manifest.list.v2+json,application/vnd.oci.image.manifest.v1+json,application/vnd.docker.distribution.manifest.v2+json'
man=lambda r:json.load(u.urlopen(u.Request(f'{B}/manifests/{r}',headers={'Authorization':'Bearer '+tok,'Accept':AC})))
m=man(tag)
if 'manifests' in m:m=man(next(x['digest'] for x in m['manifests'] if x['platform']['architecture']=='amd64'))
os.makedirs(out,exist_ok=True);L=max(m['layers'],key=lambda l:l['size']);h=L['digest'].split(':')[1];f=f'{out}.layer'
subprocess.run(['curl','-sfL','--retry','3','-o',f,'-H','Authorization: Bearer '+tok,f"{B}/blobs/{L['digest']}"],check=True)
assert subprocess.check_output(['sha256sum',f],text=True).split()[0]==h,'ダウンロードが壊れています'
z='unzstd' if open(f,'rb').read(4)==b'\x28\xb5\x2f\xfd' else 'gzip -d'
subprocess.run(['tar','--use-compress-program='+z,'-xf',f,'-C',out],stderr=subprocess.DEVNULL);os.remove(f)
