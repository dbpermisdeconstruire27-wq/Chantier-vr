using UnityEngine;

namespace Chantier
{
    /// <summary>Choisit l'étape de départ de la scène d'essai et pose le joueur au bon endroit.</summary>
    public sealed class Depart : MonoBehaviour
    {
        [SerializeField] Maison maison;
        [SerializeField] Joueur joueur;
        [SerializeField] Panneau panneau;
        [Tooltip("Titre exact d'une étape. Vide : on reprend la partie.")]
        [SerializeField] string etape = "";
        [Tooltip("Où se tient le joueur, en mètres, dans le repère du jeu en ligne.")]
        [SerializeField] Vector3 place = new Vector3(6f, 0f, 9f);

        public void Brancher(Maison m, Joueur j, Panneau p, string e, Vector3 ou) { maison = m; joueur = j; panneau = p; etape = e; place = ou; }

        void Start()
        {
            maison.EtapePrete += Placer;
            panneau.Dire("Chargement du chantier", "");
            var i = string.IsNullOrEmpty(etape) ? PlayerPrefs.GetInt("chantier-" + maison.Nom, 0) : maison.Trouver(etape);
            maison.Aller(Mathf.Max(0, i));
        }

        void Update() { if (maison.EnChargement) panneau.Dire("Chargement du chantier", Mathf.RoundToInt(maison.Chargement * 100f) + " %"); }

        void Placer(int e)
        {
            maison.EtapePrete -= Placer;
            var p = Repere.Point(new[] { place.x, place.y, place.z });
            joueur.Placer(maison.transform.TransformPoint(p) + Vector3.up * .05f, 200f);
            panneau.Invoke(nameof(Panneau.Rappeler), .3f);
        }
    }
}
