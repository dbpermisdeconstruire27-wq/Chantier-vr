import re
# ---- outils de geste
r("/* ---------- une suite de petits gestes à faire l'un après l'autre ---------- */",L('z1_gestes.js')+"/* ---------- une suite de petits gestes à faire l'un après l'autre ---------- */")
r("const avance=(x,dt)=>{const m=","const avance=(x,dt)=>{const k11=x.o||x.ou11;if(R.xr.isPresenting&&TOUR11[k11])return tourne11(x,k11);const m=")
r("  setHeld(x.o||'pousse',tool[x.o||'pousse']);if(manque)return;const h=p.clone()","  setHeld(x.mn?'m11'+x.mn:x.o||'pousse',x.mk||tool[x.o||'pousse']);if(manque)return;const tw=xr&&TOUR11[x.o]&&/^(vis|serre)$/.test(x.k);if(TOUR11[x.o]&&/^(vis|serre)$/.test(x.k)&&!x.sans)vis11.montre(x,x.o,x.q||0);const h=p.clone()")
r("dire(ok||(!xr&&vise)?x.t+(x.q>0?","dire(ok||(!xr&&vise)?x.t+(tw?x.o=='cle'?' : tourne la clé':' : tourne le poignet':'')+(x.q>0?")
r("const q=vers(f.clone().negate(),V(0,1,0));colO={h:held,p:p.clone().sub(V(...(TIP[x.o]||[0,0,-.2])).applyQuaternion(q)),q}}},\n press(){const x=L[i];if(!x?.choix","const q=vers(f.clone().negate(),V(0,1,0));if(TOUR11[x.o])q.multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),-(x.q||0)*(x.o=='cle'?3:16)));colO={h:held,p:p.clone().sub(V(...(TIP[x.o]||[0,0,-.2])).applyQuaternion(q)),q}}},\n press(){const x=L[i];if(!x?.choix")
r("x.q=Math.min(1,(x.q||0)+avance(x,dt)*usure.vit(heldKey));x.fx?.(x.q);bruitG(x,dt,this);","const q11=x.q||0;x.q=Math.min(1,q11+avance(x,dt)*(TOUR11[x.o]?1:usure.vit(heldKey)));x.fx?.(x.q);if(x.q>q11||!TOUR11[x.o])bruitG(x,dt,this);")
r(" rel(){const x=L[i];if(!x)return;if(!x.choix&&tropTot(x))"," rel(){const x=L[i];if(!x)return;/* on peut reprendre la prise : la vis reste où elle en est */if(R.xr.isPresenting&&TOUR11[x.o]){x.tt=-9;return}if(!x.choix&&tropTot(x))")
# le même vrai serrage dans les pièces à poser
r("else x.q=Math.min(1,x.q+(MOUV[x.k]?avance(x,dt):v*usure.vit(k)*dt/(x.d||DUR[x.k])));","else{const q11=x.q;x.q=Math.min(1,x.q+(R.xr.isPresenting&&TOUR11[k]&&x.k=='serre'?tourne11(x,k,x.tour||(k=='cle'?3:2.4)):MOUV[x.k]?avance(x,dt):v*usure.vit(k)*dt/(x.d||DUR[x.k])));if(R.xr.isPresenting&&x.k=='serre'&&x.q<=q11)return}")
r("else if(x.k=='serre'){if(held)held.rotation.z-=dt*7;","else if(x.k=='serre'){if(held&&!R.xr.isPresenting)held.rotation.z-=dt*7;")
r("rel(){if(POT?.on)return POT.rel();const x=this.pt,t=this.cur;if(!x||!t||x.q>=1)return;","rel(){if(POT?.on)return POT.rel();const x=this.pt,t=this.cur;if(!x||!t||x.q>=1)return;if(R.xr.isPresenting&&x.k=='serre'){x.tt=-9;return}")
r("   fixe.montre(lst,this.far&&","   {const k=this.pt&&this.cur?.ph[this.cur.p]?.[0];if(TOUR11[k]&&this.pt.k=='serre'&&this.pt.q<1&&this.pt.p.distanceTo(eye())<2.2)vis11.montre(this.pt,k,this.pt.q)}\n   fixe.montre(lst,this.far&&")
r("k:'serre',...(name=='Fils","k:'serre',petit:.55,...(name=='Fils")
r("serre:['Borne','garde appuyé pour serrer au tournevis']","serre:['Borne','garde appuyé et tourne le tournevis'],brase:['Té','garde la flamme dessus'],etain:['Étain','touche le joint avec le fil']")
r("serre:.6},GESTE=","serre:.6,brase:1.6,etain:1},GESTE=")
r("cale:.3},DI={","cale:.3,brase:.22,etain:.13},DI={brase:'Approche la flamme du cuivre',etain:'Touche le joint avec l\\'étain',")
r("casse|croise|cale|agrafe|rubanh|cordon|noie|silicone|scelle)$/","casse|croise|cale|agrafe|rubanh|cordon|noie|silicone|scelle|brase|etain)$/")
r("else if(k=='tron'){o.qg=.3;","else if(k=='brase'){o.qg=.12;snd(900+Math.random()*300,.14,.1);if(Math.random()<.5)emit(x.p,V(0,.5,0),1,0xffb45a,.004,.3);buzz(.15)}else if(k=='etain'){o.qg=.3;snd(2600,.12,.05);emit(x.p,V(0,.25,0),1,0xdfe6ea,.006,.6);buzz(.2)}else if(k=='prend11'||k=='presente'){o.qg=.5;son('ridelle',.15,2)}else if(k=='tron'){o.qg=.3;")
r("fuite:0","fuite:0",0)
r("f.q=Math.min(1,f.q+dt/1.7);if((bz-=dt)<0)","const a11=xr?tourne11(Object.assign(f,{n:f.n11??=V(Math.abs(f.p.x)>6.6?1:0,0,Math.abs(f.p.x)>6.6?0:-1)}),'cle'):dt/1.7;f.q=Math.min(1,f.q+a11);if(a11>0&&(bz-=dt)<0)") if 0 else r("f.q=Math.min(1,f.q+dt/1.7);if((bz-=dt)<0)","const x11=f.x11??={p:f.p,n:V(Math.abs(f.p.x)>6.6?1:0,0,Math.abs(f.p.x)>6.6?0:-1)},a11=xr?tourne11(x11,'cle'):dt/1.7;f.q=Math.min(1,f.q+a11);if(a11>0&&(bz-=dt)<0)")
# ---- trous de prises : la rainure se creuse, la carotte tombe
r("if(q.et==2){vis_on=1;emit(PT.clone()","if(q.et==2){(q.t11??=trou11(PT,q.nn,.034,.013,0xe9e2d0)).q(Math.min(.98,q.q));vis_on=1;emit(PT.clone()")
r("q.tr=disque(PT,q.nn);son('rat',.6,.8);","q.t11.q(1);const g11=q.t11.g;q.t11=null;q.tr=disque(PT,q.nn);q.tr.g11=g11;son('rat',.6,.8);")
r("if(q.et==4){b.met(1);if(q.tr)q.tr.visible=false;","if(q.et==4){b.met(1);if(q.tr){q.tr.visible=false;if(q.tr.g11)q.tr.g11.visible=false}")
r("q.tr.material=P(0xf3f0e6,.95);q.et=1;touch()","q.tr.material=P(0xf3f0e6,.95);if(q.tr.g11)q.tr.g11.visible=false;q.et=1;touch()")
r("q.m?.removeFromParent();if(q.tr)q.tr.visible=q.et<4;q.et=7;","q.m?.removeFromParent();if(q.tr?.g11)q.tr.g11.visible=false;q.t11?.g.removeFromParent();if(q.tr)q.tr.visible=q.et<4;q.et=7;")
# trou visible dans les pièces à poser quand le rayon est donné
r("const pose=x=>{if(x.m){","const pose=x=>{if(x.R11&&!saute)(x.t11??=trou11(x.p,x.n,x.R11,x.e11,x.c11)).q(x.q);if(x.m){")
# ---- tubes souples
i=s.index("/* poser un réseau en suivant son tracé, tronçon par tronçon */");j=s.index("/* par le plafond : on monte, on traverse, on redescend */");s=s[:i]+L('z2_corde.js')+s[j:]
r("...suivi({apres:apresElec,fils:1,","...suivi({apres:(t,s)=>[...apresElec(t,s),...finE11(t,s)],avant:avantE11,groupe:groupeE11,noeud:noeudE11,fils:1,")
r("...suivi({apres:apresEau,cats:['eau'],","...suivi({apres:apresEau,avant:avantO11,groupe:()=>'eau',noeud:noeudO11,cats:['eau'],")
i=s.index("const apresEau=(t,s)=>{");j=s.index("const filsBoite=(p,n)=>",i);s=s[:i]+L('z4_eau.js').replace('/* ---------- raccords','/* raccords',1)+s[j:]
r("Tire chaque gaine depuis le tableau en suivant le tracé bleu : elle monte, passe par le plafond et redescend dans la cloison. À chaque arrivée, laisse la gaine en attente et tire les fils à l'aiguille : la boîte viendra dans la plaque de plâtre.","Les couronnes de gaine sont livrées. Prends le bout dans ta main et amène-le de repère en repère : il se fixe là où tu le mets, le reste pend et traîne derrière toi. Une seule gaine par circuit part du tableau ; ensuite, pose une boîte de dérivation au croisement et repars de là. À chaque arrivée, tire les fils à l'aiguille, puis referme la boîte.")
k=s.index("{t:'Eau chaude et froide',x:\"")+len("{t:'Eau chaude et froide',x:\"");e=s.index('"',k)
s=s[:k]+"Le cuivre gainé arrive en couronne, rouge et bleu. Prends les deux bouts, raccorde-les au collecteur et amène-les de repère en repère. Là où une ligne passe déjà, pas de deuxième tube : coupe, pose un té et soude-le au chalumeau, puis à l'étain. À chaque bout : collier, coupe droite, bavures, écrou serré à la clé. Jamais au sol : il y aura le chauffage."+s[e:]
r("...suivi({src:[VX,VY,VZ],brut:1,libre:1,","...suivi({src:[VX,VY,VZ],brut:1,libre:1,")
r("Prends chaque gaine souple au caisson et amène-la jusqu'à l'emplacement de sa bouche, en suivant le tracé.","Prends le bout de chaque gaine souple à la couronne. Mets-le sur le caisson, puis amène-la de repère en repère jusqu'à sa bouche. L'échelle t'aide à monter.")
# ---- réseaux de la rue
i=s.index("{t:\"Raccorder l'eau et l'électricité\"");j=s.index("{t:'Refermer la tranchée'",i)
s=s[:i]+"""{t:'Percer le mur de la maison',x:"Descends dans la tranchée. À la scie cloche, perce deux trous dans le mur : un grand pour la gaine rouge, un petit pour l'eau. Garde l'outil bien droit jusqu'à ce que la carotte tombe.",...place({list:()=>reseaux().filter(t=>/^Percer le mur/.test(t.name))})},
{t:'Sable au fond de la tranchée',x:"Le sable est livré en vrac. Charge-le à la pelle dans la brouette, quatre pelletées. Pose la pelle, prends les poignées, avance jusqu'au bord et lève-les : le sable coule au fond. Dix centimètres, pour que rien ne perce les tuyaux.",...sable11({tas:[7.2,15.5],par:4,avant(){quartier.cof(1)},cells:()=>bandes11(3.23,3.77,4.95+ZA,26.7,-.81,-.75,16)})},
{t:"Raccorder l'eau et l'électricité",x:"Deux grosses couronnes : la gaine rouge et le tuyau bleu. Raccorde d'abord le bout à l'attente de la maison, puis tire le tube jusqu'à la rue en le posant au fond. Là-bas : coupe, ébavure, écrou à la clé pour l'eau ; câble tiré à l'aiguille et bornes serrées pour l'électricité.",...suivi(rue11())},
{t:'Recouvrir de sable',x:"Encore du sable par-dessus les tuyaux : pelle, brouette, et on verse.",...sable11({tas:[7.2,15.5],par:4,cells:()=>bandes11(3.23,3.77,4.95+ZA,26.7,-.66,-.55,16)})},
{t:'Grillages avertisseurs',x:"Déroule le grillage rouge au-dessus de l'électricité et le bleu au-dessus de l'eau. Il prévient celui qui creusera un jour.",...place({list:()=>grillages11()})},
"""+s[j:]
k=s.index("{t:'Mise sous tension'");s=s[:k]+"""{t:'Compteur électrique',x:"Tout est raccordé et refermé. En tout dernier : visse le compteur et le disjoncteur général au-dessus du coffret, puis serre les trois bornes.",...place({depot:[TBX,0,3.2],list:()=>tableauE().filter(t=>/^Compteur/.test(t.name))})},
"""+s[k:]
r("s.t==\"Raccorder l'eau et l'électricité\"){garer(","/^(Percer le mur de|Sable au fond|Raccorder l'eau|Recouvrir de sable|Grillages)/.test(s.t)){garer(")
r("quartier.cof(s.t==\"Raccorder l'eau et l'électricité\"","quartier.cof(/^(Percer le mur de|Sable au fond|Raccorder l'eau|Recouvrir de sable|Grillages)/.test(s.t)")
r("\"Raccorder l'eau et l'électricité\":2,","'Grillages avertisseurs':1,")
# attentes : vrai perçage à la scie cloche, tube cuivre et robinet soudés
r("fx:()=>[X-.13,X+.13].map(x=>({p:V(x,YB+.05,(4.87+ZA)),n:V(0,0,1),k:'perce'}))","fx:()=>[X-.13,X+.13].map((x,i)=>({p:V(x,YB+.05,(4.87+ZA)),n:V(0,0,1),k:'perce',R11:i?.028:.055,e11:.14,d:2.6}))")
r("ph:[[null,1],['cle',2]],fx:()=>[.85,.95].map(y=>({p:V(-7.09,F+y,EAUZ),n:V(1,0,0),k:'serre'}))","ph:[[null,1],['cle',1],['chalumeau',2],['etain',2]],fx:(t,k)=>k=='cle'?[{p:V(-7.09,F+.62,EAUZ),n:V(1,0,0),k:'serre'}]:[.84,.96].map(y=>({p:V(-7.09,F+y,EAUZ),n:V(1,0,0),k:k=='etain'?'etain':'brase'}))")
r("[-7.11,F+.5,EAUZ],[-7.11,F+1.1,EAUZ]],.0165,bu,g);const v=G(g);","[-7.11,F+.5,EAUZ],[-7.11,F+.6,EAUZ]],.0165,bu,g);rod(V(-7.11,F+.6,EAUZ),V(-7.11,F+1.1,EAUZ),.0115,M.copper,g);for(const[y,h9,r9]of[[.58,.03,.024],[.62,.05,.02],[.655,.03,.024]])cyl(r9,r9,h9,M.laiton??=P(0xc9973f,.3,.9),-7.11,F+y,EAUZ,g,6);const v=G(g);")
r("[-7.11,F+.5,EAUZ],[-7.11,F+1.1,EAUZ]],.0165,bu))","[-7.11,F+.5,EAUZ],[-7.11,F+1.1,EAUZ]],.0165,bu))") 
r("const RES11=/^(Percer le mur|Montée électrique|Arrivée d'eau)/;","const RES11=/^(Montée électrique|Arrivée d'eau)/;")
r("Avant de fermer les murs, on prépare le passage. Perce le mur à la scie cloche, puis fais monter le fourreau rouge de l'électricité et le tuyau bleu avec son robinet d'arrêt.","Avant de fermer les murs, on prépare l'arrivée. Fais monter le fourreau rouge de l'électricité, puis le tuyau d'eau : raccord serré à la clé, tube cuivre et robinet d'arrêt soudés au chalumeau et à l'étain.")
# ---- fosse : lit de sable à la brouette
r("L.push({o:g,lv:0,sable:1,name:'Lit de sable de 10 cm'","0&&L.push({o:g,lv:0,sable:1,name:'Lit de sable de 10 cm'")
r("{t:'Poser la fosse',x:\"Mets un lit de sable au fond. Descends ensuite la fosse","{t:'Fond de fouille en sable',x:\"Le sable est livré en vrac à côté du trou. Charge la brouette à la pelle, va jusqu'au bord et verse : dix centimètres bien à plat sous la fosse.\",...sable11({jard:1,tas:[5.3,-8+SF7],par:1.5,cells:()=>bandes11(.5,2.5,-10.45+SF7,-7.25+SF7,-1.76,-1.63,6)})},\n{t:'Poser la fosse',x:\"Le lit de sable est prêt. Descends la fosse")
# ---- brouette vide au départ
r("[.42,.3,.655]],M.dirt);b.add(tr);","[.42,.3,.655]],M.dirt);")
r("compact(b);mobiles.add(b,'la brouette',","compact(b);const sa11=G();{const q=mk(new T.SphereGeometry(.4,24,10,0,6.2832,0,1.57),M.sand,0,0,0,sa11);q.scale.set(1,.42,.72);sa11.visible=false;b.add(sa11);tr.visible=false;b.add(tr)}mobiles.bro=mobiles.add(b,'la brouette',")
r("{d:1.12,y:.06,ry:-Math.PI/2,rz:-.1,roule:1},{h:.8})}","{d:1.12,y:.06,ry:-Math.PI/2,rz:-.1,roule:1},{h:.8,sa:sa11,qs:0})}")
r("(mobiles.clic()||mobiles.main))return;","(mobiles.clic()||mobiles.main&&!(S()?.sa11&&mobiles.main==mobiles.bro)))return;")
r("else if(!fin)","else if(!fin)",s.count("else if(!fin)"))
# la pelle mord aussi dans un tas
r("const pit=S().pit,rb=S().remb,tas=rb?terre.haut(p):null,i=rb?","const pit=S().pit,rb=S().remb,t11=S().tas11?.(p),tas=rb?terre.haut(p):null,i=t11?(t11.ok?{x:p.x,z:p.z}:-1):rb?")
r("bas=rb?tas[0]:niv(p.x,p.z)","bas=t11?t11.y:rb?tas[0]:niv(p.x,p.z)")
r("if(i!==-1&&(rb||pit||","if(i!==-1&&(t11||rb||pit||")
# scène
r("const neuf10=dt=>{","const neuf10=dt=>{vis11.pas();chutes11(dt);")
s=s.replace("/* gaine annelée et tuyau : ils se déroulent depuis la route */","",1)
r("window.__g={portes11,","window.__g={vis11,mainP,tenu11:()=>held,hk11:()=>heldKey,BT11,tool,portes11,")
r("const RES11=/^",L('z3_sable.js')+"const RES11=/^")
r("if(!haut&&bloque(e,p.clone().lerp(e,.12)))return non(p,'Passe de l\\'autre côté');","if(!haut&&!x.lib11&&bloque(e,p.clone().lerp(e,.12)))return non(p,'Passe de l\\'autre côté');")
r("if(heldKey!='pousse'){hand=a;return}","if(heldKey!='pousse'&&!/^(m11|tube11)/.test(heldKey)){hand=a;return}")
# ---- godet : la terre creusée, la terre dans le godet et le tas ont le même volume (m³)
r("if(w){q.maj();v+=w}}return v};","if(w){q.maj();v+=w;m3+=w*q.sx*q.sz}}return v};let m3=0;")
r("return{Z,pres,phase(n){act=n},","return{Z,pres,get m3(){return m3},phase(n){act=n},")
# contenance : petit godet 200 L, grand godet 450 L, bien remplis ; la terre remuée gonfle d'un quart
r("const penche=()=>V(0,-1,0)","const CAP11=()=>LG7>1?.45:.2,prise11=f=>{const a=JA.m3;f();return JA.m3-a};const penche=()=>V(0,-1,0)")
r("E.plein=Math.min(1,E.plein+v*.012);pr(5)","E.plein=Math.min(1,E.plein+(JA.m3-a11)/CAP11());pr(5)")
r("if(S().jard){const v=JA.bande(","if(S().jard){const a11=JA.m3,v=JA.bande(")
r("E.plein=Math.min(1,E.plein+v*.0068);pr(5)","E.plein=Math.min(1,E.plein+v*TS*TS*-PB/CAP11());pr(5)")
r("if(n>.9)depT[i]=1;E.plein=Math.min(1,E.plein+d*.55);pr(5)","if(n>.9)depT[i]=1;E.plein=Math.min(1,E.plein+d*CS*.5*TF*1.6/CAP11());pr(5)")
r("const k=Math.min(1-E.plein,dt*1.1);E.plein+=k;terre.creuse(o,k*(S()?.remb?.012:.055));pr(3)","const k=Math.min(1-E.plein,dt*1.1);E.plein+=k;terre.vol(o,-k*CAP11()*1.25);pr(3)")
r("if(!(benne.recoit(p,q*.2)||benne.recoit(pt(bu,V(.3,.15,0)),q*.2)))terre.tombe(p,q,1)","{const v=q*CAP11()*1.25;if(!(benne.recoit(p,v/1.3)||benne.recoit(pt(bu,V(.3,.15,0)),v/1.3)))terre.verse11(p,v)}")
r("const terre={L:[],","""const terre={L:[],/* un tas : sa taille suit son volume ; V = 3,18 × échelle³ */VS:3.18,
 vol(o,dv){const s0=Math.cbrt(Math.max(0,o.scale.x*o.scale.y*o.scale.z)),v=this.VS*s0**3+dv;if(v<.004){scene.remove(o);this.L.splice(this.L.indexOf(o),1);touch();return}const s=Math.cbrt(v/this.VS);o.scale.set(s*1.02,s*.96,s*1.02);touch()},
 tas11(p){let o=null,m=9;for(const q of this.L){const d=Math.hypot(q.position.x-p.x,q.position.z-p.z);if(d<Math.max(.5,q.scale.x*1.15)&&d<m&&q.scale.x<1.5){m=d;o=q}}if(!o){o=scene.userData.spoil.clone();o.scale.setScalar(.01);o.position.set(p.x,niv(p.x,p.z),p.z);o.rotation.y=rnd()*6;scene.add(o);this.L.push(o)}return o},
 /* la pelletée ou le godet tombe : dans le trou s'il y en a un dessous, sinon sur le tas */
 verse11(p,v){const st=S();if((st?.remj||st?.jard)&&JA.trou(p.x,p.z)){const a=JA.m3;let d=v/1.25;for(let i=0;i<4&&d>.002;i++){const b=JA.m3;JA.remet(p.x,p.z,.7+.15*i,d/1.15);d-=JA.m3-b}if(JA.m3-a>.001){if(d>.004)this.vol(this.tas11(p),d*1.25);return st.remj?'remblai':'trou'}}else if(st&&(st.remb||st.pit||st.t=='Creuser les fondations')&&!st.jard)return this.tombe(p,v/.45,1);this.vol(this.tas11(p),v);return'sol'},""")
