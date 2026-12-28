await p.evaluate(()=>{const g=__g,f=g.step;let n=0;g.step=d=>{f(d);if(++n%4==0)g.scene.updateMatrixWorld()};g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,o=[];
 const suivre=(t,nom,P,haut)=>{const k=g.ST.findIndex(s=>s.t==t);if(k<0){o.push('?'+t);return}if(g.si<k)g.jump(k);g.ech.haut=!!haut;g.garde7.oublie();g.setV(P[0][0],P[0][1],0,0);if(haut)for(let i=0;i<20;i++)g.step(.04);for(let i=0;i<40;i++)g.step(.03);const R=[];let ok=0;for(const[x,z]of P.slice(1)){let i=0,d=9;for(;i<420;i++){const e=g.eye();d=Math.hypot(x-e.x,z-e.z);if(d<.16)break;g.rig.rotation.y;const y=Math.atan2(-(x-e.x),-(z-e.z)),ry=g.rig.position.y;g.setV(e.x,e.z,y,0);g.rig.position.y=ry;g.keys.KeyW=1;g.step(.02)}g.keys.KeyW=0;if(d<.16)ok++;else{const e=g.eye();R.push(x+','+z+' bloqué à '+e.x.toFixed(2)+','+e.z.toFixed(2)+(g.ech.haut?' haut':''));g.garde7.oublie();const ry=g.rig.position.y;g.setV(x,z,0,0);g.rig.position.y=ry;for(let i=0;i<30;i++)g.step(.03)}}o.push(t+' · '+nom+' '+ok+'/'+(P.length-1)+(R.length?' | '+R.join(' ; '):''))};
 const IN=[[-3,4.2],[-6.6,4.2],[-6.6,0],[-6.6,-4.2],[0,-4.2],[6.6,-4.2],[6.6,0],[6.6,4.2],[2,4.2]],EX=[[3,6.1],[7.5,6.1],[8.2,5.8],[8.2,0],[8.2,-5.9],[0,-6],[-6,-6]];
 suivre("Monter le soubassement",'tour dehors',[[-10,8.5],[0,8.6],[8.6,5],[8.6,-7.6],[0,-8],[-9,-7.8],[-14,-3],[-14,6]]);
 suivre("Aération et polyane",'dans le vide sanitaire',[[-3,0],[-6,3],[-6,-3],[-1.5,-3]]);
 suivre("Murs jusqu'aux linteaux",'échafaudage dedans',IN,1);
 suivre("Monter les pignons",'échafaudage dedans',IN,1);
 suivre("Dresser la charpente",'échafaudage dedans',IN,1);
 suivre("Gouttière zinc",'échafaudage dehors',EX,1);
 suivre("Gouttière zinc",'dedans par la porte',[[.18,7],[.18,3],[-3,0],[4,-2]]);
 suivre("Rails et montants",'pièces',[[.18,7.2],[.18,3.5],[-.1,.2],[-3,0],[-6,-3.5]]);
 suivre("Enduire la façade",'tour dehors',[[2,7],[8.4,6],[8.4,-6],[0,-6.6],[-9,-5],[-13.9,-3],[-13.9,6]]);
 suivre("Carreler la salle de bains",'pièces',[[.2,3],[.2,0],[2.8,0],[2.8,1.6],[2.8,0],[1.66,0],[1.66,1.4],[1.66,0],[5,0],[5,1.6],[5,0],[3.9,0],[3.9,-2],[3.9,0],[2.8,0],[2.8,-2]]);
 suivre("Prise pour la voiture",'garage',[[-6,2.3],[-8.3,2.3],[-10,1.5],[-10,3.6]]);
 suivre("Semer le gazon",'jardin',[[0,9],[7,9],[8.7,3],[8.6,-7],[3,-9],[-2,-10],[-2,-17],[-11,-17],[-12,-6],[-14,2],[-14,8],[-6,14],[-6,24]]);
 suivre("Semer le gazon",'maison',[[.2,3.2],[.2,0],[-2.2,-3.6],[-3.4,.1],[-3.4,2.5],[.2,.1],[2.8,0],[2.8,1.8],[2.8,0],[2.6,-1.4],[2.8,0],[3.9,0],[3.9,-1.5],[3.9,0],[5,0],[5,1.6]]);
 return o.join('\n')}));process.exit()
