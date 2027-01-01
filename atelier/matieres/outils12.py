# outils scannés (Poly Haven, CC0) vers pack3.bin, même format que pack.bin ; usage : outils12.py dossier_m sortie
import json,sys,struct,os,io,subprocess
import numpy as np
from PIL import Image
src,out=sys.argv[1:3];F={};man={}
NB={'cross_pein_hammer':2200,'handsaw_wood':2400,'flathead_screwdriver':1500,'measuring_tape_01':2400,'plastic_broom':4200,'watering_can_metal_01':3600}
CT={5126:('<f4',4),5123:('<u2',2),5125:('<u4',4)};NC={'SCALAR':1,'VEC2':2,'VEC3':3}
for a,mx in NB.items():
    g=json.load(open(f'{src}/{a}/{a}.gltf'));B=open(f'{src}/{a}/'+g['buffers'][0]['uri'],'rb').read()
    def acc(i):
        q=g['accessors'][i];v=g['bufferViews'][q['bufferView']];t,s=CT[q['componentType']];n=NC[q['type']];o=v.get('byteOffset',0)+q.get('byteOffset',0);st=v.get('byteStride',s*n)
        assert st==s*n;return np.frombuffer(B,t,q['count']*n,o).reshape(-1,n)
    P=[x for m in g['meshes'] for x in m['primitives']];tot=sum(g['accessors'][p['indices']]['count'] for p in P)//3;data=b'';L=[]
    for p in P:
        v=np.concatenate([acc(p['attributes'][k]) for k in('POSITION','NORMAL','TEXCOORD_0')],1).astype('<f4');i=acc(p['indices']).astype('<u4').ravel();n=min(len(i)//3,max(300,mx*(len(i)//3)//tot))
        v.tofile('/tmp/w/v.bin');i.tofile('/tmp/w/i.bin');subprocess.run(['node','/tmp/w/simp.mjs',str(n*3)],check=True,cwd='/tmp/t')
        v=np.fromfile('/tmp/w/v2.bin','<f4').reshape(-1,8);i=np.fromfile('/tmp/w/i2.bin','<u4')
        m=g['materials'][p['material']];r=m['pbrMetallicRoughness'];im=lambda t:os.path.basename(g['images'][g['textures'][t['index']]['source']]['uri'])
        e={'v':len(v),'i':len(i),'o':len(data),'d':im(r['baseColorTexture']),'a':im(r['metallicRoughnessTexture']),'n':im(m['normalTexture']),'ds':bool(m.get('doubleSided')),'al':m.get('alphaMode'),'nm':m['name']}
        data+=v[:,:3].tobytes()+v[:,3:6].tobytes()+v[:,6:8].tobytes()+i.astype('<u4').tobytes();L.append(e);print(a,len(i)//3)
        for k,s,q in((e['d'],1024,82),(e['a'],512,80),(e['n'],1024,80)):
            if k not in F:b=io.BytesIO();Image.open(f'{src}/{a}/textures/{k}').convert('RGB').resize((s,s),Image.LANCZOS).save(b,'JPEG',quality=q);F[k]=b.getvalue()
    F[a+'.bin']=data;man[a]=L
F['m3.json']=json.dumps(man).encode();H={};o=0;body=b''
for k,b in F.items():
    b+=b'\0'*(-len(b)%4);H[k]=[o,len(b)];o+=len(b);body+=b
h=json.dumps(H).encode();h+=b' '*(-(len(h)+4)%4);open(out,'wb').write(struct.pack('<I',len(h))+h+body);print(len(body)/1e6,'Mo')
