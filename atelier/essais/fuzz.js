await p.evaluate(()=>{const g=__g,f=g.step;let n=0;g.step=d=>{f(d);if(++n%4==0)g.scene.updateMatrixWorld()};window.pasM=1});
await p.evaluate(()=>{__g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,T=THREE,o=[];g.R.xr.isPresenting=true;const D=g.cs[1],G=g.cs[0];for(const[c,h]of[[G,'left'],[D,'right']]){c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};c.glove??=(()=>{const k=new T.Group();c.add(k);return k})()}g.setHand(D);
 let sd=7;const R1=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const W=()=>({p:g.held.getWorldPosition(g.v(0,0,0)),q:g.held.getWorldQuaternion(new T.Quaternion())});
 const essai=(etape,outil,x,z,cible,haut,rayon=.5)=>{const k=g.ST.findIndex(s=>s.t==etape);if(g.si<k)g.jump(k);g.ech.haut=!!haut;g.garde7.oublie();g.setV(x,z,0,0);g.cam.position.set(0,1.65,0);G.position.set(-.3,.9,.1);G.updateMatrix();for(let i=0;i<60;i++)g.step(.04);if(g.outils.main!=outil){g.outils.main&&g.outils.range();g.outils.prend(outil,D)}for(let i=0;i<4;i++)g.step(.02);
  const C=g.v(...cible);let P=C.clone(),q=new T.Quaternion(),to=null,qt=null,n=0,brut=0,net=0,max=0,ms=0,dec=0;const O={L:null};for(let i=0;i<900;i++){if(i%45==0){to=C.clone().add(g.v((R1()-.5)*2*rayon,(R1()-.5)*2*rayon,(R1()-.5)*2*rayon));qt=new T.Quaternion().setFromEuler(new T.Euler((R1()-.5)*2.4,(R1()-.5)*6,(R1()-.5)*1.5))}P.lerp(to,.07);q.slerp(qt,.07);g.rig.updateMatrixWorld(true);D.position.copy(g.rig.worldToLocal(P.clone()));D.quaternion.copy(q);D.bon=null;D.updateMatrix();const t=performance.now();g.step(.014);const d=performance.now()-t;ms+=d;max=Math.max(max,d);if(!g.held)continue;g.hold.updateWorldMatrix(true,true);const S=g.solide7.os(g.held,1);if(!S)continue;n++;const X=W();if(g.solide7.coupe(X,S))net++;const h=g.hold.getWorldPosition(g.v(0,0,0)),hq=g.hold.getWorldQuaternion(new T.Quaternion());if(g.solide7.coupe({p:h,q:hq},S))brut++;dec=Math.max(dec,X.p.distanceTo(h))}
  o.push(etape+' '+g.heldKey+' triangles '+g.solide7.n+' | à travers avant '+(brut/n*100).toFixed(1)+' % → après '+(net/n*100).toFixed(1)+' % | écart max '+dec.toFixed(2)+' m | '+(ms/900).toFixed(2)+' ms (max '+max.toFixed(1)+')')};
 // pièces portées
 const piece=(etape,x,z,haut)=>{const k=g.ST.findIndex(s=>s.t==etape);g.outils.main&&g.outils.range();if(g.si>k){o.push('passé '+etape);return}g.jump(k);const C=g.livraison;g.ech.haut=!!haut;g.garde7.oublie();g.setV(x,z,0,0);for(let i=0;i<30;i++)g.step(.05);if(C.et=='cmd')C.commande();for(let i=0;i<200&&C.et!='dech';i++)g.step(.05);const b=C.L.slice().sort((a,b)=>b.hz-a.hz)[0];if(!b){o.push('rien '+etape);return}C.L.splice(C.L.indexOf(b),1);b.cg.remove(b.w);C.main.push(b.t);C.porte();g.ech.haut=!!haut;
  let P=g.eye().add(g.v(0,-.5,-.4)),q=new T.Quaternion(),to,qt,n=0,net=0,ms=0,max=0;for(let i=0;i<900;i++){if(i%60==0){const e=g.eye();to=e.clone().add(g.v((R1()-.5)*1.2,-.2-R1()*.7,(R1()-.5)*1.2));qt=new T.Quaternion().setFromEuler(new T.Euler((R1()-.5)*1.2,(R1()-.5)*6,0))}P.lerp(to,.06);q.slerp(qt,.06);g.rig.updateMatrixWorld(true);D.position.copy(g.rig.worldToLocal(P.clone()));D.quaternion.copy(q);D.bon=null;D.updateMatrix();const t=performance.now();g.step(.014);const d=performance.now()-t;ms+=d;max=Math.max(max,d);if(!/^p/.test(g.heldKey))continue;g.hold.updateWorldMatrix(true,true);n++;const S=g.solide7.os(g.held,0);if(g.solide7.coupe(W(),S))net++}
  o.push('PIECE '+etape+' '+b.t.name+' vue '+n+' | à travers '+(net/n*100).toFixed(1)+' % | '+(ms/900).toFixed(2)+' ms max '+max.toFixed(1)+' tri '+g.solide7.n);while(C.main.length)C.lache()};
 essai("Murs jusqu'aux linteaux",'truelle',-3,2.6,[-3,1.3,3.75],0);
 essai('Contreventer la charpente','visseuse',0,1.2,[.3,4.3,1.2],1);
 essai('Couvrir le toit','marteau',-2.8,5.9,[-2.75,3,6.35],1);
 essai('Couvrir le toit','cle',-2.8,7.4,[-2.75,.9,6.35],0);
 piece('Faîtage et rives',-2.8,6,1);
 essai('Tableaux et appuis','marteau',-12.4,13.2,[-12,.45,12.1],0,.4);
 essai('Isoler les murs','visseuse',-5.6,0,[-6.6,1.2,0],0);
 piece('Plinthes',-3,0,0);
 essai('Meubler et décorer','marteau',-3.2,2.6,[-3.55,1.1,3.7],0);
 return o.join('\n')}));process.exit()
