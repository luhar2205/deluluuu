import json,glob,subprocess,sys,numpy as np
v=sys.argv[1];S=json.load(open(f'sons_{v}.json'));R=48000;D=S['dur'];n=int((D+.05)*R)
K=glob.glob('/root/.claude/skills/synced/*/video-3d-codigo/assets/sons')[0];idx=json.load(open(K+'/index.json'));cat={}
for i in idx:cat.setdefault(i['cat'],[]).append(i)
def le(f,ss=0):
    b=subprocess.run(['ffmpeg','-v','0','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(b,np.float32).reshape(-1,2).copy()
MAP={'pop':('pop_soft',.5),'pop_soft':('pop',.28),'whoosh':('whoosh',.22),'whoosh_up':('whoosh_up',.35),'tick':('tick',.5),'sparkle':('sparkle',.35),'abre':('whoosh_up',.25)}
m=np.zeros((n,2),np.float32);ct={}
for t,k in S['sons']:
    c,g=MAP[k];L=cat.get(c) or cat['pop'];i=L[ct.get(c,0)%min(3,len(L))];ct[c]=ct.get(c,0)+1;a=le(f"{K}/{i['file']}")[:int(2.2*R)];a/=max(.05,np.abs(a).max());p=int(t*R)
    if p<n:e=min(n,p+len(a));m[p:e]+=a[:e-p]*g
T=cat.get('trilha',[]);print([(i['name'],i['duration'],i.get('bpm')) for i in T]);w=int(sys.argv[2]) if len(sys.argv)>2 else 0
mu=le(f"{K}/{T[w%len(T)]['file']}");mu=np.concatenate([mu]*(n//len(mu)+1))[:n];mu*=.20/np.sqrt((mu**2).mean()+1e-9)*.55
f=np.ones(n);f[:R//2]=np.linspace(0,1,R//2);f[-2*R:]=np.linspace(1,0,2*R);mu*=f[:,None]
def wr(x,o):
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-af','loudnorm=I=-15:TP=-1.5:LRA=9','-ar','48000',o],stdin=subprocess.PIPE);p.communicate(x.astype(np.float32).tobytes())
wr(mu+m,f'{v}_som.wav');wr(mu*.28+m*.5,f'{v}_cama.wav')
