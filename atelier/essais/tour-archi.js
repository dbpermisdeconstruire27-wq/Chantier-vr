await p.evaluate(()=>{const g=__g,f=g.step;let n=0;g.step=d=>{f(d);if(++n%4==0)g.scene.updateMatrixWorld()};g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,o=[];
 const suivre=(t,nom,P,haut)=>{const k=g.ST.findIndex(s=>s.t==t);if(k<0){o.push('?'+t);return}if(g.si<k)g.jump(k);g.ech.haut=!!haut;g.garde7.oublie();g.setV(P[0][0],P[0][1],0,0);if(haut)for(let i=0;i<20;i++)g.step(.04);for(let i=0;i<40;i++)g.step(.03);const R=[];let ok=0;for(const[x,z]of P.slice(1)){let i=0,d=9;for(;i<420;i++){const e=g.eye();d=Math.hypot(x-e.x,z-e.z);if(d<.16)break;g.rig.rotation.y;const y=Math.atan2(-(x-e.x),-(z-e.z)),ry=g.rig.position.y;g.setV(e.x,e.z,y,0);g.rig.position.y=ry;g.keys.KeyW=1;g.step(.02)}g.keys.KeyW=0;if(d<.16)ok++;else{const e=g.eye();R.push(x+','+z+' bloqué à '+e.x.toFixed(2)+','+e.z.toFixed(2)+(g.ech.haut?' haut':''));g.garde7.oublie();const ry=g.rig.position.y;g.setV(x,z,0,0);g.rig.position.y=ry;for(let i=0;i<30;i++)g.step(.03)}}o.push(t+' · '+nom+' '+ok+'/'+(P.length-1)+(R.length?' | '+R.join(' ; '):''))};
 suivre("Monter le soubassement",'tour dehors',[[-10,8.5],[0,8.6],[8.6,6],[8.6,-8.4],[0,-8.4],[-9,-8.2],[-14.2,-3],[-14,6]]);
 suivre("Murs jusqu'aux linteaux",'échafaudage dedans',[[-3,5.2],[-6.6,5.2],[-6.6,0],[-6.6,-5.2],[0,-5.2],[6.6,-5.2],[6.6,0],[6.6,5.2],[2,5.2]],1);
 suivre("Rails et montants",'pièces',[[.18,8],[.18,4.5],[-.1,.4],[-3,0],[-6,-4.5]]);
 suivre("Enduire la façade",'tour dehors',[[2,8],[8.4,7],[8.4,-7],[0,-7.6],[-9,-6.6],[-13.9,-5],[-13.9,4],[-8,3.5]]);
 suivre("Carreler la salle de bains",'pièces',[[.2,4],[.2,.6],[2.8,.6],[2.8,2.6],[2.8,.6],[1.66,.6],[1.66,2.4],[1.66,.6],[5,.6],[5,2.6],[5,.6],[5,-2],[5,.6],[1.5,.6],[1.5,-2],[-3,-3]]);
 suivre("Prise pour la voiture",'garage',[[-6,-2.47],[-8.3,-2.47],[-10,-1.5],[-10,.6]]);
 suivre("Semer le gazon",'jardin',[[0,9.4],[7,10.4],[8.7,4],[8.6,-7.6],[3,-9],[1,-10.6],[-1,-17],[-11,-17],[-13.4,-12],[-14.2,-6],[-14,3],[-14,8],[-6,14],[-6,24]]);
 suivre("Semer le gazon",'maison',[[.2,4.2],[.2,.6],[-1.7,.1],[-2.6,-1.4],[-2.6,2.6],[-2.6,4],[-2.6,2.6],[-2.6,-1.4],[-2,-4.6],[1.4,-4.6],[1.5,-1.6],[1.5,.6],[2.8,.6],[2.8,2.8],[2.8,.6],[5,.6],[5,2.5]]);
 return o.join('\n')}));process.exit()
