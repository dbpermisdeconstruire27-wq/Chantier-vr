p='/home/claude/chantier-vr/atelier/chantier.html'
s=open(p).read()
def r(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:110]); s=s.replace(a,b)
F=lambda f:open('/home/claude/w/'+f).read().rstrip('\n')
# ---- visite et stockage d'origine
r("const MAISON=(()=>{try{return localStorage","/* stockage d'origine : la page peut recommencer sans se recharger */const LSO=window.__ls8??={g:Storage.prototype.getItem,s:Storage.prototype.setItem,r:Storage.prototype.removeItem};Storage.prototype.getItem=LSO.g;Storage.prototype.setItem=LSO.s;Storage.prototype.removeItem=LSO.r;\n/* visite d'une maison pas encore construite : rien n'est gardé */const VIS8=(()=>{try{return JSON.parse(sessionStorage.getItem('visite8')||'null')}catch{return null}})();if(VIS8){const ses=sessionStorage;Storage.prototype.setItem=function(k,v){if(this===ses)LSO.s.call(this,k,v)};Storage.prototype.removeItem=function(k){if(this===ses)LSO.r.call(this,k)}}\nconst MAISON=VIS8?VIS8.k:(()=>{try{return localStorage")
r("catch{return{}}})();\nconst TYF8","catch{return{}}})();if(VIS8)PERSO8[VIS8.k]=VIS8.p;\nconst TYF8")
r("saved=saved>1e6?0:clamp(saved,0,ST.length-1);","saved=VIS8?ST.length-1:saved>1e6?0:clamp(saved,0,ST.length-1);")
# ---- étage, aile, piscine, terrasse, arbres, meubles
r("HE=MAISON=='chalet'?2.76:0","HE=MAISON=='chalet'||PERSO?.et?2.76:0")
r("if(MAISON=='chalet'){const i7=q.indexOf(","if(MAISON=='chalet'||PERSO?.et){const i7=q.indexOf(")
r("cf:1,toit:1,cuis:0,clo:3,pisc:1};","cf:1,toit:1,cuis:0,clo:3,pisc:1,aile:0,et:0,ter:0};")
r(",B=LIEUX.longere;LIEUX[k]={...B,perso:o,",",B=o.et?LIEUX.chalet:LIEUX.longere;LIEUX[k]={...B,...(o.et?{ciel:LIEUX.longere.ciel,virage:LIEUX.longere.virage,herbe:LIEUX.longere.herbe,eau:undefined,H:LIEUX.longere.H}:{}),perso:o,")
r("plants:['Pommier','Cerisier','Prunier','Hortensia','Rosier'],plan:persoPlan(o),","plants:['Pommier','Cerisier','Prunier','Hortensia','Rosier'],plan:o.et?LIEUX.chalet.plan:persoPlan(o),")
r("sol8:1,arb:()=>[[-24,-12,1,'chene'],[18,-20,1,'pommier']],","sol8:1,arb:()=>[[-24,-12,1,'chene'],[18,-20,1,'pommier'],...(o.arbs||[]).flatMap((t,i)=>t?[[...JAR8[i],[1,.9,1,.8][t]*(t==2?.9:1),['','pommier','sapin','chene'][t]]]:[])],...([0,0,{pi:[-8.5,-16]},{pi:[-11.5,-17]}][o.pisc]||{}),")
r("const persoPlan=q=>","/* huit places d'arbres le long de la clôture */const JAR8=[[-18.6,-17],[-18.6,-8],[-18.6,2],[-18.6,12],[12.6,-15],[12.6,-6],[12.6,6],[11.6,16]];\nconst persoPlan=q=>")
r("return plan8({D,ga,s0:.75,xs,xb,","{const n={};for(const f of FP){const k=f[0]+(n[f[0]]=(n[f[0]]||0)+1),m=o.meu?.[k];f.k8=k;if(m){f[1]=m[0];f[2]=m[1];f[3]=m[2]}}const t=FP.find(f=>f[0]=='Table à manger'),u=FP.find(f=>f[0]=='Suspension');u[1]=t[1];u[2]=t[2]}return plan8({D,ga,s0:.75,xs,xb,")
r("x0:-6.62,x1:-1.18,z0:-8.02-ZA","x0:PERSO?.ter?-5.02:-6.62,x1:-1.18,z0:-8.02-ZA")
r("const EXT9=(()=>{const K9={","/* plans libres : l'aile choisie reprend la véranda, la grange ou la tour */const EX9T=PERSO?(PERSO.et?'':['','famille','longere','provence'][PERSO.aile]||''):MAISON;\nconst EXT9=(()=>{const K9={")
r("provence:{x0:8.05,x1:11.25,z0:.9,z1:4.1}}[MAISON]||null","provence:{x0:8.05,x1:11.25,z0:.9,z1:4.1}}[EX9T]||null")
i=s.index("const ext9=()=>{");j=s.index("{const S9=ext9();",i);e=s[i:j];assert e.count("if(MAISON=='")==4,e.count("if(MAISON=='");s=s[:i]+e.replace("if(MAISON=='","if(EX9T=='")+s[j:]
r("for(const k in PERSO8)FAB8[k]=()=>{const o=PERSO,","for(const k in PERSO8)FAB8[k]=()=>{const o=PERSO;if(o.et){const q=FAB8.chalet();return q}const ")
r("const o=PERSO;if(o.et){const q=FAB8.chalet();return q}const ba=","const o=PERSO;if(o.et)return FAB8.chalet();const ba=")
# ---- décoffrer les petites dalles ; crochets de gouttière tous les 50 cm
r("list:()=>abriJ()})","list:()=>abriJ(),end(){for(const o of abriJ.cof||[])o.visible=false}})")
r(" bandeP(L,1,'Couler la dalle','seau','coule',[0,1].flatMap(i=>[0,1].map(j=>({o:box(w/2,.1,d/2,M.conc,x0"," abriJ.cof=L.map(t=>t.o);bandeP(L,1,'Couler la dalle','seau','coule',[0,1].flatMap(i=>[0,1].map(j=>({o:box(w/2,.1,d/2,M.conc,x0")
r("[-.35,.35].map(e=>pB(X,a+e*l,.11,c)));","[-.35,.35].map(e=>pB(X,a+e*l,.11,c)));EXT9.cof=L.map(t=>t.o);")
r("n=Math.round((B-A-.2)/.6),XS=","n=Math.ceil((B-A-.2)/.5),XS=")
r("aligne et visse les autres dessus, tous les 60 cm.","aligne et visse les autres dessus, tous les 50 cm au plus.")
r("list:dalle","list:dalle,end(){for(const o of EXT9.cof||[])o.visible=false}",3)
# ---- garage en retrait : sa gouttière à lui, devant ; celle de la maison s'arrête à la maison
r("GT=[[1,D+.7+.108,GA.x0-.42,W+.4],","GT=[...(Math.abs(GM+EOG-D-.7)<.03?[[1,D+.7+.108,GA.x0-.42,W+.4]]:[[1,D+.7+.108,-W-.4,W+.4],[1,GM+EOG+.108,GA.x0-.42,-W-.1]]),/* AL8 */")
# ---- tour : voligeage sous les tuiles, et de vraies fenêtres
r("null,'tape')}\n   for(let i=0;i<4;i++){const a=i*1.5708,g=G(),n=9,","null,'tape')}\n   for(let i=0;i<4;i++){const a=i*1.5708,b=r9-.05,t=new T.BufferGeometry();t.setAttribute('position',new T.Float32BufferAttribute([-b,yT+.06,b,b,yT+.06,b,0,yT+h+.02,0],3));t.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,1,1.4],2));t.computeVertexNormals();const m=M.beam.clone();m.side=2;const o=new T.Mesh(t,m),q=G(G(o));q.position.set(xm,0,zm);q.rotation.y=a;vis(L,G(q),2,'Voligeage','marteau',[[-.6,.8],[.6,.8],[0,.4]].map(([e,t])=>V(xm+Math.sin(a)*r9*t+Math.cos(a)*e,yT+.14+h*(1-t),zm+Math.cos(a)*r9*t-Math.sin(a)*e)),null,'tape')}\n   for(let i=0;i<4;i++){const a=i*1.5708,g=G(),n=9,")
r("vantail(L,0,'Porte de la tour',","for(const[id,a,b,y0,y1]of OV){if(!y0)continue;const X=id=='f'||id=='b',c=id=='f'?R.z1-.14:id=='b'?R.z0+.14:id=='d'?R.x1-.14:R.x0+.14,l=b-a,hh=y1-y0,g=G(),o=(w,k,u,v)=>X?rb(w,k,.06,.005,m,u,v,0,g):rb(.06,k,w,.005,m,0,v,u,g);o(l,.05,0,.025);o(l,.05,0,hh-.025);o(.05,hh,-l/2+.025,hh/2);o(.05,hh,l/2-.025,hh/2);o(.03,hh,0,hh/2);X?box(l-.06,hh-.06,.012,M.glass,0,hh/2,0,g):box(.012,hh-.06,l-.06,M.glass,0,hh/2,0,g);const u=(a+b)/2;g.position.set(X?u:c,y+y0,X?c:u);vis(L,G(g),0,'Petite fenêtre','visseuse',[[-l/2+.03,.15],[l/2-.03,hh-.15]].map(([e,k])=>X?V(u+e,y+y0+k,c):V(c,y+y0+k,u+e)),X?V(0,0,1):V(1,0,0),'vis')}vantail(L,0,'Porte de la tour',")
# ---- démolition
i=s.index("/* ---------- boucle ---------- */");s=s[:i]+F('t_site.js')+"\n"+s[i:]
r("const s=S();cib7=hint&&","demo8.pas(dt);const s=mini8.on?DEM8:S();cib7=hint&&")
r("const act=()=>{if(ville.actif())return ville.clic();","const act=()=>{if(ville.actif())return ville.clic();if(mini8.on&&!wheel.visible)return void mini8.press();")
r("function complete(){if(si<0","function complete(){if(mini8.on)return void mini8.finEtape();if(si<0")
r("if(v)ville.entre();else{cam.rotation.order='XYZ';","if(v)ville.entre();else{if(mini8.on&&!mini8.M.site)mini8.quitte();cam.rotation.order='XYZ';")
r("ville.entre();else{if(mini8","{if(mini8.on&&mini8.M.site)mini8.quitte();ville.entre()}else{if(mini8")
r("['La grue à tour lève une série',()=>eco8.leve()],","['Grue à tour',()=>eco8.leve()],[\"Finir l'étape\",()=>mini8.on?mini8.finEtape():ville.actif()?warn('Pas de travail en cours ici'):complete()],...(VIS8?[['Fin de la visite',()=>visite8.fin()]]:[]),")
# ---- bureau : retour de visite
r("debut(){/* premier jour","debut(){if(VIS8){rig.position.set(-1,0,12);yaw=0;rig.rotation.y=0;rig.updateMatrixWorld(true);fond=null;solY=0;heure.lum();quartier.vite();poseS();setTimeout(()=>warn('Visite : voilà ta future maison'),1500);return}{let b=null;try{b=JSON.parse(sessionStorage.getItem('bureau8')||'null');sessionStorage.removeItem('bureau8');sessionStorage.removeItem('arrive8')}catch{}if(b){E8.vu=1;poseS();prepare();fond=1;this.pose(X8(20.6),Z8v(77.6),Math.PI);heure.lum();ordi8.reprend(b);return}}/* premier jour")
r("arr=sessionStorage.getItem('arrive8')","arr=sessionStorage.getItem('arrive8')",1)
# ---- plan à l'ordinateur : options, doigt, meubles, jardin, visite
r("['cuis','Intérieur',['Moderne','Montagne','Campagne','Provence','Normand']],","['et','Étage',['Non','Oui, en bois']],['aile','Aile',['Aucune','Véranda','Grange','Tour']],['cuis','Intérieur',['Moderne','Montagne','Campagne','Provence','Normand']],")
r("['pisc','Piscine',['Non','Oui']]];","['pisc','Piscine',['Non','9 m sur 3','6 m sur 3','9 m sur 4']],['ter','Terrasse',['Grande','Petite']]];")
i=s.index("  /* options */let y=142;");j=s.index(" const PG={annonces(){") if " const PG={annonces(){" in s else s.index(" let ou8=0,pp=0;const PG={");s=s[:i]+"  options(k);fin8(k)};\n"+s[j:]
i=s.index(" const plan=()=>{const o=ed,P=persoPlan(o)");s=s[:i]+F('p_jar.js')+"\n"+s[i:]
# chambres échangeables et murs au doigt
r("const plan=()=>{const o=ed,P=persoPlan(o),k=sel,","const plan=()=>{const o=ed;if(o.et)return planE();const P=persoPlan(o),k=sel,")
r("txt('Touche une pièce pour échanger, une fenêtre pour la changer, une flèche pour déplacer un mur.',26,190,19,'#55616c','left',500,800);","txt(md8==1?'Fais glisser un meuble avec le doigt. Touche-le pour le tourner.':md8==2?'Touche un rond pour planter un arbre, encore pour changer.':'Touche une pièce pour échanger, une fenêtre pour la changer. Fais glisser les murs orange.',26,190,19,'#55616c','left',500,800);onglets();if(md8==2){jardin();options(k);fin8(k);return}")
r("z=Z.push({a:X(a),b:Y(c),w:(b-a)*S,h:(d-c)*S,f:()=>{if(ed.pr==null)","z=md8?-2:Z.push({a:X(a),b:Y(c),w:(b-a)*S,h:(d-c)*S,f:()=>{if(ed.pr==null)")
r("{const q=[...R8];[q[i],q[ed.pr]]","{ed.meu={};const q=[...R8];[q[i],q[ed.pr]]")
r("z=Z.push({a:h?a-22:a-w/2-6,","z=md8?-2:Z.push({a:h?a-22:a-w/2-6,")
i=s.index("  /* murs à déplacer */const fl=");j=s.index("  options(k);fin8(k)};",i);s=s[:i]+F('p_murs.js')+"\n"+s[j:]
# pointeur : toucher et glisser
r("C2.addEventListener('pointermove',e=>{const i=pos2(e);","C2.style.touchAction='none';const xy2=e=>{const r=C2.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};C2.addEventListener('pointerdown',e=>{const i=pos2(e);if(i>=0&&Z[i].d){gl={z:Z[i],n:0,p:xy2(e)};C2.setPointerCapture?.(e.pointerId)}});C2.addEventListener('pointerup',()=>{setTimeout(()=>gl=null,0)});C2.addEventListener('pointermove',e=>{if(gl)return glisse(...xy2(e));const i=pos2(e);")
r("C2.addEventListener('click',e=>tape(pos2(e)));","C2.addEventListener('click',e=>{if(gl?.n)return;tape(pos2(e))});")
r(" const zo=(a,b)=>{for("," let gl=null;const glisse=(a,b)=>{if(!gl.n&&Math.hypot(a-gl.p[0],b-gl.p[1])<5)return;gl.n=1;gl.z.d(a,b);dessine()},zo=(a,b)=>{for(")
r("po.position.set(l.x,l.y,.002);","po.position.set(l.x,l.y,.002);if(gl){if(!down)fin9();else{glisse(h.uv.x*W,(1-h.uv.y)*H);return true}}")
r("return true},clic(){tape(sur)}}})();","return true},rel(){if(gl)fin9()},reprend(b){ed={...DEF8,...b.p,pr:null};ed.fen=[...ed.fen];va('plan',b.k);if(!R.xr.isPresenting)ouvre8();else dessine()},clic(){if(sur>=0&&Z[sur].d){down=true;gl={z:Z[sur],i:sur,n:0,p:[po.position.x/1.24*W+W/2,H/2-po.position.y/.775*H]};return}tape(sur)}}})();")
r("tape=i=>{if(i<0)return;","fin9=()=>{const g=gl;gl=null;if(!g.n)tape(g.i);else dessine()},tape=i=>{if(i<0||!Z[i])return;")
r("down=false;mini8.rel();","down=false;mini8.rel();ordi8.rel();")
r("const PG={annonces(){","const PG={annonces(){",1)
r("window.__g={villa8,","window.__g={demo8,visite8,get VIS8(){return VIS8},villa8,")
r("(PERSO8[m]?PERSO8[m].nom:a0","(PERSO8[m]?PERSO8[m].nom||'Ma maison':a0")
open(p,'w').write(s);print('ok4')
