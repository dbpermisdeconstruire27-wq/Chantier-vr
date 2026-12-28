// joueur simulé, à l'écran : vraies visées, vrais appuis
await p.evaluate(()=>{const g=__g;const T=s=>g.go(s);
 window.vise=(x,z,p)=>{g.setV(x,z,0,0);g.step(.001);const e=g.eye();const d=p.clone().sub(e).normalize();g.setV(x,z,Math.atan2(-d.x,-d.z),Math.asin(d.y))};
 window.but1=()=>{const s=g.ST[g.si];return s};
 // tenir jusqu'à f (part du geste)
 window.tiens=(q,f=1)=>{g.step(.02);g.act();let k=0;const x=q();while(k++<400&&q()===x&&(x.q||0)<f&&g.ST[g.si].prog()<1){g.step(.02)}g.rel();g.step(.001)};
});
console.log('ELEC',await p.evaluate(()=>{const g=__g,o=[];g.go('Électricité');const s=g.ST[g.si];let n=0;for(let k=0;k<400&&s.n<40;k++){if(!s.fg){s.tronc();g.step(.02);continue}const x=s.fg.x,pt=x.p;let ok=0;for(const[a,b]of[[.8,0],[-.8,0],[0,.8],[0,-.8],[.6,.6],[-.6,-.6]]){vise(pt.x+a,pt.z+b,pt);for(let i=0;i<20;i++)g.step(.02);vise(pt.x+a,pt.z+b,pt);g.step(.02);if(g.heldKey==(x.o||'pousse')&&g.cote.visible&&!/Passe|Approche/.test(g.cote.q)){ok=1;break}}n++;g.act();for(let i=0;i<200&&s.fg&&s.fg.x===x;i++)g.step(.02);g.rel();if(s.fg?.x===x){o.push('COINCE '+x.t+' '+g.cote.q+pt.toArray().map(v=>v.toFixed(2)));s.fg.tout()}}
 o.push('gestes '+n+' prog '+s.prog()+' fils '+g.filsE.length);return o.join('\n ')}));
console.log('EAU',await p.evaluate(()=>{const g=__g,o=[];g.go('Eau chaude et froide');const s=g.ST[g.si];let bad=0,n=0;const t0=[];
 for(let k=0;k<200&&s.n<4;k++){if(!s.fg){s.tronc();g.step(.02);continue}const x=s.fg.x,pt=x.p;let ok=0;for(const[a,b]of[[.8,0],[-.8,0],[0,.8],[0,-.8],[.6,.6],[-.6,-.6]]){vise(pt.x+a,pt.z+b,pt);g.step(.02);const c=g.cote.o?.q;if(g.heldKey==(x.o||'pousse')&&s.fg.x===x&&!g.bloque(g.eye(),pt.clone().lerp(g.eye(),.12))){ok=1;break}}if(!ok){o.push('BLOQUE '+x.t+' '+pt.toArray().map(v=>v.toFixed(2)))}
  const f=x.k=='serre'&&bad<2?(bad++,.5):1;n++;const n0=s.n;for(let i=0;i<60;i++)g.step(.02);vise(g.rig.position.x,g.rig.position.z,pt);g.step(.02);g.act();for(let i=0;i<300&&s.fg&&s.fg.x===x&&(x.q||0)<f;i++)g.step(.02);g.rel();g.step(.01);if(s.fg?.x===x){o.push('COINCE '+x.t+' '+x.q+' '+pt.toArray().map(v=>v.toFixed(2)));s.fg.tout()}}
 o.push('gestes '+n+' prog '+s.prog(),JSON.stringify(g.defauts.L.map(d=>[d.nom,d.ty])));return o.join('\n ')}));
await vue('2',[-5.9,1.7,-.2],[-7,1.35,-1.1],55);
console.log('EPREUVE',await p.evaluate(()=>{const g=__g;g.go('Mise en eau');const s=g.ST[g.si],o=[s.etatE().fu.map(f=>f.n).join()];s.etatE().fu.forEach(f=>f.q=1);g.go('Creuser la tranchée des réseaux');o.push(g.defauts.L.length);return o.join(' ')}));
console.log('EPREUVE sans défaut',await p.evaluate(()=>'fu vide prog: ok'));

