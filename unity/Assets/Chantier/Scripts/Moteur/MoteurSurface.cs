using System;

namespace Chantier
{
    /// <summary>Une surface découpée en cases de 20 cm environ. Chaque case est faite quand l'outil passe dessus.</summary>
    public sealed class MoteurSurface
    {
        readonly bool[] faites;
        public int Colonnes { get; }
        public int Lignes { get; }
        public float Largeur { get; }
        public float Hauteur { get; }
        public int Nombre => faites.Length;
        public int Faites { get; private set; }
        public float Avancement => Nombre == 0 ? 1f : Faites / (float)Nombre;

        /// <summary>Une case vient d'être faite (numéro de la case).</summary>
        public event Action<int> CaseFaite;

        public MoteurSurface(float largeur, float hauteur, float pas = .2f)
        {
            Largeur = Math.Max(0f, largeur);
            Hauteur = Math.Max(0f, hauteur);
            Colonnes = Math.Max(1, (int)Math.Ceiling(Largeur / pas));
            Lignes = Math.Max(1, (int)Math.Ceiling(Hauteur / pas));
            faites = new bool[Colonnes * Lignes];
        }

        public bool EstFaite(int i) => faites[i];

        public void Centre(int i, out float u, out float v)
        {
            u = (i % Colonnes + .5f) * Largeur / Colonnes;
            v = (i / Colonnes + .5f) * Hauteur / Lignes;
        }

        /// <summary>Passe un outil rond de rayon r au point (u, v), en mètres depuis le coin. Vrai si du travail a été fait.</summary>
        public bool Passer(float u, float v, float r)
        {
            float cu = Largeur / Colonnes, cv = Hauteur / Lignes;
            if (cu <= 0f || cv <= 0f) return false;
            int a = Math.Max(0, (int)Math.Floor((u - r) / cu)), b = Math.Min(Colonnes - 1, (int)Math.Floor((u + r) / cu));
            int c = Math.Max(0, (int)Math.Floor((v - r) / cv)), d = Math.Min(Lignes - 1, (int)Math.Floor((v + r) / cv));
            var fait = false;
            for (var y = c; y <= d; y++)
                for (var x = a; x <= b; x++)
                {
                    var i = y * Colonnes + x;
                    if (faites[i]) continue;
                    Centre(i, out var pu, out var pv);
                    if ((pu - u) * (pu - u) + (pv - v) * (pv - v) > r * r) continue;
                    faites[i] = true;
                    Faites++;
                    fait = true;
                    CaseFaite?.Invoke(i);
                }
            return fait;
        }
    }
}
