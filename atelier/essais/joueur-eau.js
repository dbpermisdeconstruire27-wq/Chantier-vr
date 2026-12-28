// joueur simulé, à l'écran : vraies visées, vrais appuis
await p.evaluate(()=>{const g=__g;const T=s=>g.go(s);
 window.vise=(x,z,p)=>{g.setV(x,z,0,0);g.step(.001);const e=g.eye();const d=p.clone().sub(e).normalize();g.setV(x,z,Math.atan2(-d.x,-d.z),Math.asin(d.y))};
 window.but1=()=>{const s=g.ST[g.si];return s};
 // tenir jusqu'à f (part du geste)
 window.tiens=(q,f=1)=>{g.step(.02);g.act();let k=0;const x=q();while(k++<400&&q()===x&&(x.q||0)<f&&g.ST[g.si].prog()<1){g.step(.02)}g.rel();g.step(.001)};
});
console.log('EVAC',await p.evaluate(()=>{const g=__g,o=[];g.go('Assainissement');const s=g.ST[g.si];g.livre();o.push(g.livraison.et);let bad=0,n=0;
 for(let k=0;k<400&&s.prog()<.9999&&g.ST[g.si]==s;k++){const A=s.act();const t=A.find(t=>t.p>0&&t.ph[t.p][0])||A.find(t=>!t.ph[t.p][0])||A[0];
  if(!t.ph[t.p][0]){const c=g.livraison.L.find(c=>c.t==t);if(c){g.livraison.pr=c;g.livraison.prend()}s.cur=t;s.far=0;s.sol=null;s.press(g.ray);for(let i=0;i<30;i++)g.step(.02);continue}
  const x=s.pts(t).find(x=>x.q<1);const zz=x.p;const f=(x.k=='emboite'&&bad==0&&n>2)?(bad=1,.6):(x.k=='pente'&&bad==1)?(bad=2,.5):1;n++;
  let ok=0;for(const[a,b]of[[.8,.3],[-.8,.3],[.5,.9],[-.5,-.9],[0,.8],[0,-.8]]){vise(zz.x+a,zz.z+b,zz);g.step(.02);if(s.pt===x&&!s.far){ok=1;break}}
  if(!ok){o.push('BLOQUE '+t.name+' '+t.ph[t.p][0]+' far='+s.far+' '+(s.pt===x)+zz.toArray().map(v=>v.toFixed(2))+' e '+g.eye().toArray().map(v=>v.toFixed(2))+' '+g.bloque(g.eye(),zz)+' '+g.eye().distanceTo(zz).toFixed(2));s.fini(x,t);continue}
  tiens(()=>s.pt===x?x:null,f)}
 o.push('gestes '+n,'prog '+s.prog().toFixed(3),JSON.stringify(g.defauts.L.map(d=>[d.nom,d.id,d.ty])),'chutes '+g.propre.L.length);return o.join('\n ')}));
await p.evaluate(()=>{const d=__g.defauts.L.find(d=>d.ty=='emboite');if(d){__g.cote.visible=false;const c=d.p;window.PP=[c.x+.5,c.y+.55,c.z+.5];window.PC=c.toArray()}});
{const[a,c]=await p.evaluate(()=>[PP,PC]);await vue('1',a,c,50)}
console.log('ESSAI',await p.evaluate(()=>{const g=__g,o=[];g.go('Essai des évacuations');const s=g.ST[g.si];o.push(g.defauts.L.length);const ms=new Set();for(let k=0;k<60&&g.ST[g.si]==s&&s.prog()<1;k++){const l=s.L4().find(l=>!l.ok);if(!l){o.push('PLUS RIEN '+s.L4().length+' '+s.prog()+' '+g.ST[g.si].t);break}const x=l.rep?l.rep.x:null,pt=x?x.p:l.p;vise(pt.x+.7,pt.z+.4,pt);for(let i=0;i<40;i++)g.step(.02);{const e=g.eye(),d=pt.clone().sub(e).normalize();g.setV(pt.x+.7,pt.z+.4,Math.atan2(-d.x,-d.z),Math.asin(d.y))}g.step(.02);g.act();for(let i=0;i<200;i++){g.step(.02);ms.add(document.querySelector('#big').textContent);if((x&&l.rep?.x!==x)||(!x&&(l.rep||l.ok)))break}g.rel();if(k<3)o.push([g.cote.q,g.heldKey,s.pr,l.q,g.eye().toArray().map(v=>v.toFixed(2)),pt.toArray().map(v=>v.toFixed(2)),!!g.jour.nuit].join(' / '))}
 o.push('prog '+s.prog(),'restant '+g.defauts.L.length,[...ms].join(' | '));return o.join('\n ')}));

process.exit()