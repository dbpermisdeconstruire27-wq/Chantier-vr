import json,struct,numpy as np,cv2
F={}
def jpg(im,q):return cv2.imencode('.jpg',im,[1,q])[1].tobytes()
def tx(a,n,s=1024,sa=512,q=84,d=None,qd=85):
    b=f'/tmp/ph/m/{a}/textures/{a}_'
    r=lambda x,s:cv2.resize(cv2.imread(b+x+'_1k.jpg'),(s,s),interpolation=cv2.INTER_AREA)
    im=r('diff',s)
    F[n+'_d.jpg']=jpg(im if d is None else d(im),qd);F[n+'_n.jpg']=jpg(r('nor_gl',s),q);import os
    if os.path.exists(b+'arm_1k.jpg'):A=r('arm',sa)
    else:
        g=r('rough',sa)[...,0];d0=cv2.cvtColor(r('diff',sa),cv2.COLOR_BGR2GRAY).astype('f4');A=cv2.merge([g*0,g,np.clip(120+d0*1.3,0,255).astype('u1')])
    F[n+'_a.jpg']=jpg(A,q)
def neutre(im,k,t):
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype('f4')[...,None];return np.clip((g+(im-g)*.25)*k*np.array(t),0,255).astype('u1')
def gris(im): # enduit : neutre, moyenne claire, sans grandes taches
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype('f4');b=cv2.GaussianBlur(np.tile(g,(3,3)),(0,0),60)[1024:2048,1024:2048] if g.shape[0]==1024 else g
    g=np.clip(214+(g-b)*1.0+(b-b.mean())*.25,0,255);return cv2.merge([g*.985,g*.995,g]).astype('u1')
tx('white_stucco_02','crepi',d=gris);tx('asphalt_04','bitume',d=lambda im:neutre(im,.92,(.985,1,1.01)));tx('gravel_floor_02','gravier',d=lambda im:neutre(im,1.0,(.95,1,1.03)));tx('grey_roof_tiles_02','ardoise',q=80,qd=80)
e=cv2.imread('/tmp/ph/m/island_tree_01/textures/island_tree_01_diff_1k.jpg');F['ecorce_d.jpg']=jpg(cv2.resize(e,(512,512),interpolation=cv2.INTER_AREA),82)
F['feuilles.png']=open('feuilles.png','rb').read();F['haie_d.jpg']=open('haie_d.jpg','rb').read();F['haie_n.jpg']=open('haie_n.jpg','rb').read()
C=np.load('cent.npz');man={}
for k in(0,1):
    t=json.load(open(f't{k}.json'));v=np.array(t['v'],'<f4').reshape(-1,8);i=np.array(t['i'],'<u2');c=C[f'c{k}'].astype('<f4');n=C[f'n{k}'].astype('<f4');n/=n.max()
    F[f'arbre{k}.bin']=v.tobytes()+np.c_[c,n].astype('<f4').tobytes()+i.tobytes();man[k]=[len(v),len(c),len(i)];print(k,man[k],c.min(0),c.max(0))
F['arbres.json']=json.dumps(man).encode()
o=0;I={};B=b''
for k,b in F.items():
    b+=b'\0'*(-len(b)%4) if k.endswith('.bin') else b' '*(-len(b)%4) if k.endswith('.json') else b'';
    B+=b'\0'*(-len(B)%4);I[k]=[len(B),len(b)];B+=b
h=json.dumps(I).encode();h+=b' '*(-len(h)%4);open('/home/claude/chantier-vr/pack2.bin','wb').write(struct.pack('<I',len(h))+h+B);print({k:len(v)//1024 for k,v in F.items()},len(B)/1e6)
