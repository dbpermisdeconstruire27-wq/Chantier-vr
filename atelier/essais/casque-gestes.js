await p.evaluate(()=>{const g=__g;const D=g.cs[1],G=g.cs[0];window.D=D;window.G=G;g.xrOn=()=>{g.R.xr.isPresenting=true;for(const[c,h]of[[G,'left'],[D,'right']])c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};g.setHand(D)};
window.met=(c,q)=>{c.bon=null;c.position.copy(g.rig.worldToLocal(q.clone()));c.updateMatrix();c.updateMatrixWorld(true)};window.pas=(n,d=.02)=>{for(let i=0;i<n;i++)g.step(d)}});
console.log('VR EAU',await p.evaluate(()=>{const g=__g,o=[];g.go('Eau chaude et froide');g.xrOn();g.cam.position.set(0,1.6,0);const s=g.ST[g.si];while(!s.fg)s.tronc();
 for(let k=0;k<8&&s.fg;k++){const x=s.fg.x,pt=x.p.clone();const a=k<4?.6:0;g.setV(pt.x+(k<5?.6:0),pt.z-(k<5?0:.6),0,0);pas(60);
  if(x.o){pas(1);const m0=g.manque;if(m0||g.outils.main!=x.o){o.push('demande '+m0);g.outils.prend(x.o,D);g.setHand(D)}}
  const T=g.TIP[x.o]||[0,0,0];const pose=(q)=>{D.quaternion.identity();met(D,q);const w=D.localToWorld(g.v(...T));met(D,q.clone().multiplyScalar(2).sub(w))};
  let d0=x.k=='emboite'?.05:0;const n=x.n.clone();pose(pt.clone().addScaledVector(n,d0));pas(3);g.act();for(let i=0;i<110&&s.fg&&s.fg.x===x;i++){if(x.k=='emboite')pose(pt.clone().addScaledVector(n,d0-i*.003));pas(1)}g.rel();
  o.push(x.k+(s.fg?.x===x?' COINCE '+x.q+' '+g.cote.q:' ok'));if(s.fg?.x===x)break}return o.join(' | ')}));
console.log('VR POIDS',await p.evaluate(()=>{const g=__g,o=[];g.go('Cloisons et plafond');g.livre();const L=g.livraison;const c=L.L.sort((a,b)=>g.poids.un(b.t)-g.poids.un(a.t))[0];c.cg.remove(c.w);L.L.splice(0,1);L.main.push(c.t);g.xrOn();g.setV(0,8,0,0);met(D,g.v(.2,1.1,7.6));met(G,g.v(-.1,.4,9.2));pas(60);o.push(L.main[0]?.name,g.poids.kg,'une main '+g.poids.vit.toFixed(2)+' '+g.poids.lourd());met(G,g.v(-.3,1.1,7.6));pas(60);o.push('deux mains '+g.poids.vit.toFixed(2)+' '+g.poids.lourd());return o.join(' | ')}));
process.exit()
