p.setDefaultTimeout(280000);
const T=async(n,f,a)=>{try{console.log(n,JSON.stringify(await p.evaluate(f,a)))}catch(e){console.log('KO',n,e.message.slice(0,700))}};
const ec=async n=>{await p.evaluate(()=>{const g=__g;g.R.shadowMap.needsUpdate=true;g.step(.03);g.R.render(g.scene,g.cam)});await p.screenshot({path:'n_'+n+'.png'})};
await p.evaluate(()=>{const g=__g;window.S=(n,d=.05)=>{for(let i=0;i<n;i++)g.step(d)};g.HJ.h=12;S(3);g.setV(-1,13,0,0);S(20)});
await T('ruine',()=>{const g=__g;const v=()=>g.ech.Li.filter(t=>t.o.visible).length;const R=[g.ST[g.si].t,g.mini8.titre(),v(),g.ech.Li.length];for(let i=0;i<4&&g.mini8.on;i++){g.mini8.finEtape();S(3)}S(3);R.push(g.mini8.titre(),v());return R});await ec('ru1');
await T('montage',()=>{const g=__g;const v=()=>g.ech.Li.filter(t=>t.o.visible).length;g.mini8.aide(30);S(2);const a=v();g.mini8.finEtape();S(5);return[a,v(),g.mini8.on,g.ST[g.si].t,g.ech.on()]});await ec('ru2');process.exit();
