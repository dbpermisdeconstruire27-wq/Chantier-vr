# Reprendre le jeu dans une nouvelle conversation
Jeu VR de construction pour Meta Quest 3S. Tout le jeu tient dans `atelier/chantier.html` (source de travail) ; `index.html` à la racine en est la version publiée, avec `pack.bin` (modèles, textures, sons), `pack2.bin` (matières et arbres du 28 décembre), `sky.jpg` et `three.min.js`.

## Travailler
1. Cloner le dépôt. Modifier `atelier/chantier.html` directement (les anciens scripts de construction ne servent plus).
2. Publier : `essais/pages.sh "message"` transforme la source en `index.html` (three.min.js local, `pack.bin?v=`, en-tête html), pousse sur `main`, attend que la page soit en ligne. Le script lit `/home/claude/chantier-vr` ; les essais demandent `three@0.160.0` installé dans `/tmp/t` (y copier `essais/`).
3. Vérifier avant de publier : `mk.py corps.js test.js` assemble un essai (Playwright + Chromium). `g2.js` passe toutes les étapes, `g7.js` les passe en simulant le casque, `t52.js` essaie les outils au contact, `t51g.js` la caisse et la ceinture, `cf.js` les échelles, `ch.js` eau et électricité, `ci.js`/`cj.js` la visite du client, `g5.js` fait des photos, `g6.js` les plans.
   `joueur-eau.js` joue l'assainissement et l'essai à l'eau avec deux gestes ratés exprès, `joueur-elec.js` l'électricité, l'eau, les branchements et les pannes, `casque-gestes.js` les gestes en casque simulé. `ch.js` date d'avant les défauts du joueur (il attend des fuites au hasard).
   Pièges : dans `ST`, `...objet()` fige aussi les nouveaux accesseurs ; une manette simulée demande `c.bon=null` puis `updateMatrix()` ; les accesseurs `get` sont figés par `...étape()` ; l'échec « Pompe à chaleur tournevis » vient de l'essai, pas du jeu.

