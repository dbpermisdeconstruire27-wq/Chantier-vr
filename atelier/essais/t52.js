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
await p.evaluate(()=>{const g=__g;g.R.xr.isPresenting=true;const D=g.cs[1],G=g.cs[0];for(const[c,h]of[[G,'left'],[D,'right']])c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};g.setHand(D);window.D=D;window.G=G;
 window.met=(c,p,q)=>{c.bon=null;c.position.copy(g.rig.worldToLocal(p.clone()));if(q){const r=g.rig.getWorldQuaternion(q.clone()).invert();c.quaternion.copy(r.multiply(q))}c.updateMatrix();c.updateMatrixWorld(true)};window.off=g.v(0,.01,.07);
 window.loc=(x,z)=>{g.setV(x,z,0,0);g.cam.position.set(0,1.68,0);for(let k=0;k<8;k++)g.step(.02)};
 window.ev=(c,t)=>c.dispatchEvent({type:t});window.pas=n=>{for(let k=0;k<n;k++)g.step(.02)};
 window.prends=k=>{const q=g.outils.O[k],w=q.o.localToWorld(g.v(0,0,0));loc(w.x+.4,w.z+.5);met(G,g.v(w.x+.6,1,w.z+.4));met(D,q.o.localToWorld(g.v(0,0,0)).sub(off.clone().multiplyScalar(-1).applyQuaternion(D.quaternion)));D.updateMatrixWorld(true);const h=D.localToWorld(g.v(0,-.01,-.07)),e=q.o.localToWorld(g.v(0,0,0)).sub(h);met(D,D.getWorldPosition(g.v(0,0,0)).add(e));ev(D,'squeezestart');return g.outils.main}});

await E('marteau',()=>{const g=__g,o=[],s=g.ST[0];g.pose1();g.pose1();pas(20);const t=s.L.filter(t=>t.p==1)[0],x=s.pts(t)[0];prends('marteau');loc(t.c.x+.4,t.c.z+.8);met(G,g.v(t.c.x+1,1,t.c.z+1));for(let n=0;n<30&&x.q<1;n++){for(const dy of[.3,.2,.1,.02]){met(D,x.p.clone().add(g.v(0,.055+dy,.235)),new D.quaternion.constructor());g.step(.02)}for(let k=0;k<8;k++)g.step(.03)}o.push('piquet q='+x.q.toFixed(2)+' p '+t.p);return o.join(' ')});
const n=await p.evaluate(()=>__g.ST.length);
for(let q=1;q<n-1;q++)await (async(q)=>{try{const r=await p.evaluate(async q=>{const g=__g;g.R.xr.isPresenting=false;g.jump(q);const s=g.ST[g.si];if(s.kind!='place'||!s.L)return'';const o=[],L0=s.L,vu={};if(g.livraison.st==s){s.titre='x';g.livraison.st={titre:'x',L:[],act:()=>[]};}if(s.avecGrue)s.avecGrue=0;
 for(const t of L0){for(let i=0;i<t.ph.length;i++){const k=t.ph[i][0];if(!k||['mains','cordeau','marteau','bobine'].includes(k)||t.ck)continue;t.p=i;const x=s.pts(t)[0];const cl=k+'/'+x.k;if(vu[cl])continue;vu[cl]=1;s.L=[t];t.o&&(t.o.visible=true);
  g.R.xr.isPresenting=true;if(!g.outils.O[k]){o.push('PAS '+k);continue}if(g.outils.main!=k){if(g.outils.main)g.outils.range();g.outils.prend(k,D)}g.sacoche.mets(x);
  const T0=g.TIP[k]||[0,0,-.2],Q=new D.quaternion.constructor().setFromUnitVectors(g.v(0,0,-1),x.n.clone().negate()),T=g.v(...T0).applyQuaternion(Q);const e=x.p.clone().addScaledVector(x.n,.55);g.setV(e.x,e.z,0,0);g.rig.position.y=0;g.cam.position.set(0,1.68,0);
  const pose=d=>{met(D,g.fixe.tete(x).addScaledVector(x.n,d).sub(T),Q)};met(G,e.clone());const st=()=>{g.cam.position.y=x.p.y-g.rig.position.y+(x.n.y<-.5?-.5:x.n.y>.5?.7:.1);g.cam.updateMatrixWorld(true);g.step(.03)};
  pose(.01);st();st();pose(.01);ev(D,'selectstart');for(let z=0;z<110&&x.q<1;z++){pose(x.k=='vis'?-.02:0);st()}ev(D,'selectend');if(x.q<1)o.push('ÉCHEC '+cl+' q='+x.q.toFixed(2)+' far '+s.far+' m '+g.manque+' '+(t.name||''));else o.push('ok '+cl);g.R.xr.isPresenting=false;break}}
 s.L=L0;if(g.livraison.st&&g.livraison.st!=s&&g.livraison.st.titre=='x')g.livraison.st=s;return s.t+' : '+o.join(', ')},q);if(r)console.log(r)}catch(e){console.log(q,'ERR',e.message.slice(0,170))}})(q);

await b.close()})().catch(e=>console.log(e.message.slice(0,900)))