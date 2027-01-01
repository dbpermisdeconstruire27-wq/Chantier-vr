p='/home/claude/chantier-vr/atelier/chantier.html'
s=open(p).read()
def r(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:110]); s=s.replace(a,b)
def _set(v):
    global s
    s=v
r.get=lambda:s
r.set=_set
F=lambda f:open('/home/claude/w/'+f).read().rstrip('\n')
# un bâtiment s'affiche ou disparaît d'un seul bloc ; les hauts se voient de plus loin
r("const ca=b8.radius>70?'L':Math.floor(b8.center.x/64)+'/'+Math.floor(b8.center.z/64)+(b8.radius<.62?'p':'');","let H9q=o;while(H9q.parent&&H9q.parent!=Q)H9q=H9q.parent;let bq=B9q.get(H9q);if(!bq){const b=new T.Box3().setFromObject(H9q),c=b.getCenter(new T.Vector3());bq={x:c.x,z:c.z,h:b.max.y,w:Math.max(b.max.x-b.min.x,b.max.z-b.min.z)};B9q.set(H9q,bq)}if(bq.w>90){bq={x:b8.center.x,z:b8.center.z,h:b8.center.y+b8.radius*.7}}const ca=b8.radius>70?'L':Math.floor(bq.x/64)+'/'+Math.floor(bq.z/64)+(b8.radius<.62?'p':bq.h>12?'H':'');")
r("const fond2=()=>{Q.updateMatrixWorld(true);","const fond2=()=>{const B9q=new Map();Q.updateMatrixWorld(true);")
r("LOIN8.push([o,e.ca.endsWith('p')?62:240])","{const q=e.ca.split('/').map(parseFloat);LOIN8.push([o,e.ca.endsWith('p')?62:e.ca.endsWith('H')?480:240,{center:{x:q[0]*64+32,z:q[1]*64+32},radius:45}])}")
r("const[o,l]=LOIN8[kL=(kL+1)%LOIN8.length],b=o.boundingSphere||o.geometry.boundingSphere,","const[o,l,bq]=LOIN8[kL=(kL+1)%LOIN8.length],b=bq||o.boundingSphere||o.geometry.boundingSphere,")
# lieux
r("arbres.push([wx(x),wz(z),.9+hz7(i+1700)*.6])}","arbres.push([wx(x),wz(z),.9+hz7(i+1700)*.6])}{const q=[...JP8,[-20,612],[-63,345],[-55,345],[186,585],[456,330]],L=arbres.filter(a=>!q.some(b=>Math.hypot(wx(b[0])-a[0],wz(b[1])-a[1])<11));arbres.length=0;arbres.push(...L)}")
r("const quartier=(()=>{","/* places des petits travaux */const JP8=[[100,440],[135,440],[170,440],[205,440],[-65,177],[67,177],[-350,568],[-315,568],[-250,568],[-100,48],[-212,48],[88,568]];\nconst quartier=(()=>{")
i=s.index(" /* arbres de la ville : dans les prés");s=s[:i]+F('l2_lieux.js')+"\n"+s[i:]
r("const SUDL={0:[[-205,-95]],","const SUDL={0:[[-205,-95],[85,215]],")
r("...(z==DP8[1]?[[DP8[0]+8,DP8[0]+20]]:[])]","...(z==DP8[1]?[[DP8[0]+8,DP8[0]+20]]:[]),...(z==0?[[100,138],[176,196]]:[])]")
# dépôt évolutif : le hangar sort du décor fixe
i=s.index("  /* hangar : trois murs en tôle");j=s.index("  /* bacs de sable, graviers, terre */",i);s=s[:i]+s[j:]
r("[33,66,-Math.PI/2],[-34.5,60,Math.PI/2],[8,68,Math.PI]","[35,57,-Math.PI/2],[-34.5,60,Math.PI/2],[9,68,Math.PI]")
r("for(let i=Math.max(0,si);i<ST.length&&L.length<6;i++)","for(let i=Math.max(0,si);i<ST.length&&L.length<depot8.v.quai;i++)")
r("QUAI=[...Array(6)].map((_,i)=>[X8(-25+i*4.4),Z8v(64.6)])","QUAI=[2,3,1,4,0,5].map(i=>[X8(-25+i*4.4),Z8v(64.6)])")
# verdure et villas
i=s.index(" /* arbres de la ville : dans les prés");s=s[:i]+F('l2_vert.js')+"\n"+s[i:]
r("const PT8=[],I=[],n=60;","const PT8=[],I=[],n=60;",1)
r("for(let i=0;i<52;i++){const x=-XM+hz7(i+1500+k*200)","for(let i=0;i<110;i++){const x=-XM+hz7(i+1500+k*200)")
r("L=arbres.filter(a=>!q.some(b=>Math.hypot(wx(b[0])-a[0],wz(b[1])-a[1])<11));","L=arbres.filter(a=>!q.some(b=>Math.hypot(wx(b[0])-a[0],wz(b[1])-a[1])<11)&&!(a[1]>wz(688)&&[-400,405].some(v=>Math.abs(wx(v)-a[0])<46)));")
i=s.index("const pierre=(c,d=.62)=>");j=s.index(";\n const S={",i);pf=s[i:j].replace("const pierre=","const pierre9=",1);i=s.index("const CLO8=LX?");s=s[:i]+pf+";\n"+s[i:]
r("if(Z>692+(X<XO8?40:0))return 1;","if(Z>692+(X<XO8?40:0)&&!villa8.dans(X,Z))return 1;if(villa8.bloc(x,z,r,moi?0:solY,moi))return 1;")
r("y=appt8.on?appt8.y:X8(12)<e.x","y=appt8.on?appt8.y:villa8.sol(e.x,e.z,solY)??(X8(12)<e.x")
r("+HV(e.x+OV[0],e.z+OV[1]);solY+=","+HV(e.x+OV[0],e.z+OV[1]));solY+=")
r("return x>95&&x<205&&z>297&&z<365?'Place de la Mairie':VILLE}","const v9=villa8.ici(e.x,e.z);return v9?villa8.VI[v9].nom:z<-560?GV8.nom:z<-40?'Route nationale':x>95&&x<205&&z>297&&z<365?'Place de la Mairie':VILLE}")
# sur le chantier, la ville autour se dessine de moins loin
r("const quartier=(()=>{","let SITE8=0;const quartier=(()=>{")
r("v=d<l*(CASQUE?.66:1)","v=d<l*(CASQUE?SITE8?.42:.66:1)")
r("F=q.lim*(CASQUE?.72:1)","F=q.lim*(CASQUE?SITE8?.42:.72:1)")
r("const v=ville.actif();if(v!=vi8)","const v=ville.actif();SITE8=v?0:1;if(v!=vi8)")
# téléphone : consigne du petit chantier en cours, et outils de la ville
r("guide(){tete7('Guide');const s=S();","guide(){tete7('Guide');const s=mini8.on?{t:mini8.titre(),x:mini8.texte()}:guide8.on?{t:'Visite guidée',x:guide8.texte()}:S();")
r("const z=zone(20,1000,600,92,()=>tel.liste(","const z2=zone(330,1000,290,92,()=>tel.liste(VIL8(),'En ville'));bloc(330,1000,290,92,z2?'#ff7a2b':'#2f5268');txt('GPS, radio…',356,1056,32,'#fff','left',800,240);const z=zone(20,1000,290,92,()=>tel.liste(")
r("bloc(20,1000,600,92,z?'#ff7a2b':'#2f7d5b');txt('Aller directement à une maison',48,1056,32,'#fff','left',800,540)","bloc(20,1000,290,92,z?'#ff7a2b':'#2f7d5b');txt('Autre maison',46,1056,32,'#fff','left',800,240)")
# au casque, les messages s'affichent devant les yeux
r("let warnT;const warn=q=>{","/* message dans le casque : un petit bandeau sous le regard */const dit9=(()=>{let o=null,x,tx,t=0;return(q,ms=2400)=>{if(!R.xr.isPresenting||!q)return;if(!o){const c=document.createElement('canvas');c.width=1024;c.height=224;x=c.getContext('2d');tx=new T.CanvasTexture(c);tx.colorSpace='srgb';tx.generateMipmaps=false;tx.minFilter=T.LinearFilter;o=new T.Mesh(new T.PlaneGeometry(.86,.188),new T.MeshBasicMaterial({map:tx,transparent:true,depthTest:false,toneMapped:false}));o.renderOrder=40;o.position.set(0,-.3,-1.25);o.rotation.x=-.22;cam.add(o)}x.clearRect(0,0,1024,224);let L=[],l='',s=54;for(;s>26;s-=4){x.font='700 '+s+'px Overpass,sans-serif';L=[];l='';for(const w of String(q).split(' ')){if(x.measureText(l+w).width>960){L.push(l);l=''}l+=w+' '}L.push(l);if(L.length*s*1.25<206)break}const h=L.length*s*1.25+24,y0=(224-h)/2;x.fillStyle='rgba(16,24,32,.84)';x.beginPath();x.roundRect(4,y0,1016,h,26);x.fill();x.fillStyle='#fff';x.textAlign='center';L.forEach((a,i)=>x.fillText(a.trim(),512,y0+12+s*(1.25*i+.95)));tx.needsUpdate=true;o.visible=true;clearTimeout(t);t=setTimeout(()=>{o.visible=false},ms)}})();\nlet warnT;const warn=q=>{dit9(q);")
# ordre : mini chantiers, entreprise et vie avant l'ordinateur
a=s.index("/* ---------- petits chantiers : une suite");b=s.index("/* ---------- boucle ---------- */");blocm=s[a:b];s=s[:a]+s[b:]
i=s.index("/* ---------- l'ordinateur du bureau");s=s[:i]+blocm+F('t_eco.js')+"\n"+F('t_vie.js')+"\n"+F('t_depot.js')+"\n"+F('t_villa.js')+"\n"+s[i:]
exec(open('/home/claude/w/t_ordi.py').read());go(r,F)
# usure : outils améliorés
r("vit(k){const u=outil[k];return u?.35+.65*sm(0,.4,U[u]):1}","vit(k){const u=outil[k];return(u?.35+.65*sm(0,.4,U[u]):1)*eco8.vit(k)}")
# paiement des matériaux chez soi
r("etape(){if(!HI8.includes(MAISON))return;","etape(){if(VIS8)return;if(!HI8.includes(MAISON)){B.mat??={};const p=B.mat[MAISON]??si-1;if(si>p){B.mat[MAISON]=si;const v=Math.min(6,si-p)*380;note('Matériaux : '+(PERSO8[MAISON]?.nom||'ma maison'),-v);setTimeout(()=>warn('Matériaux payés : − '+eu(v)),2400)}return}")
# appartements
r("const dans=()=>caisse.B.biens;","const dans=()=>caisse.B.biens.filter(k=>!caisse.B.vendu?.includes(k));")
r(" sort(){if(!on)return;const a=on;on=null;if(a.l0){work.intensity=a.l0[0];work2.intensity=a.l0[1];a.l0=null}mini8.quitte();ville.pose(a.porte.x,a.porte.z+1.6,Math.PI);"," entreS(a,q){on=a;const[x,z]=[q.p[0]-OV[0],q.p[1]-OV[1]];a.porte=V(x,1.5,z);ville.pose(a.X,a.Z-a.d/2+1.5,Math.PI);warn(q.nom[0].toUpperCase()+q.nom.slice(1));son('rat',.6);touch()},\n sort(){if(!on)return;const a=on;on=null;if(a.l0){work.intensity=a.l0[0];work2.intensity=a.l0[1];a.l0=null}mini8.quitte();ville.pose(a.porte.x,a.porte.z+(a.C?-1.4:1.6),a.C?0:Math.PI);")
r("t:\"Prendre l'ascenseur pour sortir\"","t:on.C?'Sortir':\"Prendre l'ascenseur pour sortir\"")
r("if(appt8.on)return appt8.choses();for(const f of TR)","if(appt8.on)return[...appt8.choses(),...salles8.choses()];for(const f of TR)")
# véhicules
r("Z>GV8.z1+6?e>(moi?4.2:26):","Z>GV8.z1+6?e>(moi?4.2:26)&&!(X>72&&X<147-(moi?1:0)&&(Math.abs(Z+62)<30||Math.abs(Z+560)<30)):")
r("const ville=(()=>{","const ville=(()=>{const VE=[];")
r("for(const e of[cam8,fen])if(e!=moi){const l=e.g.worldToLocal(V(x,0,z)),","for(const e of VE)if(e!=moi&&e.g.visible){const l=e.g.worldToLocal(V(x,0,z));for(const[k,q]of e.L8)if(Math.hypot(l.x,l.z-k)<q*.85+r)return 1}for(const e of[cam8,fen])if(e!=moi){const l=e.g.worldToLocal(V(x,0,z)),")
r("const pris=(e,x,z,a)=>{const L=e==cam8?","const pris=(e,x,z,a)=>{const L=e.L8?e.L8:e==cam8?")
r("if(e==cam8){e.cab.visible=false;e.inn.visible=true}son('ridelle',.6);","if(e==cam8){e.cab.visible=false;e.inn.visible=true}else if(e.inn){e.body.visible=false;e.inn.visible=true}if(!e.muet)son('ridelle',.6);")
r("yS=yaw;warn(e==cam8?","yS=yaw;warn(e!=fen?")
r("if(e==cam8){e.cab.visible=true;e.inn.visible=false}","if(e==cam8){e.cab.visible=true;e.inn.visible=false}else if(e.inn){e.body.visible=true;e.inn.visible=false}")
r("of e==cam8?[[1.75,4.2],[-1.75,4.2],[1.75,1],[-1.75,1],[0,-2.4]]:","of e==cam8||e.L8?[[1.75,4.2],[-1.75,4.2],[1.5,1],[-1.5,1],[0,-2.4]].slice(e.L8&&e.L8.length<4?2:0):")
r("const sauve=()=>{const p=cam8.g.position;","const sauve=()=>{E8.ve=VE.map(v=>[fix(v.g.position.x+OV[0]),fix(v.g.position.z+OV[1]),fix(v.E.cap,3)]);const p=cam8.g.position;")
r("const o={E8,cam8,fen,BK,TR,","const o={E8,VE,cam8,fen,BK,TR,")
r("phares(n){if(dedans!=cam8)return false;const p=cam8.g.localToWorld(V(0,1.5,9));","phares(n){if(!dedans||dedans==fen)return false;const cam8=dedans,p=cam8.g.localToWorld(V(0,1.5,9));")
r("{vm:13.5,ar:3.2,ac:3.2,fr:7,br:.62,du:.11,em:4.7}","(()=>{/* chargé, le camion est plus lourd ; à sec, il se traîne */const q=Math.min(1,e.P.length/6+(E8.vrac?E8.vrac.q:0));return{vm:(E8.ess>0?13.5:2.6)-2*q,ar:3.2,ac:3.2*(1-.45*q),fr:7*(1-.35*q),br:.62,du:.11+.03*q,em:4.7}})()")
r("   else{roule(e,av,tr,dt,{vm:3.4,","   else if(e!=fen){roule(e,av,tr,dt,e.conf);boucle('diesel',e.muet?0:.16+.2*Math.min(1,Math.abs(e.E.v)/14));if(e.muet&&e.E.v>.5&&(mal-=dt)<0){mal=.35;son('rat',.07,2)}}\n   else{roule(e,av,tr,dt,{vm:3.4,")
r("siege(e,e==cam8?[.5,2.02,3.98]:[0,1.72,-.3])","siege(e,e.S||(e==cam8?[.5,2.02,3.98]:[0,1.72,-.3]))")
r("  if(dedans==cam8){const p=cam8.g.position;if(cam8.P.length&&","  if(dedans)L.push(...fret8.choses(),...veh8.choses());\n  if(dedans==cam8){const p=cam8.g.position;if(cam8.P.length&&")
# pas de chaque module
r("pas(dt){/* appelé aussi sur le chantier */decPas(dt);","pas(dt){/* appelé aussi sur le chantier */decPas(dt);vie8.pas(dt);eco8.pas(dt);depot8.pas();equipe8.pas(dt);villa8.pas();fret8.pas(dt);veh8.pas(dt);gps8.pas(dt);radio8.pas(dt);retro8.pas(dt);clign8.pas(dt);guide8.pas(dt);")
r("if(CASQUE)nC=8;","nC=ville.actif()?(CASQUE?8:11):CASQUE?2:5;")
# textes d'écran
r("$('#tx').textContent=mini8.on?mini8.texte():but();","$('#tx').textContent=guide8.on?guide8.texte():mini8.on?mini8.texte():gps8.but?'GPS : '+gps8.nom+', encore '+Math.round((gps8.l||0)/10)*10+' m.':but()+(dedans==cam8?' Essence : '+Math.round(E8.ess)+' %.':'');")
# menus
r("const MENU=[['Reprendre',()=>{}],","const VIL8=()=>[['GPS',()=>page(gps8.liste(),'GPS')],['Radio',()=>radio8.change()],['Visite guidée',()=>guide8.on?guide8.stop():guide8.va()],['Rétroviseurs',()=>retro8.bascule()],['La grue à tour lève une série',()=>eco8.leve()],['Non, revenir',()=>page(MENU,'Menu')]];\nconst MENU=[['Reprendre',()=>{}],['En ville',()=>page(VIL8(),'En ville')],")
r("SEC=m===1?MENU:OUTILS;nomP=m===1?'Menu':'Outils';","SEC=m===1?MENU:ville.actif()?VIL8():OUTILS;nomP=m===1?'Menu':ville.actif()?'En ville':'Outils';")
# plan : grande ville, route, GPS
r("carte=(x,W,H,zoom)=>{const e=eye(),ex=e.x+OV[0],ez=e.z+OV[1],k=zoom?W/zoom:W/1240,X=a=>zoom?W/2+(a-ex)*k:(a+735)*k,Z=a=>zoom?H/2+(a-ez)*k:(a+60)*k,","carte=(x,W,H,zoom)=>{const e=eye(),ex=e.x+OV[0],ez=e.z+OV[1],gv=!zoom&&ez<-320,k=zoom?W/zoom:gv?W/640:W/1240,X=a=>zoom?W/2+(a-ex)*k:gv?(a-GV8.x0+44)*k:(a+735)*k,Z=a=>zoom?H/2+(a-ez)*k:gv?(a-GV8.z0+30)*k:(a+60)*k,")
r("x.fillStyle='#4d9db5';x.beginPath();x.arc(X(-300),Z(592),21*k,0,7);x.fill();","""if(zoom||gv){x.fillStyle='#8d959b';x.fillRect(X(GV8.rn-3.6),Z(GV8.z1),7.2*k,(32-GV8.z1)*k);x.fillStyle='#d9d4c8';x.fillRect(X(GV8.x0-5),Z(GV8.z0-5),(GV8.x1-GV8.x0+10)*k,(GV8.z1-GV8.z0+10)*k);x.fillStyle='#b9a58c';for(const b of GV8.B)x.fillRect(X(b[0]-9),Z(b[1]-7),18*k,14*k);x.fillStyle='#8d959b';for(let i=0;i<GV8.nx;i++)x.fillRect(X(GV8.x0+i*GV8.p-4.6),Z(GV8.z0),9.2*k,(GV8.z1-GV8.z0)*k);for(let i=0;i<GV8.nz;i++)x.fillRect(X(GV8.x0),Z(GV8.z0+i*GV8.p-4.6),(GV8.x1-GV8.x0)*k,9.2*k);x.strokeStyle='#5a4a3a';x.lineWidth=3*k;x.beginPath();x.moveTo(X(150),Z(-50));x.lineTo(X(150),Z(-580));x.stroke()}if(gps8.but&&gps8.route.length){x.strokeStyle='#1463ff';x.lineWidth=Math.max(3,5*k);x.beginPath();for(const q of gps8.route)x.lineTo(X(q[0]),Z(q[1]));x.stroke()}x.fillStyle='#4d9db5';x.beginPath();x.arc(X(-300),Z(592),21*k,0,7);x.fill();""")
r("mot('DÉPÔT',DP8[0],DP8[1]+66);","mot('DÉPÔT',DP8[0],DP8[1]+66);mot('Station',116,58,'#6b4a1e');for(const k in villa8.VI)mot('Villa',villa8.VI[k].p[0],villa8.VI[k].p[1],'#7a2f5a');mot('Déchetterie',185,82,'#6b4a1e');if(zoom||gv){mot('Gare',142,-62,'#6b4a1e');mot('Gare',142,-560,'#6b4a1e');for(const k in appt8.L)mot(caisse.B.biens.includes(k)?'À toi':'À vendre',appt8.L[k].porte.x+OV[0],appt8.L[k].porte.z+OV[1],'#2b6fb0')}if(gps8.but){x.fillStyle='#1463ff';x.beginPath();x.arc(X(gps8.but[0]),Z(gps8.but[1]),s*.5,0,7);x.fill()}")
r("window.__g={mini8,","window.__g={villa8,setA:a=>{yaw=a;rig.rotation.y=a},setP:a=>{pit=a},setS:y=>{solY=y;rig.position.y=y;rig.updateMatrixWorld(true)},depot8,equipe8,eco8,salles8,fret8,vie8,veh8,gps8,radio8,retro8,clign8,guide8,VIL8,morceau,mini8,")
r("const c=EXP*(1+.55*(1-heure.J));R.toneMappingExposure+=(c-R.toneMappingExposure)*Math.min(1,dt*1.6);scene.backgroundIntensity+=(1-","appt8.eclaire();const c=appt8.on?EXP*1.25:EXP*(1+.55*(1-heure.J));R.toneMappingExposure+=(c-R.toneMappingExposure)*Math.min(1,dt*1.6);scene.backgroundIntensity+=(1-")
open(p,'w').write(s);print('ok2')
