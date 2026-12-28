const{chromium}=require('playwright');const fs=require('fs');const D='/tmp/claude-0/s/647814667879/scratchpad/';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1000,height:620}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,600)));p.on('console',m=>m.type()=='error'&&!/ERR_FAILED/.test(m.text())&&console.log(m.text().slice(0,700)));
await p.route('**/three.min.js',r=>r.fulfill({path:D+'lib/node_modules/three/build/three.min.js'}));await p.route('**/fonts.googleapis.com/**',r=>r.abort());await p.route('http://x.test/sky.jpg',r=>r.fulfill({path:'/home/claude/jeu/sky.jpg'}));await p.route('http://x.test/pack.bin',r=>r.fulfill({path:'/home/claude/jeu/pack.bin'}));
await p.route('http://x.test/',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset=utf-8><style>[hidden]{display:none!important}</style>'+fs.readFileSync('/home/claude/jeu/chantier.html','utf8')}));await p.goto('http://x.test/');await p.waitForFunction(()=>window.__g,null,{timeout:120000});
const shot=async(n,v)=>{await p.evaluate(v=>{const g=__g;if(v)g.setV(...v);for(let k=0;k<3;k++)g.step(.01);g.R.shadowMap.needsUpdate=true;g.R.render(g.scene,g.cam)},v);await p.waitForTimeout(150);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>{__g.R.render(__g.scene,__g.cam);r()})));await p.screenshot({path:D+'n_'+n+'.png'})};



await p.evaluate(()=>{const g=__g;g.begin(false);g.R.setAnimationLoop(null);for(const k of['#big','#tools','#hud','#dot'])document.querySelector(k).style.display='none';
 g.go=t=>g.jump(g.ST.findIndex(q=>q.t==t));
 g.va=(x,z,p)=>{g.cam.parent.position.set(x,g.WB.h&&Math.abs(x)<4&&Math.abs(z)<3?.15:0,z);g.cam.parent.updateMatrixWorld(true);g.scene.updateMatrixWorld(true);const E=g.eye();g.ray.origin.copy(E);g.ray.direction.copy(p).sub(E).normalize();g.ST[g.si].aim(g.ray)};
 g.livre=()=>{const L=g.livraison;for(let k=0;k<30;k++)g.step(.05);if(L.et=='cmd')L.commande();for(let k=0;k<240&&L.et!='dech';k++)g.step(.05);return L.et};
 // joue une étape de pose avec de vraies visées pour les fixations
 g.pose1=(filtre)=>{const s=g.ST[g.si],L=g.livraison;const A=s.act();let t=A.find(t=>!t.ph[t.p][0]&&(!filtre||filtre(t)));const c=g.livraison.L.find(c=>c.t==t);L.pr=c;s.press(g.ray);s.cur=t;s.far=0;s.press(g.ray);return t};
 g.regarde=(x,z,p)=>{const e=g.v(x,1.68+(Math.abs(x)<4&&Math.abs(z)<3?.15:0),z),d=p.clone().sub(e).normalize();g.setV(x,z,Math.atan2(-d.x,-d.z),Math.asin(d.y))}});
const E=async(n,f)=>{try{console.log(n,await p.evaluate(f))}catch(e){console.log(n,'ERREUR',e.message.slice(0,500))}};


const vue=async(n,a,c,fov=68)=>{await p.evaluate(([a,c,fov])=>{const g=__g,C=g.cam.clone();C.fov=fov;C.near=.03;C.updateProjectionMatrix();C.position.set(...a);C.lookAt(...c);C.updateMatrixWorld(true);window.C1=C;g.R.shadowMap.needsUpdate=true;for(let k=0;k<30;k++)g.step(.05);g.R.render(g.scene,C)},[a,c,fov]);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>{__g.R.render(__g.scene,C1);r()})));await p.screenshot({path:D+'n_'+n+'.png'})};

