p.setDefaultTimeout(280000);
const T=async(n,f,a)=>{try{console.log(n,JSON.stringify(await p.evaluate(f,a)))}catch(e){console.log('KO',n,e.message.slice(0,900))}};
const ec=async n=>{await p.evaluate(()=>{const g=__g;for(const q of['#tools','#mini'])document.querySelector(q).style.display='none';g.R.shadowMap.needsUpdate=true;g.step(.03);g.R.render(g.scene,g.cam)});await p.screenshot({path:'n_'+n+'.png'})};
await T('achat',()=>{const g=__g;g.caisse.B.sous=900000;g.ordi8.acheter('ruine1');g.ville.aller('ruine1',1);return 1});
await p.waitForFunction(()=>!window.__g,null,{timeout:30000});await p.waitForFunction(()=>window.__g&&!window.__r9,null,{timeout:200000});await p.waitForTimeout(600);
await T('arr',()=>{const g=__g;window.S=n=>{for(let i=0;i<n;i++)g.step(.04)};g.setV(-3,3,.6,0);S(10);return[g.si,g.ST[g.si].t,g.mini8.on,g.mini8.titre(),g.mini8.E.map(s=>s.t+':'+s.L.length),g.ville.actif()]});await ec('ru0');
for(let i=1;i<=5;i++){await T('e'+i,()=>{__g.complete();S(4);return[__g.mini8.titre(),__g.cote.visible]});if([2,3,4].includes(i))await ec('ru'+i)}
await T('apres',()=>{S(20);const g=__g;return[g.mini8.on,g.ST[g.si].t,g.ville.E8.vrac,g.caisse.B.L[0]]});await ec('ru5');
await T('vrai coup',()=>{const g=__g;g.mini8.MI.fait={};S(3);const r=[g.mini8.on];const m=g.mini8;/* vraies frappes */let t=m.E[0].L[0];g.setV(1.5,3,0,0);for(let k=0;k<2;k++){t=m.E[0].L.find(t=>!t.ok);const p=t.w||m.g.localToWorld(t.p.clone());g.setV(p.x,p.z-1.3,Math.PI,0);S(2);const e=g.eye(),d=p.clone().sub(e);g.setV(e.x,e.z,Math.atan2(-d.x,-d.z),Math.atan2(d.y,Math.hypot(d.x,d.z)));S(3);g.act();S(40);g.rel();r.push([t.ok,g.cote.visible,m.ei])}return r});
await T('villas',()=>{__g.ordi8.ouvre8();__g.ordi8.va('villas');__g.ordi8.dessine()});await p.screenshot({path:'n_ovil.png'});await T('trav',()=>{__g.ordi8.va('travaux');__g.ordi8.dessine()});await p.screenshot({path:'n_otra.png'});process.exit();
