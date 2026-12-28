await p.evaluate(()=>{const g=__g,f=g.step;let n=0;g.step=d=>{f(d);if(++n%4==0)g.scene.updateMatrixWorld()};window.pasM=1});
await p.evaluate(()=>{__g.jump(0)});
console.log(await p.evaluate(()=>{const g=__g,o=[];const D=[['KeyW',0],['KeyA',Math.PI/2],['KeyD',-Math.PI/2],['KeyS',Math.PI]];
 const va=(t,nom,x,z,tx,tz,haut,n=130)=>{const k=g.ST.findIndex(s=>s.t==t);if(g.si<k)g.jump(k);g.ech.haut=!!haut;g.garde7.oublie();const y=Math.atan2(-(tx-x),-(tz-z));g.setV(x,z,y,0);for(let i=0;i<50;i++)g.step(.04);const e0=g.eye();g.setV(x,z,y,0);g.keys.KeyW=1;for(let i=0;i<n;i++)g.step(.03);g.keys.KeyW=0;const e=g.eye();o.push(nom+' : '+x+','+z+' vers '+tx+','+tz+' → '+e.x.toFixed(2)+','+e.z.toFixed(2)+' ('+g.solide7.n+')')};
 va("Monter les murs",'pile de sable/bétonnière',6,11.5,6,5);
 va("Couvrir le toit",'poteau échafaudage de face',-2.75,8.2,-2.75,4.9);
 va("Couvrir le toit",'entre deux poteaux',-3.9,8.2,-3.9,5.6);
 va("Fenêtres et porte",'porte pas encore posée',.18,7.5,.18,1);
 va("Rails et montants",'porte fermée poussée',.18,7.5,.18,1,0,200);
 va("Rails et montants",'baie fermée',-5.2,-8,-5.2,-1);
 va("Monter la cuisine",'cloison, porte ch1',2.8,1,2.8,-3,0,200);
 va("Semer le gazon",'table à manger',-1.5,0,-6,0);
 va("Semer le gazon",'barbecue',-6.6,-6.2,-9.5,-4.6);
 va("Semer le gazon",'arbre',6.6,17,6.6,13);
 return o.join('\n')}));process.exit()
