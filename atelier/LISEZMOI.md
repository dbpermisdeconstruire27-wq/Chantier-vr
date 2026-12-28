# Reprendre le jeu dans une nouvelle conversation
Jeu VR de construction pour Meta Quest 3S. Tout le jeu tient dans `atelier/chantier.html` (source de travail) ; `index.html` à la racine en est la version publiée, avec `pack.bin` (modèles, textures, sons), `sky.jpg` et `three.min.js`.

## Travailler
1. Cloner le dépôt. Modifier `atelier/chantier.html` directement (les anciens scripts de construction ne servent plus).
2. Publier : `essais/pages.sh "message"` transforme la source en `index.html` (three.min.js local, `pack.bin?v=`, en-tête html), pousse sur `main`, attend que la page soit en ligne. Les chemins `/home/claude/jeu` et `/home/claude/chantier-vr` sont ceux de l'ancienne session : à adapter.
3. Vérifier avant de publier : `mk.py corps.js test.js` assemble un essai (Playwright + Chromium). `g2.js` passe toutes les étapes, `g7.js` les passe en simulant le casque, `t52.js` essaie les outils au contact, `t51g.js` la caisse et la ceinture, `cf.js` les échelles, `ch.js` eau et électricité, `ci.js`/`cj.js` la visite du client, `g5.js` fait des photos, `g6.js` les plans.
   Pièges : une manette simulée demande `c.bon=null` puis `updateMatrix()` ; les accesseurs `get` sont figés par `...étape()` ; l'échec « Pompe à chaleur tournevis » vient de l'essai, pas du jeu.

## Repères du code
- Maison centrée en 0. W=7.25, D=4.75 (axes des murs), F=.22 (dalle), garage `GA`, faîtage du garage `GM`.
- `PIECES`, `CL` (cloisons), `OP` (ouvertures), `PASS` (passages), `PIN` (portes intérieures), `PANS` (toit), `ST` (88 étapes), `place()` (étapes à pièces), `ech` (échafaudages intérieur et extérieur, échelles), `vie` (interrupteurs, robinets), `epreuve`, `tension`, `visite`, `homme()` (personnage), `fonte` (regroupe ce qui est fini pour alléger l'affichage), `plan` (table à plans).

## Demandes permanentes
- Réponses en français, courtes, mots simples, sans jargon. Prévenir à chaque mise en ligne. Dire que rien n'est essayé dans un vrai casque.
- Vrais gestes pour chaque tâche, rien à distance ni à travers les murs, pièces une par une, vrais bruits, plan sur la table, méthode et normes françaises, jeu qui prend son temps, ni score ni chronomètre. Aucune vraie marque.
- Mises à jour sur GitHub Pages seulement. Rien sur Netlify sans accord. Ne pas toucher à ses autres sites ni dépôts.
- Maçonnerie : échafaudage à l'intérieur. Extérieur : couverture seulement.

## À faire
1. Collègue de chantier (réutiliser `homme()`), qui passe les pièces et tient l'autre bout.
2. Défauts qui viennent du geste du joueur (serrage, niveau, colle) au lieu du hasard.
3. Journées, pluie, séchage du béton. 4. Choix des tuiles, enduit, carreaux, cuisine, volets battants (question restée sans réponse). 5. Carnet de photos par étape. 6. Terrasse, allée, jardin. 7. Charpente taillée par le joueur, mains plus réalistes.
