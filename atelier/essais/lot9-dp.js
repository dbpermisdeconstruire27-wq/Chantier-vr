p.setDefaultTimeout(280000);
const ec=async n=>{await p.evaluate(()=>{const g=__g;g.R.shadowMap.needsUpdate=true;g.step(.03);g.R.render(g.scene,g.cam)});await p.screenshot({path:'n_'+n+'.png'})};
const T=async(n,f,a)=>{try{console.log(n,JSON.stringify(await p.evaluate(f,a)))}catch(e){console.log('KO',n,e.message.slice(0,700))}};
await p.evaluate(()=>{window.S=(n,d=.05)=>{for(let i=0;i<n;i++)__g.step(d)};window.al=(x,z,a=0,h=0)=>{const g=__g;g.ville.pose(x-g.OV[0],z-g.OV[1],a)};S(6)});
const V=()=>p.evaluate(()=>{al(8,304,2.55);S(4)});
await V();await ec('d0');await T('n0',()=>{const g=__g;return[g.depot8.v.nom,g.ville.quai.length,g.R.info.render.calls]});
await T('achat',()=>{const g=__g;g.caisse.B.sous=900000;const a=g.depot8.achete();S(2);return[a,g.ville.choses().map(c=>c.t).filter(t=>/Monter/.test(t))]});await ec('d0b');
await T('lance',()=>{const g=__g;g.depot8.lance();S(3);return[g.mini8.titre(),g.mini8.E.map(s=>s.t+':'+s.L.length)]});
for(let i=1;i<=9;i++){await T('e'+i,()=>{const g=__g;g.mini8.finEtape();S(3);return g.mini8.titre()});if([3,5,7].includes(i)){await V();await ec('d1_'+i)}}
await V();await ec('d1');await T('n1',()=>{const g=__g;return[g.depot8.v.nom,g.ville.quai.length,g.caisse.B.niv]});
await T('n2',()=>{const g=__g;const a=g.depot8.achete(1);S(3);return[a,g.ville.quai.length]});await V();await ec('d2');
await T('n3',()=>{const g=__g;const a=g.depot8.achete(1);for(const e in g.equipe8.ENG)g.equipe8.achete(e);const r=Object.keys(g.equipe8.ROLE).map(r=>g.equipe8.embauche(r));g.eco8.acheter('enseigne',g.eco8.DEC);S(400);return[a,r]});await V();await ec('d3');
await T('gens',()=>{al(-3,324,0);S(10);const A=__g.equipe8.ACT.map(a=>a&&[a.h.g.position.x.toFixed(1),a.h.g.position.z.toFixed(1),a.h.g.visible]);const e=__g.equipe8.ACT[2].h.g.position;const g=__g;g.ville.pose(e.x+1.5,e.z+2.2,.55);S(2);return[A,g.ville.choses().map(c=>c.t).slice(-6),g.R.info.render.calls]});await ec('d4');
await T('eng',()=>{al(-1,309,.1);S(2)});await ec('d5');
await T('jour',()=>{const g=__g;g.heure.matin();S(4);return g.caisse.B.L.slice(0,4)});
await T('site',()=>{const g=__g;g.caisse.B.gens[2].ou='chantier';g.caisse.B.gens[3].ou='chantier';g.HJ.h=10;g.jump(g.ST.findIndex(s=>s.t=='Ferraille du soubassement')>0?8:8);g.setV(-1,23,0,0);S(200);return[g.ville.actif(),g.equipe8.ACT.map(a=>a&&a.l+a.h.g.visible)]});await ec('d6');
await p.evaluate(()=>{document.querySelector('#hud').hidden=true;__g.ordi8.ouvre8()});for(const q of['depot','equipe','magasin','travaux']){await T(q,q=>{__g.ordi8.va(q);__g.ordi8.dessine()},q);await p.screenshot({path:'n_o_'+q+'.png'})}process.exit();
