p.setDefaultTimeout(600000);
await p.evaluate(()=>{const g=__g;g.begin?.(false);g.R.setAnimationLoop(null);for(const q of document.querySelectorAll('canvas'))if(q!=g.R.domElement)q.style.visibility='hidden';for(const k of['#big','#tools','#hud','#dot'])document.querySelector(k).style.display='none';g.HJ.h=12;g.jump(110)});
let n=0;const et=async(nom,f)=>{console.log(nom,await p.evaluate(f));await p.evaluate(()=>{const g=__g;g.held&&(g.held.visible=false);g.cote.visible=false;for(let i=0;i<7;i++){g.R.shadowMap.needsUpdate=true;g.elague.rend(.01)}});await p.screenshot({path:'/tmp/t/r_'+(process.env.N||'')+(n++)+'.png'})};
const ETA='g=>"cuit "+g.cuit25?.C.length+" voisins "+(g.cuit25?.VO?.length??"non")+" ville "+g.ville.actif()+" appels "+(()=>{g.R.info.autoReset=false;g.R.info.reset();g.elague.rend(.01);const c=g.R.info.render.calls;g.R.info.autoReset=true;return c})()';
await p.evaluate(s=>{window.ETA=eval(s)},ETA);
await et('chantier',()=>{const g=__g;g.setV(7,10,.6,-.05);for(let i=0;i<260;i++)g.step(.03);return ETA(g)});
await et('dedans',()=>{const g=__g;g.setV(-2,1,0,-.05);for(let i=0;i<160;i++)g.step(.03);return ETA(g)});
await et('ville',()=>{const g=__g;g.ville.pose(60,120,.5);for(let i=0;i<200;i++)g.step(.03);return ETA(g)+' '+g.eye().toArray().map(v=>v.toFixed(0))});
await et('ville plus loin',()=>{const g=__g;g.ville.pose(20,260,2.5);for(let i=0;i<200;i++)g.step(.03);return ETA(g)});
await et('retour',()=>{const g=__g;g.ville.pose(-g.OV[0]*0+g.OV[0]+7,g.OV[1]+10,.6);for(let i=0;i<300;i++)g.step(.03);return ETA(g)+' '+g.eye().toArray().map(v=>v.toFixed(0))});
await et('fin',()=>{const g=__g;g.jump(g.ST.length-1);g.setV(8,11,.6,-.05);for(let i=0;i<260;i++)g.step(.03);return ETA(g)});
process.exit()