## Repères du code
- Maison centrée en 0. W=7.25, D=4.75 (axes des murs), F=.22 (dalle), garage `GA`, faîtage du garage `GM`.
- `PIECES`, `CL` (cloisons), `OP` (ouvertures), `PASS` (passages), `PIN` (portes intérieures), `PANS` (toit), `ST` (143 étapes), `place()` (étapes à pièces), `ech` (échafaudages intérieur et extérieur, échelles), `vie` (interrupteurs, robinets), `epreuve`, `tension`, `visite`, `homme()` (personnage), `fonte` (regroupe ce qui est fini pour alléger l'affichage), `plan` (table à plans).

- Bloc « vrais gestes » juste avant `ST` : `gestes` (suite de petits gestes), `avance` (en casque, le mouvement de la main fait avancer), `defauts` (ce que le joueur a mal fait, gardé en mémoire), `pvc` (tube : à blanc, trait, coupe, bavures, colle, emboîter, pente), `essaiEvac`, `apresEau`, `apresElec`, `prisesE`/`brancher`, `poids`, `propre` (chutes, poussière, balai), `aspire`/`cuveA` (aspirateur : avant le TMS, avant le carrelage, avant le parquet ; essai `aspirateur.js`), `jour` (heure, pluie, séchage, panneau), `brume`.
- Bloc suivant : `metre` (graduation à lire, sans chiffre donné), `poste` (tréteaux de coupe), `surMesure` (pièce à mesurer et couper), `batt` (visseuse et perceuse, chargeur), `rallonge` (aspirateur, scie radiale), `gachee` (colle, joint : durcit avec le temps), `joints`, `proteger`/`deproteger`, `choix` (panneau de matériaux, gardé en mémoire), `affleure` (carreau ou dalle qui dépasse), `terrasse`, `allee`, `cloture`, `planter`, `semer`, `herbeU` (herbe qui pousse).
- Bloc « pose des matériaux » : `tournee` (suite d'endroits, le plus proche d'abord), `coupeNet` (plaque ou carreau : mesurer, tracer, casser ; `force` = à doser), `trousP`, `vibrer`/`nids`, `controleToit` (`MALT` = tuiles mal accrochées), `thermo`/`thermique`, `mouiller`/`fissures`, `usure` (lame, disque, molette, rouleau et bac), `mainArt` (doigts), `sonMat`/`sonPas`/`salle` (sons et écho), `meteo` (vent, froid), `reagit` (seau renversé), `souple` (plaque qui plie), `mortN` (eau du mortier). Dans `murs` : angles d'abord, cordeau, joints à racler. Essais : `joueur-pose1/2/3.js`, `casque-pose.js`.
- La visite du client ne relève que les défauts du joueur (`defauts.cat('visite')`) et les manques de peinture. Essais : `joueur-finitions.js`, `joueur-dehors.js`, `casque-metre.js`.
- Plus aucun défaut au hasard : fuites et pannes viennent seulement de `defauts`.

## Demandes permanentes
- Pas d'équipements de sécurité à mettre (casque, lunettes, masque) : refusé le 28 décembre 2026.
- Pas de budget ni de commandes payantes, pas de contrôles officiels (étanchéité, Consuel), pas de retour un an après : refusé le 28 décembre 2026.
- Pas de collègue de chantier : le joueur n'en veut pas (28 décembre 2026).
- Réponses en français, courtes, mots simples, sans jargon. Prévenir à chaque mise en ligne. Dire que rien n'est essayé dans un vrai casque.
- Vrais gestes pour chaque tâche, rien à distance ni à travers les murs, pièces une par une, vrais bruits, plan sur la table, méthode et normes françaises, jeu qui prend son temps, ni score ni chronomètre. Aucune vraie marque.
- Mises à jour sur GitHub Pages seulement. Rien sur Netlify sans accord. Ne pas toucher à ses autres sites ni dépôts.
- Maçonnerie : échafaudage à l'intérieur. Extérieur : couverture seulement.

## À faire
1. Carnet de photos par étape. 2. Charpente taillée par le joueur. 3. Enlever les tas de sable et de gravier à la fin. 4. Essai dans un vrai casque : fluidité dehors, à la fin.

## Isolation, salle de bain, finitions, façade, chauffage (28 décembre 2026)
- Quinze étapes : `tracer`, `rubanKraft`, `membraneP`, `laineC`, `baguettes`, `treillisF`, `volets`, `ballon`, `etanche`, `faience`, `douche`, `barres`, `plinthes`, `trappe`, `chauffe`.
- Kraft : `kraftL(q)` ; un lé sur deux arrive à l'envers (`q.env`), G ou poignée le retourne ; l'étape du ruban rattrape les oublis, la caméra thermique montre les joints mal collés (`defauts` catégorie `kraft`).
- Ballon : raccords mal serrés gardés en catégorie `ballon`, ils gouttent à l'étape du chauffage. Douche : joints ratés = `visite` / `humide`, vus par le client.
- `ouvrants` : volets et trappe à ouvrir et fermer ; leurs objets sont exclus de `fonte` (sinon l'image reste figée).
- `jump` ne va que vers l'avant : dans un essai, prendre les étapes dans l'ordre. Essais : `joueur-lot5.js`, `casque-lot5.js` (vis à 0.92 : main immobile de l'essai, pas un défaut).

## Extérieur, garage, poêle et équipements (28 décembre 2026)
- 21 étapes : terre de la maison, ragréage, poêle à bois, placard de l'entrée, sèche-serviettes, crédence, hotte, dégraisser puis peindre le garage, moteur de la porte de garage, prise pour la voiture, pergola, muret et boîte aux lettres, portillon, portail électrique, interphone, lampes dehors, robinet de jardin, eau de pluie, caniveau, abri de jardin. Panneaux solaires refusés par le joueur.
- `bandeP` : creuser, couler ou reboucher par bandes ; `TRANCH` : ce qui disparaît quand le gazon est semé.
- `bouton(nom, point, pret, f)` : chose à actionner (sonnette, portail, garage, robinets, poêle). `ouvrants` accepte `vit` (vitesse), `garde` (arrêt), `os` (objets liés).
- `portE` : vantaux, vérins, feu, cellules (le portail se rouvre si on est dans le passage). `garage6` : moteur du garage. `LEX` : lampes à détecteur, sans vraie lumière ajoutée (halo peint).
- `ZON` : zones de sol hors `PIECES` (garage), pour `aspire`. `colleK` : seau de colle de la cuisine.
- Pendant la crédence, le robinet de l'évier ne répond pas, sinon il prend le clic à la place du carreau.
- Essais : `joueur-lot6.js`, `casque-lot6.js`.

## Images plus réalistes (28 décembre 2026)
- `pack2.bin` : crépi, bitume, gravier, ardoise, haie, feuilles, écorce, deux arbres (Poly Haven, CC0). Refait par `matieres/` : `get.py` (téléchargement), `tree.py` puis `tree2.py` (feuillage peint à partir d'un arbre scanné), `simp.mjs` (troncs allégés), `pack2.py` (assemblage). `raw()` cherche d'abord dans `pack2.bin`.
- Couleurs : `CustomToneMapping` (type appareil photo), `EXP` = exposition. Reflets : le ciel mesuré est affiné avec la photo (1024 px).
- Intérieur : `piece()` dans le shader calcule ce qu'un objet lisse reflète (murs, plafond, fenêtres). Si une fenêtre change dans `OP`, changer aussi `piece()` et `jour()`.
- `fx(matière,'FAC'|'MAC'|'TUI'|'BIT'|'VITRE')` : salissures de façade, nuances, tuiles, bitume, vitres. `clone()` garde ces effets.
- Sol : flaques (`flq`), plus grandes quand `mouU` monte (pluie). `sonde.sh.coefficients[1].x` = pluie, rend les reflets gris.
- `brins` : herbe en relief autour du joueur, carte `ici(x,z)` = où elle pousse ; au casque 5600 brins, baisse seule si l'image ralentit (`chantier-brins`). `oiseaux`.
- Coût mesuré par `perf.js` (sans carte graphique) : environ 10 % de plus par image qu'avant. `soir.js` : photo de la pluie. Jamais mesuré dans un vrai casque.
