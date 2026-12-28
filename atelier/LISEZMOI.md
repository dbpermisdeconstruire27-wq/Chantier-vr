# Reprendre le jeu dans une nouvelle conversation
Jeu VR de construction pour Meta Quest 3S. Tout le jeu tient dans `atelier/chantier.html` (source de travail) ; `index.html` à la racine en est la version publiée, avec `pack.bin` (modèles, textures, sons), `sky.jpg` et `three.min.js`.

## Travailler
1. Cloner le dépôt. Modifier `atelier/chantier.html` directement (les anciens scripts de construction ne servent plus).
2. Publier : `essais/pages.sh "message"` transforme la source en `index.html` (three.min.js local, `pack.bin?v=`, en-tête html), pousse sur `main`, attend que la page soit en ligne. Le script lit `/home/claude/chantier-vr` ; les essais demandent `three@0.160.0` installé dans `/tmp/t` (y copier `essais/`).
3. Vérifier avant de publier : `mk.py corps.js test.js` assemble un essai (Playwright + Chromium). `g2.js` passe toutes les étapes, `g7.js` les passe en simulant le casque, `t52.js` essaie les outils au contact, `t51g.js` la caisse et la ceinture, `cf.js` les échelles, `ch.js` eau et électricité, `ci.js`/`cj.js` la visite du client, `g5.js` fait des photos, `g6.js` les plans.
   `joueur-eau.js` joue l'assainissement et l'essai à l'eau avec deux gestes ratés exprès, `joueur-elec.js` l'électricité, l'eau, les branchements et les pannes, `casque-gestes.js` les gestes en casque simulé. `ch.js` date d'avant les défauts du joueur (il attend des fuites au hasard).
   Pièges : dans `ST`, `...objet()` fige aussi les nouveaux accesseurs ; une manette simulée demande `c.bon=null` puis `updateMatrix()` ; les accesseurs `get` sont figés par `...étape()` ; l'échec « Pompe à chaleur tournevis » vient de l'essai, pas du jeu.

## Repères du code
- Maison centrée en 0. W=7.25, D=4.75 (axes des murs), F=.22 (dalle), garage `GA`, faîtage du garage `GM`.
- `PIECES`, `CL` (cloisons), `OP` (ouvertures), `PASS` (passages), `PIN` (portes intérieures), `PANS` (toit), `ST` (93 étapes), `place()` (étapes à pièces), `ech` (échafaudages intérieur et extérieur, échelles), `vie` (interrupteurs, robinets), `epreuve`, `tension`, `visite`, `homme()` (personnage), `fonte` (regroupe ce qui est fini pour alléger l'affichage), `plan` (table à plans).

- Bloc « vrais gestes » juste avant `ST` : `gestes` (suite de petits gestes), `avance` (en casque, le mouvement de la main fait avancer), `defauts` (ce que le joueur a mal fait, gardé en mémoire), `pvc` (tube : à blanc, trait, coupe, bavures, colle, emboîter, pente), `essaiEvac`, `apresEau`, `apresElec`, `prisesE`/`brancher`, `poids`, `propre` (chutes, poussière, balai), `aspire`/`cuveA` (aspirateur : avant le TMS, avant le carrelage, avant le parquet ; essai `aspirateur.js`), `jour` (heure, pluie, séchage, panneau), `brume`.
- Plus aucun défaut au hasard : fuites et pannes viennent seulement de `defauts`.

## Demandes permanentes
- Pas de collègue de chantier : le joueur n'en veut pas (28 décembre 2026).
- Réponses en français, courtes, mots simples, sans jargon. Prévenir à chaque mise en ligne. Dire que rien n'est essayé dans un vrai casque.
- Vrais gestes pour chaque tâche, rien à distance ni à travers les murs, pièces une par une, vrais bruits, plan sur la table, méthode et normes françaises, jeu qui prend son temps, ni score ni chronomètre. Aucune vraie marque.
- Mises à jour sur GitHub Pages seulement. Rien sur Netlify sans accord. Ne pas toucher à ses autres sites ni dépôts.
- Maçonnerie : échafaudage à l'intérieur. Extérieur : couverture seulement.

## À faire
1. Choix des tuiles, enduit, carreaux, cuisine, volets battants (question restée sans réponse). 2. Carnet de photos par étape. 3. Terrasse, allée, jardin. 4. Charpente taillée par le joueur, mains plus réalistes. 5. Défauts du joueur dans les autres métiers (niveau des murs, vis).
