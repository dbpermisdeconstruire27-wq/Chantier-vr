p.setDefaultTimeout(900000);
const V=JSON.parse(process.env.V);let n=0;
await p.evaluate(()=>{const g=__g;g.HJ.h=14;g.leger7?.();g.brins?.vr?.();for(const q of document.querySelectorAll('canvas'))if(q!=g.R.domElement)q.style.visibility='hidden'});
for(const[e,x,z,a,pit]of V){console.log(await p.evaluate(([e,x,z,a,pi])=>{const g=__g;const k=typeof e=='string'?g.ST.findIndex(s=>s.t==e):Math.min(e,g.ST.length-1);if(g.si!=k){g.jump(k);g.cuit25?.cuis();g.setV(x,z,a,pi);for(let i=0;i<300;i++)g.step(.03)}g.setV(x,z,a,pi);for(let i=0;i<30;i++)g.step(.03);g.held.visible=!!window.HELD;g.cote.visible=false;for(let i=0;i<7;i++){g.R.shadowMap.needsUpdate=true;g.elague.rend(.01)}return k+' '+g.ST[k].t},[e,x,z,a,pit??-.08]));await p.screenshot({path:'/tmp/t/v_'+(process.env.N||'a')+(n++)+'.png'})}
process.exit()
