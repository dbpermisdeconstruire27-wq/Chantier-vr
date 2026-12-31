// chaque ouvrant s'ouvre-t-il ? et passe-t-on par les baies ? (MA=...)
console.log('=='+process.env.MA);console.log(await p.evaluate(()=>{const g=__g,o=[];g.jump(g.ST.length-1);for(let i=0;i<30;i++)g.step(.03);const D=g.PL?g.PL.D:g.MA?5.75:4.75;
 o.push('gonds '+g.gonds.length+', ouvrants '+g.ouvrants.L.length+' : '+g.ouvrants.L.map(q=>q.n+(q.pret()?'':' (pas prêt)')).join(', '));
 for(const k of g.gonds)if(k.maj&&!k.gar){const h=k.pv.localToWorld(g.v(k.X,k.y,k.dz||0));}
 const va=(x,z,n=170)=>{for(let i=0;i<n;i++){const e=g.eye(),d=Math.hypot(x-e.x,z-e.z);if(d<.12){g.keys.KeyW=0;return 1}const ry=g.rig.position.y;g.setV(e.x,e.z,Math.atan2(-(x-e.x),-(z-e.z)),0);g.rig.position.y=ry;g.keys.KeyW=1;g.step(.02);if(i%4==0)g.scene.updateMatrixWorld()}g.keys.KeyW=0;return 0};
 const pt=(w,u,d)=>w=='b'?[u,-D+d]:w=='f'?[u,D-d]:[-7.25+d,u];
 for(const[w,a,b,y0,y1,ge]of g.OP){if(y0||ge=='garage')continue;for(const cote of ge=='baie'?[.3,.7]:[.5]){const u=a+(b-a)*cote,i0=pt(w,u,1.1),e0=pt(w,u,-1.3);g.gonds.forEach(k=>{k.a=0;k.va=null;k.maj?k.maj(0):0;if(!k.maj)k.pv.rotation.y=0});g.garde7.oublie();g.setV(...i0,0,0);for(let i=0;i<30;i++)g.step(.03);const e1=g.eye();const r=va(...e0),e2=g.eye();const r2=va(...i0);o.push([w,a,b,ge,cote].join(' ')+' : '+(r?'sort':'BLOQUÉ à '+e2.x.toFixed(2)+','+e2.z.toFixed(2)+' (départ '+e1.x.toFixed(2)+','+e1.z.toFixed(2)+')')+', '+(r2?'rentre':'NE RENTRE PAS '+g.eye().x.toFixed(2)+','+g.eye().z.toFixed(2)))}}
 return o.join('\n')}).catch(e=>e.message.slice(0,600)));process.exit()
