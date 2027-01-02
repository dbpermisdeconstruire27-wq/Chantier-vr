using System.Collections.Generic;

namespace Chantier
{
    /// <summary>Dit ce qui est visible au début de chaque étape, à partir des listes « apparaît » et « disparaît ».</summary>
    public sealed class Chronologie
    {
        readonly Dictionary<string, int> mort = new Dictionary<string, int>();
        readonly MaisonDonnees maison;

        public Chronologie(MaisonDonnees maison)
        {
            this.maison = maison;
            for (var i = 0; i < maison.etapes.Length; i++)
                if (maison.etapes[i].disparait != null)
                    foreach (var id in maison.etapes[i].disparait)
                        // un même nom ne disparaît qu'une fois ; on garde la première
                        if (!mort.ContainsKey(id)) mort[id] = i;
        }

        public int NombreEtapes => maison.etapes.Length;

        /// <summary>Vrai si cet objet, sorti avec l'étape <paramref name="naissance"/> (-1 pour le terrain), se voit au début de l'étape <paramref name="etape"/>.</summary>
        public bool Visible(string id, int naissance, int etape) =>
            naissance < etape && (!mort.TryGetValue(id, out var m) || m >= etape);

        /// <summary>Étapes dont les formes doivent être refaites quand l'étape <paramref name="etape"/> se termine.</summary>
        public HashSet<int> EtapesTouchees(int etape)
        {
            var S = new HashSet<int> { etape };
            var D = maison.etapes[etape].disparait;
            if (D != null) foreach (var id in D) S.Add(Naissance(id));
            return S;
        }

        /// <summary>L'étape d'où vient un objet : p045_3 et d045_3 viennent de l'étape 45, sd000_3 du terrain.</summary>
        public static int Naissance(string id)
        {
            if (string.IsNullOrEmpty(id) || id[0] == 's') return -1;
            var n = 0;
            var i = 1;
            for (; i < id.Length && id[i] >= '0' && id[i] <= '9'; i++) n = n * 10 + (id[i] - '0');
            return i > 1 ? n : -1;
        }
    }
}
