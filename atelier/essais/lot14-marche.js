p.setDefaultTimeout(280000);
console.log(JSON.stringify(await p.evaluate(()=>{const g=__g;window.S=(n,d=.014)=>{for(let i=0;i<n;i++)g.step(d)};g.HJ.h=12;g.ville.pose?.(-1,24,0);
const met=(c,x,y,z)=>{c.bon=null;c.visible=true;c.position.set(x,y,z);c.rotation.set(0,0,0);c.updateMatrix();c.updateMatrixWorld(true)};const out=[];
const ET=(process=>process)(['Monter les murs','Rails et montants','Semer le gazon']);
const D=g.cs[1],G=g.cs[0];
for(const t of ET){g.R.xr.isPresenting=false;g.jump(g.ST.findIndex(s=>s.t==t));S(10);g.R.xr.isPresenting=true;for(const[c,h]of[[G,'left'],[D,'right']])if(!c.src)c.dispatchEvent({type:'connected',data:{handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false,value:0})),hapticActuators:[{pulse(){}}]}}});g.cam.position.set(0,1.62,0);g.garde7.oublie();
for(const co of[1,0])for(const[nm,x,z]of[['dehors',-3,15],['dedans',-3,2]])for(const[ax,ay]of[[0,-1],[0,1],[1,0],[-1,0]]){g.REG10.co=co;g.garde7.oublie();g.setV(x,z,0,0);for(let i=0;i<150;i++){met(D,.2,1.2,-.4);met(G,-.2,1.2,-.4);S(1)}const a=g.eye();let pas=0;G.src.gamepad.axes[2]=ax;G.src.gamepad.axes[3]=ay;for(let i=0;i<100;i++){met(D,.2,1.2,-.4);met(G,-.2,1.2,-.4);S(1)}G.src.gamepad.axes[2]=G.src.gamepad.axes[3]=0;const b=g.eye();out.push([t,nm,'corps '+co,[ax,ay].join(),+Math.hypot(a.x-b.x,a.z-b.z).toFixed(2)].join(' '))}}
return [out,g.PAN12]}),null,1));process.exit()
