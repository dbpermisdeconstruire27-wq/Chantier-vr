# met à jour le dépôt GitHub Pages : $1 = message
cd /home/claude/chantier-vr && V=$(date +%s) && python3 - $V <<'P'
import sys
s=open('/home/claude/jeu/chantier.html').read()
s=s.replace('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','three.min.js').replace("fetch('pack.bin')","fetch('pack.bin?v=%s')"%sys.argv[1])
i=s.index('<canvas id="c">')
open('index.html','w').write('<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><style>[hidden]{display:none!important}</style>\n'+s[:i]+'</head><body>\n'+s[i:]+'\n</body></html>')
P
cmp -s /home/claude/jeu/pack.bin pack.bin || cp /home/claude/jeu/pack.bin pack.bin
git add -A && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "$1" && git push origin main 2>&1 | tail -1
for i in $(seq 30); do curl -s "https://dbpermisdeconstruire27-wq.github.io/Chantier-vr/?x=$RANDOM" | cmp -s - index.html && echo "en ligne" && break; sleep 8; done
