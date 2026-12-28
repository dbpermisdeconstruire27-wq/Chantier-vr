// à chaque étape : entrer en VR comme le joueur (étape chargée à l'écran avant), mains vides ? puis chaque outil se lâche-t-il ?
const r=await p.evaluate(()=>{const g=__g,o=[];const D=g.cs[1],G=g.cs[0];const ev=(c,t)=>c.dispatchEvent({type:t});const pas=n=>{for(let i=0;i<n;i++)g.step(.02)};
const on=()=>{g.R.xr.isPresenting=true;for(const[c,h]of[[G,'left'],[D,'right']])c.src={handedness:h,gamepad:{axes:[0,0,0,0],buttons:[...Array(6)].map(()=>({pressed:false})),hapticActuators:[]}};g.setHand(D);g.cam.position.set(0,1.6,0)};
const nb=h=>{let n=0;h?.traverse(q=>{if(q.isMesh)n++});return n};let mauvais=0,colle=0;const T=['ponceuse','perceuse','rouleau','niveau','marteau'];
for(let q=0;q<g.ST.length;q++){g.R.xr.isPresenting=false;for(const c of[G,D])c.src=null;if(q)g.jump(q);pas(3);on();D.position.set(.3,1.3,-.45);G.position.set(-.3,1.3,-.45);D.updateMatrix();G.updateMatrix();pas(6);
 if(!g.outils.main&&nb(g.held)&&!/^(vide|main|mains|pousse)$/.test(g.heldKey)||(g.heldKey==''&&nb(g.held))){mauvais++;o.push('MAIN PLEINE '+q+' '+g.ST[q].t+' ['+g.heldKey+'] '+nb(g.held))}
 for(const k of T){g.outils.prend(k,D);pas(4);for(let e=0;e<2&&g.outils.main;e++){ev(D,'squeezestart');ev(D,'squeezeend');pas(3)}if(g.outils.main){colle++;o.push('COLLE '+q+' '+g.ST[q].t+' '+k+' ['+g.heldKey+']');g.setHand(D);if(g.livraison.main.length)g.livraison.lache();g.outils.range()}while(g.livraison.main.length)g.livraison.lache();if(g.mobiles.main)g.mobiles.pose()}}
o.push('mains pleines '+mauvais+' · outils collés '+colle);return o.join('\n')});console.log(r);process.exit()