await p.evaluate(()=>{const g=__g;g.jump(0);for(let k=0;k<10;k++)g.step(.03)});
await vue('1',[-5.9,1.65,10.1],[-7.4,.95,8.7],62);await vue('2',[-3.6,1.7,10.4],[-7.2,.8,8.3],62);
await p.evaluate(()=>{const g=__g;g.R.xr.isPresenting=true;const D=g.cs[1],G=g.cs[0];for(const[c,h]of[[G,'left'],[D,'right']])c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};g.setHand(D);window.D=D;window.G=G;
 window.met=(c,p,q)=>{c.bon=null;c.position.copy(g.rig.worldToLocal(p.clone()));if(q){const r=g.rig.getWorldQuaternion(q.clone()).invert();c.quaternion.copy(r.multiply(q))}c.updateMatrix();c.updateMatrixWorld(true)};window.off=g.v(0,.01,.07);
 window.loc=(x,z)=>{g.setV(x,z,0,0);g.cam.position.set(0,1.68,0);for(let k=0;k<8;k++)g.step(.02)};
 window.ev=(c,t)=>c.dispatchEvent({type:t});window.pas=n=>{for(let k=0;k<n;k++)g.step(.02)};
 window.prends=k=>{const q=g.outils.O[k],w=q.o.localToWorld(g.v(0,0,0));loc(w.x+.4,w.z+.5);met(G,g.v(w.x+.6,1,w.z+.4));met(D,q.o.localToWorld(g.v(0,0,0)).sub(off.clone().multiplyScalar(-1).applyQuaternion(D.quaternion)));D.updateMatrixWorld(true);const h=D.localToWorld(g.v(0,-.01,-.07)),e=q.o.localToWorld(g.v(0,0,0)).sub(h);met(D,D.getWorldPosition(g.v(0,0,0)).add(e));ev(D,'squeezestart');return g.outils.main}});
await E('tous les outils',()=>{const g=__g,o=[];met(G,g.v(0,1,8));for(const k in g.NOMO){const r=prends(k);if(r!=k)o.push(k+'→'+r);pas(1);if(g.heldKey!=k)o.push('tenu '+g.heldKey)}return o.join(', ')||'26 prises ok'});
await E('ceinture',()=>{const g=__g,o=[];prends('visseuse');loc(0,12);const sl=i=>{const w=g.sacoche.slot(i).getWorldPosition(g.v(0,0,0));const h=D.localToWorld(g.v(0,-.01,-.07));met(D,D.getWorldPosition(g.v(0,0,0)).add(w.sub(h)))};sl(1);ev(D,'squeezestart');pas(2);o.push('main '+g.outils.main+' ou '+g.outils.O.visseuse.ou);sl(1);ev(D,'squeezestart');pas(1);o.push('reprise '+g.outils.main);met(D,g.v(.3,1.1,11.5));ev(D,'squeezestart');pas(40);o.push('lâchée '+g.outils.O.visseuse.ou+' y '+g.outils.O.visseuse.o.position.y.toFixed(2));return o.join(' | ')});
await E('vis',()=>{const g=__g,o=[];g.go('Rails et montants');const L=g.livraison;pas(5);const s=g.ST[g.si];s.rang?.();o.push(L.et);g.R.xr.isPresenting=false;g.livre();g.R.xr.isPresenting=true;const t=s.L[0];t.p=1;s.put(t);pas(30);const x=s.pts(t)[0];
 loc(x.p.x+.3,x.p.z+(x.p.z>0?-.5:.5));met(G,g.v(x.p.x+.5,1,0));met(D,g.v(x.p.x,1.2,x.p.z));pas(2);o.push('sans outil : '+g.manque);
 prends('visseuse');loc(x.p.x+.3,x.p.z+(x.p.z>0?-.5:.5));g.sacoche.mets(x);
 const bas=new D.quaternion.constructor().setFromUnitVectors(g.v(0,0,-1),x.n.clone().negate()),T=g.v(...g.TIP.visseuse).applyQuaternion(bas),aim=d=>{met(D,g.fixe.tete(x).addScaledVector(x.n,d).sub(T),bas)};
 aim(.6);pas(2);ev(D,'selectstart');pas(40);o.push('à 60 cm q='+x.q.toFixed(2));ev(D,'selectend');aim(.15);pas(2);ev(D,'selectstart');pas(40);o.push('à 15 cm q='+x.q.toFixed(2));ev(D,'selectend');
 aim(0);pas(2);ev(D,'selectstart');pas(40);o.push('dedans sans pousser q='+x.q.toFixed(2));for(let k=0;k<70&&x.q<1;k++){aim(-.02);pas(1)}o.push('en poussant q='+x.q.toFixed(2));ev(D,'selectend');return o.join(' | ')});
await p.evaluate(()=>{const g=__g;g.cam.updateMatrixWorld(true)});
await E('pièce en main',()=>{const g=__g,o=[],s=g.ST[g.si],L=g.livraison;const c=L.L.find(c=>L.main.length==0);L.pr=c;L.prend();pas(3);o.push('main '+L.main.length+' outil '+g.outils.main+' visible dans l autre main '+g.outils.O.visseuse.o.visible+' tenu '+g.heldKey);L.lache();pas(3);o.push('après '+g.heldKey);return o.join(' | ')});
await E('peinture',()=>{const g=__g;g.go('Peindre l\'intérieur');pas(3);const o=['manque '+g.manque];prends('rouleau');pas(2);o.push(g.heldKey);ev(D,'squeezestart');pas(2);o.push(g.heldKey+' '+g.perche);return o.join(' | ')});

await b.close()})().catch(e=>console.log(e.message.slice(0,900)))