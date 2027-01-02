import sys,glob
from PIL import Image,ImageChops
import numpy as np
A=sorted(glob.glob('/tmp/t/c_av_*.png'));R=[]
for a in A:
    b=a.replace('c_av','c_ap')
    try:x=Image.open(a).convert('RGB');y=Image.open(b).convert('RGB')
    except Exception as e:print(b,e);continue
    d=np.asarray(ImageChops.difference(x,y)).max(2);r=(d>40).mean()*100;R.append((r,a,b));print(round(r,2),a.split('c_av_')[1])
R.sort(reverse=True);R=R[:6];w=Image.new('RGB',(1400,434*len(R)))
for i,(r,a,b) in enumerate(R):w.paste(Image.open(a).convert('RGB').resize((700,434)),(0,i*434));w.paste(Image.open(b).convert('RGB').resize((700,434)),(700,i*434))
w.save('/tmp/t/dif.png')
