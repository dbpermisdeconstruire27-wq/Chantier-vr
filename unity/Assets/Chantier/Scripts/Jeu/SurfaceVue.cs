using System.Collections.Generic;
using UnityEngine;

namespace Chantier
{
    /// <summary>Montre ce qu'il reste à couvrir par de petits carreaux qui s'effacent : un seul dessin par surface.</summary>
    public sealed class SurfaceVue
    {
        public MoteurSurface Moteur { get; }
        readonly Vector3 origine, u, v, n;
        readonly GameObject objet;
        readonly Mesh mesh;
        readonly List<Vector3> points = new List<Vector3>();
        bool change;

        public SurfaceVue(SurfaceDonnees d, Transform parent, Material matiere)
        {
            Moteur = new MoteurSurface(d.largeur, d.hauteur);
            origine = Repere.Point(d.origine);
            u = Repere.Direction(d.u);
            v = Repere.Direction(d.v);
            n = Repere.Direction(d.normale);
            mesh = new Mesh { name = "Reste à faire", indexFormat = UnityEngine.Rendering.IndexFormat.UInt32 };
            mesh.MarkDynamic();
            objet = new GameObject("Reste à faire " + d.nom);
            objet.transform.SetParent(parent, false);
            objet.AddComponent<MeshFilter>().sharedMesh = mesh;
            var r = objet.AddComponent<MeshRenderer>();
            r.sharedMaterial = matiere;
            r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            var I = new int[Moteur.Nombre * 6];
            const float c = .018f;
            // le tour du carreau dépend du sens de la surface, pour que la face visible soit du côté du joueur
            var direct = Vector3.Dot(Vector3.Cross(v, u), n) > 0f;
            for (var i = 0; i < Moteur.Nombre; i++)
            {
                Moteur.Centre(i, out var a, out var b);
                var p = origine + u * a + v * b + n * .006f;
                points.Add(p - u * c - v * c); points.Add(p + u * c - v * c); points.Add(p + u * c + v * c); points.Add(p - u * c + v * c);
                int k = i * 6, s = i * 4;
                I[k] = s; I[k + 1] = direct ? s + 2 : s + 1; I[k + 2] = direct ? s + 1 : s + 2;
                I[k + 3] = s; I[k + 4] = direct ? s + 3 : s + 2; I[k + 5] = direct ? s + 2 : s + 3;
            }
            mesh.SetVertices(points);
            mesh.triangles = I;
            mesh.RecalculateBounds();
            Moteur.CaseFaite += i =>
            {
                for (var j = 1; j < 4; j++) points[i * 4 + j] = points[i * 4];      // un carreau sans surface ne se dessine plus
                change = true;
            };
        }

        /// <summary>Passe l'outil dont la pointe est en <paramref name="p"/> (repère de la maison).</summary>
        public bool Passer(Vector3 p, float rayon)
        {
            var d = p - origine;
            if (Mathf.Abs(Vector3.Dot(d, n)) > .12f) return false;
            var fait = Moteur.Passer(Vector3.Dot(d, u), Vector3.Dot(d, v), rayon);
            if (change) { mesh.SetVertices(points); change = false; }
            return fait;
        }

        public void Jeter()
        {
            if (mesh) Object.Destroy(mesh);
            if (objet) Object.Destroy(objet);
        }
    }
}
