await p.evaluate(()=>{const g=__g,f=g.step;let n=0;g.step=d=>{f(d);if(++n%4==0)g.scene.updateMatrixWorld()};g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,o=[];
 const suivre=(t,nom,P,haut)=>{const k=g.ST.findIndex(s=>s.t==t);if(k<0){o.push('?'+t);return}if(g.si<k)g.jump(k);g.ech.haut=!!haut;g.garde7.oublie();g.setV(P[0][0],P[0][1],0,0);if(haut)for(let i=0;i<20;i++)g.step(.04);for(let i=0;i<40;i++)g.step(.03);const R=[];let ok=0;for(const[x,z]of P.slice(1)){let i=0,d=9;for(;i<420;i++){const e=g.eye();d=Math.hypot(x-e.x,z-e.z);if(d<.16)break;g.rig.rotation.y;const y=Math.atan2(-(x-e.x),-(z-e.z)),ry=g.rig.position.y;g.setV(e.x,e.z,y,0);g.rig.position.y=ry;g.keys.KeyW=1;g.step(.02)}g.keys.KeyW=0;if(d<.16)ok++;else{const e=g.eye();R.push(x+','+z+' bloqué à '+e.x.toFixed(2)+','+e.z.toFixed(2)+(g.ech.haut?' haut':''));g.garde7.oublie();const ry=g.rig.position.y;g.setV(x,z,0,0);g.rig.position.y=ry;for(let i=0;i<30;i++)g.step(.03)}}o.push(t+' · '+nom+' '+ok+'/'+(P.length-1)+(R.length?' | '+R.join(' ; '):''))};
 const P=g.PL,I=P.PIECES,c=(q)=>(q[0]+q[1])/2,zc=(I.cou[2]+I.cou[3])/2,m=c(P.p2),D=P.D;
 suivre("Monter le soubassement",'tour dehors',[[-10,D+3.6],[2,D+3.6],[8.6,D+.8],[8.6,-D-2.2],[0,-D-2.4],[-9,-D-2.2],[-14.2,-3],[-14,6]]);
 suivre("Murs jusqu'aux linteaux",'échaf dedans',[[-3,D-.6],[-6.6,D-.6],[-6.6,0],[-6.6,.6-D],[0,.6-D],[6.6,.6-D],[6.6,0],[6.6,D-.6],[2,D-.6]],1);
 suivre("Rails et montants",'pièces',[[.18,D+2.4],[.18,3],[-.1,zc],[-3,0],[-6,-3]]);
 const O=P.PO,z0=.1,pi=[[.2,D-1.4],[.2,z0]];for(const[k,d]of Object.entries(O).filter(q=>q[1]).sort((a,b)=>a[1][0]-b[1][0])){const x=c(d),v=I[k][2]>0;pi.push([x,z0],[x,v?I[k][2]+(k=='wc'?.5:.95):-1.45],[x,z0])}pi.push([.2,z0],[-1.6,.05],[-2.4,-.4]);if(P.ouvert)pi.push([-1.7,c(P.ouvert)],[0,c(P.ouvert)],[-1.7,c(P.ouvert)],[-2.4,-.4]);pi.push([-5.9,-.4],[-5.9,P.SV],[-8.6,P.SV],[-9.5,P.ga[0]+2]);
 suivre("Carreler la salle de bains",'pièces',pi);suivre("Semer le gazon",'meublé',pi);
 suivre("Semer le gazon",'jardin',[[0,9.4],[6.4,13],[7.6,20],[-4,22],[-12,18],[-14.5,9],[-16.5,0],[-15,-12],[-4,-20],[4,-20],[7,-9],[9.4,-3],[9.4,4]]);
 return o.join('\n')}));process.exit()
