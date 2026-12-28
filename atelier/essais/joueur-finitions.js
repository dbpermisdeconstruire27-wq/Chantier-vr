await p.evaluate(()=>{const g=__g;
 window.vise=(x,z,pt)=>{g.setV(x,z,0,0);for(let i=0;i<3;i++)g.step(.02);const go=()=>{const e=g.eye(),d=pt.clone().sub(e).normalize();g.setV(x,z,Math.atan2(-d.x,-d.z),Math.asin(d.y))};for(let i=0;i<14;i++)g.step(.02);go();g.step(.02)};
 window.OFF=[[.8,.3],[-.8,.3],[.3,.9],[-.3,-.9],[.5,-.7],[0,1.1],[0,-1.1],[1.2,0],[-1.2,0],[.4,.4],[-.4,-.4]];
 window.joue=(max,f=()=>1,choisit)=>{const s=g.ST[g.si],o=[];let n=0;for(let k=0;k<max&&g.ST[g.si]==s&&s.prog()<.9995;k++){g.batt.b=1;const A=s.act();let t=choisit?.(A,s)||A.find(t=>t.p>0&&t.ph[t.p][0]&&!t.ok1?.())||A.find(t=>t.ph[t.p][0]&&!t.ok1?.())||A.find(t=>!t.ph[t.p][0])||A[0];if(!t)break;
  if(!t.ph[t.p][0]){const c=g.livraison.L.find(c=>c.t==t);if(c){g.livraison.pr=c;g.livraison.prend()}s.cur=t;s.far=0;s.sol=null;s.press(g.ray);for(let i=0;i<22;i++)g.step(.02);continue}
  if(g.livraison.main.length)while(g.livraison.main.length)g.livraison.lache();
  const x=s.pts(t).find(x=>x.q<1);if(!x){s.fini(s.pts(t)[0],t);continue}let ok=0;for(const[a,b]of OFF){const w=x.p.clone();if(x.k=='tron'||x.k=='incise')w.copy(g.poste.g.localToWorld(g.v((t.vraiCx??t.Lm)-1.5,.87,0)));vise(x.p.x+a,x.p.z+b,w);if(s.pt===x&&!s.far){ok=1;break}}
  if(g.ST[g.si]!=s||t.p>=t.ph.length)break;if(!ok){if(o.length<6)o.push('BLOQUE '+t.name+' '+x.k+' far '+s.far+' '+(s.pt?.k)+' '+g.cote.q);s.fini(x,t);continue}n++;const q=f(x,t);
  if(x.k=='tape'){for(let i=0;i<4&&x.q<1&&x.q<q;i++){g.act();g.rel();for(let j=0;j<5;j++)g.step(.02)}}else{if(!x.mis&&(x.k=='vis'||x.k=='clou')){g.act();g.rel();g.step(.02)}const qf=x.force?.62:q;g.act();for(let i=0;i<260&&x.q<qf&&x.q<1;i++)g.step(.02);g.rel();g.step(.01)}}
 return o.concat('gestes '+n+' prog '+s.prog().toFixed(3)).join('\n  ')};
});
const E2=async(n,f)=>{try{console.log(n,await p.evaluate(f))}catch(e){console.log(n,'ERREUR',e.message.slice(0,500))}};

