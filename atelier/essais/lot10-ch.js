p.setDefaultTimeout(280000);
const T=async(n,f,a)=>{try{console.log(n,JSON.stringify(await p.evaluate(f,a)))}catch(e){console.log('KO',n,e.message.slice(0,600))}};
await p.evaluate(()=>{const g=__g;window.S=(n,d=.05)=>{for(let i=0;i<n;i++)g.step(d)};window.al=(x,z,a=0)=>g.ville.pose(x-g.OV[0],z-g.OV[1],a);S(4);g.caisse.B.sous=2e6;g.caisse.B.niv=2;g.HJ.h=12;
 window.vue=(pos,cib,f=60)=>{const C=g.cam.clone();C.fov=f;C.far=420;C.aspect=1000/620;C.updateProjectionMatrix();C.position.set(...pos);C.lookAt(...cib);C.updateMatrixWorld(true);window.C1=C;g.cote.visible=false;g.R.shadowMap.needsUpdate=true;g.R.render(g.scene,C)}});
const pic=async(n,pos,cib,f)=>{await p.evaluate(([a,b,f])=>{vue(a,b,f)},[pos,cib,f]);await p.screenshot({path:'n_'+n+'.png'})};
const I=(process.env.I||'libre1,ite,vtoit,agrandir,epandage,immeuble,bout_f').split(','),PH=(process.env.PH||'').split(',').map(Number);
if(process.env.PL)await p.evaluate(q=>{window.PLQ=q},JSON.parse(process.env.PL));
for(const id of I){
 await T(id+' début',id=>{const g=__g,J=g.mini8.MI;(J.signe??={})[id]=1;J.signe.boutique2=1;if(/libre/.test(id)){g.caisse.B.biens.push(id);g.caisse.B.permis[id]=-5;const P=Object.assign(JSON.parse(JSON.stringify(g.DEFL)),window.PLQ||{});g.libre8.garde(id,P);window.Ve=g.verif10(P)}const q=g.chant10.LI.find(q=>q.id==id);al(q.p[0],q.p[1]-(q.a?q.d-10:0)+(q.a?0:9),q.a?Math.PI:0);S(3);const pr=g.chant10.pret(q);g.chant10.lance(id);S(3);return[pr,window.Ve,g.mini8.titre()]},id);
 const n=await p.evaluate(()=>__g.mini8.E.length);const L=[];
 for(let i=0;i<n;i++){const r=await p.evaluate(i=>{const g=__g;try{if(!g.mini8.on)return'fini tôt '+i;const s=g.mini8.E[g.mini8.ei],n=s.L.length,t=s.t,mal=s.L.filter(t=>!t.p||!isFinite(t.p.x+t.p.y+t.p.z)).length;S(2);const ap=[...document.querySelectorAll('#x')].length;g.mini8.finEtape();S(3);return(i+1)+' '+t+' '+n+(mal?' MAL '+mal:'')}catch(e){return'KO '+i+' '+e.stack.slice(0,500)}},i);L.push(r);if(PH.includes(i+1)){const q=await p.evaluate(id=>{const q=__g.chant10.LI.find(q=>q.id==id);return[q.p[0]-__g.OV[0],q.p[1]-__g.OV[1],q.a]},id);const k=JSON.parse(process.env.C||'[14,7,-20]');await pic(id+'_'+(i+1),[q[0]+k[0],k[1],q[1]+k[2]],[q[0],2.2,q[1]])}if(/KO|tôt/.test(r))break}
 console.log(L.join(' | '));
 const q=await p.evaluate(id=>{const q=__g.chant10.LI.find(q=>q.id==id);S(3);return[q.p[0]-__g.OV[0],q.p[1]-__g.OV[1],q.a]},id);await p.waitForTimeout(1100);await p.evaluate(()=>S(3));
 await pic(id+'_a',q[2]?[q[0]+15,8,q[1]-20]:[q[0]+4,2.2,q[1]+7],[q[0],2.4,q[1]+(q[2]?0:-5)]);if(q[2])await pic(id+'_b',[q[0]-16,11,q[1]+18],[q[0],2,q[1]]);
 await T(id+' fin',id=>[__g.mini8.on,__g.mini8.MI.fait[id],__g.caisse.B.L[0],__g.R.info.render.calls,__g.R.info.render.triangles],id)}
process.exit();
