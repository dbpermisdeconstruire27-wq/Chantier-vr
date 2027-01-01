# textures des matières compressées pour le casque (ASTC) ; le jeu n'en demande le fichier que si le casque sait les lire
import json,struct,sys,io,time
import numpy as np
from PIL import Image
import astc_encoder as A
R='/home/claude/chantier-vr/'
def pk(f):
    d=open(R+f,'rb').read();h=struct.unpack('<I',d[:4])[0];j=json.loads(d[4:4+h]);return{k:d[4+h+v[0]:4+h+v[0]+v[1]] for k,v in j.items()}
D={**pk('pack.bin'),**pk('pack2.bin')}
MAT='brown_mud_dry leafy_grass concrete_floor_02 granular_concrete fine_grained_wood laminate_floor_02 raw_plank_wall clay_roof_tiles_02 large_floor_tiles_02 clean_pebbles gravelly_sand rough_linen painted_plaster_wall bitume crepi gravier ardoise paint tole rouille'.split()
L=[(m+'_'+k+'.jpg') for m in MAT for k in'dna']+['herbe_d.jpg','pin_d.jpg','lin_d.jpg','haie_d.jpg','haie_n.jpg']
CX={};F={};H={}
def ctx(b,s):
    if(b,s) not in CX:
        c=A.ASTCConfig(A.ASTCProfile.LDR_SRGB if s else A.ASTCProfile.LDR,b,b,1,60);CX[b,s]=A.ASTCContext(c)
    return CX[b,s]
t0=time.time();pire=[]
for n in L:
    if n not in D:print('absent',n);continue
    im=Image.open(io.BytesIO(D[n])).convert('RGB');k=n[-5];b={'d':6,'n':6,'a':8}[k];s=k=='d'
    w=min(2048 if k!='a' else 512,im.width);im=im.resize((w,w),Image.LANCZOS) if im.width!=w else im
    im=im.transpose(Image.FLIP_TOP_BOTTOM);out=b'';mm=[];c=ctx(b,s);a0=np.asarray(im).astype(np.float32)/255
    if s:a0=a0**2.2
    a=a0;q=w
    while True:
        v=a**(1/2.2) if s else a
        if k=='n' and q<w:
            z=v*2-1;z/=np.maximum(1e-4,np.linalg.norm(z,axis=2,keepdims=True));v=z*.5+.5
        u=np.concatenate([np.clip(v*255+.5,0,255).astype(np.uint8),np.full((q,q,1),255,np.uint8)],2)
        ig=A.ASTCImage(A.ASTCType.U8,q,q,1,u.tobytes());x=c.compress(ig,A.ASTCSwizzle.from_str('RGBA'));nb=((q+b-1)//b)**2*16;assert len(x)==nb,(len(x),nb)
        if q==w:
            dst=A.ASTCImage(A.ASTCType.U8,q,q,1);c.decompress(x,dst,A.ASTCSwizzle.from_str('RGBA'));e=np.frombuffer(dst.data,np.uint8).reshape(q,q,4)[:,:,:3].astype(float)-u[:,:,:3];p=10*np.log10(65025/max(1e-9,(e*e).mean()));pire.append((p,n))
        mm.append([q,len(out),len(x)]);out+=x
        if q==1:break
        h=max(1,q//2);a=a[:h*2,:h*2].reshape(h,2,h,2,3).mean((1,3)) if q>1 else a;q=h
    F[n]=out;H[n]=[b,mm]
o=0;body=[]
for n in F:H[n].insert(0,o);o+=len(F[n]);body.append(F[n])
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-(len(h)+4)%16);open(R+'pack-casque.bin','wb').write(struct.pack('<I',len(h))+h+b''.join(body))
print(len(F),'textures',round(o/1e6,1),'Mo',round(time.time()-t0),'s');pire.sort();print([(round(p,1),n) for p,n in pire[:6]])
