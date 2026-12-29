import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,zoom
rng=np.random.default_rng(3)
im=np.asarray(Image.open('/home/claude/chantier-vr/sky.jpg').resize((1024,512),Image.LANCZOS)).astype(float)/255
H,W=512,1024
u=(np.arange(W)+.5)/W;v=(np.arange(H)+.5)/H
az=(u-.5)*2*np.pi;el=(.5-v)*np.pi
def feats(az,el):
    s=np.array([.7216,.454,.5222]);s/=np.linalg.norm(s)
    d=np.stack([np.cos(el)*np.cos(az),np.sin(el),np.cos(el)*np.sin(az)],-1);c=np.clip(d@s,-1,1);g=np.arccos(c);e=np.maximum(el,0)
    return np.stack([np.ones_like(g),np.sin(e),np.sin(e)**2,np.exp(-e*6),c,c*c,np.exp(-g*4),np.exp(-g*12),np.exp(-(g/.03)**2)],-1),g
A,E=np.meshgrid(az,el)
F,g=feats(A,E)
m=(E>.02)&(im[...,2]>im[...,1]*1.03)&(im[...,2]>.45)
# marge autour des arbres
from scipy.ndimage import binary_erosion
m=binary_erosion(m,iterations=5)|((g<.25)&(E>.3))
X=F[m];Y=np.log(im[m]+.01);C=np.linalg.lstsq(X,Y,rcond=None)[0]
W2,H2=4096,2048
az2=((np.arange(W2)+.5)/W2-.5)*2*np.pi;el2=(.5-(np.arange(H2)+.5)/H2)*np.pi
def fbm(sx,sy,oc=6,seed=1):
    r=np.random.default_rng(seed);o=np.zeros((H2,W2));a=1.
    for k in range(oc):
        ny,nx=max(2,int(sy*2**k)),max(2,int(sx*2**k));ny=min(ny,H2);nx=min(nx,W2)
        n=r.random((ny+1,nx));n=np.concatenate([n,n[:,:1]],1)
        z=zoom(n,(H2/ny,W2/nx),order=1)[:H2,:W2] if False else np.asarray(Image.fromarray(n.astype('f4')).resize((W2,H2),Image.BICUBIC))
        o+=a*z;a*=.52
    return (o-o.min())/(o.max()-o.min())
