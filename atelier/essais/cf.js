await p.evaluate(()=>{const g=__g;g.R.xr.isPresenting=true;const D=g.cs[1],G=g.cs[0];for(const[c,h]of[[G,'left'],[D,'right']])c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};g.setHand(D);window.D=D;window.G=G;
window.met=(c,q)=>{c.bon=null;c.position.copy(g.rig.worldToLocal(q.clone()));c.updateMatrix();c.updateMatrixWorld(true)};window.pas=n=>{for(let i=0;i<n;i++)g.step(.02)};window.ev=(c,t)=>c.dispatchEvent({type:t});});
const T9=["Monter l'échafaudage","Murs jusqu'aux linteaux",'Monter les pignons','Dresser la charpente','Contreventer la charpente','Échafaudage de toiture','Volige','Couvrir le toit'];
for(const st of T9)for(let k=0;k<3;k++){const r=await p.evaluate(([st,k])=>{const g=__g,E=g.ech,s=g.ST.find(s=>s.t==st);g.jump(g.ST.indexOf(s));if(s.L&&/chafaudage/.test(st))s.L.forEach(t=>{t.p=t.ph.length;t.o.visible=true;t.on?.()});const LL=E.EL[E.int?'i':'e'],l=LL[k];if(!l)return'';const o=[],f=x=>+x.toFixed(2);const raz=(u,y)=>{E.haut=false;E.an=E.main=E.sus=null;g.setV(l.x,l.b-l.s*u,l.s>0?Math.PI:0,0);g.cam.position.set(0,1.68,0);pas(80)};
 raz(.8);const y0=f(g.solY);
 // viser et appuyer
 met(D,g.v(l.x+.2,g.solY+1.2,l.b-l.s*.6));const cible=g.v(l.x,l.y+1.6,l.b+(l.t-l.b)*.5);D.lookAt(cible.clone().multiplyScalar(-1).add(D.getWorldPosition(g.v(0,0,0)).multiplyScalar(2)));D.bon=null;D.updateMatrix();D.updateMatrixWorld(true);pas(25);ev(D,'selectstart');pas(3);ev(D,'selectend');const an=!!E.an;pas(130);o.push('sol '+y0+' gâchette '+an+' haut '+E.haut+' y '+f(g.solY)+' z '+f(g.eye().z));
 // descendre
 if(E.haut){met(D,g.v(l.x+.2,g.solY+1.3,g.eye().z));const c2=g.v(l.x,g.solY+.5,l.b+(l.t-l.b)*(g.solY+.5-l.y)/3.15);D.lookAt(c2.multiplyScalar(-1).add(D.getWorldPosition(g.v(0,0,0)).multiplyScalar(2)));D.bon=null;D.updateMatrix();D.updateMatrixWorld(true);pas(25);ev(D,'selectstart');pas(3);ev(D,'selectend');pas(140);o.push('descente haut '+E.haut+' y '+f(g.solY))}
 // au manche
 raz(.9);for(let i=0;i<90&&!E.an;i++){G.src.gamepad.axes=[0,0,0,-1];pas(1)}G.src.gamepad.axes=[0,0,0,0];const m=!!E.an;pas(130);o.push('manche '+m+' haut '+E.haut);
 // barreaux, en lâchant entre deux
 raz(.45);let n=0,ch=0;for(let i=0;i<12&&!E.haut;i++){const c=i%2?G:D,e=g.eye(),y=Math.min(l.y+3.1,e.y-.15);met(c,g.v(l.x,y,l.b+(l.t-l.b)*(y-l.y)/3.15));ev(c,'squeezestart');const y1=c.position.y,a=g.solY;for(let j=0;j<20;j++){c.position.y=y1-.45*j/20;c.updateMatrixWorld(true);pas(1)}ev(c,'squeezeend');pas(15);if(g.solY<a-.02)ch++;n++}o.push('barreaux '+n+' chutes '+ch+' haut '+E.haut+' y '+f(g.solY));return o.join(' | ')},[st,k]);if(r)console.log(st,k,r)}
process.exit()
