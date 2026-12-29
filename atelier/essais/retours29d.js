await E('suivi : distance mini au centre',()=>{const g=__g,out=[];for(const nm of ['Électricité',"Raccorder l'eau",'Eau','Gaines de VMC']){}
for(let i=0;i<g.ST.length;i++){const s=g.ST[i];if(!s.go&&!(s.o&&s.o.T))continue;g.go(s.t);const S=g.ST[g.si];(S.go||[]).forEach(t=>{let m=9;for(let k=0;k<t.W.length-1;k++)for(let u=0;u<=40;u++){const q=t.W[k].clone().lerp(t.W[k+1],u/40);if(q.y>.3)m=Math.min(m,Math.hypot(q.x+1.5,q.z-1.2))}if(m<.95)out.push(s.t+' / '+t.n+' '+m.toFixed(3)+' ['+t.W.map(p=>[p.x,p.y,p.z].map(v=>v.toFixed(2))).join(' | ')+']')})}
return out.join('\n')});
await E('géométrie fine dans le trou',()=>{const g=__g;const res=[];for(const nm of ['Isoler les murs',"Escalier de l'étage",'Meubler et décorer']){g.go(nm);const a=new THREE.Vector3(),b=new THREE.Vector3(),q=new THREE.Vector3(),M={};g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(!o.isMesh)return;let v=1;for(let p=o;p;p=p.parent)if(!p.visible)v=0;if(!v)return;const p=o.geometry.attributes.position;if(!p)return;const I=o.geometry.index,n=I?I.count:p.count,N=o.isInstancedMesh?o.count:1,W=new THREE.Matrix4();let h=0,y0=9,y1=0;for(let e=0;e<N;e++){W.copy(o.matrixWorld);if(o.isInstancedMesh){const im=new THREE.Matrix4();o.getMatrixAt(e,im);W.multiply(im)}for(let i=0;i<n;i+=3){const id=j=>I?I.getX(i+j%3):i+j%3;for(let j=0;j<3;j++){a.fromBufferAttribute(p,id(j)).applyMatrix4(W);b.fromBufferAttribute(p,id(j+1)).applyMatrix4(W);for(let w=0;w<=8;w++){q.lerpVectors(a,b,w/8);if(q.y>2.3&&q.y<3.3&&Math.hypot(q.x+1.5,q.z-1.2)<.735){h++;y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)}}}}}if(h){const m=o.material,k=(m.color?.getHexString()||m.type)+' trou:'+!!(m.defines&&m.defines.FX_TROU)+' ghost:'+(m.opacity<1);(M[k]??=[0,9,0]);M[k][0]+=h;M[k][1]=Math.min(M[k][1],y0);M[k][2]=Math.max(M[k][2],y1)}});res.push('== '+nm+'\n'+Object.entries(M).map(([k,v])=>k+' '+v.map(x=>+x.toFixed(2))).join('\n'))}return res.join('\n')});
await p.evaluate(()=>{window.pas=(n,d=.03)=>{for(let i=0;i<n;i++)__g.step(d)}});
HEAD
await E('scie casque',()=>{const g=__g,o=[];xoff();g.go('Poser le TMS');g.livre();const s=g.ST[g.si];for(let k=0;k<40&&s.act()[0].lv==0;k++)s.rang();pas(20);
const t=s.act().filter(t=>t.o.position.x<0&&t.c.x<-.8)[4];s.put(t);t.p=1;g.scene.remove(t.g);for(const t of s.L)g.livraison.retire(t);const x=s.pts(t)[0],[a,b]=x.lig();const X=a.x;
g.setV(X-.45,a.z-.35,Math.PI-.4,-.6);xon();g.outils.prend('scie',D);g.setHand(D);const T=g.v(...g.TIP.scie);window.pl=k=>{const q=a.clone().lerp(b,k);met(D,[q.x-T.x,q.y-T.y,q.z-T.z],[0,0,-1])};window.X9=x;window.T9=t;
pl(0);pas(4);o.push(g.cote.q,g.heldKey);g.act();for(let i=0;i<=60;i++){pl(i/120);pas(1);if(i%20==0)o.push(x.q.toFixed(2)+' '+g.cote.q)}return o.join(' | ')});
await S('ts1',[-2.6,1.5,-2.2],[-1.1,.35,-.4],65);
await E('fin',()=>{const g=__g;for(let i=60;i<=125;i++){pl(i/120);pas(1)}g.rel();pas(30);return X9.q+' phase '+T9.p+' enfants '+T9.o.children.length+' '+T9.o.position.toArray()});
await S('ts2',[-2.6,1.5,-2.2],[-1.1,.35,-.4],65);
await E('fini',()=>{xoff();const g=__g,s=g.ST[g.si];for(let n=0;s.prog()<1&&n<100;n++)s.rang();pas(3);return g.ST[g.si].t});
await E('élec',()=>{const g=__g;g.go("Escalier de l'étage");for(let n=0;n<100&&g.ST[g.si].prog()<1;n++)g.ST[g.si].rang();g.go("Plancher de l'étage");return g.ST[g.si].t});
await S('tr1',[-2.1,.6,2.9],[-1.5,3.0,1.0],75);
await E('avant plafond',()=>{const g=__g;g.go('Isoler les murs');return g.ST[g.si].t});
await S('tr2',[-3.1,1.2,3.0],[-1.2,3.0,1.0],80);await S('tr3',[-5,1.6,-1.5],[-1,2.8,1.2],70);
