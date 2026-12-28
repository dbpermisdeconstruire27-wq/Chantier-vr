await p.evaluate(()=>{const g=__g;g.jump(0);g.R.xr.isPresenting=true;const D=g.cs[1],G=g.cs[0];for(const[c,h]of[[G,'left'],[D,'right']])c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};g.setHand(D);window.D=D;window.G=G});
const n1=await p.evaluate(()=>__g.ST.map(s=>s.t));let k=0;
for(let q=0;q<n1.length;q++){const e=await p.evaluate(q=>{const g=__g;try{if(q)g.jump(q);D.position.set(.2,1.2,-.4);G.position.set(-.2,1.2,-.4);for(let i=0;i<6;i++){g.step(.03);g.act?.();g.step(.03);g.rel?.()}if(g.livraison.et=='cmd'){g.livraison.commande();for(let i=0;i<60;i++)g.step(.05)}}catch(e){return e.stack.slice(0,300)}return ''},q);if(e){console.log(q,n1[q],e);if(++k>4)break}}
if(!k)console.log('CASQUE OK',n1.length);process.exit()
