using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace Chantier
{
    /// <summary>
    /// Regroupe les objets finis par matière et par morceau de terrain : beaucoup moins de dessins par image.
    /// C'est ce qui a le plus aidé dans le jeu en ligne.
    /// </summary>
    public static class Fusion
    {
        const float Case = 7f;          // mètres ; assez petit pour que ce qui est derrière le joueur ne soit pas dessiné
        const int PointsMax = 60000;

        struct Cle
        {
            public Material Matiere; public int X; public int Z; public bool Retourne;
            public override int GetHashCode() => (Matiere ? Matiere.GetInstanceID() : 0) * 31 + X * 7919 + Z * 104729 + (Retourne ? 1 : 0);
            public override bool Equals(object o) => o is Cle c && c.Matiere == Matiere && c.X == X && c.Z == Z && c.Retourne == Retourne;
        }

        public static void Regrouper(IEnumerable<GameObject> sources, Transform parent, string nom)
        {
            var tas = new Dictionary<Cle, List<CombineInstance>>();
            var compte = new Dictionary<Cle, int>();
            var serie = 0;
            foreach (var s in sources)
                foreach (var f in s.GetComponentsInChildren<MeshFilter>(false))
                {
                    var r = f.GetComponent<MeshRenderer>();
                    var m = f.sharedMesh;
                    if (!r || !r.enabled || !m) continue;
                    var M = f.transform.localToWorldMatrix;
                    var c = r.bounds.center;
                    var mats = r.sharedMaterials;
                    for (var i = 0; i < m.subMeshCount && i < mats.Length; i++)
                    {
                        var k = new Cle { Matiere = mats[i], X = Mathf.FloorToInt(c.x / Case), Z = Mathf.FloorToInt(c.z / Case), Retourne = M.determinant < 0f };
                        if (!tas.TryGetValue(k, out var L)) { tas[k] = L = new List<CombineInstance>(); compte[k] = 0; }
                        if (L.Count > 0 && compte[k] + m.vertexCount > PointsMax) { Poser(k, L, parent, nom + "_" + serie++); L.Clear(); compte[k] = 0; }
                        L.Add(new CombineInstance { mesh = m, subMeshIndex = i, transform = parent.worldToLocalMatrix * M });
                        compte[k] += m.vertexCount;
                    }
                }
            foreach (var q in tas) if (q.Value.Count > 0) Poser(q.Key, q.Value, parent, nom + "_" + serie++);
        }

        static void Poser(Cle k, List<CombineInstance> L, Transform parent, string nom)
        {
            var mesh = new Mesh { name = nom, indexFormat = IndexFormat.UInt32 };
            mesh.CombineMeshes(L.ToArray(), true, true, false);
            if (mesh.vertexCount < 65535) mesh.indexFormat = IndexFormat.UInt16;
            mesh.UploadMeshData(true);      // la copie en mémoire ne sert plus
            var o = new GameObject(nom) { isStatic = false };
            o.transform.SetParent(parent, false);
            o.AddComponent<MeshFilter>().sharedMesh = mesh;
            var r = o.AddComponent<MeshRenderer>();
            r.sharedMaterial = k.Matiere;
            r.lightProbeUsage = LightProbeUsage.Off;
            r.reflectionProbeUsage = ReflectionProbeUsage.Simple;
        }

        /// <summary>Supprime un groupe et rend la mémoire de ses formes.</summary>
        public static void Jeter(Transform groupe)
        {
            if (!groupe) return;
            foreach (var f in groupe.GetComponentsInChildren<MeshFilter>(true)) if (f.sharedMesh) Object.Destroy(f.sharedMesh);
            Object.Destroy(groupe.gameObject);
        }
    }
}
