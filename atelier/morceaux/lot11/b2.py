import subprocess,re,sys,glob
R='/home/claude/chantier-vr/atelier/';s=subprocess.run(['git','-C','/home/claude/chantier-vr','show','ff3d780:atelier/chantier.html'],capture_output=True,text=True).stdout
L=lambda f:open('/home/claude/w/'+f).read()
def r(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n:print('!!',c,'au lieu de',n,':',a[:140]);sys.exit(1)
    s=s.replace(a,b)
for f in sorted(glob.glob('/home/claude/w/p2_*.py')):exec(open(f).read())
open(R+'chantier.html','w').write(s)
m=max(re.findall(r'<script(?![^>]*src)[^>]*>([\s\S]*?)</script>',s),key=len)
open('/tmp/chk.js','w').write(m);c=subprocess.run(['node','--check','/tmp/chk.js'],capture_output=True,text=True);print(c.stderr[:900] or 'SYNTAXE OK',len(s))
