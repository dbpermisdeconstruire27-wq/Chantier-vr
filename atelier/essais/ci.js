await p.evaluate(()=>{const g=__g;window.pas=(n,d=.03)=>{for(let i=0;i<n;i++)g.step(d)};g.lib=(e,t,f)=>{const c=g.cam.clone(false);c.near=.03;if(f)c.fov=f;c.position.set(...e);c.lookAt(...t);c.updateProjectionMatrix();c.updateMatrixWorld(true);g.R.shadowMap.needsUpdate=true;g.R.render(g.scene,c)}});
await p.evaluate(()=>{const g=__g;g.jump(g.ST.findIndex(s=>s.t=='Visite du client'));
 // un manque de peinture pour l'essai
 g.setV(.2,1.5,Math.PI,0);pas(60)});
await p.evaluate(()=>{const c=__g.ST[__g.si].etatE().c.g.position;__g.lib([c.x+.9,1.7,c.z+2],[c.x,1.1,c.z],45)});await p.screenshot({path:D+'n_1.png'});
let i=2;for(let k=0;k<40;k++){const r=await p.evaluate(()=>{const g=__g,s=g.ST[g.si];if(s.t!='Visite du client')return 'fin';const o=s.etatE();let n=0;while(s.etatE().et=='va'&&n<900){const c=s.etatE().c.g.position;const fx=c.x+(c.x>-1?0:.9),fz=c.z+(c.x>-1?1.6:.9);g.setV(c.x-.1,c.z-1.4,Math.PI,0);pas(1);n++}pas(30);const e=s.etatE(),a=e.ar[e.k],c=e.c.g.position;return JSON.stringify([e.k,a.l,e.et,n,a.q.slice(0,50),a.rs||'',c.toArray().map(v=>+v.toFixed(2)),!!a.ok()])});console.log(r);if(r=='fin')break;const a=JSON.parse(r);
 if(['0','1','4','6'].includes(''+a[0])||a[5]||/signer/.test(a[4])){if(i<10){await p.evaluate(()=>{const s=__g.ST[__g.si].etatE(),c=s.c.g,q=c.position,y=c.rotation.y;pas(40);__g.setV(q.x+Math.sin(y)*1.7,q.z+Math.cos(y)*1.7,y,0);pas(2);__g.lib([q.x+Math.sin(y+.35)*1.9,1.85,q.z+Math.cos(y+.35)*1.9],[q.x,1.5,q.z],60)});await p.screenshot({path:D+'n_'+(i++)+'.png'})}}
 await p.evaluate(()=>{const g=__g,s=g.ST[g.si];s.rang();pas(150)})}
process.exit()
