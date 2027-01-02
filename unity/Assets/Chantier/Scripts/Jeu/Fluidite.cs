using System;
using System.Collections.Generic;
using UnityEngine;

namespace Chantier
{
    /// <summary>Le même test de 40 secondes que dans le jeu en ligne, pour comparer les deux chiffres.</summary>
    public sealed class Fluidite : MonoBehaviour
    {
        [SerializeField] Panneau panneau;
        [SerializeField] Manette droite;
        [SerializeField] float duree = 40f;
        readonly List<float> images = new List<float>();
        float reste;
        float tenu;

        public void Brancher(Panneau p, Manette d) { panneau = p; droite = d; }

        void Update()
        {
            if (reste > 0f)
            {
                reste -= Time.unscaledDeltaTime;
                images.Add(Time.unscaledDeltaTime);
                if (reste <= 0f) Fini();
                return;
            }
            // bouton A gardé deux secondes : le test commence
            tenu = droite.BoutonBas && !droite.Gachette ? tenu + Time.unscaledDeltaTime : 0f;
            if (tenu < 2f) return;
            tenu = 0f;
            images.Clear();
            reste = duree;
            panneau.Dire("Test de fluidité", "Regarde autour de toi et marche dans la maison pendant 40 secondes.");
        }

        void Fini()
        {
            var r = Resume(images);
            panneau.Dire("Résultat", r);
            panneau.Rappeler();
            Debug.Log("Fluidité : " + r.Replace('\n', ' '));
        }

        public static string Resume(List<float> images)
        {
            if (images.Count == 0) return "Aucune image mesurée";
            var t = images.ToArray();
            Array.Sort(t);
            var somme = 0f;
            foreach (var x in t) somme += x;
            var pire = t[Math.Min(t.Length - 1, (int)(t.Length * .95f))];
            return "Images par seconde, en moyenne : " + Math.Round(t.Length / somme) +
                   "\nDans les moments difficiles : " + Math.Round(1f / pire) +
                   "\nImage la plus lente : " + Math.Round(t[t.Length - 1] * 1000f) + " ms";
        }
    }
}
