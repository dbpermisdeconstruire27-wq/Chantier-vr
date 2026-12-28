const v=async(n,t,pos,look)=>{await p.evaluate(t=>{const g=__g;if(g.ST[g.si].t!=t)g.go(t)},t);await vue(n,pos,look,70)};
const joue=t=>p.evaluate(t=>{const g=__g;g.go(t);const s=g.ST[g.si],o=[t,s.Zs().map(q=>q.k).join()];const viser=(x,z,pt)=>{g.setV(x,z,0,0);const e=g.v(x,g.solY+1.68,z),d=pt.clone().sub(e).normalize();g.setV(x,z,Math.atan2(-d.x,-d.z),Math.asin(d.y));g.step(.02)};
 let k=0;for(const q of[...s.Zs()]){for(let j=0;j<2;j++)for(let z=q.c+.12;z<q.d;z+=.34){const x0=j?q.b-.1:q.a+.1;let deb=0;for(let u=0;u<=1.001;u+=.04){const x=q.a+.1+(q.b-q.a-.2)*u,pt=g.v(x,q.y,z);const zz=z>(q.c+q.d)/2?z-.8:z+.8;viser(x,Math.min(q.d-.3,Math.max(q.c+.3,zz)),pt);if(!deb){g.act();deb=1}g.step(.02);k++;if(g.ST[g.si]!=s||s.prog()>=1)break}g.rel();if(q.n>=q.v.length)break}o.push(q.k+' '+(q.n/q.v.length).toFixed(2))}
 return o.join(' | ')+' prog '+s.prog().toFixed(3)+' étape '+g.ST[g.si].t},t);
await p.evaluate(()=>{const g=__g;g.go('Aspirateur avant le TMS');g.setV(-3,1,.6,-.7);for(let i=0;i<30;i++)g.step(.02);g.act();for(let i=0;i<50;i++){g.setV(-3-i*.03,1,.6,-.7);g.step(.02)}});
await p.evaluate(()=>{for(const k of['#big'])0;__g.R.shadowMap.needsUpdate=true;__g.cote.visible=false;for(let i=0;i<2;i++)__g.step(.02);__g.R.render(__g.scene,__g.cam)});await p.screenshot({path:D+'n_1.png'});await p.evaluate(()=>__g.rel());
console.log(await joue('Aspirateur avant le TMS'));
console.log(await joue('Aspirateur avant le carrelage'));
console.log(await joue('Aspirateur avant le parquet'));
process.exit()
