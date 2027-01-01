/* ================= lot 12 : outils scannés, arêtes douces, netteté qui suit la charge, et la boucle qui anime tout ================= */
/* ---------- 17 : vrais outils scannés (Poly Haven, CC0), posés exactement sur les anciennes prises ---------- */
{const mo=(n,k,f)=>{const a=tool[n];if(!a||!MD[k])return;tool[n]=()=>{const o=a(),g=G();f(g,(...q)=>{const m=md(k,q[0]);m.rotation.set(q[1]||0,q[2]||0,q[3]||0);m.position.set(q[4]||0,q[5]||0,q[6]||0);g.add(m);return m});g.gr=o.gr;if(o.pa7)g.pa7=1;return g}};
 mo('marteau','cross_pein_hammer',(g,p)=>{const w=G(),m=md('cross_pein_hammer',1.08);m.rotation.set(0,0,-Math.PI/2);/* la tête vers le bas, le manche dans l'axe */const u=sous(w);u.rotation.set(-Math.PI/2,0,0);m.rotation.set(0,Math.PI/2,0);u.add(m);w.position.set(0,0,-.075);g.add(w)});
 mo('tournevis','flathead_screwdriver',(g,p)=>p(.95,-Math.PI/2,0,0,0,0,.013));
 mo('balai','plastic_broom',(g,p)=>{const m=md('plastic_broom',1.18);const u=G(m);m.position.y=-.0;u.rotation.set(1.98,0,0);u.position.set(0,0,-1.03);g.add(u)});
 mo('arrosoir','watering_can_metal_01',(g,p)=>p(1.12,0,Math.PI,0,0,-.065,-.222));TIP.arrosoir=[0,.1,-.58]}
/* ---------- 16 : arêtes arrondies sur tous les outils ; les meubles le sont à leur montage ---------- */
{const doux=f=>function(...a){const v=arr12;arr12=1;try{return f.apply(this,a)}finally{arr12=v}};for(const k of Object.keys(tool))if(typeof tool[k]=='function')tool[k]=doux(tool[k]);for(const s of ST)if(/^(Meubler|Décorer|Monter la cuisine|Plan de travail|Cadres|Coin|Dressing|Salle de bain du haut|Placard|Finir l'étage|Meuble)/.test(s.t)){const f=s.init;if(f)s.init=doux(f);const i=s.list;if(typeof i=='function')s.list=doux(i)}}
/* ---------- 45 : la netteté au bord de l'image suit la charge, deux fois par seconde, sans saut ---------- */
const net12=(()=>{let s=0,n=0,l=0,f=1,t=0;return{get f(){return f},pas(){if(!R.xr.isPresenting){l=0;return}const a=performance.now();if(l){const d=a-l;if(d<200){s+=d;n++}}l=a;if(n<36)return;const m=s/n;s=n=0;const but=m>15?1:m<14.1?Math.max(.35,f-.06):f;f+=clamp(but-f,-.06,.25);if(Math.abs(f-t)>.05){t=f;R.xr.setFoveation?.(f)}}}})();
/* ---------- 46 : mémoire : ce qui ne sert plus est rendu au casque en changeant de maison ---------- */
const menage12=()=>{phy12.vide();marque12.vide();tas12.vide?.();U12.env12.value=null;for(const k of['vol12','sol12','det12'])U12[k].value.dispose()};
/* ---------- tout le lot, à chaque image ; une partie qui échoue s'arrête seule, le jeu continue ---------- */
const PAN12={},garde12=(k,f)=>{if(PAN12[k]>2)return;try{f()}catch(e){PAN12[k]=(PAN12[k]||0)+1;console.error('lot12',k,e.stack?.slice(0,400))}};
const avant12=dt=>{garde12('nues',()=>nues12.pas());garde12('lisse',()=>lisse12(dt));garde12('deux',()=>deux12.pas(dt))},
 lot12=dt=>{garde12('libres',()=>libres12.pas());garde12('physique',()=>phy12.pas(dt));garde12('coupe',()=>coupe12.pas(dt));garde12('sol',()=>etat12.pas(dt));garde12('marque',()=>marque12.pas(dt));garde12('beton',()=>beton12(dt));garde12('toile',()=>toiles12.pas(dt))},
 fin12=(dt,v)=>{garde12('cable',()=>cable12.pas(dt));garde12('corps',()=>corps12.pas(dt));garde12('vib',()=>vib12.pas());garde12('son',()=>son12.pas(dt));garde12('net',()=>net12.pas());garde12('halo',()=>halo12.pas(dt));if(!v){garde12('lumiere',()=>lumi12.pas(dt));garde12('reflet',()=>reflet12.pas(dt))}else U12.p12.value.x=U12.p12.value.y=0};
