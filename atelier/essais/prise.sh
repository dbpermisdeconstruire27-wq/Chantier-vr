cd /tmp/t; rm -f pr*_*.jpg; python3 mk.py prise.js x_pr.js; T="$1" MA=${2:-famille} timeout 280 node x_pr.js; python3 - "$1" <<'P'
import sys,os
from PIL import Image,ImageDraw
L=sys.argv[1].split(',');c=2;w=Image.new('RGB',(900*c,300*((len(L)+c-1)//c)))
for i,k in enumerate(L):
    for v in range(3):
        f=f'pr{i}_{v}.jpg'
        if os.path.exists(f):
            a=Image.open(f);ImageDraw.Draw(a).text((6,6),k,fill=(255,0,0));w.paste(a,((i%c)*900+v*300,i//c*300))
w.save('prise.png')
P
