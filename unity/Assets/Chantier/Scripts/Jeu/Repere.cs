using UnityEngine;

namespace Chantier
{
    /// <summary>
    /// Le jeu en ligne compte en repère « main droite », Unity en « main gauche ».
    /// glTFast retourne l'axe X en lisant les formes : on fait pareil pour les nombres du fichier des étapes.
    /// </summary>
    public static class Repere
    {
        public static Vector3 Point(float[] v) => v == null || v.Length < 3 ? Vector3.zero : new Vector3(-v[0], v[1], v[2]);
        public static Vector3 Direction(float[] v) => v == null || v.Length < 3 ? Vector3.up : new Vector3(-v[0], v[1], v[2]).normalized;
        public static Vector3 Taille(float[] v) => v == null || v.Length < 3 ? Vector3.zero : new Vector3(v[0], v[1], v[2]);
    }
}
