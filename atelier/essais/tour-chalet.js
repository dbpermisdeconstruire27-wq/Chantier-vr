p.on('crash',()=>{console.log('PLANTE');process.exit()});
await p.evaluate(()=>{const g=__g,f=g.step;let n=0;g.step=d=>{f(d);if(++n%4==0)g.scene.updateMatrixWorld()};g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,o=[];
 const suivre=(t,nom,P,haut,et)=>{const k=g.ST.findIndex(s=>s.t==t);if(k<0){o.push('?'+t);return}while(g.si+40<k)g.jump(g.si+40);if(g.si<k)g.jump(k);g.ech.haut=!!haut;g.garde7.oublie();g.setV(P[0][0],P[0][1],0,0);if(et!=null)g.etage.va(et);for(let i=0;i<40;i++)g.step(.03);const R=[];let ok=0;for(const[x,z]of P.slice(1)){let i=0,d=9;for(;i<420;i++){const e=g.eye();d=Math.hypot(x-e.x,z-e.z);if(d<.16)break;const y=Math.atan2(-(x-e.x),-(z-e.z)),ry=g.rig.position.y;g.setV(e.x,e.z,y,0);g.rig.position.y=ry;g.keys.KeyW=1;g.step(.02)}g.keys.KeyW=0;if(d<.16)ok++;else{const e=g.eye();R.push(x+','+z+' bloqué à '+e.x.toFixed(2)+','+e.z.toFixed(2)+' st'+g.etage.st+' y'+g.solY.toFixed(2));g.setV(x,z,0,0);if(et!=null)g.etage.va(2);for(let i=0;i<30;i++)g.step(.03)}}const e=g.eye();o.push(t+' · '+nom+' '+ok+'/'+(P.length-1)+' fin y '+e.y.toFixed(2)+' st '+g.etage.st+(R.length?' | '+R.join(' ; '):''))};
 suivre("Murs du haut",'plancher',[[0,4.6],[0,3],[6,3],[6,-4],[-6,-4],[-6,.7],[-9,.7],[-11,0]],1);
 suivre("Dresser la charpente",'dans les murs',[[.15,4.8],[0,3],[6,3],[6,-4],[-6,-4],[-6,.72],[-8.2,.72],[-11,0]],1);
 const E=(k,r)=>{const a=Math.PI+g.ET.a0+(k/g.ET.N)*6.28319;return[+(g.ET.cx+Math.cos(a)*r).toFixed(2),+(g.ET.cz+Math.sin(a)*r).toFixed(2)]};
 const mont=[E(.5,1.6),E(.5,1.05),E(.5,.45)];for(let k=1;k<13;k++)mont.push(E(k+.4,.45));mont.push(E(12.5,1.1),[-3.4,.7]);
 suivre("Fenêtres du haut",'escalier',mont,0,0);
 for(const q of g.ouvrants.L)if(/baie du balcon/.test(q.n)){q.but=1}
 const T0=[[-3.4,.7],[-3.18,1.4],[-3.18,2.8],[-3.6,4.4],[-4.9,4.6],[-4.9,6.3],[4.6,6.3],[4.6,4.4],[3,3.4],[2,3.32],[.5,3.32],[.55,4.6],[.55,6.2],[.55,4.6],[.5,3.3],[.3,-.4],[.6,-2.18],[2.2,-2.18],[3.4,-4],[2.2,-2.18],[.6,-2.18],[.2,-.4],[-2.98,-.3],[-2.98,-1.8],[-4.6,-2],[-2.98,-1.8],[-2.98,-.3],[-3.4,.7],[-6.6,.72],[-8.2,.72],[-9.4,1],[-8.2,.72],[-3.4,.7]];
 suivre("Maison terminée",'étage meublé',T0,0,2);
 suivre("Maison terminée",'descendre',[[-3.4,.7],E(12.5,1.1),...[...Array(13)].map((_,i)=>E(12.4-i,.45)),E(.5,1.05),E(.5,1.6)],0,2);
 return o.join('\n')}).catch(e=>e.message));process.exit()
