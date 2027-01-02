p.setDefaultTimeout(900000);
const ET=JSON.parse(process.env.ET||'[110]'),O=process.env.O;
await p.evaluate(()=>{const g=__g;g.HJ.h=12;g.leger7?.();g.brins?.vr?.();for(const q of document.querySelectorAll('canvas'))if(q!=g.R.domElement)q.style.visibility='hidden'});
for(const e of ET){const inf=await p.evaluate(e=>{const g=__g;const k=typeof e=='string'?g.ST.findIndex(s=>s.t==e):Math.min(e,g.ST.length-1);if(g.si<k)g.jump(k);g.cuit25?.cuis();g.cuit25?.VO||g.cuit25?.voisins();g.setV(6,9,0,0);for(let i=0;i<500;i++)g.step(.03);return g.ST[g.si].t},e);
 const V=[[7,10,.6],[-8,10,-.7],[9,-7,2.4],[6,9,-1.57],[6,9,1.57],[-2,1,0],[-2,1,3.14],[3,2.5,1.2]];for(let i=0;i<V.length;i++){await p.evaluate(([x,z,a])=>{const g=__g;g.setV(x,z,a,-.05);for(let i=0;i<14;i++)g.step(.03);g.held.visible=false;g.cote.visible=false;g.R.shadowMap.needsUpdate=true;g.elague.rend(.01);g.R.shadowMap.needsUpdate=true;g.elague.rend(.01)},V[i]);await p.screenshot({path:'/tmp/t/c_'+O+'_'+e+'_'+i+'.png'})}console.log(inf)}
process.exit()
