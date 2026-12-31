cd /tmp/t; rm -f ma?.png ma??.png; python3 mk.py mains.js x_ma.js; V="$1" MA=${2:-famille} timeout 280 node x_ma.js; python3 - "$1" <<'P'
import json,sys,os
from PIL import Image,ImageDraw
L=json.loads(sys.argv[1]);n=len(L);w=Image.new('RGB',(1800,372*((n+2)//3)))
for i,v in enumerate(L):
    f=f'/tmp/t/ma{i}.png'
    if os.path.exists(f):
        a=Image.open(f).convert('RGB').resize((600,372));ImageDraw.Draw(a).text((8,8),v[0],fill=(255,0,0));w.paste(a,((i%3)*600,i//3*372))
w.save('/tmp/t/mains.png')
P
