# Chantier VR, version Unity (préparation)

Cette branche prépare le passage sur Unity. **Le jeu en ligne n'est pas touché** : il reste sur la branche `main`.

Rien ici n'a encore été ouvert dans Unity ni essayé dans un casque. Ce qui est vérifié est écrit plus bas.

## Ce qu'il y a dedans
- `Assets/Chantier/Resources/maisons/famille` : la maison de famille sortie du jeu en ligne.
  - `etapes.json` : les 191 étapes dans l'ordre, avec leur texte, leurs fournitures, leurs pièces, et pour chaque pièce sa place, sa taille, les gestes, l'outil et les points de travail.
  - `formes/*.glb` : ce qui apparaît à chaque étape, en 3D. `terrain.glb` est le terrain de départ.
- `Assets/Chantier/Resources/maisons/<autre maison>/etapes.json` : les cinq autres maisons, sans les formes (trop lourd). `Sortie/maison.js` les refait en quelques minutes.
- `Assets/Chantier/Resources/commun` : outils, engins et liste des gestes.
- `Assets/Chantier/Resources/textures` : les images des matières.
- `Assets/Chantier/Scripts/Moteur` : les règles du jeu (rangs, pièces, gestes, surfaces, reprise de la partie). Ne dépend pas de Unity.
- `Assets/Chantier/Scripts/Jeu` : le joueur, les manettes, les outils tenus, la maison, le panneau, le test de fluidité.
- `Assets/Chantier/Installation` et `Editor` : le menu **Chantier** dans Unity.
- `Verification` : joue toutes les étapes sans casque et sans Unity.
- `Sortie` : les programmes qui sortent les données du jeu en ligne.

## Première ouverture, sur l'ordinateur
1. Unity Hub, éditeur **Unity 6** avec le module **Android Build Support** (avec SDK et JDK).
2. Créer un projet **Universal 3D** vide, puis copier le dossier `Assets/Chantier` dedans.
3. Menu **Chantier, 1. Installer les paquets**. Attendre la fin : Unity lit ensuite les formes, c'est long la première fois.
4. Menu **Chantier, 2. Vérifier les données**. Il doit dire 0 absente et 0 mal placée.
5. Menu **Chantier, 3. Créer les scènes d'essai** : agglos, placo, maison finie, partie.
6. Réglages du casque : Android, OpenXR, profil « Oculus Touch », Meta Quest, Vulkan, une seule passe pour les deux yeux, rendu fovéal. Claude peut faire cette partie avec la compétence Unity `create-xr`, si Unity est ouvert sur un ordinateur relié.
7. Brancher le casque en mode développeur, puis **Build And Run**.

## Commandes dans le casque
- Stick gauche : marcher. Stick droit : tourner.
- Poignée droite : prendre une pièce, la lâcher à sa place. Gâchette droite : travailler avec l'outil. Le marteau se donne pour de vrai.
- X : rappeler le panneau. A gardé deux secondes : test de fluidité de 40 secondes, à comparer avec celui du jeu en ligne.
- A et gâchette : passer une étape pas encore refaite.

## Ce qui est vérifié
- Tout le code se compile avec les bibliothèques Unity 2021.3 et l'éditeur 2020.2. Pas encore essayé avec Unity 6.
- `dotnet run --project Verification` joue toutes les étapes, pièce par pièce, et vérifie la reprise d'une partie, l'ordre des rangs et la place de chaque forme.
- Les fichiers `.glb` passent le vérificateur officiel du format sans erreur. Relus dans un autre programme, ils redonnent la même maison que le jeu (formes et places ; la lumière sera à refaire).

## Repères
- Les nombres de `etapes.json` sont dans le repère du jeu en ligne. `Repere.cs` les retourne comme glTFast : ne convertir nulle part ailleurs.
- Noms : `p045_3` est la pièce 3 de l'étape 45 ; `d045_3` un décor qui apparaît à la fin de l'étape 45 ; `sd000_3` le terrain ; `_fin` la forme finale d'une pièce qui change quand on la pose (rouleau déroulé, plaque recoupée).
- `disparait` : ce qui n'est plus là à la fin de l'étape. Les agglos et la laine y sont, car la forme finale du jeu les remplace.
- Étapes finies : regroupées par dix et par matière (`Fusion.cs`).
- `extras.effets` d'une matière : effets spéciaux du jeu en ligne à refaire (voir la suite).

## Reste à faire, dans l'ordre conseillé
1. Ouvrir le projet, corriger ce que Unity dira, mesurer la fluidité dans la maison finie.
2. Lumière : ciel, ombres cuites pour la maison finie, reflets. Effets à refaire : `terre` et `herbe` (le sol), `fac` (façade salie), `tui` (tuiles nuancées), `bois`, `mac`, `var`, `trou`, `vitre`, `rel`.
3. Mains avec les doigts, sacoche, téléphone des outils, tenir une longue pièce à deux mains.
4. Les 41 étapes sans gestes de la maison de famille : terre à creuser et à remettre, béton à couler, mortier à préparer, câbles et tuyaux à tirer, plancher chauffant, tuiles du toit, parquet, mises en route. Le fichier donne seulement la zone et le texte.
5. Gestes fins : visser en poussant, niveau à bulle, soudure, coupe sur mesure. Pour l'instant ils se font en tenant l'outil au bon endroit.
6. Camion et livraisons, engins à conduire, sons (fabriqués par le code du jeu en ligne : aucun fichier à reprendre).
7. Les cinq autres maisons, puis la ville, le bureau et les employés.

Un outil sans forme apparaît comme un simple manche. Les pièces en biais (rampants) n'arrêtent pas encore le joueur.
