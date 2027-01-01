p.setDefaultTimeout(280000);
const T=async(n,f,a)=>{try{console.log(n,JSON.stringify(await p.evaluate(f,a)))}catch(e){console.log('KO',n,e.message.slice(0,900))}};
let nav=0;p.on('framenavigated',()=>nav++);
const ec=async n=>{await p.evaluate(()=>{const g=__g;g.R.shadowMap.needsUpdate=true;for(let i=0;i<3;i++)g.step(.03);g.R.render(g.scene,g.cam)});await p.screenshot({path:'n_'+n+'.png'})};
const inf=()=>{const g=__g;const q={};for(const n in __gl8.L)q[n]=__gl8.L[n].size;return[localStorage.getItem('chantier-maison'),g.si,g.ST.length,g.HJ.j,q,__ev8.length,document.querySelectorAll('#dep option').length,g.ville.actif(),Math.round(performance.memory.usedJSHeapSize/1e6)]};
await T('a',inf);
for(const m of['provence','chalet','famille']){await p.evaluate(m=>{const g=__g;window.old=1;g.ville.aller(m,1)},m);await p.waitForFunction(()=>!window.__g,null,{timeout:20000});await p.waitForFunction(()=>window.__g&&!window.__r9,null,{timeout:120000});await p.waitForTimeout(1500);await T(m,inf);await ec('rl_'+m)}
console.log('navigations',nav);
await T('visite',()=>{const g=__g;g.caisse.B.sous=900000;g.ordi8.acheter('terrain1');g.visite8.va('terrain1',{aile:2,pisc:3,ter:1,cf:3,arbs:[1,2,3,1,2,3,1,2],meu:{'Canapé1':[-5.91,2.41,3.141]}})});await p.waitForFunction(()=>!window.__g,null,{timeout:20000});await p.waitForFunction(()=>window.__g&&!window.__r9,null,{timeout:200000});await p.waitForTimeout(1500);await T('visite',inf);await ec('vi0');
for(const[n,x,z,a]of[['vi1',-3,17,-.1],['vi2',14,12,.9],['vi3',-16,-18,-2.4],['vi4',-1.2,3.9,1.1],['vi5',14,-14,2.2]]){await p.evaluate(([x,z,a])=>__g.setV(x,z,a,0),[x,z,a]);await ec(n)}
await T('fin',()=>{const g=__g;g.visite8.fin()});await p.waitForFunction(()=>!window.__g,null,{timeout:20000});await p.waitForFunction(()=>window.__g&&!window.__r9,null,{timeout:200000});await p.waitForTimeout(1500);await T('retour',inf);await T('r',()=>[__g.ordi8.page,__g.ordi8.ed,Object.keys(__g.PERSO8),document.querySelector('#pc8').hidden]);await ec('vi9');console.log('navigations',nav);process.exit();
