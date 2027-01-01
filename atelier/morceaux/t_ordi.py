# remplacements des pages de l'ordinateur
def go(r,F):
    r("const AN={...Object.fromEntries","const LY=k=>caisse.B.loyers?.[k]||0,AN={...Object.fromEntries")
    r("if(k!=MAISON)commence(k)","if(k!=MAISON)commence(k)",1)
    r("[['annonces','Annonces'],['biens','Mes biens'],['comptes','Comptes']].forEach(([k,n],i)=>bt(n,380+i*172,58,160,50,()=>va(k),pg==k||pg=='plan'&&k=='biens'||pg=='fiche'&&k=='annonces'?'#e0691f':'#2f5268','#fff',22));",
      "[['annonces','Annonces'],['biens','Mes biens'],['travaux','Travaux'],['magasin','Magasin'],['depot','Dépôt'],['equipe','Équipe'],['comptes','Banque']].forEach(([k,n],i)=>bt(n,322+i*108,58,102,50,()=>va(k),pg==k||pg=='plan'&&k=='biens'||pg=='fiche'&&k=='annonces'?'#e0691f':'#2f5268','#fff',18));")
    r("txt('Saint-Mortier Immo',26,95,32,'#fff','left',800);","txt('Clé en Main',26,95,32,'#fff','left',800);")
    r("www.terrains-saint-mortier.fr/","www.cle-en-main-construction.fr/")
    r("if(/ruine/.test(k)){const c=k=='ruine1'","if(/^app/.test(k)){x.fillStyle='#b9a58c';x.fillRect(a+w*.18,b+h*.08,w*.64,h*.92);x.fillStyle='#8f7c64';for(let j=0;j<5;j++)x.fillRect(a+w*.18,b+h*(.1+j*.18),w*.64,3);for(let j=0;j<5;j++)for(let i=0;i<5;i++){x.fillStyle=j==2-(+k.slice(3)-1)%2&&i>0&&i<4?'#ffcf7a':'#2b333b';x.fillRect(a+w*(.225+i*.12),b+h*(.14+j*.18),w*.06,h*.1)}}else if(/ruine/.test(k)){const c=k=='ruine1'")
    # page d'annonces : campagne / grande ville
    import re
    s=r.get();a=s.index(" const PG={annonces(){");b=s.index("  fiche(){const k=sel");r.set(s[:a]+F('p_annonces.js')+"\n"+s[b:])
    s=r.get();a=s.index("  biens(){txt('Mes biens'");b=s.index(" const C2=$('#pc8 canvas')");r.set(s[:a]+F('p_biens.js')+"\n"+s[b:])
    r("txt(q[1]+', '+VILLE,700,270,23,'#55616c');let y=mots(q[3],700,320,23,'#1b2430',540);y=mots(/ruine/.test(k)?","txt(/^app/.test(k)?q[1]:q[1]+', '+VILLE,700,270,23,'#55616c');let y=mots(q[3],700,320,23,'#1b2430',540);y=mots(/^app/.test(k)?'Vieille cuisine, cloison à abattre, murs et sol à refaire. On y va par la route nationale ou en train.':/ruine/.test(k)?")
    r("ms='Acheté ! '+(/ruine/.test(k)?","ms='Acheté ! '+(/^app/.test(k)?\"Touche « GPS » pour y aller et commence les travaux.\":/ruine/.test(k)?")
    r("const{pr,...q}=ed;PERSO8[k]=q;commence(k)}","const{pr,...q}=ed;PERSO8[k]=q;VS8.met('chantier-plans',PERSO8);if(eco8.permis(k)<2){va('biens');ms=eco8.permis(k)?'Plan gardé. La mairie étudie ton permis.':'Plan gardé. Dépose maintenant le permis à la mairie.';if(!eco8.permis(k))gps8.va('Mairie',[150,345])}else commence(k)}")
    r("'Garder ce plan et commencer'","eco8.permis(k)<2?'Garder ce plan':'Garder ce plan et commencer'")
    r("const commence=k=>{if(!PERSO8[k])return;","const commence=k=>{if(!PERSO8[k])return;if(!(AV8[k]?.i>0)&&eco8.permis(k)<2)return;")
