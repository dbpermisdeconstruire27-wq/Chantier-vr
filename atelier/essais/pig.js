const sB=async(n,e,c,f=70)=>{await p.evaluate(([e,c,f])=>{const g=__g,C=g.cam.clone(false);C.near=.03;C.far=200;C.fov=f;C.updateProjectionMatrix();if(!e){C.position.copy(g.eye());g.cam.getWorldQuaternion(C.quaternion)}else{C.position.set(...e);C.lookAt(...c)}C.updateMatrixWorld(true);g.R.shadowMap.needsUpdate=true;g.R.render(g.scene,C)},[e,c,f]);await p.screenshot({path:'n_'+n+'.png'})};
for(let k=1;k<10;k++)try{fs.unlinkSync(D+'n_'+k+'.png')}catch{}
console.log(await p.evaluate(()=>{const g=__g;g.jump(g.ST.findIndex(s=>s.t=='Monter les pignons'));g.ech.haut=true;g.setV(6.6,1,-1.2,0);for(let i=0;i<30;i++)g.step(.04);
 window.reg=(x,z,P)=>{g.setV(x,z,0,0);for(let i=0;i<4;i++)g.step(.02);const e=g.eye(),d=P.clone().sub(e).normalize();g.setV(x,z,Math.atan2(-d.x,-d.z),Math.asin(d.y));for(let i=0;i<4;i++)g.step(.02)};return JSON.stringify([g.eye().toArray(),g.solY,g.ech.haut])}));
await sB(1,[1,4.6,3],[7,2.6,0],70);
const tr=async(d,n)=>console.log(await p.evaluate(([d,n])=>{const g=__g,t=g.ech.TRe[1],y=g.solY;reg(6.55,t.W[0]+.1,g.v(t.q[5]+.17,y+(d>0?.96:.9),t.W[0]+(d>0?0:.3)));const c=g.cote.q;g.act();for(let i=0;i<n;i++)g.step(.04);g.rel();g.step(.02);return JSON.stringify([c,t.dy.toFixed(2),g.solY.toFixed(2),g.eye().y.toFixed(2)])},[d,n]));
await sB(2,null);await tr(1,60);await p.evaluate(()=>{const s=__g.ST[__g.si];for(let i=0;i<8;i++)s.rang?.()});await tr(1,200);await p.evaluate(()=>{__g.cote.visible=false});await sB(3,null);await sB(4,[1,5.2,3.5],[7,4,0],70);
console.log(await p.evaluate(()=>{const g=__g;const z0=g.eye().z;for(let i=0;i<80;i++){g.keys.KeyW=1;g.setV?0:0;g.step(.04)}g.keys.KeyW=0;return JSON.stringify([g.eye().toArray(),g.solY])}));
await p.evaluate(()=>{reg(6.6,0,__g.v(7.25,5.6,.2))});await sB(5,null);await tr(-1,150);
console.log(await p.evaluate(()=>{const g=__g;g.jump(g.si+1);g.ech.haut=true;g.setV(-11.9,1.5,1.5,0);for(let i=0;i<30;i++)g.step(.04);const t=g.ech.TRe[2];t.dy=1;g.ech.TRe[0].dy=2.05;g.ech.treuil(.01);g.ech.tw={t,d:1};for(let i=0;i<20;i++)g.step(.04);g.ech.tw=null;const q=g.ST[g.si];return JSON.stringify([g.solY,g.eye().toArray(),t.dy])}));await sB(6,[-8,5,3.8],[-12.5,3.2,1.5]);await sB(7,[9,8,9],[0,2,0],60);
process.exit()
