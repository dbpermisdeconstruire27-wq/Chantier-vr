using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

namespace Chantier
{
    /// <summary>
    /// Une maison et son avancement. Lit etapes.json et les formes dans Resources/maisons/&lt;nom&gt;,
    /// et montre le chantier tel qu'il est au début de n'importe quelle étape.
    /// </summary>
    public sealed class Maison : MonoBehaviour
    {
        /// <summary>Les étapes finies sont regroupées par paquets de dix.</summary>
        const int Paquet = 10;

        [SerializeField] string nom = "famille";

        public MaisonDonnees Donnees { get; private set; }
        public int Etape { get; private set; } = -1;
        public bool EnChargement { get; private set; }
        public float Chargement { get; private set; }
        public string Nom => nom;
        public event Action<int> EtapePrete;

        Chronologie chronologie;
        readonly Dictionary<int, Transform> paquets = new Dictionary<int, Transform>();
        Transform solides;

        void Awake() => Lire();

        void Lire()
        {
            if (Donnees != null) return;
            var t = Resources.Load<TextAsset>("maisons/" + nom + "/etapes");
            if (!t) { Debug.LogError("Fichier des étapes introuvable : Resources/maisons/" + nom + "/etapes.json"); enabled = false; return; }
            Donnees = JsonUtility.FromJson<MaisonDonnees>(t.text);
            chronologie = new Chronologie(Donnees);
            Resources.UnloadAsset(t);
        }

        public EtapeDonnees DonneesEtape(int i) => Donnees.etapes[i];

        public int Trouver(string titre)
        {
            Lire();
            return Array.FindIndex(Donnees.etapes, e => e.titre == titre);
        }

        public void Aller(int etape)
        {
            Lire();
            if (Donnees == null || EnChargement) return;
            StartCoroutine(Construire(Mathf.Clamp(etape, 0, Donnees.etapes.Length)));
        }

        IEnumerator Construire(int etape)
        {
            EnChargement = true;
            Chargement = 0f;
            // quels paquets changent entre l'étape affichée et celle qu'on veut ?
            var refaire = new List<int>();
            var dernier = PaquetDe(etape - 1);
            for (var p = -1; p <= dernier; p++)
                if (Etape < 0 || !paquets.ContainsKey(p) || Change(p, Etape, etape)) refaire.Add(p);
            foreach (var p in new List<int>(paquets.Keys))
                if (p > dernier) { Fusion.Jeter(paquets[p]); paquets.Remove(p); }

            for (var i = 0; i < refaire.Count; i++)
            {
                yield return UnPaquet(refaire[i], etape);
                Chargement = (i + 1f) / refaire.Count;
            }
            Solides(etape);
            Etape = etape;
            EnChargement = false;
            yield return Resources.UnloadUnusedAssets();
            EtapePrete?.Invoke(etape);
        }

        static int PaquetDe(int etape) => etape < 0 ? -1 : etape / Paquet;

        bool Change(int paquet, int avant, int apres)
        {
            var a = Mathf.Min(avant, apres);
            var b = Mathf.Max(avant, apres);
            for (var e = a; e < b; e++)
                foreach (var t in chronologie.EtapesTouchees(e))
                    if (PaquetDe(t) == paquet) return true;
            return false;
        }

