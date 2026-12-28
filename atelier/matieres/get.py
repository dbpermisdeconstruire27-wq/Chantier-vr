import json,sys,os,urllib.request,subprocess
def dl(u,p):
    os.makedirs(os.path.dirname(p),exist_ok=True)
    if not os.path.exists(p): subprocess.run(['curl','-sS','-f','-m','500',u,'-o',p],check=True)
def api(a): return json.loads(subprocess.check_output(['curl','-sS','https://api.polyhaven.com/files/'+a]))
for a in sys.argv[1:]:
    d=api(a)
    if 'gltf' in d:
        g=d['gltf']['1k']['gltf'];dl(g['url'],f'm/{a}/{a}.gltf')
        for k,v in g['include'].items(): dl(v['url'],f'm/{a}/{k}')
    else:
        for m,n in (('Diffuse','d'),('nor_gl','n'),('arm','a')):
            if m in d: dl(d[m]['1k']['jpg']['url'],f't/{a}_{n}.jpg')
            else: print(a,'no',m,list(d))
    print(a,'ok')