r("this.pose(p,(gros?.055:.016)*q);return'sol'","if(gros)this.vol(this.tas11(p),q*.45);else this.vol(this.tas11(p),.03*q);return'sol'")
r("terre.pose(p.setY(0),d*.5)","terre.vol(terre.tas11(p.setY(0)),d*1.3)")
r("return{p:o1.W?W[W.length-1].clone():p,n:q[3],W,de,...o1}","return{p:o1.W?W[W.length-1].clone():p,n:q[3].replace('PER ','cuivre Ø '),W,de,...o1}")

# vrai coup de marteau dans une suite de gestes
r("  const d=xr?(x.o?bout2(x.o):mainP()).distanceTo(p):0,vise=","  if(x.frappe){const d=e.distanceTo(p);ok=xr?0:r.direction.angleTo(p.clone().sub(r.origin))<.32;dire(x.t+(x.q>0?' · '+Math.round(x.q*100)+' %':''),h);if(held&&!xr){const f=V(0,0,0).subVectors(p,e);f.addScaledVector(x.n,-f.dot(x.n)).normalize();const z=f.negate(),y=x.n.clone(),l=Math.sin(Math.PI*clamp(1-(held.kick||0)))*.2+(held.kick>0?0:.12),q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(z),y,z));q.premultiply(new T.Quaternion().setFromAxisAngle(y.clone().cross(z).normalize(),l*2.2));colO={h:held,p:p.clone().addScaledVector(x.n,l).sub(V(...TIP.marteau).applyQuaternion(q)),q}}if(xr){const f=coup11(x);if(f)this.coup(f)}return}\n  const d=xr?(x.o?bout2(x.o):mainP()).distanceTo(p):0,vise=")
r(" press(){const x=L[i];if(!x?.choix||!ok||!x.ch)return;"," coup(f=1){const x=L[i];if(!x?.frappe)return;x.q=Math.min(1,(x.q||0)+(x.pas11||.34)*f);if(held)held.kick=1;son('ham',.95,1.15);emit(x.p,x.n.clone().multiplyScalar(.6),4,0xcfc8ba,.004,.6);buzz(1);x.fx?.(x.q);touch();if(x.q>.97)suit()},\n press(){const x=L[i];if(x?.frappe){if(ok&&!R.xr.isPresenting)this.coup();return}if(!x?.choix||!ok||!x.ch)return;")
r("hold(dt){const x=L[i];if(!x||x.choix||!ok)","hold(dt){const x=L[i];if(x?.frappe)return;if(!x||x.choix||!ok)")
r("rel(){const x=L[i];if(!x)return;/* on peut","rel(){const x=L[i];if(!x||x.frappe)return;/* on peut")
r("else if(k=='brase'){","else if(k=='perce11'){o.qg=.09;vis_on=1;son('drill',.5,1.15);snd(140,.08,.18);emit(x.p,x.n.clone().multiplyScalar(.5).add(V(0,-.2,0)),3,0xd8d2c4,.0045,.7);if(held?.meche)held.meche.rotation.z-=1.9;buzz(.7)}else if(k=='brase'){")
# ---- mur de soubassement visible au bout de la tranchée
r("...place({list:()=>reseaux().filter(t=>/^Percer le mur/.test(t.name))})","...place({start(){const m=box(.78,.86,.05,M.block,XT11,-.41,5.0+ZA,house);m.receiveShadow=true},list:()=>reseaux().filter(t=>/^Percer le mur/.test(t.name))})")
r("({p:V(x,YB+.05,(4.87+ZA)),n:V(0,0,1),k:'perce',R11","({p:V(x,i?YB+.02:YB+.05,(5.027+ZA)),n:V(0,0,1),k:'perce',R11")
r("g:G(box(.42,.14,.004,ghM,X,YB+.05,(4.87+ZA)))","g:G(box(.42,.14,.004,ghM,X,YB+.05,(5.03+ZA)))")
r(" tout(){while(i<L.length){const x=L[i];if(x.choix)"," un(){if(L[i])suit()},tout(){while(i<L.length){const x=L[i];if(x.choix)")
