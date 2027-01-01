// maison finie : quels objets ne se voient JAMAIS, de nulle part ? MA=maison ET=étape
const r=await p.evaluate(ET=>{const g=__g,T=THREE,V=g.v;const k=ET?g.ST.findIndex(s=>s.t==ET):g.ST.length-1;g.jump(k);g.R.xr.isPresenting=false;for(let i=0;i<60;i++)g.step(.03);for(const q of[...g.fonte.GR])0;
 // défondre
 for(const q of[...g.fonte.GR]){for(const l of q.L){l.o.layers.set(0);l.o.fondu=0}g.fonte.Z.remove(q.me)}g.fonte.GR.length=0;
 const par=new Map(),tri=o=>{const e=o.geometry;return Math.min(e.index?e.index.count:e.attributes.position.count,e.drawRange.count)/3*(o.isInstancedMesh?o.count:1)};
 const nom=m=>{for(const s of g.ST)if(s.L)for(const t of s.L)if(t.o){let u=m;while(u&&u!=t.o)u=u.parent;if(u)return s.t}return null};
 const own=new Map();for(const s of g.ST)if(s.L)for(const t of s.L)if(t.o&&!own.has(t.o))own.set(t.o,s.t);
 const L=[];const vis=o=>{while(o){if(!o.visible)return 0;o=o.parent}return 1};g.cam.visible=false;g.brins&&0;g.scene.updateMatrixWorld(true);
 const box=new T.Box3(V(-16,-3,-8),V(13,9,8));
 g.scene.traverse(o=>{if(!o.isMesh||!vis(o)||!(o.layers.mask&1))return;const m=Array.isArray(o.material)?o.material[0]:o.material;let t=m.transparent;let u=o,n=null,path=[];while(u&&u!=g.scene){if(own.has(u)){n=own.get(u);break}path.push((u.name||u.type[0])+(u.parent?u.parent.children.indexOf(u):''));u=u.parent}n??='? '+path.reverse().slice(0,2).join('/');L.push({o,n,t,tri:tri(o),s:0,m:o.material})});
 const mats=L.map((q,i)=>{const c=i+1;const b=new T.MeshBasicMaterial({side:2,toneMapped:false,fog:false});b.color.setRGB((c&255)/255,(c>>8&255)/255,(c>>16)/255,T.LinearSRGBColorSpace);return b});
 const hid=L.filter(q=>q.t);hid.forEach(q=>q.o.visible=false);L.forEach((q,i)=>{if(!q.t)q.o.material=mats[i]});const bg=g.scene.background;g.scene.background=null;
 const N=384,rt=new T.WebGLRenderTarget(N,N,{depthBuffer:true}),C=new T.PerspectiveCamera(92,1,.05,200),px=new Uint8Array(N*N*4);const tm=g.R.toneMapping;g.R.toneMapping=0;g.R.shadowMap.needsUpdate=false;
 const dirs=[[0,0,-1],[0,0,1],[1,0,0],[-1,0,0],[0,1,.001],[0,-1,.001]];let np=0,rej=0;
 const ms=L.filter(q=>!q.t&&!q.o.isInstancedMesh).map(q=>q.o);const rc=new T.Raycaster();rc.far=.16;
 const P=[];for(let x=-10.5;x<=8.5;x+=.95)for(let z=-5;z<=5;z+=.9){for(const y of[g.F+1.55,g.CH+1.7])P.push([x,y,z])}
 for(let a=0;a<14;a++){const b=a/14*6.283;P.push([-1+Math.cos(b)*13,1.65,Math.sin(b)*10]);P.push([-1+Math.cos(b)*17,5,Math.sin(b)*13])}
 const buf=document.createElement('p');
 for(const[x,y,z]of P){const q=V(x,y,z);let bad=0;for(const d of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]]){rc.set(q,V(...d));if(rc.intersectObjects(ms,false).length){bad=1;break}}if(bad){rej++;continue}np++;C.position.copy(q);for(const d of dirs){C.up.set(0,1,0);C.lookAt(x+d[0],y+d[1],z+d[2]);C.updateMatrixWorld(true);g.R.setRenderTarget(rt);g.R.setClearColor(0,0);g.R.clear();g.R.render(g.scene,C);g.R.readRenderTargetPixels(rt,0,0,N,N,px);for(let i=0;i<px.length;i+=4){const c=px[i]|px[i+1]<<8|px[i+2]<<16;if(c&&c<=L.length)L[c-1].s++}}}
 const A={};for(const q of L){const e=A[q.n]??={n:0,tri:0,nv:0,tv:0};e.n++;e.tri+=q.tri;if(!q.t&&q.s<4){e.nv++;e.tv+=q.tri}}
 return np+' points, '+rej+' rejetés\n'+Object.entries(A).sort((a,b)=>b[1].tri-a[1].tri).slice(0,55).map(([k,e])=>k.padEnd(40)+' '+(e.tri/1000).toFixed(0)+'k/'+e.n+'  jamais vu '+(e.tv/1000).toFixed(0)+'k/'+e.nv).join('\n')},process.env.ET||'');console.log(process.env.MA,r);process.exit()
