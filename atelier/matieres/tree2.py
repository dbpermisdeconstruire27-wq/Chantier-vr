from tree import *
pr=load('island_tree_01');L=pr[1];C=np.load('cent.npz');cc,nn=C['c0'],C['n0'];mid=cc.mean(0)
c=L[1][L[0]].mean(1);cb=pr[2][1][pr[2][0]].mean(1)
def view(i,S):
    dr=cc[i]-mid;return raster(pr[1:],cc[i],.5,rot(np.arctan2(dr[0],dr[2]),.25),S)
sc=[]
for i in range(len(cc)):
    if np.linalg.norm(cc[i]-mid)<1.2 or nn[i]<np.median(nn):continue
    o=view(i,160);a=o[...,3];g=(o[...,1]>o[...,2]*1.12)&(a>0);b=(a>0)&~g
    yy,xx=np.mgrid[:160,:160];edge=((xx-80)**2+(yy-80)**2>74**2)&(a>0);sc.append((g.mean()-1.3*b.mean()-2.2*edge.mean(),i))
sc.sort(reverse=True);sel=[]
for s,i in sc:
    if all(np.linalg.norm(cc[i]-cc[j])>.45 for j in sel):sel.append(i)
    if len(sel)==4:break
print(sc[:4],sel)
at=np.zeros((1024,1024,4),'f4');na=np.zeros((1024,1024,3),'f4')
def lin(o,k=(.42,.75)):
    sh=np.clip(k[0]+k[1]*o[...,7],.3,1.08);al=o[...,3];n=o[...,4:7]*np.where(o[...,6:7]<0,-1,1);n=n/np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-5);return np.power(o[...,:3],2.2)*sh[...,None]*al[...,None],al,n*al[...,None]
f=lambda x,s:cv2.resize(x,(s,s),interpolation=cv2.INTER_AREA)
for j,i in enumerate(sel):
    o=view(i,1536)
    for q in(1,2,3):
        k=sel[(j+q)%4];o2=raster(pr[1:2],cc[k],.44+.03*q,rot(rng.random()*6.28,.2),1536);M=np.float32([[1,0,rng.uniform(-150,150)],[0,1,rng.uniform(-150,150)]]);o2=np.dstack([cv2.warpAffine(o2[...,u:u+4],M,(1536,1536),flags=0) for u in(0,4)]);m=(o2[...,3]>0)&(o2[...,7]-.06>o[...,7]*(o[...,3]>0));o=np.where(m[...,None],o2,o)
    yy,xx=np.mgrid[:1536,:1536];o[(xx-768)**2+(yy-768)**2>(735+25*np.sin(np.arctan2(yy-768,xx-768)*9))**2]=0
    r,a,n=[f(x,512) for x in lin(o)];y,x=(j//2)*512,(j%2)*512;at[y:y+512,x:x+512,:3]=r;at[y:y+512,x:x+512,3]=a;na[y:y+512,x:x+512]=n
W=at[...,3:4].copy();col=at[...,:3]/np.maximum(W,1e-4)
for s in(3,9,27,81):
    Cb=cv2.GaussianBlur(at[...,:3],(0,0),s);Wb=cv2.GaussianBlur(at[...,3],(0,0),s)[...,None];m=(W<.02)&(Wb>1e-4);col=np.where(m,Cb/np.maximum(Wb,1e-5),col);W=np.where(m,1,W)
rgb=lambda c:(np.power(np.clip(c*1.5,0,1),1/2.2)*255).astype('u1')
nrm=lambda n:(((n+[0,0,1e-3])/np.linalg.norm(n+[0,0,1e-3],axis=-1,keepdims=True))[...,::-1]*127.5+127.5).astype('u1')
cv2.imwrite('feuilles.png',np.dstack([rgb(col),(np.clip(at[...,3],0,1)*255).astype('u1')]));cv2.imwrite('feuilles_n.jpg',nrm(na),[1,85])
# tapis de feuilles de haie, raccord parfait
tr=[];I,P,N,U,im=L
for k in range(84):
    i=sel[k%4];s=np.linalg.norm(c-cc[i],axis=1)<.4;T=I[s];
    if len(T)>9000:T=T[rng.choice(len(T),9000,False)]
    v=rot(rng.random()*6.28,rng.random()*1.2-.6);p=(P[T]-cc[i])@v.T*.75;n=N[T]@v.T;ox,oy=rng.random(2);z=p[...,2]*.5+.5+rng.random()*.12
    for dx in(-1,0,1):
        for dy in(-1,0,1):
            x=p[...,0]+ox+dx;y=p[...,1]+oy+dy;m=(x.max(1)>0)&(x.min(1)<1)&(y.max(1)>0)&(y.min(1)<1)
            if m.any():tr.append(np.concatenate([np.stack([x[m],1-y[m],z[m]],-1).reshape(-1,9),U[T[m]].reshape(-1,6),n[m].reshape(-1,9),np.zeros((m.sum(),2))],1).astype('<f4'))
A=np.concatenate(tr);open('in.bin','wb').write(np.array([len(A),1,im.shape[0]],'<i4').tobytes()+im.tobytes()+A.tobytes())
subprocess.run(['./ras','in.bin','out.raw','2048'],check=True);o=np.fromfile('out.raw','<f4').reshape(2048,2048,8);z=o[...,7]
lo,hi=np.percentile(z[o[...,3]>0],[4,96]);o[...,7]=(z-lo)/(hi-lo);r,a,n=lin(o,(.18,.95));r+=(1-a[...,None])*np.array([.004,.012,.007])
cv2.imwrite('haie_d.jpg',rgb(f(r,1024)),[1,88]);cv2.imwrite('haie_n.jpg',nrm(f(n,1024)),[1,85]);print('haie cov',a.mean(),len(A))
