p='/home/claude/chantier-vr/atelier/chantier.html'
s=open(p).read()
def r(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:100]); s=s.replace(a,b)
F=lambda f:open('/home/claude/w/'+f).read().rstrip('\n')
i=s.index(" /* arbres de la ville : dans les prés");s=s[:i]+F('l6_gv.js')+"\n"+s[i:]
r("const x=-XM+hz7(i+2500)*2*XM;arbres","const x=-XM+hz7(i+2500)*2*XM;if(Math.abs(x-GV8.rn)<10)continue;arbres")
# fenetres de toutes les maisons : une par une
r("ver=new T.MeshStandardMaterial({color:0x1a252c,roughness:.05,metalness:.35,envMapIntensity:1.5}),verA=ver.clone()","UF9={value:1},ver=(()=>{const m=new T.MeshStandardMaterial({color:0x1a252c,roughness:.05,metalness:.35,envMapIntensity:1.5});m.onBeforeCompile=s=>{s.uniforms.uF=UF9;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying float vH9;').replace('#include <begin_vertex>','#include <begin_vertex>\\n{vec3 q=floor((position+objectNormal*.3)/vec3(1.9,2.6,1.9));\\n#ifdef USE_INSTANCING\\nq+=floor(instanceMatrix[3].xyz);\\n#else\\nq=floor((modelMatrix*vec4(position,1.)).xyz/vec3(1.9,2.6,1.9));\\n#endif\\nvH9=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.5);}');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying float vH9;uniform float uF;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=step(uF,vH9*.8);')};return m})(),verA=ver.clone()")
r("soir(e){ver.emissive","lueur(h){/* part des fenêtres allumées selon l'heure */const a=h<12?h+24:h,k=sm(17.4,20.5,a)*(1-.85*sm(22,24.6,a));UF8.value=UF9.value=1-k*.95;for(const m of GV8.M)m.emissiveIntensity=k>.01?.9:0},soir(e){ver.emissive")
r("hal.material.opacity=n*.62*(1-sm(.3,.95,J))}","quartier.lueur(HJ.h);hal.material.opacity=n*.95*(1-sm(.3,.95,J))}")
r("new T.PlaneGeometry(13,13)","new T.PlaneGeometry(17,17)")
# mini chantiers
i=s.index("/* ---------- boucle ---------- */");s=s[:i]+F('t_mini.js')+"\n"+s[i:]
r("const a=h<12?h+24:h,k=sm(17.4,20.5,a)*(1-.85*sm(22,24.6,a));","const a=h<8?h+24:h,k=sm(17.4,20.5,a)*(1-.85*sm(22,24.6,a))*(1-sm(30,31.6,a));")
r("J=.07+.93*sm(-7,13,e);","J=.1+.9*sm(-7,13,e);")
r("clic(){if(wheel.visible){const h=wh();wheel.visible=false;if(h>=0)SEC[h][1]();return}vise();","clic(){if(wheel.visible){const h=wh();wheel.visible=false;if(h>=0)SEC[h][1]();return}vise();if(mini8.on&&!dedans&&!(cib&&cib.p.distanceTo(eye())<1.7&&ray.direction.angleTo(cib.p.clone().sub(ray.origin))<.1&&uT.value-(mini8.tp||-9)>2.5)){cib=null;mini8.press();return}")
r("down=false;if(ville.actif())return;","down=false;mini8.rel();if(ville.actif())return;")
r("const bloc8=(x,z,r,moi)=>{","const bloc8=(x,z,r,moi)=>{if(appt8.on&&!moi)return appt8.bloc(x,z,r);")
r("for(const f of TR)L.push(...f())}","if(appt8.on)return appt8.choses();for(const f of TR)L.push(...f());L.push(...appt8.choses(),...jobs8.choses())}")
r("const e=eye(),y=X8(12)<e.x","const e=eye(),y=appt8.on?appt8.y:X8(12)<e.x")
r("if(wheel.visible)dw(wh());else vise();const c=EXP","if(wheel.visible)dw(wh());else{vise();if(!dedans&&mini8.on){if(cib&&cib.p.distanceTo(eye())<1.7&&ray.direction.angleTo(cib.p.clone().sub(ray.origin))<.1&&uT.value-(mini8.tp||-9)>2.5);else{cib=null;cote.visible=false;mini8.pas(dt)}}}const c=EXP")
r(" debut(){/* premier jour"," pose(x,z,a){rig.position.set(x,0,z);yaw=a;pit=0;rig.rotation.y=a;solY=appt8.on?appt8.y:0;rig.position.y=solY;rig.updateMatrixWorld(true);const e=eye();rig.position.x+=x-e.x;rig.position.z+=z-e.z;rig.updateMatrixWorld(true);quartier.vite();touch()},\n debut(){/* premier jour")
r("$('#ti').textContent=lieuD(eye());$('#tx').textContent=but();","$('#ti').textContent=mini8.on?mini8.titre():lieuD(eye());$('#tx').textContent=mini8.on?mini8.texte():but();")
r("window.__g={caisse,","window.__g={mini8,appt8,jobs8,GV8,HV,caisse,")
# ordinateur : appartements, travaux
r("const AN={terrain1:","const AN={...Object.fromEntries(Object.entries(appt8.L).map(([k,a])=>[k,[a.nom+', '+a.su,GV8.nom,a.prix,'Au '+a.et+'e étage, à rénover de fond en comble. Une fois fini, il vaut '+caisse.eu(a.val)+'.']])),terrain1:")
# loin : maisons simples toujours visibles
# panneaux
r("L.length>20&&L.some(q=>Math.hypot(q[0],q[1])>70","L.length>20&&L.some(q=>Math.hypot(q[0],q[1])>70",1)
r("const habite=(x,z,dos)=>{const k=nM8++;","const LO8=[];const habite=(x,z,dos)=>{const k=nM8++;LO8.push([x,z,k]);")
i=s.index(" /* arbres de la ville : dans les prés");s=s[:i]+""" /* de très loin, chaque maison reste une petite forme simple */{const c=(w,h,d,y)=>{const g=new T.BoxGeometry(w,h,d);g.translate(0,y,0);return g},t=new T.CylinderGeometry(.01,.7071,1,4);t.rotateY(Math.PI/4);t.scale(11.4,2.3,8.6);t.translate(0,3.8,0);const D=new T.Object3D(),a=new T.InstancedMesh(c(10,2.6,7.4,1.3),P(0xe9dcc4,.95),LO8.length),b=new T.InstancedMesh(t,P(0xa8583c,.95),LO8.length),q=new T.Color();LO8.forEach(([x,z,k],i)=>{D.position.set(wx(x),.02,wz(z));D.updateMatrix();a.setMatrixAt(i,D.matrix);b.setMatrixAt(i,D.matrix);b.setColorAt(i,q.copy(TT8[k*3%5]))});for(const o of[a,b]){o.frustumCulled=false;o.v8=1;scene.add(o)}}
"""+s[i:]
open(p,'w').write(s);print('ok6')