def ciel(nom,nuage=.35,sol='mer',monts=None,graine=1):
    out=np.zeros((H2,W2,3))
    for y0 in range(0,H2,128):
        A2,E2=np.meshgrid(az2,el2[y0:y0+128]);f,_=feats(A2,np.maximum(E2,.004));out[y0:y0+128]=np.exp(f@C)-.01
    A2,E2=np.meshgrid(az2,el2)
    out=np.clip(out,0,1);zz=np.exp(-np.maximum(E2,0)*9)[...,None]*.8;out=out*(1-zz)+np.minimum(out,np.array([.70,.83,.93]))*zz
    n=fbm(9,26,7,graine);n2=fbm(3,8,4,graine+5)
    c=np.clip((n*.65+n2*.35-.52)/.2,0,1)**1.5*nuage*np.clip(E2/.12,0,1)*np.clip((1.25-E2)/.4,0,1)
    out=out*(1-c[...,None])+np.array([.97,.975,.98])*c[...,None]
    _,gg=feats(A2,E2)
    hz=out[H2//2-6].copy();hz=np.stack([gaussian_filter(hz[:,i],60,mode='wrap') for i in range(3)],-1)
    # montagnes ou côtes lointaines
    for (h,base,couleur,brume,fen,se,fr) in monts or []:
        r=np.random.default_rng(se);x=np.linspace(0,2*np.pi,W2,endpoint=False);p=np.zeros(W2);a=1.
        for k in range(1,9):
            f0=fr*2**(k-1);ph=r.random()*6.28;q0=np.sin(x*round(f0)/2+ph+.6*np.sin(x*round(f0*.7)+ph*2));p+=a*((1-np.abs(q0)) if h>.05 else q0);a*=(.4 if h>.12 else .5)
        p=(p-p.min())/(p.max()-p.min());w=np.zeros(W2)
        for (a0,b0,sd) in fen:
            d=np.minimum(np.clip((np.arange(W2)/W2-a0)/sd,0,1),np.clip((b0-np.arange(W2)/W2)/sd,0,1));w=np.maximum(w,d*d*(3-2*d))
        top=(base+h*p)*w-(1-w)*.02
        k=np.clip((top[None]-E2)/.0016,0,1)*(E2>-.02)
        t=np.clip((top[None]-E2)/(h+.001),0,1);no=fbm(60,40,5,se+9)
        co=np.array(couleur)[None,None]*(.72+.55*no[...,None])*(1.08-.25*t[...,None])
        if len(couleur)==3 and h>.12: # neige sur les sommets
            sn=np.clip((E2-(.55*h+.05*h*(no-.5)*8))/(.1*h),0,1)*np.clip((no-.3)*4,0,1);co=co*(1-sn[...,None])+np.array([.9,.93,.97])*(.8+.25*no[...,None])*sn[...,None]
        co=co*(1-brume)+hz[None]*brume
        out=out*(1-k[...,None])+co*k[...,None]
    b=E2<0
    d=np.clip(-E2/(np.pi/2),0,1)
    if sol=='mer':
        w=fbm(120,700,4,graine+3);k=np.exp(-d*26)[...,None]
        s=(np.array([.045,.2,.29])*(1+.35*(w[...,None]-.5)))*(1-k)+hz[None]*.82*k
        gl=np.exp(-((A2-.6263)/.16)**2)*np.exp(-d*7)*np.clip((w-.52)*5,0,1);s=s+gl[...,None]*.5
    else:
        w=fbm(200,120,5,graine+3);k=np.exp(-d*14)[...,None];s=np.array(sol)*(.7+.6*w[...,None])*(1-k)+hz[None]*.5*k+np.array(sol)*.5*k
    out=np.where(b[...,None],s,out)
    out+=rng.normal(0,.006,out.shape)
    Image.fromarray((np.clip(out,0,1)*255).astype('u1')).save('/home/claude/chantier-vr/'+nom,quality=88)
import sys
T=(.0,1.,.001)
D={'mer':lambda:ciel('ciel-mer.jpg',.4,'mer',[(.10,.02,(.42,.46,.5),.62,[(.58,.95,.1)],4,14),(.06,.012,(.36,.42,.33),.4,[(.62,.9,.06)],8,22),(.014,.003,(.5,.55,.6),.75,[(.02,.13,.03)],5,30)]),
'montagne':lambda:ciel('ciel-montagne.jpg',.55,(.12,.19,.08),[(.25,.05,(.40,.44,.50),.45,[(-.1,1.1,.001)],11,7),(.17,.03,(.30,.35,.38),.28,[(-.1,1.1,.001)],15,9),(.10,.02,(.13,.21,.14),.22,[(-.1,1.1,.001)],21,16)],7),
'campagne':lambda:ciel('ciel-campagne.jpg',.95,(.30,.36,.14),[(.035,.012,(.36,.46,.44),.55,[(-.1,1.1,.001)],31,5),(.02,.004,(.30,.42,.2),.3,[(-.1,1.1,.001)],33,7)],12),
'provence':lambda:ciel('ciel-provence.jpg',.12,(.45,.42,.24),[(.115,.02,(.52,.50,.55),.55,[(-.1,1.1,.001)],41,5),(.06,.012,(.40,.43,.27),.38,[(-.1,1.1,.001)],43,8)],17),
'normandie':lambda:ciel('ciel-normandie.jpg',1.0,(.17,.30,.10),[(.03,.02,(.30,.42,.36),.5,[(-.1,1.1,.001)],51,4),(.03,.006,(.17,.29,.13),.25,[(-.1,1.1,.001)],53,9)],23)}
for k in sys.argv[1:] or D:D[k]()
