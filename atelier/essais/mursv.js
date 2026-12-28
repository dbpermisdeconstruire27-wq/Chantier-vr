await p.evaluate(()=>{__g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,T=THREE,o=[];g.R.xr.isPresenting=true;const D=g.cs[1],G=g.cs[0];for(const[c,h]of[[G,'left'],[D,'right']]){c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};c.glove??=(()=>{const k=new T.Group();c.add(k);return k})()}g.setHand(D);window.D=D;window.G=G;
 window.tete=(x,y,z)=>{g.cam.position.set(x,y,z);D.position.set(x+.2,y-.4,z-.35);G.position.set(x-.2,y-.4,z-.35);for(const c of[D,G]){c.bon=null;c.updateMatrix()}};
 const go=t=>g.jump(g.ST.findIndex(s=>s.t==t));
 const marcheur=(nom,x,z,dx,dz,n=60)=>{g.garde7.oublie();g.setV(x,z,0,0);tete(0,1.65,0);for(let i=0;i<4;i++)g.step(.03);for(let i=0;i<n;i++){g.cam.position.x+=dx;g.cam.position.z+=dz;g.step(.03)}const e=g.eye();o.push(nom+' → '+e.x.toFixed(2)+','+e.z.toFixed(2))};
 go('Monter les pignons');for(let i=0;i<10;i++)g.step(.03);
 marcheur('mur façade à pied réel (doit rester >4.9)',2,6.5,0,-.05);marcheur('mur façade depuis dedans (<4.5)',2,3,0,.05);marcheur('porte entrée (doit passer)',.18,6.5,0,-.05);
 // au manche
 g.setV(2,6.5,0,0);tete(0,1.65,0);for(let i=0;i<120;i++){G.src.gamepad.axes[3]=-1;g.step(.03)}G.src.gamepad.axes[3]=0;o.push('manche → '+g.eye().z.toFixed(2));
 go("Peindre l'intérieur");for(let i=0;i<10;i++)g.step(.03);marcheur('cloison (doit rester)',-2,-1.2,.05,0);marcheur('coin',-6,-4,-.05,-.05);
 // outils
 const outil=(nom,k,x,z,h,P)=>{g.garde7.oublie();g.setV(x,z,0,0);tete(0,1.65,0);g.outils.main&&g.outils.range();g.step(.03);g.outils.O[k]&&(g.outils.prend?.(k,D));for(let i=0;i<3;i++)g.step(.03);const e=g.eye();const w=P.clone();D.position.copy(D.parent.worldToLocal(w.clone()));const d=w.clone().sub(e).normalize();D.quaternion.setFromUnitVectors(g.v(0,0,-1),d.clone().applyQuaternion(D.parent.getWorldQuaternion(new T.Quaternion()).invert()));D.bon=null;D.updateMatrix();D.updateMatrixWorld(true);for(let i=0;i<4;i++){D.bon=null;D.updateMatrix();g.step(.02)}g.hold.updateWorldMatrix(true,true);const t=g.TIP[k]||[0,0,-.2],tip=g.held.localToWorld(g.v(...t)),br=g.hold.localToWorld(g.v(...t));o.push(nom+' tenu '+g.heldKey+' main '+w.toArray().map(v=>v.toFixed(2))+' pointe sans '+br.toArray().map(v=>v.toFixed(2))+' avec '+tip.toArray().map(v=>v.toFixed(2)))};
 outil('mur','marteau',-6.4,0,0,g.v(-6.95,1.3,0));go('Meubler et décorer');for(let i=0;i<100;i++)g.step(.03);
 const c=g.ST[g.ST.findIndex(s=>s.t=='Monter la cuisine')].L.map(t=>t.o).filter(Boolean);const b=new T.Box3().setFromObject(c.find(o=>1));o.push('cuisine '+b.min.toArray().map(v=>v.toFixed(2))+' / '+b.max.toArray().map(v=>v.toFixed(2)));
 outil('à travers le mur','marteau',-6.4,0,0,g.v(-7.3,1.3,0));outil('sol','marteau',-4,0,0,g.v(-4.2,.2,.3)); outil('plan de travail','marteau',-3.55,3.2,0,g.v(-3.55,1.2,4.05));
 return o.join('\n')}));process.exit()
