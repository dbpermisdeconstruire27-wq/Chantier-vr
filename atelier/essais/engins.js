const pas=+(process.argv[2]||1),de=+(process.argv[3]||0);await p.evaluate(()=>{__g.R.xr.isPresenting=false});
const n=await p.evaluate(()=>__g.ST.length);for(let q=de;q<n;q+=pas){let r;try{r=await p.evaluate(q=>{const g=__g,o=[];if(q)g.jump(q);const s=g.ST[g.si];g.etage.va(0);g.setV(0,14,0,0);for(let i=0;i<4;i++)g.step(.03);
 if(s.comble)return[s.t,['comble']];
 for(const[n,e]of[['pel',g.pelleteuse],['benne',g.benne],['mani',g.manitou]]){const P=e.g.position.clone(),c=e.E.cap,G=g.gene7(e);if(G>.02)o.push(n+' coincé au départ '+G.toFixed(2)+' ('+P.x.toFixed(1)+','+P.z.toFixed(1)+')');
  // y aller à pied : d'un des côtés, viser, appuyer
  let ok=0;for(const[a,b]of[[2,0],[-2,0],[0,3.6],[0,-3.6]]){const w=e.g.localToWorld(g.v(a,0,b));if(g.dansMur(w.clone().setY(1)))continue;const t=e.g.localToWorld(g.v(0,1.3,0));g.setV(w.x,w.z,0,0);g.step(.02);const d=t.clone().sub(g.eye()).normalize();g.setV(w.x,w.z,Math.atan2(-d.x,-d.z),Math.asin(d.y));for(let i=0;i<3;i++)g.step(.02);g.act();g.rel();if(e.dedans){ok=1;break}if(g.engin())g.engin().descend()}
  if(!ok){o.push(n+' impossible de monter ('+P.x.toFixed(1)+','+P.z.toFixed(1)+') '+(g.cote.q||''));continue}
  // conduire : avant, arrière, virages
  let D=0;for(const[av,tr]of[[1,0],[-1,0],[1,1],[-1,1],[-1,-1],[1,-1]]){const p0=e.g.position.clone(),c0=e.E.cap;for(let i=0;i<50;i++)e.conduit(n=='mani'?{av,tour:tr,lev:.2,tel:0,rot:0}:n=='benne'?{av,tr,lev:0}:{av,tr,tour:0,bal:0,fle:0,god:0},.04);D=Math.max(D,p0.distanceTo(e.g.position))}
  if(D<1.5)o.push(n+' roule peu '+D.toFixed(2)+' ('+P.x.toFixed(1)+','+P.z.toFixed(1)+') '+(g.cote.q||''));e.descend();for(let i=0;i<3;i++)g.step(.02);const E1=g.eye();if(g.dansMur(E1.clone()))o.push(n+' descend dans un mur');e.g.position.copy(P);e.E.cap=c;e.bouge?.()}
 g.livraison.main.length=0;return[s.t,o]},q)}catch(e){r=['?'+q,['ERREUR '+e.message.slice(0,300)]]}if(r[1].length)console.log(q,r[0],'|',r[1].join(' ; '))}console.log('fini');process.exit()
