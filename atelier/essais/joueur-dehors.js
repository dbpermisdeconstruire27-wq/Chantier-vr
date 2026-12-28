await p.evaluate(()=>{const g=__g;
 window.vise=(x,z,pt)=>{g.setV(x,z,0,0);for(let i=0;i<3;i++)g.step(.02);const go=()=>{const e=g.eye(),d=pt.clone().sub(e).normalize();g.setV(x,z,Math.atan2(-d.x,-d.z),Math.asin(d.y))};for(let i=0;i<14;i++)g.step(.02);go();g.step(.02)};
 window.OFF=[[.8,.3],[-.8,.3],[.3,.9],[-.3,-.9],[.5,-.7],[0,1.1],[0,-1.1],[1.2,0],[-1.2,0],[.4,.4],[-.4,-.4]];
 window.joue=(max,f=()=>1,choisit)=>{const s=g.ST[g.si],o=[];let n=0;for(let k=0;k<max&&g.ST[g.si]==s&&s.prog()<.9995;k++){g.batt.b=1;const A=s.act();let t=choisit?.(A,s)||A.find(t=>t.p>0&&t.ph[t.p][0]&&!t.ok1?.())||A.find(t=>t.ph[t.p][0]&&!t.ok1?.())||A.find(t=>!t.ph[t.p][0])||A[0];if(!t)break;
  if(!t.ph[t.p][0]){const c=g.livraison.L.find(c=>c.t==t);if(c){g.livraison.pr=c;g.livraison.prend()}s.cur=t;s.far=0;s.sol=null;s.press(g.ray);for(let i=0;i<22;i++)g.step(.02);continue}
  if(g.livraison.main.length)while(g.livraison.main.length)g.livraison.lache();
  const x=s.pts(t).find(x=>x.q<1);if(!x){s.fini(s.pts(t)[0],t);continue}let ok=0;for(const[a,b]of OFF){const w=x.p.clone();if(x.k=='tron'||x.k=='incise')w.copy(g.poste.g.localToWorld(g.v((t.vraiCx??t.Lm)-1.5,.87,0)));vise(x.p.x+a,x.p.z+b,w);if(s.pt===x&&!s.far){ok=1;break}}
  if(!ok){if(o.length<6)o.push('BLOQUE '+t.name+' '+x.k+' far '+s.far+' '+(s.pt?.k)+' '+g.cote.q);s.fini(x,t);continue}n++;const q=f(x,t);
  if(x.k=='tape'){for(let i=0;i<4&&x.q<1&&x.q<q;i++){g.act();g.rel();for(let j=0;j<5;j++)g.step(.02)}}else{if(!x.mis&&(x.k=='vis'||x.k=='clou')){g.act();g.rel();g.step(.02)}const qf=x.force?.62:q;g.act();for(let i=0;i<260&&x.q<qf&&x.q<1;i++)g.step(.02);g.rel();g.step(.01)}}
 return o.concat('gestes '+n+' prog '+s.prog().toFixed(3)).join('\n  ')};
});
const E2=async(n,f)=>{try{console.log(n,await p.evaluate(f))}catch(e){console.log(n,'ERREUR',e.message.slice(0,500))}};
await E2('CARRELAGE',()=>{const g=__g;g.go('Carreler la salle de bains');g.livre();const s=g.ST[g.si],o=[];const P=g.colleC;const pot=()=>{while(g.livraison.main.length)g.livraison.lache();let k=0;while(P.n<=0&&k++<12){const y=g.v(3,s.L[0].c.y+.3,.05);vise(3.5,.1,y);g.act();for(let i=0;i<220&&P.n<=0;i++)g.step(.02);if(0)o.push([g.cote.q,P.on,g.heldKey,g.livraison.main.length,s.act().map(t=>t.p).join(),g.ST[g.si].t,g.down,g.eye().toArray().map(v=>v.toFixed(1))].join(' / '));g.rel()}return P.n};o.push('colle '+pot());let n=0;const r=[];for(let k=0;k<26&&s.prog()<1;k++){if(P.n<=0)o.push('refait '+pot());r.push(joue(12,(x,t)=>x.k=='tape'&&n++%9==4?.6:2))}o.push(r[0],r[r.length-1]);o.push(JSON.stringify(g.defauts.cat('visite').map(d=>d.id)));return o.join('\n  ')});
await vue('3',[3.1,1.75,1.0],[3.3,.3,3],70);

await p.evaluate(()=>{window.va=(x,z,w)=>{vise(x,z,w)};window.appuie=(n,stop)=>{const g=__g;g.act();for(let i=0;i<n&&!stop?.();i++)g.step(.02);g.rel();g.step(.02)}});
await E2('PROTEGER',()=>{const g=__g;g.go('Protéger avant de peindre');g.livre();return joue(30)});
await E2('ENLEVER',()=>{const g=__g;g.go('Enlever les protections');const s=g.ST[g.si];let n=0,m='';while(s.prog()<.999&&n++<60&&g.ST[g.si]==s){const q=g.PROT.filter(q=>!q.ok&&q.n=='le ruban')[0]||g.PROT.find(q=>!q.ok);if(!q)break;let ok=0;for(const[a,b]of OFF){vise(q.p.x+a,q.p.z+b,q.p);if(/^Tire/.test(g.cote.q)){ok=1;break}}if(!ok)m+=' bloqué '+q.n+' '+g.cote.q;appuie(80,()=>q.ok)}return 'prog '+s.prog().toFixed(2)+' tours '+n+m.slice(0,300)});
await E2('TERRASSE',()=>{const g=__g;g.go('Terrasse en bois');g.livre();return g.livraison.et+' '+joue(170)+' sol '+(g.setV(-4,-6.5,0,0),[...Array(20)].forEach(()=>g.step(.02)),g.solY.toFixed(3))});
await E2('ALLEE',()=>{const g=__g;g.go('Allée en dalles');return joue(80)});
await E2('CLOTURE',()=>{const g=__g;g.go('Clôture et portail');return joue(130)});
await E2('PLANTER',()=>{const g=__g;g.go('Planter le jardin');return joue(60)});
await E2('SEMER',()=>{const g=__g;g.go('Semer le gazon');const s=g.ST[g.si];let n=0;while(s.prog()<.999&&n++<60&&g.ST[g.si]==s){const r=s.restes()[0];if(!r)break;const w=r[0].clone();vise(w.x+.8,w.z+.4,w.setY(.25));if(n<5)0;appuie(110);}return 'prog '+s.prog().toFixed(2)+' tours '+n+' '+g.cote.q});
await vue('1',[2.5,2,-10.5],[-4,.2,-6],70);await vue('2',[-7,2.2,19.5],[-.5,.6,26.4],75);await vue('3',[9,9,22],[0,0,4],70);
process.exit()