cd /tmp/t; python3 mk.py photo.txt ph_$$.js; V="$1" timeout 580 node ph_$$.js; python3 - "$1" <<'P'
import json,sys,os
from PIL import Image,ImageDraw
L=json.loads(sys.argv[1]);n=len(L);c=2 if n>1 else 1
if n>6:c=3
W=1500//c;H=W*62//100;w=Image.new('RGB',(W*c,H*((n+c-1)//c)))
for i,v in enumerate(L):
    f='/tmp/t/ph_%s.png'%v[0]
    if os.path.exists(f): m=Image.open(f).convert('RGB').resize((W,H));ImageDraw.Draw(m).text((8,8),v[0],fill=(255,0,0));w.paste(m,((i%c)*W,(i//c)*H))
w.save('/tmp/t/planche.png')
P
