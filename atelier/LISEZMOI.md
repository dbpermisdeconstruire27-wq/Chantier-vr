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
- `PIECES`, `CL` (cloisons), `OP` (ouvertures), `PASS` (passages), `PIN` (portes intérieures), `PANS` (toit), `ST` (170 étapes), `place()` (étapes à pièces), `ech` (échafaudages intérieur et extérieur, échelles), `vie` (interrupteurs, robinets), `epreuve`, `tension`, `visite`, `homme()` (personnage), `fonte` (regroupe ce qui est fini pour alléger l'affichage), `plan` (table à plans).

- Bloc « vrais gestes » juste avant `ST` : `gestes` (suite de petits gestes), `avance` (en casque, le mouvement de la main fait avancer), `defauts` (ce que le joueur a mal fait, gardé en mémoire), `pvc` (tube : à blanc, trait, coupe, bavures, colle, emboîter, pente), `essaiEvac`, `apresEau`, `apresElec`, `prisesE`/`brancher`, `poids`, `propre` (chutes, poussière, balai), `aspire`/`cuveA` (aspirateur : avant le TMS, avant le carrelage, avant le parquet ; essai `aspirateur.js`), `jour` (heure, pluie, séchage, panneau), `brume`.
- Bloc suivant : `metre` (graduation à lire, sans chiffre donné), `poste` (tréteaux de coupe), `surMesure` (pièce à mesurer et couper), `batt` (visseuse et perceuse, chargeur), `rallonge` (aspirateur, scie radiale), `gachee` (colle, joint : durcit avec le temps), `joints`, `proteger`/`deproteger`, `choix` (panneau de matériaux, gardé en mémoire), `affleure` (carreau ou dalle qui dépasse), `terrasse`, `allee`, `cloture`, `planter`, `semer`, `herbeU` (herbe qui pousse).
- Bloc « pose des matériaux » : `tournee` (suite d'endroits, le plus proche d'abord), `coupeNet` (plaque ou carreau : mesurer, tracer, casser ; `force` = à doser), `trousP`, `vibrer`/`nids`, `controleToit` (`MALT` = tuiles mal accrochées), `thermo`/`thermique`, `mouiller`/`fissures`, `usure` (lame, disque, molette, rouleau et bac), `mainArt` (doigts), `sonMat`/`sonPas`/`salle` (sons et écho), `meteo` (vent, froid), `reagit` (seau renversé), `souple` (plaque qui plie), `mortN` (eau du mortier). Dans `murs` : angles d'abord, cordeau, joints à racler. Essais : `joueur-pose1/2/3.js`, `casque-pose.js`.
- La visite du client ne relève que les défauts du joueur (`defauts.cat('visite')`) et les manques de peinture. Essais : `joueur-finitions.js`, `joueur-dehors.js`, `casque-metre.js`.
- Plus aucun défaut au hasard : fuites et pannes viennent seulement de `defauts`.

## Demandes permanentes
- Pas d'équipements de sécurité à mettre (casque, lunettes, masque) : refusé le 28 décembre 2026.
- Pas de contrôles officiels (étanchéité, Consuel), pas de retour un an après : refusé le 28 décembre 2026. La trésorerie et les achats au bureau sont demandés depuis le 1er janvier 2027.
- Pas de collègue de chantier : le joueur n'en veut pas (28 décembre 2026).
- Réponses en français, courtes, mots simples, sans jargon. Prévenir à chaque mise en ligne. Dire que rien n'est essayé dans un vrai casque.
- Vrais gestes pour chaque tâche, rien à distance ni à travers les murs (sauf les outils, qui arrivent par le téléphone : demandé le 28 décembre au soir), pièces une par une, vrais bruits, plan sur la table, méthode et normes françaises, jeu qui prend son temps, ni score ni chronomètre. Aucune vraie marque.
- Mises à jour sur GitHub Pages seulement. Rien sur Netlify sans accord. Ne pas toucher à ses autres sites ni dépôts.
- Maçonnerie : échafaudage à l'intérieur. Extérieur : couverture seulement.

## À faire
1. Essai dans un vrai casque : fluidité dehors, à la fin. 2. Refusé pour l'instant par le joueur (28 décembre 2026) : carnet de photos, vraie nuit et saisons, mode libre.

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

## Grande allée, charpente taillée, étage, piscine, jardin, fin du chantier (28 décembre 2026)
- 25 étapes. Code : bloc « grande allée, charpente taillée, étage… » juste avant `ST`.
- `AL`, `BAL` (bandes), `M.allee` (une matière, image selon le choix « Allée » du panneau), `revet()` change les gestes selon le revêtement.
- `fouille(phase)` : creuser une zone de `JA.Z` (phase 5 = allée, 6 = piscine). `JA.efface(f)` remet la terre. `solPlus(x,z)` : hauteur de l'allée et de la piscine.
- `FT`, `FERM7`, `TG` : ferme du garage taillée sur tréteaux, levée au Manitou, puis `pannes()` (pannes et chevrons).
- `ET` et `etage` : pièce au-dessus du séjour. `etage.st` = 0 en bas, 1 dans l'escalier, 2 en haut. `combles7` = étape avant l'escalier (le joueur est monté d'office), `enHaut` = étape où il faut monter. `etage.mal` bloque les gestes à travers le plancher.
- Trous dans le toit et le plafond : `FX_TROU` (et `FX_BOIS` pour les bois des fermettes) efface la matière dans le shader ; réglé par `sonde.sh.coefficients[1].z` (trémie), `[2].x` (fenêtres de toit), `[2].y` (fermes coupées), `[1].y` (lumière de l'étage). Si une fenêtre de toit bouge dans `ET.V`, changer aussi le shader.
- `PI`, `M.pisc`, `eauPI` : piscine, eau et reflets au fond. `BQ` barbecue, `AR` arrosage, `POT7` potager.
- `cache7` : tout ce qui disparaît au rangement. `VT`, `rentrer` : la voiture. Après `cache7`, les outils sont cachés : rien de neuf à construire après « Ranger le chantier ».
- Nouveaux outils au râtelier : `ciseau`, `plaqueV`, `lanceJ`. Tout `k:` d'une étape `place` doit exister dans `GESTE`.
- La bibliothèque du séjour est passée à droite de l'entrée du couloir, l'escalier est à sa place.
- Essais : `joueur-lot7.js`, `casque-lot7.js`, `marche7.js` (monter et descendre l'escalier), `fin7.js` (photos). Les « COINCE » vis 0.92, marteau 0.50 et scie 0.00 viennent de la main immobile de l'essai.

## Bugs du joueur : sacoche, murs, engins, pignons, prises, godet (28 décembre 2026)
- `taille` : joueur assis remis à hauteur debout (menu « Jouer assis ou debout »). `accB()` : accroupi borné, l'œil reste vers 93 cm. `sacoche.pas` : la sacoche reste à la hanche, en arrière du regard.
- `garde7` : la tête ne passe plus dans un mur, même en marchant pour de vrai. `bute` : outils tenus et mains butent sur murs, sols, planchers, tables, meubles, lisses d'échafaudage (`BX` = boîtes, relues toutes les 2,5 s). `bute.meuble` : on contourne les meubles.
- Engins : `gene7(e)` = gêne totale (murs, trous, bassin, arbres, autres engins), `bouge7` = avancer en glissant, `mur7` = bras contre un mur, `abord` = distance à la carrosserie, `pied7` = descendre du côté libre, `remise()` = parking derrière à gauche (à partir de la pergola), `ramene()` = menu « Garer les engins ». `charge7` : deux big-bags à lever hors mission. `engins.js` vérifie qu'on peut monter et rouler à chaque étape (sauf 3 étapes dans les combles).
- L'atelier (table, outils, ciment, panneaux) a reculé de 5 m à gauche et 3 m vers la rue ; fermettes et palettes de tuiles plus loin de la maison.
- `ech.TRe` : échafaudage à treuil des pignons (manivelle = monter, frein rouge = descendre). `ech.niveau(x,z)` = hauteur du plancher à cet endroit.
- `app7` : boîte dans la plaque (profondeur calculée dans le shader), mécanisme, plaque. Ordre : « Trous des prises » (percer, boîte, griffes, fils en attente) → peinture → « Brancher » (mécanisme vissé) → « Plaques des prises » (nouvelle étape).
- Godet : étroit pour les tranchées, large pour décaper (`taille7`), creuse une bande de sa largeur (`JA.bande`, `bandePF`), la terre remplit le fond (`terreG`) et coule quand on penche (`vide`).
- Une pièce posée tourne depuis la main (`q0`, `q1` dans `fly`). Descentes de gouttière raccordées à la naissance.
- Essais : `controle.js` (objets dans les yeux, gestes trop hauts), `engins.js`, `mursv.js`, `meub.js`, `yeux.js`, `balade.js`, `godet.js`, `pig.js`, `pr.js`, `vues.js` (vue du dessus).
- Pièces longues portées : `longue()` dans `bute` les fait coulisser, tourner ou relever pour tenir entre murs, sol et plafond (4,4 m au plus à l'affichage).
- **Physique des choses dures** (`solide7`) : les triangles de tous les objets opaques proches du joueur sont ramassés par petites tranches, dans deux tampons. `suit` fait avancer l'outil, la main ou la pièce vers la vraie main par petits pas et l'arrête au premier contact ; `degage` cherche une place libre (tournée, levée ou redressée) pour une longue pièce. Un outil ne se recale que s'il est à plus de 0,75 m de la main (1,3 m pour une longue pièce) ou après 2,5 s de séparation. Quand un ouvrant bouge, appeler `solide7.vieux()`.
- **Corps du joueur** (`corps7`) : rayons à trois hauteurs, dans `marche`. Les portes fermées se poussent. Pas actif dans les combles, sur l'escalier, les échelles et dans les engins.
- `combles8` sert aussi à l'étape 'Contreventer la charpente' (`enl()`) : on se glisse entre les fermettes.
- Nouvel objet : s'il ne doit pas bloquer (repère, fantôme, herbe), l'exclure dans `exclus()`.
- Essais : `fuzz.js` (outils au hasard), `corps.js` (le corps bute), `tour.js` (toutes les zones restent accessibles à pied), `suivi.js` (marcher avec une longue pièce), `fzp.js` (photo marteau contre poteau).
- `combles8` : on passe les fermettes par le vide vers z = ±1,14, vue baissée ; la tête ne traverse plus le toit. Fermes coupées ignorées. Essai : `long.js`.

## Fluidité (28 décembre 2026)
- `fonte` : les objets finis et immobiles sont dessinés en paquets. `unie` met dans une seule matière toutes les couleurs unies (couleur, brillant, métal, lumière rangés dans les points). La fusion se fait par petits morceaux (`file`), jamais en une image. Portes, meubles et engins au repos sont fondus aussi : avant de faire bouger un objet, appeler `fonte.libre(objet)`. Un objet fondu est sur la couche 31 : pour un `Raycaster` sur les originaux, `layers.enable(31)`.
- `elague` : les branches de la maison où tout est fondu ou caché ne sont pas parcourues au dessin. Dessiner avec `elague.rend(dt)`, pas `R.render`.
- `petit9` : ce qui serait trop petit à l'écran n'est pas dessiné ; petits détails fondus cachés de loin.
- Ombres : 9 lectures au lieu de 16, redessinées au plus 6 fois par seconde en VR, carte de 2048.
- VR : 72 images par seconde demandées, finesse 1,05 au départ, `mesure` allège l'herbe et les détails si l'image traîne.
- Mesuré à la fin du chantier, devant la maison : 1768 dessins par image avant, 600 après ; avec les ombres, dans le séjour : 2425 avant, 845 après. Pas mesuré dans un vrai casque.
- Essais : `mes.js` (nombre de dessins), `fus.js` (rien ne manque, rien en double), `vis.js` (photos ; `F=ancienne.html O=av` pour comparer), `rest.js` (ce qui reste dessiné à part). Un seul essai lourd à la fois (mémoire).

## Mains, téléphone et grande liste du joueur (28 décembre 2026, soir)
- **Outil collé** : `setHeld` doit être redemandé à chaque image (`tenuV`) ; ce que rien ne redemande disparaît. `vidange()` vide la main à chaque changement d'étape et à l'entrée en VR. Les pièces miniatures (`o0`…) ne sont plus montrées au casque.
- **Poignée** : la main qui tient l'outil (`outils.tenant()`) le lâche toujours, ou l'accroche à la ceinture. La perche se met avec la poignée de l'autre main. `outils.c` = main de l'outil ; `mains7()` choisit la main pour les gestes à main nue. `gach7` = main dont la gâchette est appuyée.
- **Main au mur** : simple rayon du poignet au bout des doigts (`bute.apres`), le bout des doigts touche le mur.
- **Téléphone** (`tel`, bouton X) : arbre `ARB` (tout outil de `NOMO` doit y être), outil de l'étape (`besoin`), vider les mains, guide, réglages, sacoche, menu. La roue ne sert plus qu'à l'écran. Images des outils faites avant d'entrer dans le casque (`icone`).
- Joystick enfoncé : court = accroupi, long = allongé (`accr=2`). Sacoche : `sacoche.regle('a'|'h'|'d',v)`.
- Pelleteuse : bras haut/bas inversé, godet seul sur le côté. Manitou : repère `montre7`, consignes vues du siège `guide7`, la charge se remet droite près de sa place ; elle ne disparaît plus quand elle est loin.
- Vis : `PROPREV` = étapes où elles disparaissent dès que la pièce est finie, `GARDEV` = étapes où elles restent.
- Placard de l'entrée : grande porte à galandage dans `portesI`. Volets roulants : `volets()` (lames cachées par `setDrawRange`). Fenêtres de toit : `rampant` découpe aussi sur un joint de plaques. Escalier tourné de `ET.a0`. `ET.pas` = passage dans le toit pendant la laine soufflée.
- Toit : `sousface` a des caissons d'angle et un couvre-joint le long des pignons ; gouttière remise dans le bon sens.
- Nouvelle étape « Solivage du garage » (170 étapes). Piscine 9,2 m (`PI`), abri dans l'angle (`AB`), potager avancé (`POT7`), `remise()` le long de la haie gauche. Accès : talus `ju` autour des cailloux.
- Panneau des matériaux retiré : le choix est au téléphone. Les meubles ne se prennent plus à la fin.
- Essais : `lacher.js` (rien ne reste collé, toutes étapes), `telephone.js`, `prises.js`, `commandes.js`, `photo.sh '[["nom","étape",[oeil],[cible],angle,"code"]]'`.

## Retours du joueur, nuit du 28 au 29 décembre 2026
- **Plus de pluie, de gel ni de séchage** (le jour et la nuit sont revenus le 1er janvier 2027, à sa demande) : `jour` et `meteo` n'existent plus, la colle et le joint ne durcissent plus. Ne pas les remettre sans accord.
- **Tenue en main (casque)** : `held.pz` = sens de la main (`mainM`) : `marteau`, `seau`, `barre7` (dans le poing), `plat7` (sur la paume), `agglo7` (par l'arête), `taloche7`. `tenir7` choisit selon la forme de la pièce livrée. `pendu`/`pendule` : seau pendu par sa poignée. Le retard dû au poids (`poids`) se calcule autour du joueur : marcher au joystick ne décroche plus rien.
- **`poing(c)`** sur une étape : la poignée lâche ou reprend (seau, sac, agglo). `rendre()` : agglo reposé sur sa palette.
- **Coupe au cutter** : un point avec `lig:()=>[a,b]` se coupe en suivant une ligne (`ligneQ`, `trait7`).
- **Chaises** : `chaise7`, deux chaises droites (contre le garage, et en face), étape « Enlever les chaises » avant de tasser.
- **Ligatures** : `ferraille()` calcule les vrais croisements de barres ; chaînages liés aux aciers verticaux.
- **Toupie-pompe** : `toupie` avec flèche de quatre bras (`forme`), cercle posé au fond de la tranchée.
- **Reboucher** : `cordon7` (terre au bord des trous) et `pousser7` (pousser à la pelle ou à la lame), pour les trois étapes de rebouchage.
- **Échelles** : `el7` = longueur selon le plancher ; cinq accès dehors (`EL.e`), `ech.pied()` = la plus proche.
- Aiguille vibrante, tuiles à raccrocher et étape « Renforcer la charpente » enlevées. Fermettes de comble habitable dès le départ (`hab` dans `truss`), `ET.coupe` vaut toujours 10.
- « Fenêtres de toit » se fait maintenant depuis le toit, juste après la couverture.
- Matière d'un plafond ou d'un tuyau qui passe à l'escalier : lui mettre `fx(m,'TROU')`, sinon elle bouche le trou.
- Tuiles béton anthracite à deux ondes (`argile`, `geoT`). Parquet sans joint visible, « Parquet sous les portes » remplace les barres de seuil.
- `morceau()` : bouton « Faire ce morceau » (téléphone et menu), avance l'étape par petites parties. `robs()` ajoute chaque robinet dès qu'il est posé.
- Essais : `retours29.js`, `retours29b.js`, `retours29c.js` (choisir avec `T=seau`, `T=remb`…).

### 29 décembre, matin : scie du TMS et trémie dégagée
- **Poser le TMS** : panneaux entiers 1,20 × 1 m d'abord (le sens est choisi pour faire le moins de coupes), puis panneaux de bord « à scier ». Le panneau entier se pose à cheval sur ses voisins, sur quatre cales ; on scie le long du trait (`k:'lscie'`, `lig`, vitesse `vl`), la chute disparaît et la bande descend à sa place (`fin`). Bande périphérique en dernier. `nc:1` = ne pas fusionner la pièce au départ.
- **Trémie** : aucun câble, tuyau ou gaine ne traverse le rond (centre -1.5 / 1.2, rayon .745). `parHaut` passe par l'axe de la cloison (`XC7`) et `parHaut2` derrière la trémie pour la douche. Le masque `TROU` est retiré des tuyaux et des gaines : un passage fautif se verrait. Contrôle : `essais/retours29d.js` (distance mini au centre).

## Maison d'architecte (29 décembre 2026, soir)
- Demandé par le joueur : quatre nouvelles maisons, **une par une, très détaillées**. La maison d'architecte est la première. Ensuite, dans l'ordre à voir avec lui : longère en pierre, chalet en bois, villa provençale, maison normande à colombages.
- Même fichier. `MA` = 1 quand `localStorage['chantier-maison']` vaut `archi`. Chaque maison garde sa sauvegarde (clés `grande*`, `chantier-defauts`, `chantier-choix` préfixées par `archi2-`). Choix sur l'écran d'accueil et dans le menu (« Changer de maison ») ; la page se recharge.
- **Règle du joueur : chaque maison a son propre plan et sa propre forme.** La première version reprenait le rez-de-chaussée familial, elle a été refaite le soir même. Les étapes (fondations, murs, réseaux, finitions) sont communes, mais lisent le plan de la maison : `D` (profondeur), `GA` (garage), `TOUR(e)` (tour extérieur), `PIECES`, `CL`, `OP`, `PIN`, `FP` (meubles), `EX8` et `T8` (prises, lampes, eau), `NH` (noms des pièces). `ZA` = décalage de la façade avant, `ZG` = décalage du garage, `zA(z)` = replace un point. Tout le neuf est dans le bloc `MA8`, juste avant `const NO=`. La liste des étapes est refaite dans `if(MA){…}` : `OTE` = étapes retirées, `MA8.T1` = étapes de structure ajoutées après les chaînages. 165 étapes.
- `ST.findIndex` d'un titre absent rend 1e9 (jamais atteint), sauf les équivalents de `AL8`. Une nouvelle maison doit faire pareil.
- Hauteurs : `Y0` plancher haut (3,18 m), `U` volume de l'étage, toit haut 6,12. Niveaux de travail `Z8` : `a1` plancher et toit bas, `a2` toit haut, `a3` échafaudage de l'étage ; échelles `EL8`. Une passerelle relie le toit du garage à la terrasse.
- Manitou : `leve()` lève la vraie pièce (`t.fg` = quelle pièce va où).
- Lumière : `jourA` remplace dans le shader les fenêtres et l'étage. Si une ouverture bouge, changer aussi `jourA`.
- Piscine : `PI.yt` (haut des murs), `PI.nr` (rangs), film d'eau `MA8.film`.
- Essais : mettre `MA=1` devant la commande. `joueur-archi.js` (tous les gestes ; `40-60` = de l'étape 40 à 60), `marche-archi.js` (Manitou, échelles, passerelle, terrasse), `tour-archi.js` (toutes les pièces accessibles à pied), `beton-archi.js` (pompe jusqu'aux coins). `g7.js` et la visite du client passent dans les deux maisons.
- **Décoration (29 décembre, fin de soirée)** : 171 étapes. Six étapes neuves : Habiller les murs, Rideaux et lampes, Cadres miroir et étagères, Décorer la maison, Décorer la suite, Coin piscine. Fonctions `mursD`, `ridL`, `cadresD`, `objetsD`, `suiteD`, `coinP` dans `MA8` ; aides réutilisables : `toile` (tableaux inventés), `accroche` (deux clous et niveau), `rideaux`, `vase`, `livres`, `olivier`, `panier`, `rond`.
- **Terrain (remplacé la même nuit, voir plus bas)** : `LAC` (=`MA`) remplaçait le voisinage de derrière par un lac (`lac7` : eau, plage, ponton, barque, roseaux, arbres en face) et les maisons voisines par des maisons à toit plat. Chaque maison suivante doit avoir son propre lieu.

## Un lieu et une maison par choix (nuit du 29 au 30 décembre 2026)
- Demande du joueur : chaque maison sur un terrain qui n'a rien à voir (décor, forme du terrain, allée, portail, clôture, arbres, piscine, pièces). Les étapes de structure peuvent rester les mêmes.
- `MAISON` : `famille`, `archi`, `chalet`, `longere`, `provence`, `normande`. `LX` = son lieu (`LIEUX[...]`, en haut du fichier) : `ciel` (image `ciel-*.jpg`, faite par `atelier/matieres/ciel.py`), `H(x,z)` relief autour du terrain, `eau`, `lot` (limites, polygone convexe), `arb` (arbres : pin, cypres, sapin, olivier, pommier, peuplier, chene, buisson, lavande), `allee` (dalles [x0,x1,z0,z1]), `voiture`, `borne`, `cloture` (modèle dans `CLO8`), `plants`, `deco`, `def8` (couleurs de départ).
- `lieu7` dessine le relief, la route et l'eau. L'ancien quartier et le lac ne servent plus qu'à la maison familiale (quartier) ; le lac est retiré.
- `PL` = plan d'une maison à toit en pente (`plan8` : profondeur `D`, garage `ga`, porte de service `s0`, séparation `xs`, portes `p1` `p2`, passage `ouvert`, fenêtres `OP`, meubles `FP`). `PR` = garage en retrait (archi et ces quatre-là). `jourP` écrit la lumière du jour d'après le plan.
- `HB8` : murs, extérieurs et décoration. `FAB8.<maison>` rend `OTE` (étapes retirées) et `APRES` (étapes ajoutées après une étape). Aides : `peau` (habillage de façade), `pigno`, `volB`, `accroche`, `rideaux`, `toile`, `vase`…
- La porte de service ne doit pas tomber entre z -1,8 et -0,4 : la nourrice d'eau est là.
- L'étage sous le toit est le même dans la longère, la villa et la maison normande. Le chalet a son propre étage (voir la partie suivante).
- Essais : `MA=chalet` (ou autre) devant la commande. `tour-plans.js` : toutes les pièces à pied.

## Cuisines, salles de bain, toilettes et étage du chalet (30 décembre 2026, matin)
- Demande du joueur : couleur et type de cuisine, type de salle de bain et de toilettes différents dans chaque maison, plans différents ; chalet avec un vrai étage sur toute la longueur, 2,50 m sous plafond, qui donne sur le balcon.
- **Place des pièces** : `plan8` prend `rr` = quelle pièce va [fond milieu, fond droite, devant milieu, devant droite] parmi `ch1 ch2 ch3 sdb`, `xb` (séparation de devant), `p3` `p4` (portes de devant), `FN` (fenêtres de devant). `PL.PO` = porte de chaque pièce. Prises, interrupteurs, lampes, thermostats, visite du client et lumière du jour (`jourP`) se calculent ; `ex` corrige un point à la main.
- **Cuisine** : dessinée contre le mur de devant, puis portée par `KL` (pièces et gestes), `KO` (objet), `KV` (point) vers `cui:{x,z,a,ext}` = évier au mur, angle, mur extérieur ou non (`ext` : hotte percée dehors). Un point posé sur les tréteaux doit passer par `KI`.
- **Salle de bain** : la douche est au coin fond droite de la pièce (`DX`, `DZ`). `EV9` trace les évacuations depuis le plan ; `baig` ajoute la baignoire (évacuation et arrivée d'eau).
- **Genres** : bloc `N9` (`V9({maison:...})`) : plan de travail `plan9`, portes `porte9`, robinets `rob9`, évier, cuisinière `cuis9`, hotte `hot9`, dessus du plan `haut9`, carreaux `PB9`, WC `wc9`, lavabo `lav9`, baignoire `bain9`. Couleurs de cuisine propres à chaque maison dans `C1.cuisine`.
- **Étage du chalet** : `HE` = 2,76 m ajoutés à `TOP` (toit, échafaudage `PH`, gouttières suivent). Tout est dans `FAB8.chalet` (poutres, plancher, murs en rondins `MC`, cloisons `PC`, plafond, salle de bain, portes de grange) ; `H8()` rend les niveaux, échelles et passages, comme `MA8`. Le balcon (`auvent`) est au niveau du plancher ; on y va quand la baie est ouverte.
- Couverture : nombre de rangs (`p.nr`) et pas (`TP0`) calculés selon la pente ; avant, il manquait un rang au faîtage dans les maisons plus profondes.
- Essais : `controle-plans.js` (prises sur un mur, meubles qui se gênent), `tour-plans.js`, `tour-chalet.js` (escalier, chambres, balcon, salle de jeux).

## Escaliers, ouvrants, traçage, bottes et formes (31 décembre 2026)
Demandes du joueur, à la voix : escalier « toujours en bug », planche mal découpée en haut, baies qui ne s'ouvrent pas, chaînage dans les vitres, appuis manquants, vrai cordeau et vraies mesures avec un plan d'architecte en main, tenue en main (surtout les vis), livraison en bottes, aucune maison pareille dedans ni dehors.
- **Escalier** : `ESC` (en haut du fichier) décrit un modèle par maison : départ, sens, largeur, giron, suite de marches (`f` droites, `t` tournantes), trou `H` rectangulaire. `escalier()`, `gardeH()` et `STY` (matières, rampe) dessinent ; `etage.peut/suit/sol` suivent les marches de `ESC.M`. Plus de rond, plus de `aS`. Le trou est découpé dans le shader (`FX_TROU`) : tout bois du plancher doit avoir `fx(m,'TROU')`. `contourne()` fait passer câbles et tuyaux autour du trou. Essais : `marche-esc.js` (monter et descendre), `trou.js` (rien ne traverse), `esc.js` (photos).
- **Ouvrants figés** : `place().init` soudait (`compact`) les vantaux avec leur cadre. Maintenant `ouvrants.dans(o)` garde chaque vantail à part. Essai : `ouvrants.js`. Au casque, on attrape la poignée **ou n'importe quel endroit du vantail** (`boite`), et les autres ouvrants avec la poignée de la manette (`ouvrants.main`).
- **Chaînages verticaux** : `CHV` se calcule : jamais à moins de 24 cm d'une ouverture. Essai : `chainages.js`.
- **Traçage** : `traceSol` (mètre accroché, déroulé par terre, marque ; pointe du cordeau, tendre, pincer, lever, lâcher). Une cote fausse donne un trait faux, puis il faut remesurer. `tracer()` = cloisons à l'axe, `tracerMurs()` = nouvelle étape « Tracer les murs ». `feuille` = plan d'architecte coté dans la main gauche (bouton Y, touche P à l'écran, ou téléphone). Essai : `tracer.js` (T=étape, VR=1 au casque simulé).
- **Mains** : pose `sous7` (barre portée par-dessous, doigts selon la largeur `held.fe`), `h.pince()` (vis entre pouce et index, le reste dans la paume), gros rouleaux calés sur le côté. Photos : `mains.sh '[["nom","étape","piece|outil|vis","mot"]]'`.
- **Bottes** : table `BOTTE` (nom, quantité, mot). `livraison.lots` regroupe, `botte()` dessine, `livraison.bot` = on porte une botte ; on pose les pièces directement depuis elle. Essai : `bottes.js`.
- **Formes** : `PT9` = pente du toit, plafond et largeur de l'étage par maison. `EXT9` / `ext9()` = volume en plus : véranda (familiale), grange (longère), tour carrée (villa), lucarnes et souche (normande), après « Terrasse en bois » (lucarnes après « Fenêtres de toit »). Meubles de l'étage propres à chaque maison dans `finir7`.
- Limite : les murs du rez-de-chaussée gardent la même largeur (14,70 m) et les WC la même place dans les cinq maisons à toit en pente.

## Fluidité, prises en main, charges à deux mains (1er janvier 2027)

Fluidité (`voir7`, `tranche7`, `tour7`, `leger7`, `fps7`) :
- `voir7.neuf` retire pour de bon ce qui est enterré ou coulé (calque 30) ; `voir7.pas` saute (`o.occ7`) les paquets cachés par un mur, une cloison ou le plafond (`cache(a,b)`, marges larges), les meubles vus de plus de 9 m dehors, et la pente de toit opposée. Tuiles : par morceaux, forme simple au loin. `petit9` lit `occ7`.
- Les paquets de `fonte` sont coupés par pièce au rez-de-chaussée.
- `tranche7` : au casque, la carte d'ombres est refaite en 6 images dans une carte cachée, puis échangée.
- `tour7` : arbres, haies et maisons voisines découpés en 8 secteurs.
- `CASQUE` (navigateur du Quest, ou `?casque` dans l'adresse) : ombre en 4 lectures, filtrage 4, moins de cailloux. Finesse de départ 0,85.
- Les lampes éteintes ou hors de portée ne coûtent plus rien (branche dans `lights_fragment_begin`).
- `fps7` : images par seconde en haut du téléphone ; Réglages, « Compteur d'images au poignet ».
- Mesure simulée, maison finie : de 1,3 à 1,8 million de triangles par œil à 0,6 à 0,8 dedans ; la vue de façade passe de 2,3 à 1,0. Ombres : de 900 dessins d'un coup à environ 80 par image. Jamais mesuré dans un vrai casque.
- Essais : `flu.js` (dessins, triangles), `occ.js` (l'image change-t-elle quand on saute ?), `tri.js`, `ombre2.js`, `dehors.js` (pièces qui dépassent des murs).

Outils (`POSE7`, bloc « outils refaits » après `TIP`) : `POSE7[outil]=[angle du manche, fermeture, gâchette, roulis, pouce]`. Le centre de la poignée est à (0, -0,0045, 0,0185) pour une prise pistolet. `gach7` est la gâchette mobile, `h.index(u)` plie l'index. Si on change une forme, changer aussi `TIP`. Photos : `prise.sh visseuse,scie`.

Charges (`porte2`) : pièce de plus de 90 cm ou de 12 kg. À une main elle pique, balance et tombe si elle reste trop penchée 1 s ; l'autre main posée dessous la tient. On lâche en relâchant la poignée ou d'un geste vif. Essai : `placo.js`.

Laser (`ligne7`) : trait de niveau sur les quatre murs et aplomb devant.

Chantier : treillis de dalle selon la profondeur de chaque maison (`rangT`), évent des WC sur le toit, détecteur de fumée, gouttière à 5 mm par mètre, joint de fenêtre au mastic (mousse en bombe refusée par le DTU 36.5).

Engins (même jour) : pelleteuse et petit camion refaits avec `F7.prof` (silhouette de côté extrudée, angles arrondis), pneus `pneu7` et jantes `jante7` légers pour tous les engins, Manitou détaillé. Les cotes de conduite, le godet, le siège et les points de prise n'ont pas bougé. Photos : `eng.sh`.

## Ville, dépôt, heure, bureau et plans libres (1er janvier 2027, après-midi)
Demandes du joueur, à la voix : vrai menu, mode histoire avec l'avancement de chaque maison, toutes les maisons dans une même ville, camion benne, dépôt avec engins, vrai temps (9 h, soir, nuit, une journée = 4 heures réelles), fosses éloignées, ville cinq fois plus grande que le premier essai, bureau avec ordinateur, trésorerie, achat de terrains et de vieilles maisons, plans dessinés par lui.
- **Nom** : `JEU` = Clé en Main, `VILLE` = Saint-Mortier. Menu : `page8(1..5)`.
- **Ville** : tout est dessiné autour de la maison ouverte. `PL8` = place de chaque maison, `OV` = place de la maison ouverte, `RU8` rues, `AV9` avenues, `XM8` demi-largeur (450 m), `DP8` dépôt. Dans `quartier`, `wx`/`wz` passent de la ville au monde, `DEC` décale un morceau entier. L'ancien relief de chaque maison n'est plus dessiné.
- **Modèles répétés** : `modele(f,N)` dessine une fois, `poseM` pose ; `pose8` n'envoie que ce qui est proche et devant. Le reste est fondu par carrés de 64 m, caché au loin (`LOIN8`, `loin8`).
- **En ville** (`ville.actif()`) : `step` passe par `ville.step`, rien du chantier ne tourne. `BK` = blocs qu'on ne traverse pas. Camion `cam8`, chariot `fen`, palettes `pal8`, quai `quai`, `decharge` (grue), `stock` (matériaux déjà sur place) ; `servir` lance `livraison.commande(1)`. Se faire livrer marche toujours.
- **Changer de maison** : la page se recharge (`ville.aller`) ; au casque il faut rappuyer sur « Jouer en VR ».
- **Heure** : `HJ`, `heure` (dôme du ciel, soleil, lune, réverbères, lampe frontale). `HJ.vit` = vitesse. `lightProbe[3].x` = force du jour dans le shader. Les ombres peintes se recalculent (`quartier.ombres`).
- **Bureau** : `caisse` (1 400 € par étape finie dans le mode histoire, 60 000 € au départ), `ordi8` (écran 1280 × 800, touché du doigt au casque, ouvert en grand sur écran).
- **Plans libres** : `PERSO8` (choix gardés), `persoPlan` (choix vers `plan8`), `ouv8` (fenêtres), `ORD8` (ordre des pièces), `FAB8` du joueur dans `t_fab`. Les vieilles maisons commencent à « Dresser la charpente ».
- **Fosse** : `SF7`, `XE7`, `ZE7` ; bord du trou à 5,20 m du mur arrière, quatre tranchées de 4 m.
- Essais : `ville-vues.js` (V=vues), `ville-tournee.js`, `ville-casque.js`, `bureau.js`, `plans-perso.sh` (six plans, toutes les étapes). Les anciens essais qui partent du chantier doivent faire `setV(0,14,0,0)` après `begin`.

## Grande mise à jour : ville vivante, entreprise, grande ville, villas (1er janvier 2027, soir)

Dans `chantier.html`, modules ajoutés juste avant l'ordinateur du bureau (sources lisibles dans `atelier/morceaux/`, à titre de mémoire : on modifie `chantier.html` directement) :

- `mini8` : moteur des petits chantiers. Une mission = étapes `{t,x,g:'frappe|frotte|pose|visse',outil,L,pile,cap,ord,init,apres}`. Avancement dans `chantier-missions`. `cases8` : mur ou sol en carreaux qui changent de couleur.
- `appt8` : 3 appartements à Grand-Mortier. `jobs8` : petits travaux et 4 bâtiments. `depot8` : hangar en 4 niveaux. `equipe8` : embauche, engins, salaires, personnages. `villa8` : 2 villas (données dans `VI`, étapes communes, sol et murs par étage).
- `eco8` : outils pro, prêt, loyers, permis (3 h de jeu), prix de vente. `salles8` : mairie et magasins. `fret8` : essence, vrac, livraisons. `vie8` : voitures, feux, piétons, chiens, train. `veh8` : voiture, vélo, toupie. `gps8`, `radio8`, `retro8`, `clign8`, `guide8`.
- `demo8` : démolition des vieilles maisons avant la charpente. `visite8` : visite du plan avant de construire (rien n'est enregistré). `relance8` : recommence la page sur place, la séance du casque reste ouverte ; si ça échoue, rechargement normal.
- Plans libres : `et` (étage = structure du chalet), `aile` (véranda, grange, tour), `pisc` 0 à 3, `ter`, `arbs`, `meu` (meubles déplacés).
- `dit9` : messages affichés devant les yeux au casque.

Corrigé : gouttière du garage en retrait (chalet, longère, provençale, normande), toit et fenêtres de la tour, planches de coffrage retirées, crochets de gouttière tous les 50 cm, bâtiments à moitié cachés au loin.

Limites connues : épandage raccourci (écrit dans le jeu) ; étage des plans libres = plan fixe du chalet ; le changement de chantier sans quitter la VR n'a jamais été essayé dans un vrai casque.

Essais : `essais/lot9-*.js` (à assembler avec `mk.py`).

## Les 30 points (1er janvier 2027, fin d'après-midi)
Demandés par le joueur (« Fais tout ça »). Sources à titre de mémoire dans `atelier/morceaux/lot10/` ; on modifie `chantier.html` directement. Modules placés juste avant l'ordinateur du bureau, sauf `REG10` (avant les sons).

- **Socle** : `sites10` (lieux où l'on marche : `sol(a,b,y)`, `bloc(a,b,r,y)`, `dedans`), `echaf10` (échafaudage à plusieurs niveaux, échelle = `choses`), `grue10` (grue à tour radiocommandée), `chant10` (liste des grands chantiers ; `ajoute`, `lance`, `reprend` au chargement), `hisse10` (changer de niveau).
- **`mini8`** : gestes en plus `grue` et `fait` (consigne) ; `aide(n)`, `mord(p,r)` (godet), `suitV` (en conduisant) ; `terre:1` = plus rapide avec la mini-pelle ; `nv:1` = pas visible au départ.
- **Plan libre** : `libre8` (trois terrains au sud du Chemin des Champs, clé `chantier-libre`), `bati10.etapes(P,o)` fabrique les étapes d'après le plan, `bati10.marche` où l'on marche. Plan = `{l,p,et,sol,mur,toit,mez,clim,cf,tu,cuis,N:[{M:murs,O:ouvertures,F:meubles}]}`, la rue est en +z. `pieces10` trouve les pièces, `verif10` dit ce qui manque. L'immeuble (`PIMM`) utilise le même générateur.
- **Rénovations** : ravalement `ite`, toit `vtoit`, mur porteur `agrandir`, assainissement `epandage` (45 m de drains), boutique `bout_f` puis `bout_i` (`bout10`).
- **Entreprise** : `ident10` (nom, couleurs, logo), `chef10` (ordres, niveaux, spécialités), `GE10` (gestes), `rem10` (remorque et mini-pelle), `soin10` (entretien, ralentit l'engin sous 40 %).
- **Ville** : `passant10`/`marche10`, `chien10`, `betes10`, `habitant10`, commerces dans `salles8` (`rue:1` = porte côté rue), `vies10` (maisons vendues ou finies), `client10` (visites, demandes, primes).
- **Confort** : `REG10`, `main10` (gaucher : les manettes échangent leur rôle), `tourne10`, `voile10`, `copie8` (IndexedDB `cle-en-main` + fichier), `fluide10` (chiffres lus au casque par lieu, allège et remonte tout seul), `ecole10` (apprentissage).
- **Vieille maison** : échafaudage caché pendant la démolition, puis à monter (`ech_ruine…` dans `chantier-missions`).

Limites : les maisons au plan libre ont 27 à 44 étapes plus courtes que les 170 des autres ; les anciens terrains gardent leur largeur de 14,70 m ; l'épandage des maisons du mode histoire reste raccourci, le complet est chez Mme Kaya ; dans l'immeuble, seul le rez-de-chaussée se finit à la main ; rien n'a été essayé dans un vrai casque.

Essais (avec `mk.py`) : `lot10-ch.js` (I=chantiers, PL=plan), `lot10-marche.js` (pièces à pied), `lot10-port.js` (pièces à portée), `lot10-vue.js`, `lot10-div.js`, `lot10-vr.js`, `lot10-ru.js` (RUI=1), `lot10-rep.js` (reprise et fichier), `lot10-pf.js` (dessins par image).

## Lot 11 : retours du 1er janvier, 16 h 56 à 17 h 48

- Regard inversé au changement de lieu : l'ancienne boucle d'image du casque est arrêtée (`s.i11` dans `dansXR`, `relance8`).
- `portes11` : clé, portière, contact, sortie à la main ; `hy11` garde le joueur face au volant.
- `lieu11` : maison, cônes, panneau et client pour chaque petit travail. `zero11` et `copie8.zero()` : repartir de zéro.
- `mobiles.ech` : échelle pliante ; `mobiles.large` et `gache` : prise facile. Ceinture : outils à droite, vis et clous à gauche.
- `corde11`, `couronne11`, `suivi` : tubes souples tirés à la main, dérivations (`derive11`, `te11`).
- `tourne11`, `vis11`, `colliers11`, `trouV11`, `coup11` : poignet, clé, perçage, cheville à frapper, collier, vis.
- `sable11` : tas, pelle, brouette, on verse. `terre.vol`, `JA.m3`, `CAP11` : le godet et le tas ont le volume creusé.
- Ordre : tranchée, raccordements et compteur juste avant la mise sous tension.
- Essais : `lot11-*.js`. Rien n'a été essayé dans un vrai casque.

## Lot 12 : 46 points techniques (1er janvier 2027, soir)
Sources lisibles dans `morceaux/lot12/` (à titre de mémoire : on modifie `chantier.html`).
- **Image** (`a-image.js`, juste avant `const fx=`) : réglages partagés par toutes les matières dans `U12` (ajoutés par `UniformsUtils.clone`). `vol12` = lumière rebondie (volume 32 × 6 × 26, calculé dans un Worker par `lumi12`), `env12` = photo de la pièce (`reflet12`), `sol12` = eau, poussière et rayures (`etat12`), `det12` = grain. Effets par `fx()` : `GB` bois, `GC` béton, `GP` placo, `REL` relief, `VAR` sans répétition. Ombre : nette au pied, douce au loin.
- **`box()`** arrondit ses arêtes quand `arr12` vaut 1 (outils, meubles).
- **Physique** (`phy12`) : boîtes, contacts avec `solide7`, pile, rebond, frottement par matière (`MA12`). `phy12.ajoute(objet, matière, {libre:1})`. Poignée = prendre, touche G à l'écran. `coupe12` coupe un morceau libre n'importe où. Un objet de `phy12` est exclu de `solide7`.
- **Grains** : `grain12`, `tas12`. **Marques** : `marque12` (effacées à l'étape suivante).
- **Mains** : `lisse12` (tremblements), `deux12` (outil long à deux mains), `nues12` (mains nues), `doigts12`, `corps12`, `vib12` (vibrations : `buzz(force, matière)`).
- **Sons** : `ou12` = lieu du prochain son, `son12.place`, `murs12(a,b)` = murs traversés, `salle` = écho calculé.
- **Câbles et toiles** : `cable12` (table `T9`), `toile12`, `toiles12`. **Béton** : `beton12`.
- `garde12` : une partie qui échoue trois fois s'arrête seule (`PAN12` liste les pannes).
- Paquets : `pack3.bin` (outils scannés, `matieres/outils12.py`), `pack-casque.bin` (textures ASTC, demandé seulement par le casque, `matieres/astc12.py` : à refaire si une matière de `pack.bin` change). `pages.sh` donne à chaque paquet une version d'après son contenu.
- Limites : changer de maison recharge encore la page ; les modèles (meubles) gardent leurs images JPEG ; rien d'essayé dans un vrai casque.
- Essais : `lot12-tout.js`, `lot12-pile.js` ; `UA=1` = se présenter comme un Quest.

## Lot 13 : physique de la pose (1er janvier 2027, nuit)
Demandé par le joueur : 17 des 50 idées de `claude/50-points-physique-pose.md` (5, 6, 10, 12, 13, 15, 16, 23, 24, 25, 28, 31 à 36). Source : `morceaux/lot13/pose.js` (à titre de mémoire).
- **Agglos** (dans `murs`) : `q.dy` hauteur en trop, `q.dx` écart au cordeau, `q.tl` inclinaison, `q.er`/`q.et` erreur laissée au rang du dessus. `tape(i,point)` = un coup à cet endroit ; joint sous 6,6 mm : remettre du mortier. Au casque, un vrai coup de truelle compte (vitesse), sans gâchette.
- **Pièces** (`pose13`, appelé par `place`) : `prepare` ajoute la phase « glisser » (`glisse13`) selon le nom de la pièce ; `vissee` = la pièce pend à sa première vis et se plaque ; `bloque` empêche de visser tant qu'elle pend ; `recale13` = petits coups quand l'aplomb a bougé au serrage.
- **Carreaux** : `co13` quantité de colle, `carreau()` glisse et s'enfonce, carreau creux ou trop bas relevé par le client. `strie13` = sillons du peigne.
- **Enduit, silicone, peinture** : `geste()` (angle et pression du couteau), `silic` (cordon selon la vitesse), `coule13` (coulures, rattrapées en repassant). `usure.ch` monte maintenant jusqu'à 1,3 (rouleau trop chargé).
- **Béton** : `beton13` (angles plus lents, tas sous la pompe), `beton12` (étalement).
- **Bout calé au sol** : `appui13` (casque seulement, pièces de plus de 1,40 m).
- Essais : `lot13.js`, `lot13-casque.js`. Rien d'essayé dans un vrai casque.

## Lot 14 : retours du 1er janvier 2027, 20 h à 20 h 25
- **Déplacement** : `corps12.g`, le câble et la gaine sont exclus de `solide7` (`exclus()`), sinon le joueur bute sur ses propres jambes. Tout nouvel objet accroché au joueur doit y être ajouté. Plus de bruit de pas (`sonPas` enlevé).
- `lien13` : liens des bottes coupés au cutter ; `c.fc` = liens coupés, `c.zs` = leur place.
- `metre` : passé 1 m, dizaines en entier et un seul chiffre entre deux.
- Eau : `deux13` (un tube à la fois, `t.dk` = décalage), `lieux13` et `colliers11` (colliers posés avant le tube), `collier11({ouvert})` puis `ferme(1)`.
- Laine : un rouleau rangé est fondu sur la couche 31 (`layers.enable(31)` et `fonte.libre`). `place13` = dérouler où l'on veut, `utiles()` = longueurs qui servent encore.
- `ruban13`, `lame13` : adhésif du kraft (accrocher, dérouler, couper de l'autre main, lisser). Dans `gestes` : `okM`, `suitM`, `auto`.
- `bande13`, `contour13` : bande périphérique, nouvelle étape après le TMS.
- `souffleuse13`, `annele13` : machine, gaine annelée. `mortier13` : la bétonnière ne tourne qu'aux étapes de mortier.
- Boîtes de dérivation au-dessus du placo (`pB11`). Foret dans l'axe du mandrin (`tool.perfo`).
- Essais : `lot14*.js`.

## Lot 15 : engins et terre (1er janvier 2027, 20 h 39 à 20 h 46)
- **Conduite** : `gaz13()` = gâchette droite avancer, gauche reculer (dosées) ; `boutonA()` fait ce que faisait la gâchette au volant. `c.g13` : la main qui vient de tourner la clé doit relâcher avant que l'engin avance.
- **Clé** (`portes11`) : `surface13` cherche une vraie surface du tableau de bord pour y fixer le barillet ; `B9` = supports réglés à la main (pelleteuse, camion, chariot). Contact à .45 rad, démarreur à .95 rad tenu .85 s. Sons : `lance13`, `prend13`, `coupe13`.
- **Manitou** : cabine creuse, poste de conduite, portière `manitou.PT9` (`C.pm`) ; `portes11.manit()` à l'écran. `engins.js` annonce « impossible de monter » pour le Manitou : l'essai n'attend pas que la portière s'ouvre.
- **Terre** : `tas13` = tas en petites colonnes qui s'éboule à sa pente naturelle ; `terre.vol(tas, volume, point)`.
- Essais : `lot15-*.js`.

## Lot 16 : deux mains, échelle, outils (1er janvier 2027, 20 h 52 à 21 h 07)
- `porte2` : la deuxième main est cherchée sur la pièce telle qu'on la voit (`ecart`), poignée ou gâchette (`saisit`, `lache2`). `appui13` s'arrête dès que les deux mains tiennent.
- `pose13.vissee` : les grosses pièces de charpente ne pendent pas à leur première vis.
- Outil près d'un mur : écart lissé, 12 cm au plus, nul près du point à travailler (fin de `bute.apres`).
- Échelles : `ech.surE`, `enHaut13`, `pousse` ; plus de montée automatique au casque.
- Axe du mandrin de la visseuse : x = 0, y = .0819, nez z = -.146. Tout accessoire part de là.
- Portières : prise `ferme`. Échafaudage extérieur : montants côté maison arrêtés au plancher.

## Lot 17 : tuiles, disqueuse, fenêtres (1er janvier 2027, 21 h 10 à 21 h 14)
- Palettes : `palTu().reste(q)` dessine exactement les tuiles qui restent.
- `rivesT`, `geoRive` : tuiles de rive à rabat, posées une par une, rien à couper. L'étape « Contrôle du toit » s'appelle « Tuiles de rive » ; l'ancien nom est converti dans les parties enregistrées (avant `LIV`).
- Disqueuse sans fil : `meule13` (régime, son) ; deuxième main sur la poignée de côté (`deux12`, table `COT`).
- Appuis de fenêtre : lit de mortier, pose, petits coups. Fenêtre de salle de bain ou de toilettes : un seul vantail (`mono`), verre dépoli (`M.depoli`).

## Lot 18 : plafond au laser, cloisons, conduite (1er janvier 2027, 21 h 19 à 21 h 23)
- Étape nouvelle « Suspentes et fourrures » (`plafond13`, `suspentes`) : chariot du laser à caler à 2,62 m, suspentes vissées une par une (2 vis), puis fourrures clipsées.
- `rails()` : montants doublés aux ouvertures, rail en travers, petits montants. Portes de 2,04 m (`HPO`).
- Bouton Y : court = plan, tenu = ce qui reste en bleu (`reste`). `taloche` refaite, dans la paume.
- Conduite : manche gauche = volant seulement, gâchettes = avancer et reculer (`gaz13`). Clignotants enlevés.
- `gpsE13` : écran de bord, choix du lieu au doigt, prochain virage. `retro8` : miroirs du camion, de la voiture, de la toupie (un miroir refait toutes les 5 images).
- `moteur13` : son des moteurs ; `mot13` coupe la boucle `diesel` partagée, que la voiture de passage remettait à zéro.
- `cab13` : cabines fermées. Sortie : poignée (`q.ph`, elle était mal placée) ou bouton B tenu 0,7 s.

## Lot 19 : vraie charpente du garage (1er janvier 2027)
- `CH14` : ferme en chêne décrite par profils (entrait, poinçon, arbalétriers, contrefiches, moises), tenons et mortaises compris. `fermeG` la remonte debout.
- `tailler()` : bois brut en longueur du commerce, trait, scie circulaire (`circulaire`, geste `sciec`, on suit la ligne), tenon au ciseau, `mortaiseuse` (`mortm`), emboîtage au marteau, boulons des moises, chevilles (`BOITE14`, `glisse14`).
- Étapes nouvelles : « Sablières du garage » (avant la ferme), « Monter le bois du garage » (au Manitou, `PAQ14`).
- `pannes()` : échantignoles, pannes couchées dans la pente. `solivage()` : `debit14` + `banc14`, mesure, trait et coupe dehors sur du 6 m.

## Lot 20 : toit (1er janvier 2027)
- `truss` : arbalétriers coupés d'aplomb (`chev`), au nu du bandeau ; chevrons du garage pareil.
- `volige()` : échelles de débord aux pignons, bandeau, voliges toutes de même longueur, livrées à plat, posées dans n'importe quel ordre, bouts coupés d'un trait (`sciec`).
- `TT14` : haut du bandeau ; gouttière réglée dessus ; bande d'égout pliée, 2 cm dans la gouttière.

## Lot 21 : maçonnerie et façade (1er janvier 2027)
- Volets roulants : `VR14` dit quelles ouvertures en ont un. `demiL14` : demi-linteau creux, aligné dehors, 20 cm d'appui. `menuis` : bloc-baie (fenêtre, coulisses et volet enroulé livrés ensemble). `volets()` : tablier et interrupteur seulement.
- Cours anglaises : membrane ouverte au cutter devant le trou, grille devant la membrane, terre ouverte dans le shader du sol (`couU`).
- Bande d'enduit du soubassement : collée au mur, angles fermés.
- `proj14` : machine à projeter avec trémie et sacs ; `relie14` : tuyaux reliés à la toupie (`vient(1)` = sans flèche) et à la machine, qui font le tour de la maison.

## Lot 22 : chauffage et eau chaude (1er janvier 2027)
- `per14` : tube PER rouge mat, marqué. `heat()` : plan projeté au sol (`plan14`), `undo()` rembobine (bouton A tenu).
- Pompe à chaleur : le mur se perce en premier.
- Ballon : `etabli14`, `cuivre14` (couper, ébavurer, cintrer, décapant, chalumeau, étain, porter, fixer), `planC14` dessine le plan, outil `cintreuse`.

## Lot 23 : toutes les étapes comparées au vrai chantier (1er janvier 2027, 21 h 43)
Demande du joueur : vérifier toutes les étapes de toutes les maisons, surtout le placo, et faire comme en vrai. Le code porte le suffixe `19`.
- **Ordre** (bloc « l'ordre d'un vrai chantier », après la création de `ST`, `place19(de, à, avant)`) : remblai après la dalle ; étage construit avant le carrelage et les peintures ; peinture avant ragréage et parquet ; tableau câblé après le tirage des gaines. Attention : `ST.findIndex(t)` suit toujours le nouvel ordre, ne jamais comparer à un numéro d'étape.
- **`VRAI19[titre](L)`** : appelé par `place().init` juste après `list()`. Ajoute ou déplace des pièces et des gestes sans toucher à la fonction d'origine (cales d'enrobage, enduit noir, étais, aciers, décapant, mortier avant la pierre…).
- **Placo** : `LIG19` (lignes d'ossature), `joints19(s)` (joints sur les montants, plaques de 1,20 m), `ZF19` (fourrures, 60 cm au plus), `plafond19` (joints décalés). `placo(1)` = plafond, doublages, première face ; laine ; `placo(2)` = deuxième face (`face2`). Étapes « Plafond et première face » et « Fermer les cloisons » (ancien nom converti). Une vis tous les 60 cm en hauteur (30 en vrai), trois rangs par plaque.
- **Bandes** : enduit, bande, serrage ; plafond, angles, deuxième passe (`BPL19` = joints du plafond). `skin` ne peint plus de faux joints.
- **Douche** : « Receveur de douche » avant la faïence, puis « Poser la douche » (colonne et paroi).
- **Vis** : la place d'une vis effacée est réutilisée (`K.vis.lib`), sinon plus rien ne s'affichait après 1500.
- Pas fait : 30 cm entre les vis, séchages (refusés par le joueur), coffrage en planches des rampants.
- Essais : `lot19-etapes.js` (toutes les étapes, points valides), `lot19.js` (T=[["étape",nombre de gestes]]), `lot19-marche.js`. Rien d'essayé dans un vrai casque.

## Lot 24 : au peigne fin, maison par maison (1er janvier 2027, 22 h 56)
Demande du joueur : corriger la liste annoncée, puis tout revoir dans le détail. Suffixe `24`.
- **`regle24(titre, L)`** : appelé par `place().init` après `VRAI19`. `communes` = règles par nom de pièce (mortier avant la pièce, percer avant un gond ou une cheville, cales et aplomb des vitres, crochet avant l'ardoise, lames de parquet une par une) ; `P1[titre]` = ce qui est propre à une étape. Une erreur dans une règle est écrite dans la console et n'arrête pas le jeu.
- Aides : `avant` (glisser des gestes), `rep` (une passe de plus sans nouvelle pièce), `fond` (creuser et couler une fondation), `volige24` (copie en bois ou en film sous une couverture), `unParUn` (rang en blocs), `lames24`, `sanit` (WC, lavabo, baignoire).
- `tmp24(objet)` : objet provisoire (coffrage, cintre), retiré à l'étape suivante.
- Étape nouvelle « WC et lavabo » (`sanitaires24`), avant la cuisine, quand l'eau de la rue est branchée. `meub24()` remplace `furn.length` (les sanitaires ne comptent pas comme meubles).
- Ordre : génoise avant la volige, encadrements avant le mur en pierre, fenêtres de toit et lucarnes avant les tuiles.
- Corrigé au passage : bande d'écran de toit manquante dans les maisons à forte pente (`nbE`), bois qui traversait les tuiles des lucarnes, sacs de sable posés sur le puits ou la fontaine (`place24`).
- `MOTS24` : le pourquoi des gestes, ajouté aux consignes.
- Essais : `lot24.js` (T=[["étape",gestes,[vue]]], photos à mi-parcours et à la fin), `lot24-position.js` (pièces et gestes mal placés).

## Lot 25 : ville en vrais gestes, tout pièce par pièce, fluidité, plus rien ne se traverse (nuit du 1er au 2 janvier 2027)
Demandes : « je veux rien simplifier », « je suis à maximum 20 images par seconde », « que plus rien ne soit possible à traverser », « améliore les graphismes ». Suffixe `25`.
- **Ville** : chaque pièce d'une mission (`mini8`) a une suite de gestes `ph` ; `G25` = dictionnaire des gestes, `R25` = règles communes, `VILLE25` = règles par chantier, `regle25(S,g,id,c)` appelée à la fin de chaque générateur, `aide25` = aides, `trace25` = mortier, vis, joints laissés par les gestes. Parties en cours : reprises par nom d'étape (`MI.ti`).
- **Maisons** : `ECLA25` / `eclate25` posent un par un pierres, agglos, briques, ardoises, tuiles, rondins, madriers, lames de bardage et de lambris. La pièce groupée remplace les petites quand tout est posé. Vis de placo tous les 30 cm.
- **Tas** : `droit25` couche vraiment à plat une pièce en biais (les plaques sous le toit faisaient une tour de 10 m) ; `ranger25` fait plusieurs piles de 1,20 m au plus, loin des portes et de l'endroit où l'on travaille ; `debout25` laisse arbres et plantes debout.
- **Fluidité** :
  - `cuit25` : la ville et les maisons voisines cuites par matière et par secteur (`voisins` au chantier, `rend` en ville). Appelé dans `step` **et** dans `ville.step`.
  - `fonte` fond aussi les objets de la scène ; `updateMatrixWorld` ne recalcule que ce qui a bougé.
  - `voir7.murs25` : parpaings et joints enfermés ou enterrés ; `plat25` : dalles plates ; treillis et tuyaux noyés (`enterre`) ; `sol25` : terrain allégé là où il est plat, un point sur deux vu de l'intérieur, maillage fin dès qu'on creuse. Leur ombre reste.
  - Un paquet cuit porte `cu9` : ne jamais le refondre (ses tableaux sont vidés).
- **Ne plus traverser** :
  - `solide7` débordait (60 000 triangles) dans une maison meublée : tout ce qui venait après n'était plus dur. `fin9` remplace les petits triangles par un par case de 2,2 cm.
  - `garde7.tronc` : en marche réelle, le corps suit la tête à 30 cm près ; on peut se pencher, pas passer.
  - Outils : ils restent devant le mur ou sur la dalle, main comprise, quelle que soit leur longueur (`recule`, `sT.mx`) ; près du point à travailler ils restent à la main. Jamais l'outil d'un côté du mur et le joueur de l'autre.
  - Aspirateur : la cuve suit le chemin du joueur (`CH25`) ; un deuxième tuyau libre (`cable12`) traversait les murs, il est supprimé.
  - Portes d'entrée et de service : à la poignée seulement ; les portes intérieures s'ouvrent encore en les poussant.
- **Images** : lumière du jour au pied des baies (`jour25`), ombres des pièces remontées au-dessus du parquet (elles étaient cachées dessous), feuillages éclairés des deux côtés.
- Essais `lot25-*.js` (à assembler avec `mk.py`, `UA=1` = réglages du casque) : `vil2` et `joue` (ville), `vrai` (vraie partie : chantier, ville, retour), `cmp` + `dif.py` (photos avant/après), `tri9` (triangles par objet), `perf28`, `js`, `me` (mémoire), `trav`/`tr26` (marcher contre tout), `pen`/`asp` (outils contre mur et dalle), `cont` (l'outil touche encore ce qu'il travaille), `pile`/`tas`, `ecv` (photo à mi-pose), `gr` (pièces encore groupées). Un seul navigateur à la fois : la mémoire de la machine ne suffit pas pour deux. Rien d'essayé dans un vrai casque.