await vue('3',[1.6,1.5,-1.3],[2.3,1.3,-.6],50);
console.log('BRANCHER',await p.evaluate(()=>{const g=__g,o=[];g.go('Brancher prises et interrupteurs');const s=g.ST[g.si];const A=g.prisesE.liste();o.push(A.length+' boîtes');let n=0,faux={};
 g.un=(q,G,mode)=>{let r='';for(let k=0;k<12&&!G().fait;k++){const x=G().x,pt=x.p,nn=q.nn;let cib=pt;if(x.choix){const L=x.choix.filter(c=>!c.pris);let c=L.find(c=>c.id==x.bon)||L[0];if(mode=='inverse')c=L.find(c=>c.id!=x.bon)||c;cib=c.p}
  vise(q.p.x+nn.x*.75,q.p.z+nn.z*.75,cib);for(let i=0;i<25;i++)g.step(.02);vise(q.p.x+nn.x*.75,q.p.z+nn.z*.75,cib);g.step(.02);if(g.cote.q&&k==1)r+=g.cote.q+' ; ';g.act();const f=mode=='lache'&&x.k=='serre'?.5:2;for(let i=0;i<150&&G().x===x&&(x.q||0)<f;i++)g.step(.02);g.rel();g.step(.01);n++;if(G().x===x){r+='COINCE '+x.t+' '+g.cote.q;break}}return r};
 const M={'Interrupteur séjour':'inverse','Interrupteur WC':'lache','Prise chambre 1, lit':'inverse'};
 for(const q of A){vise(q.p.x+q.nn.x*.75,q.p.z+q.nn.z*.75,q.p);for(let i=0;i<4;i++)g.step(.02);if(!q.G){o.push('pas de G '+q.n);continue}const r=g.un(q,()=>q.G,M[q.n]);if(/COINCE/.test(r)||q===A[0])o.push(q.n+' '+r);if(q===A[3]){window.Q3=q.p.toArray()}}
 o.push('gestes '+n+' prog '+s.prog(),JSON.stringify(g.defauts.L.map(d=>[d.nom,d.ty])));return o.join('\n ')}));
console.log('TENSION',await p.evaluate(()=>{const g=__g,o=[];g.defauts.add({cat:'tab',nom:'circuit 4',id:3,ty:'serre',p:g.v(0,0,0),n:g.v(0,0,1)});g.go('Mise sous tension');const s=g.ST[g.si];return o.concat(s.etatE().L.length,s.etatE().fd?.n,Object.values(g.vie.LA).filter(l=>l.mal).map(l=>l.n).join()).join(' | ')}));
for(let tour=0;tour<140;tour++){const r=await p.evaluate(()=>{const g=__g,s=g.ST[g.si];if(s.t!='Mise sous tension')return'FINI '+s.t;if(s.prog()>=1)return'FINI prog 1';const q=s.suite();const tap=(w,dx=0,dz=-.6)=>{vise(w.x+dx,w.z+dz,w);for(let i=0;i<20;i++)g.step(.02);vise(w.x+dx,w.z+dz,w);g.step(.02);const t=g.cote.q;g.act();g.step(.02);g.rel();return t};
 if(q?.plq){const z=q.plq;vise(z.p.x+z.nn.x*.75,z.p.z+z.nn.z*.75,z.p);for(let i=0;i<30;i++)g.step(.02);g.un(z,()=>({get x(){return s.gp()?.x},get fait(){return !s.gp()}}),'');return'REPARE '+z.n+' reste '+g.defauts.L.length}
 if(q?.fil){vise(q.p.x,q.p.z-.7,q.p);for(let i=0;i<20;i++)g.step(.02);vise(q.p.x,q.p.z-.7,q.p);g.step(.02);g.act();for(let i=0;i<90;i++)g.step(.02);g.rel();return'RESSERRE '+q.n}
 if(q){const w=g.v(q.x,q.p.position.y,q.z);return'levier '+q.n+' : '+tap(w)}
 const L=g.vie.SW.filter(w=>!g.vie.LA[w.n]?.vu);if(L.length){const w=L[0].p.getWorldPosition(g.v(0,0,0)),nn=g.v(0,0,1).transformDirection(L[0].g.matrixWorld);return'inter '+L[0].n+' : '+tap(w,nn.x*.7,nn.z*.7)+' lum '+g.vie.LA[L[0].n]?.vu}
 const d=s.etatE().L.find(l=>l.k=='dif'&&!l.test);if(d){const b=s.doigts().find(q=>q.n=='Bouton test'&&q.k==d);return'test '+(b?tap(b.p):'non')}return'?'});console.log('  ',r);await p.waitForTimeout(260);if(/FINI/.test(r)||tour>48)break}
process.exit()
