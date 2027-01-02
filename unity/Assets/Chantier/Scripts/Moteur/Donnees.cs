using System;

namespace Chantier
{
    // Les fichiers etapes.json, outils.json et gestes.json, tels qu'ils sortent du jeu en ligne.
    // Les noms des champs sont ceux des fichiers : ne pas les changer.

    [Serializable] public class MaisonDonnees
    {
        public string maison;
        public string repere;
        public int version;
        public PlanDonnees plan;
        public EtapeDonnees[] etapes;
    }

    [Serializable] public class EtapeDonnees
    {
        public int n;
        public string titre;
        public string texte;
        /// <summary>place : des pièces à poser. brush, essai, dig, draw… : travail à la surface (creuser, peindre, compacter).</summary>
        public string genre;
        public string outil;
        /// <summary>Nom du fichier de formes, sans .glb. Vide si rien de nouveau n'apparaît.</summary>
        public string fichier;
        public FournitureDonnees[] fournitures;
        public float[] depot;
        public float niveau;
        public PieceDonnees[] pieces;
        /// <summary>Ce qui devient visible quand l'étape est finie, en plus des pièces.</summary>
        public string[] apparait;
        /// <summary>Ce qui n'est plus là quand l'étape est finie (coffrage retiré, rouleau déroulé…).</summary>
        public string[] disparait;
        public int triangles;
        /// <summary>Surfaces à couvrir : peindre, poncer, aspirer, enduire.</summary>
        public SurfaceDonnees[] surfaces;
        /// <summary>Pour les étapes pas encore traduites en gestes : où se passe le travail.</summary>
        public ZoneDonnees zone;
    }

    [Serializable] public class SurfaceDonnees
    {
        public string nom;
        public float[] origine;
        public float[] u;
        public float[] v;
        public float largeur;
        public float hauteur;
        public float[] normale;
    }

    [Serializable] public class ZoneDonnees { public float[] centre; public float[] taille; }

    [Serializable] public class FournitureDonnees { public string nom; public string combien; }

    [Serializable] public class PieceDonnees
    {
        public string id;
        public string nom;
        /// <summary>Les pièces d'un rang ne se posent qu'une fois le rang d'avant fini.</summary>
        public float rang;
        public float[] centre;
        public float[] taille;
        public bool sans_forme;
        public GesteDonnees[] gestes;
    }

    [Serializable] public class GesteDonnees
    {
        /// <summary>"poser" pour mettre la pièce en place, sinon le nom de l'outil.</summary>
        public string outil;
        public int fois;
        public PointDonnees[] points;
        public BoutDonnees[] bouts;
    }

    [Serializable] public class PointDonnees
    {
        public float[] p;
        public float[] n;
        public string geste;
        public float duree;
        public float[] a;
        public float[] b;
    }

    [Serializable] public class BoutDonnees { public float[] p; }

    [Serializable] public class PlanDonnees { public MurDonnees[] murs; public OuvertureDonnees[] ouvertures; public CloisonDonnees[] cloisons; }
    [Serializable] public class MurDonnees { public string nom; public string axe; public float c; public float a; public float b; }
    [Serializable] public class OuvertureDonnees { public string mur; public float a; public float b; public float bas; public float haut; }
    [Serializable] public class CloisonDonnees { public string axe; public float c; public float a; public float b; public PassageDonnees[] passages; }
    [Serializable] public class PassageDonnees { public float a; public float b; }

    [Serializable] public class CommunDonnees { public OutilDonnees[] outils; public EnginDonnees[] engins; }
    [Serializable] public class OutilDonnees { public string nom; public string fichier; public float[] bout; public float[] taille; public int triangles; }
    [Serializable] public class EnginDonnees { public string nom; public int triangles; public string[] parties; }

    [Serializable] public class ListeGestes { public GesteInfo[] gestes; }
    [Serializable] public class GesteInfo { public string nom; public string titre; public string aide; public float duree; public bool mouvement; }
}
