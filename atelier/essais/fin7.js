let i=1;for(let k=1;k<10;k++)try{fs.unlinkSync(D+'n_'+k+'.png')}catch{}
const ph=async(f)=>{await p.evaluate(f);await p.screenshot({path:D+'n_'+i+++'.png'})};
await p.evaluate(()=>{const g=__g;window.ph=(e,t,h=0)=>{const c=g.cam.clone(false);c.position.set(...e);c.lookAt(...t);c.updateMatrixWorld(true);g.etage.va(h);g.setV(e[0],e[2],0,0);for(let k=0;k<12;k++)g.step(.15);g.brins.tout();g.R.shadowMap.needsUpdate=true;g.R.render(g.scene,c)}});
await ph(()=>{__g.jump(__g.ST.findIndex(s=>s.t=='Dresser la charpente')+1);const s=__g.ST[__g.si];for(let k=0;k<30;k++)if(s.L.slice(0,6).some(t=>t.p<t.ph.length))s.rang();ph([-7.6,2.1,22.2],[-10.2,.8,18.6])});
await ph(()=>{__g.jump(__g.ST.findIndex(s=>s.t=='Renforcer la charpente de l\'étage'));const s=__g.ST[__g.si];for(let k=0;k<9;k++)s.rang();ph([-1.4,4.7,-.9],[-5.5,4,.3])});
await ph(()=>{__g.jump(__g.ST.findIndex(s=>s.t=='Trier les déchets'));ph([-7,2.4,16.5],[-13,.4,12.5])});
await ph(()=>{const g=__g;g.jump(g.ST.length-1);g.AR.on=1;ph([6,2.6,24.6],[-5,.6,6]);});
await ph(()=>{const g=__g;g.AR.on=0;g.garage6.va(9);for(let k=0;k<80;k++)g.step(.1);ph([-6.3,1.7,9.6],[-10.2,.8,3])});
await ph(()=>{__g.choix.met('allee',2);ph([1.9,1.75,22],[-4,.2,8])});
await ph(()=>{__g.choix.met('allee',3);ph([1.9,1.75,22],[-4,.2,8])});
await ph(()=>{__g.choix.met('allee',1);ph([-5.4,1.7,-10.4],[-6.6,-.7,-15])});
await ph(()=>{const g=__g;g.PI.lum=0;g.eve();ph([-5.9,4.75,-.7],[-1.7,3.9,.6],2)});process.exit()
