import json,numpy as np,sys,subprocess,cv2
from numpy.lib.stride_tricks import as_strided
rng=np.random.default_rng(5)
def load(a):
    d=f'/tmp/ph/m/{a}/';g=json.load(open(d+a+'.gltf'));b=open(d+a+'.bin','rb').read();out=[]
    def acc(i):
        A=g['accessors'][i];V=g['bufferViews'][A['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[A['type']];t={5126:'<f4',5123:'<u2',5125:'<u4'}[A['componentType']]
        assert not V.get('byteStride') or V['byteStride']==n*np.dtype(t).itemsize
        return np.frombuffer(b,t,A['count']*n,V.get('byteOffset',0)+A.get('byteOffset',0)).reshape(-1,n)
    for p in g['meshes'][0]['primitives']:
        m=g['materials'][p['material']];T=m['pbrMetallicRoughness']['baseColorTexture'];print(m['name'],T.get('extensions'))
        im=cv2.imread(d+g['images'][g['textures'][T['index']]['source']]['uri'])
        at=p['attributes'];out.append((acc(p['indices']).ravel().reshape(-1,3),acc(at['POSITION']).astype('f8'),acc(at['NORMAL']).astype('f8'),acc(at['TEXCOORD_0']).astype('f8'),im))
    return out
def raster(prims,cen,rad,view,S):
    tris=[]
    for ti,(I,P,N,U,im) in enumerate(prims):
        c=P[I].mean(1)-cen;I=I[(np.linalg.norm(c,axis=1)<rad)]
        p=(P[I]-cen)@view.T;n=N[I]@view.T;x=p[...,0]/rad/2+.5;y=.5-p[...,1]/rad/2;z=p[...,2]/rad/2+.5
        t=np.concatenate([np.stack([x,y,z],-1).reshape(-1,9),U[I].reshape(-1,6),n.reshape(-1,9),np.full((len(I),1),ti),np.zeros((len(I),1))],1);tris.append(t.astype('<f4'))
    A=np.concatenate(tris);
    with open('in.bin','wb') as f:
        f.write(np.array([len(A),len(prims)],'<i4').tobytes())
        for q in prims:f.write(np.array([q[4].shape[0]],'<i4').tobytes());f.write(q[4].tobytes())
        f.write(A.tobytes())
    subprocess.run(['./ras','in.bin','out.raw',str(S)],check=True);return np.fromfile('out.raw','<f4').reshape(S,S,8)
def rot(a,b):
    ca,sa,cb,sb=np.cos(a),np.sin(a),np.cos(b),np.sin(b);return np.array([[1,0,0],[0,cb,-sb],[0,sb,cb]])@np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]])
if __name__=='__main__':
    res={}
    for k,a in enumerate(['island_tree_01','island_tree_02']):
        pr=load(a);L=pr[1];c=L[1][L[0]].mean(1)
        # amas de feuilles : grille puis moyenne
        cell=.42 if k==0 else .36;q=np.floor(c/cell).astype(int);key,inv,cnt=np.unique(q,axis=0,return_inverse=True,return_counts=True);inv=inv.ravel()
        cen=np.stack([np.bincount(inv,c[:,i])/cnt for i in range(3)],1);keep=cnt>np.percentile(cnt,45)
        print(a,len(key),keep.sum());res[f'c{k}']=cen[keep];res[f'n{k}']=cnt[keep]
        I,P,N,U,im=pr[0];np.savez(f'trunk{k}.npz',I=I,P=P,N=N,U=U)
        I,P,N,U,im=pr[2];np.savez(f'br{k}.npz',I=I,P=P,N=N,U=U)
        if k==0:
            cc=cen[keep];nn=cnt[keep];mid=cc.mean(0);r=np.linalg.norm(cc-mid,axis=1);idx=np.argsort(-(nn/nn.max()+r/r.max()));sel=[];
            for i in idx:
                if all(np.linalg.norm(cc[i]-cc[j])>.8 for j in sel): sel.append(i)
                if len(sel)==4:break
            S=1024;at=np.zeros((1024,1024,4),'f4');na=np.zeros((1024,1024,3),'f4')
            for j,i in enumerate(sel):
                dr=cc[i]-mid;A=np.arctan2(dr[0],dr[2]);o=raster(pr[1:],cc[i],.5,rot(A,.25),S*2)
                z=o[...,7];al=o[...,3];sh=np.clip(.42+.75*z,.35,1.08);
                n=o[...,4:7]*np.where(o[...,6:7]<0,-1,1);n=n/np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-5)
                rgb=np.power(o[...,:3],2.2)*sh[...,None]*al[...,None]
                f=lambda x:cv2.resize(x,(512,512),interpolation=cv2.INTER_AREA)
                rgb=f(rgb);al=f(al);nn2=f(n*al.max()*o[...,3:4]);y,x=(j//2)*512,(j%2)*512
                at[y:y+512,x:x+512,:3]=rgb;at[y:y+512,x:x+512,3]=al;na[y:y+512,x:x+512]=nn2
            # couleur prolongée hors des feuilles
            a1=at[...,3:4];C=at[...,:3].copy();W=a1.copy();col=C/np.maximum(W,1e-4)
            for s in (3,9,27,81):
                Cb=cv2.GaussianBlur(at[...,:3],(0,0),s);Wb=cv2.GaussianBlur(at[...,3],(0,0),s)[...,None];m=(W<.02)&(Wb>1e-4);col=np.where(m,Cb/np.maximum(Wb,1e-5),col);W=np.where(m,1,W)
            out=np.concatenate([np.power(np.clip(col,0,1),1/2.2),np.clip(a1,0,1)],-1);cv2.imwrite('feuilles.png',(out*255).astype('u1'))
            n=na+np.array([0,0,1e-3]);n/=np.linalg.norm(n,axis=-1,keepdims=True);cv2.imwrite('feuilles_n.png',((n[...,::-1]*.5+.5)*255).astype('u1'))
            np.save('sel.npy',np.array(sel))
            # tapis de feuilles pour les haies : tuile de 1 m, sans raccord
            print('mean',[at[...,i].sum()/at[...,3].sum() for i in range(3)])
    np.savez('cent.npz',**res)
