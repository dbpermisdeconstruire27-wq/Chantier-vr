p.setDefaultTimeout(900000);
/* joue chaque chantier, geste par geste, sans raccourci de fin d'étape : suit() sur chaque pièce */
const IDS=(process.env.I||'app1').split(',');
if(process.env.PL)await p.evaluate(q=>{window.PLQ=q},JSON.parse(process.env.PL));
for(const id of IDS){const r=await p.evaluate(id=>{const g=__g,J=g.mini8.MI,R=[];J.signe??={};g.caisse.B.sous=9e6;g.caisse.B.niv=2;g.HJ.h=12;
 const S9=(n,d=.05)=>{for(let i=0;i<n;i++)g.step(d)};try{
 if(/^app/.test(id)){g.caisse.B.biens.push(id);g.appt8.entre(id)}
 else if(/^villa/.test(id)){J.signe[id]=1;const q=g.villa8.choses;const e=g.villa8.VI[id];g.ville.pose(e.p[0]-g.OV[0]+12,e.p[1]-g.OV[1]+14,0);S9(2);const c=g.villa8.choses().find(c=>/Commencer/.test(c.t));if(!c)return'pas de départ '+id;c.f()}
 else if(/^depot/.test(id)){J.agr=1;g.caisse.B.niv=+id.slice(5)-2;g.depot8.lance()}
 else if(/^t\d/.test(id)){const k=+id.slice(1);J.cours={k,p:[...g.JP8?.[0]||J.off[0].p],qui:'M. Test',prix:10};g.jobs8.lance()}
 else if(g.jobs8.BT[id])g.jobs8.bat(id);
 else if(id=='bout_i'){J.fait.bout_f=1;g.bout10.entre()}
 else{const q=g.chant10.LI.find(q=>q.id==id);J.signe[id]=1;J.signe.boutique2=1;if(/libre/.test(id)){g.caisse.B.biens.push(id);g.caisse.B.permis[id]=-5;g.libre8.garde(id,Object.assign(JSON.parse(JSON.stringify(g.DEFL)),window.PLQ||{}))}g.chant10.lance(id)}
 if(!g.mini8.on)return'pas lancé '+id;const M=g.mini8,E=M.E,CL=Object.keys(g.G25||{});R.push('### '+id+' '+M.M.nom+' : '+E.length+' étapes');let tot=0;
 const C=g.R.domElement;for(let n=0;n<E.length+2&&M.on;n++){const i=M.ei,s=E[i];const mal=s.L.filter(t=>!t.p||!isFinite(t.p.x+t.p.y+t.p.z)).length,gest=s.L.reduce((a,t)=>a+((t.ph||s.ph)?.length||1),0);tot+=gest;const bad=new Set();for(const t of s.L)for(const e of t.ph||s.ph||[]){const k=Array.isArray(e)?e[0]:e;if(!g.G25[k])bad.add(k)}const sansP=s.g=='pose'&&s.ph&&!s.L.every(t=>(t.ph||s.ph).some(e=>(Array.isArray(e)?e[0]:e)=='pose'));
  const nm={};for(const t of s.L)nm[t.n||'']=(nm[t.n||'']||0)+1;R.push((i+1)+'. '+s.t+' ['+s.g+' '+(s.ph?s.ph.map(e=>Array.isArray(e)?e[0]:e).join('>'):s.outil||'')+' ×'+s.L.length+' gestes '+gest+']'+(mal?' MAL '+mal:'')+(bad.size?' INCONNU '+[...bad]:'')+(sansP?' SANSPOSE':'')+(s.L.length?'':' VIDE')+' {'+Object.entries(nm).slice(0,5).map(([a,b])=>b+' '+a).join(', ')+'}');
  M.finEtape();S9(2);if(M.on&&M.ei==i){R.push('BLOQUÉ');break}}
 S9(4);let vu=0,ca=0;const gr=M.dernier;gr?.traverse(o=>{if(o.isMesh)ca++});gr?.traverseVisible(o=>{if(o.isMesh)vu++});R.push('fin '+(M.on?'NON':'oui')+' gestes '+tot+' meshes '+vu+' total '+ca+' draws '+g.R.info.render.calls)}catch(e){R.push('KO '+e.stack.slice(0,700))}return R.join('\n')},id);console.log(r)}
process.exit()
