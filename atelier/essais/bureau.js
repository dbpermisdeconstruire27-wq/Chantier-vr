p.setDefaultTimeout(200000);
const T=async(n,f)=>{try{console.log(n,await p.evaluate(f))}catch(e){console.log(n,'ERR',e.message.slice(0,700))}};
const sh=async n=>{const u=await p.evaluate(()=>{__g.ordi8.dessine();return __g.ordi8.ec.material.map.image.toDataURL()});fs.writeFileSync('b_'+n+'.png',Buffer.from(u.split(',')[1],'base64'))};
await sh(1);await T('fiche',()=>{__g.ordi8.va('fiche','terrain1');return __g.caisse.B.sous});await sh(2);
await T('achat',()=>{__g.ordi8.acheter('terrain1');return __g.caisse.B.sous+' '+__g.caisse.B.biens});await sh(3);
await T('plan',()=>{const o=__g.ordi8;const z=o.Z.find(z=>z.w==210);z.f();o.dessine();return o.page});await sh(4);
await T('choix',()=>{const o=__g.ordi8;o.ed.ord=4;o.ed.fac=2;o.ed.gar=1;o.ed.xs=2.6;o.ed.fen=[1,2,1,2,1,3,1,0];o.ed.nom='Mon rêve';o.dessine();return 1});await sh(5);
await T('refus',()=>{__g.ordi8.va('fiche','ruine1');__g.ordi8.acheter('ruine1');__g.ordi8.va('comptes');return __g.caisse.B.sous});await sh(6);
await p.evaluate(()=>{const g=__g;g.setV(20.6,130+208.4-0,Math.PI,-.2);for(let i=0;i<5;i++)g.step(.03);g.quartier.vite();g.R.shadowMap.needsUpdate=true;g.step(.02);g.R.render(g.scene,g.cam)});await p.screenshot({path:'b_7.png'});
await p.evaluate(()=>{const g=__g;g.ordi8.ouvre8()});await p.screenshot({path:'b_8.png'});process.exit()
