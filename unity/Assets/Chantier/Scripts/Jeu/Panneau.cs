using System.Text;
using UnityEngine;

namespace Chantier
{
    /// <summary>Un petit panneau de texte, posé devant le joueur quand on le demande (bouton X).</summary>
    public sealed class Panneau : MonoBehaviour
    {
        [SerializeField] TextMesh titre;
        [SerializeField] TextMesh texte;
        [SerializeField] Transform tete;
        [SerializeField] Manette gauche;
        bool appuye;

        public void Brancher(TextMesh a, TextMesh b, Transform t, Manette g) { titre = a; texte = b; tete = t; gauche = g; }

        void Start() => Invoke(nameof(Rappeler), .5f);

        void Update()
        {
            if (gauche.BoutonBas && !appuye) Rappeler();
            appuye = gauche.BoutonBas;
        }

        public void Rappeler()
        {
            var f = tete.forward; f.y = 0f;
            if (f.sqrMagnitude < 1e-4f) f = Vector3.forward;
            f.Normalize();
            transform.SetPositionAndRotation(tete.position + f * 1.3f + Vector3.down * .25f, Quaternion.LookRotation(f));
        }

        public void Dire(string a, string b)
        {
            titre.text = a;
            texte.text = Couper(b, 52);
        }

        /// <summary>Coupe les lignes entre deux mots : TextMesh ne le fait pas tout seul.</summary>
        public static string Couper(string s, int largeur)
        {
            var r = new StringBuilder();
            foreach (var ligne in (s ?? "").Split('\n'))
            {
                var n = 0;
                foreach (var mot in ligne.Split(' '))
                {
                    if (n > 0 && n + 1 + mot.Length > largeur) { r.Append('\n'); n = 0; }
                    else if (n > 0) { r.Append(' '); n++; }
                    r.Append(mot);
                    n += mot.Length;
                }
                r.Append('\n');
            }
            return r.ToString().TrimEnd('\n');
        }
    }
}
