const S=process.argv[2]||"Creuser le vide sanitaire";const sA=async(n,e,c,f=70)=>{await p.evaluate(([e,c,f])=>{const g=__g;let E=e,Cc=c;if(!e){E=g.eye().toArray();const b=g.pelleteuse.bout();Cc=b.toArray();if(c){E=[b.x+c[0],b.y+c[1],b.z+c[2]]}}const C=g.cam.clone(false);C.near=.03;C.far=200;C.fov=f;C.updateProjectionMatrix();C.position.set(...E);C.lookAt(...Cc);C.updateMatrixWorld(true);g.R.shadowMap.needsUpdate=true;g.cote.visible=false;g.R.render(g.scene,C)},[e,c,f]);await p.screenshot({path:'n_'+n+'.png'})};
for(let k=1;k<10;k++)try{fs.unlinkSync(D+'n_'+k+'.png')}catch{}
await p.evaluate(S=>{const g=__g;g.jump(g.ST.findIndex(s=>s.t==S));for(let i=0;i<10;i++)g.step(.05);const e=g.pelleteuse;g.setV(e.g.position.x+1.5,e.g.position.z,0,0);g.step(.02);e.monte();
 window.fait=(c,n)=>{for(let i=0;i<n;i++){e.conduit({tour:0,bal:0,fle:0,god:0,av:0,tr:0,...c},.04);g.step(.0001)}};window.etat=()=>JSON.stringify({E:Object.fromEntries(Object.entries(e.E).map(([k,v])=>[k,+(+v).toFixed(2)])),b:e.bout().toArray().map(v=>+v.toFixed(2)),p:g.p})},S);
const w=async(c,n)=>console.log(JSON.stringify(c),await p.evaluate(([c,n])=>{fait(c,n);return etat()},[c,n]));
await p.evaluate(()=>{__g.pelleteuse.E.plein=0});await sA(1,null,[1.3,.5,1.4],55);
await w({bal:1},14);await w({fle:-1},45);await sA(2,null,[1.5,1,1.3],60);
for(let k=0;k<5;k++){await w({bal:-1},10);await w({fle:-1},5)}await sA(3,null,[1.5,1,1.3],60);await sA(4,null,null,70);
await w({god:1},25);await w({fle:1},35);await sA(5,null,[.75,.95,.7],60);await sA(6,null,null,60);
await w({tour:1},40);await w({god:-1},22);await sA(7,null,[1.5,.6,1.2],55);await w({god:-1},14);await sA(8,null,[1.5,.6,1.4],60);await w({god:-1},40);await p.evaluate(()=>{for(let i=0;i<8;i++)__g.step(.04)});await sA(9,[1.5,3,25.5],[-1.8,0,22.6],65);process.exit()
