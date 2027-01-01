/* ---------- une seule ville : Saint-Mortier. Chaque chantier y a sa place (coordonnées de ville, [x, z] du centre de la maison) ; tout est dessiné autour du chantier ouvert ---------- */
const JEU='Clé en Main',VILLE='Saint-Mortier',PL8={famille:[0,130],normande:[-300,0],longere:[300,0],provence:[-300,390],chalet:[0,520],archi:[300,520],terrain1:[-150,650],ruine1:[150,390],terrain2:[150,650],ruine2:[-150,130],terrain3:[300,260]},/* dépôt, rues, avenues */DP8=[0,260],RU8=[[0,'Rue des Bâtisseurs'],[130,'Rue du Cordeau'],[260,'Grande Rue'],[390,'Rue des Tuiliers'],[520,'Rue du Verger'],[650,'Chemin des Champs']],AV9=[[-375,'Avenue du Moulin'],[-225,'Avenue de la Gare'],[-75,'Avenue du Dépôt'],[75,'Avenue de la Mairie'],[225,'Avenue des Écoles'],[375,'Avenue du Stade']],XM8=450,OV=PL8[MAISON]||[0,0];
/* terre plate et même herbe partout ; on garde les arbres de chaque maison tout près de son terrain */
if(LX){const a8=LX.arb;LX.H=()=>0;LX.hh=()=>0;LX.eau=null;LX.falaise=0;LX.virage=0;LX.deco=null;LX.herbe=[1,1,1];LX.ciel='ciel-campagne.jpg';LX.basA=-9;LX.arb=()=>a8().filter(([x,z,s,k])=>x>-25&&x<19&&z>-31&&z<26.5&&!(x>-20.6&&x<15.2&&z>-23.4)).slice(0,90)}
/* avancement de chaque chantier, lu et écrit sans préfixe de maison */
const VS8={lis(k,d){try{return{...d,...JSON.parse(localStorage.getItem(k)||'{}')}}catch{return{...d}}},met(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const AV8=VS8.lis('chantier-avance',{}),pct8=m=>{const q=AV8[m];return q?Math.min(100,Math.round(q.i/Math.max(1,q.n-1)*100)):0};
/* l'heure du jeu : 24 heures passent en 4 heures de vraie vie ; on commence à 9 h */
const HJ={j:1,h:9,...VS8.lis('chantier-heure',{}),vit:24/(4*3600)};
/* le soleil se lève à 7 h et se couche vers 18 h 20 : est = +x, sud = +z */
const astre=h=>{const k=(h-7)/11.35,e=k>0&&k<1?Math.sin(Math.PI*k)*50:k<=0?Math.max(-30,k*130):Math.max(-30,(1-k)*130);return{e,a:(12.65-h)*15}};
const dirA=(e,a)=>{const E=e*Math.PI/180,A=a*Math.PI/180;return[Math.cos(E)*Math.sin(A),Math.sin(E),Math.cos(E)*Math.cos(A)]};
