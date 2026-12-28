const V9=JSON.parse(process.argv[2]);let i=1;for(let k=1;k<10;k++)try{fs.unlinkSync(D+'n_'+k+'.png')}catch{}
await p.evaluate(()=>{const g=__g;g.lib=(e,t,f)=>{const c=g.cam.clone(false);c.near=.05;c.far=300;if(f)c.fov=f;c.position.set(...e);c.updateProjectionMatrix();c.lookAt(...t);c.updateMatrixWorld(true);for(let k=0;k<8;k++)g.step(.2);g.brins?.tout();g.R.shadowMap.needsUpdate=true;g.R.render(g.scene,c)}});
for(const[st,e,t,f]of V9){console.log(i,st,await p.evaluate(([st,e,t,f])=>{const g=__g,q=typeof st=='number'?st:g.ST.findIndex(s=>s.t==st);if(g.si<q)g.jump(q);if(e){g.setV(e[0],e[2],0,0);if(e[1]>3.5&&e[1]<5&&g.ET.esc)g.etage.va(2);else g.etage.va(0);g.lib(e,t,f)}return g.si+' '+g.R.info.render.calls+' '+g.R.info.render.triangles},[st,e,t,f]));
if(e){await p.screenshot({path:D+'n_'+i+'.png'})}else{const u=await p.evaluate(()=>{__g.plan?.maj(1);return null});}i++}
process.exit()
