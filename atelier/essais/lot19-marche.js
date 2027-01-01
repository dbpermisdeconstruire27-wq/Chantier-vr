p.setDefaultTimeout(900000);
await p.evaluate(()=>{const g=__g,f=g.step;let n=0;g.step=d=>{f(d);if(++n%4==0)g.scene.updateMatrixWorld()};g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,o=[];
 const suivre=(t,nom,P)=>{const k=g.ST.map(s=>s.t).indexOf(t);if(k<0){o.push('?'+t);return}if(g.si<k)g.jump(k);g.garde7.oublie();g.setV(P[0][0],P[0][1],0,0);for(let i=0;i<40;i++)g.step(.03);const R=[];let ok=0;for(const[x,z]of P.slice(1)){let d=9;for(let i=0;i<420;i++){const e=g.eye();d=Math.hypot(x-e.x,z-e.z);if(d<.16)break;const ry=g.rig.position.y;g.setV(e.x,e.z,Math.atan2(-(x-e.x),-(z-e.z)),0);g.rig.position.y=ry;g.keys.KeyW=1;g.step(.02)}g.keys.KeyW=0;const e=g.eye();if(d<.16)ok++;else{R.push(x+','+z+' bloqué à '+e.x.toFixed(2)+','+e.z.toFixed(2));g.garde7.oublie();g.setV(x,z,0,0);for(let i=0;i<30;i++)g.step(.03)}R.push('y'+g.rig.position.y.toFixed(2))}o.push(t+' · '+nom+' '+ok+'/'+(P.length-1)+' | '+R.join(' ; '))};
 for(const t of['Poser le coffrage','Treillis de la dalle','Couler la dalle','Étaler le béton','Débuller la dalle','Remblayer','Arase étanche'])suivre(t,'du jardin à la dalle et retour',[[8.6,8],[8.4,3],[5,3],[0,2],[0,8.6],[-10,8.5]]);
 const P=[[.18,7.2],[.18,3.5],[-.1,.2],[-3,0],[-6,-3.5]];suivre("Poser le coffrage",'x',P);
 for(const t of["Escalier de l'étage","Finir l'étage","Protéger avant de peindre","Première couche de peinture","Poser les sols","Plinthes"])suivre(t,'maison',[[.2,3.2],[.2,0],[-3.4,.1],[-5.8,2.5],[-6,-3.6],[-3,-3.8],[.2,.1],[2.8,0],[2.6,-1.4],[2.8,0],[5,0],[5,1.6]]);
 return o.join('\n')}));process.exit()
