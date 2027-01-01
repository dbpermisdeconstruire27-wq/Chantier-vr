cd /home/claude/w && python3 l1.py && python3 l6.py && python3 l2.py && { [ ! -f l4.py ] || python3 l4.py; } && { [ ! -f l5.py ] || python3 l5.py; } && python3 - <<'P'
import re,subprocess
s=open('/home/claude/chantier-vr/atelier/chantier.html').read()
m=re.findall(r'<script>(.*?)</script>',s,re.S)
open('/tmp/chk.js','w').write(max(m,key=len))
print(subprocess.run(['node','--check','/tmp/chk.js'],capture_output=True,text=True).stderr[:900])
P