await p.evaluate(()=>{window.appuie=(n,stop)=>{const g=__g;g.act();for(let i=0;i<n&&!stop?.();i++)g.step(.02);g.rel();g.step(.02)}});
await E2('MURS',()=>{const g=__g;g.go('Monter les murs');return 'info '+g.ST[g.si].info});
await E2('PLAQUES',()=>{const g=__g;g.go('Cloisons et plafond');g.livre();let n=0;const r=joue(14,(x,t)=>x.k=='vis'&&n++==3?.55:2);return r+' '+JSON.stringify(g.defauts.cat('visite').map(d=>[d.ty,d.id]))});
await E2('BATTERIE',()=>{const g=__g;g.batt.b=0;const s=g.ST[g.si],o=[];const t=s.L.find(t=>t.p==1);if(t){const x=s.pts(t).find(x=>x.q<1);o.push('avant '+x.q.toFixed(2));}const w=g.batt.g.position.clone();w.y+=.15;vise(w.x+.6,w.z-1,w);o.push(g.cote.q);g.act();g.rel();g.step(.02);o.push('b '+g.batt.b.toFixed(2));return o.join(' | ')});
await E2('ASPI CABLE',()=>{const g=__g;g.go('Aspirateur avant le TMS');const s=g.ST[g.si],R=g.rallonge,o=[];g.setV(-3,0,0,-.6);for(let i=0;i<20;i++)g.step(.02);o.push(g.cote.q);g.act();for(let i=0;i<20;i++)g.step(.02);g.rel();o.push('sans courant '+s.prog());let w=R.g.position.clone();w.y+=.5;vise(w.x-.7,w.z-.7,w);o.push(g.cote.q);g.act();g.rel();o.push('et '+R.et);for(const[x,z]of[[.2,2.4],[.2,.3],[-1.2,.1],[-2.3,.3]]){g.setV(x,z,1,0);for(let i=0;i<20;i++)g.step(.02)}w=g.cuveA.g.position.clone();w.y+=.7;vise(w.x-.6,w.z+.5,w);o.push(g.cote.q);g.act();g.rel();o.push('et '+R.et);g.setV(-3,1,0,-.7);for(let i=0;i<30;i++)g.step(.02);g.act();for(let i=0;i<40;i++)g.step(.02);g.rel();o.push('prog '+s.prog().toFixed(4),g.cote.q);return o.join(' | ')});
await vue('1',[-1.4,1.8,1.6],[-3,.2,-.6],75);
await E2('CARRELAGE',()=>{const g=__g;g.go('Carreler la salle de bains');g.livre();const s=g.ST[g.si],o=[];const P=g.colleC;const pot=()=>{while(g.livraison.main.length)g.livraison.lache();let k=0;while(P.n<=0&&k++<12){const y=g.v(3,s.L[0].c.y+.3,.05);vise(3.5,.1,y);g.act();for(let i=0;i<220&&P.n<=0;i++)g.step(.02);if(0)o.push([g.cote.q,P.on,g.heldKey,g.livraison.main.length,s.act().map(t=>t.p).join(),g.ST[g.si].t,g.down,g.eye().toArray().map(v=>v.toFixed(1))].join(' / '));g.rel()}return P.n};o.push('colle '+pot());let n=0;const r=[];for(let k=0;k<26&&s.prog()<1;k++){if(P.n<=0)o.push('refait '+pot());r.push(joue(12,(x,t)=>x.k=='tape'&&n++%9==4?.6:2))}o.push(r[0],r[r.length-1]);o.push(JSON.stringify(g.defauts.cat('visite').map(d=>d.id)));return o.join('\n  ')});
await vue('2',[3.1,1.75,1.0],[3.3,.3,3],70);


await E2('PARQUET',()=>{const g=__g;g.go('Aspirateur avant le parquet');g.go('Poser les sols');const s=g.ST[g.si],o=[];const R=g.rallonge;for(let i=0;i<5;i++)g.step(.02);const E0=()=>s.etat();E0().main.push(1.38,1.38,1.38,1.38,1.38,1.38);
 let k=0;const sc=g.mobiles.L.find(q=>q.name=='la scie').g;const log=new Set();while(k++<70){const e=E0();if(e.row>0)break;const X=e.X,z=-4.37;let w=g.v(X+.4,.4,z);if(e.tap)w=g.v(e.tap.x+.5,.4,z);if(!e.main.length&&!e.lame&&!e.tap)e.main.push(1.38);
  vise(w.x,z+1.1,w);log.add(s.z+':'+g.cote.q);if(s.z=='pose'||s.z=='tape'||s.z=='mesure'){g.act();g.rel();g.step(.02);continue}
  if(e.mes&&/la scie|graduation/.test(g.cote.q)){let v=sc.localToWorld(g.v(0,.95,0));const de=(l)=>{const p=sc.localToWorld(l.clone());const q=sc.localToWorld(g.v(l.x,0,.9));vise(q.x,q.z,p)};
   de(g.v(-.3,.885,0));log.add(s.z+':'+g.cote.q);g.act();g.rel();g.step(.02);de(g.v(-.3,.885,0));log.add(s.z+':'+g.cote.q);
   if(R.et<2){let w=R.g.position.clone();w.y+=.5;vise(w.x-.7,w.z-.7,w);log.add(s.z+':'+g.cote.q);g.act();g.rel();g.step(.02);w=sc.position.clone();w.y+=.75;const q=sc.localToWorld(g.v(.2,0,1));vise(q.x,q.z,w);log.add(s.z+':'+g.cote.q);g.act();g.rel();g.step(.02)}
   de(g.v(-Math.floor(e.mes*200)/200,.885,0));g.metre.pas();log.add('COUPE '+s.z+':'+g.cote.q);window.PQ=1;g.act();for(let i=0;i<90;i++)g.step(.02);g.rel();for(let i=0;i<40;i++)g.step(.02);de(g.v(-.3,.885,0));log.add(s.z+':'+g.cote.q);g.act();g.rel();g.step(.02);log.add('tenues '+E0().main.map(l=>l.toFixed(3)).slice(0,3)+' mes '+E0().mes)}}
 return 'rang '+E0().row+' X '+E0().X.toFixed(2)+' '+[...log].join('\n   ')});
await E2('VISITE',()=>{const g=__g;const k=JSON.stringify(g.defauts.cat('visite').map(d=>d.ty+' '+d.id));g.defauts.add({cat:'visite',nom:'Prise couloir',id:'Prise couloir',ty:'prise',p:g.v(3.6,.5,.59),n:g.v(0,0,-1)});g.go('Visite du client');const s=g.ST[g.si];return k+' → '+s.etatE().res.map(r=>r.rs+' '+r.piece).join(' ; ')});
process.exit()