        IEnumerator UnPaquet(int p, int etape)
        {
            var noms = new List<KeyValuePair<int, string>>();
            if (p < 0) noms.Add(new KeyValuePair<int, string>(-1, "terrain"));
            else
                for (var e = p * Paquet; e < (p + 1) * Paquet && e < etape && e < Donnees.etapes.Length; e++)
                    if (!string.IsNullOrEmpty(Donnees.etapes[e].fichier)) noms.Add(new KeyValuePair<int, string>(e, Donnees.etapes[e].fichier));

            var vivants = new List<GameObject>();
            var instances = new List<GameObject>();
            foreach (var n in noms)
            {
                var q = Resources.LoadAsync<GameObject>("maisons/" + nom + "/formes/" + n.Value);
                yield return q;
                if (!(q.asset is GameObject modele)) { Debug.LogWarning("Formes absentes : " + n.Value); continue; }
                var o = Instantiate(modele, transform, false);
                instances.Add(o);
                foreach (Transform t in Racine(o.transform))
                    if (chronologie.Visible(t.name, n.Key, etape)) vivants.Add(t.gameObject);
            }
            var g = new GameObject(p < 0 ? "Terrain" : "Étapes " + p * Paquet + " à " + ((p + 1) * Paquet - 1)).transform;
            g.SetParent(transform, false);
            Fusion.Regrouper(vivants, g, g.name);
            foreach (var o in instances) Destroy(o);
            if (paquets.TryGetValue(p, out var vieux)) Fusion.Jeter(vieux);
            paquets[p] = g;
            yield return null;
        }

        /// <summary>glTFast ajoute parfois un objet « Scene » au-dessus : on descend jusqu'aux vrais noms.</summary>
        public static Transform Racine(Transform t)
        {
            while (t.childCount == 1 && !EstUnNom(t.GetChild(0).name)) t = t.GetChild(0);
            return t;
        }

        static bool EstUnNom(string n) => n.Length > 4 && (n[0] == 'p' || n[0] == 'd' || n[0] == 's') && n.IndexOf('_') > 0;

        /// <summary>La forme d'une pièce, prête à être prise en main. L'appelant en devient propriétaire.</summary>
        public GameObject Forme(int etape, string id)
        {
            var f = Donnees.etapes[etape].fichier;
            if (string.IsNullOrEmpty(f)) return null;
            if (modeleEtape != etape)
            {
                modele = Resources.Load<GameObject>("maisons/" + nom + "/formes/" + f);
                modeleEtape = etape;
            }
            if (!modele) return null;
            var t = Racine(modele.transform).Find(id);
            if (!t) return null;
            var o = Instantiate(t.gameObject);
            o.name = id;
            return o;
        }

        GameObject modele;
        int modeleEtape = -1;

        // ---- ce qui arrête le joueur et les outils ----

        void Solides(int etape)
        {
            if (solides) Destroy(solides.gameObject);
            solides = new GameObject("Solides").transform;
            solides.SetParent(transform, false);
            Boite("Sol du terrain", new Vector3(0f, -.25f, 0f), new Vector3(400f, .5f, 400f));
            for (var e = 0; e < etape && e < Donnees.etapes.Length; e++)
            {
                var P = Donnees.etapes[e].pieces;
                if (P == null) continue;
                foreach (var p in P)
                {
                    if (p.sans_forme || p.taille == null) continue;
                    if (!chronologie.Visible(p.id, e, etape) && !chronologie.Visible(p.id + "_fin", e, etape)) continue;
                    var s = Repere.Taille(p.taille);
                    // trop petit pour arrêter quelqu'un, ou en biais et trop grand (une pente de toit)
                    if (Mathf.Max(s.x, Mathf.Max(s.y, s.z)) < .12f || (s.x > 1.2f && s.y > 1.2f && s.z > 1.2f)) continue;
                    Boite(p.id, Repere.Point(p.centre), new Vector3(Mathf.Max(s.x, .02f), Mathf.Max(s.y, .02f), Mathf.Max(s.z, .02f)));
                }
            }
        }

        void Boite(string n, Vector3 centre, Vector3 taille)
        {
            var o = new GameObject(n) { layer = Couches.Monde };
            o.transform.SetParent(solides, false);
            var b = o.AddComponent<BoxCollider>();
            b.center = centre;
            b.size = taille;
        }
    }

    /// <summary>Couches de physique utilisées par le jeu. Les couches 20 à 22 sont libres dans un projet neuf.</summary>
    public static class Couches
    {
        public const int Monde = 20;
        public const int Main = 21;
        public const int Joueur = 22;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
        static void Regler()
        {
            Physics.IgnoreLayerCollision(Main, Main, true);
            Physics.IgnoreLayerCollision(Main, Joueur, true);
        }
    }
}
