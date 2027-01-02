using System.Collections.Generic;
using UnityEngine;

namespace Chantier
{
    /// <summary>
    /// Fait jouer une étape « à pièces » : le tas, la pièce en main, l'emplacement à remplir, puis les gestes avec le bon outil.
    /// Les règles sont dans <see cref="MoteurEtape"/> ; ici on relie ces règles aux mains et aux formes.
    /// </summary>
    public sealed class Atelier : MonoBehaviour
    {
        [SerializeField] Maison maison;
        [SerializeField] Joueur joueur;
        [SerializeField] Manette gauche;
        [SerializeField] Manette droite;
        [SerializeField] Panneau panneau;
        [SerializeField] Material fantome;
        [SerializeField] Material repere;

        const float PortePose = .22f;       // à quelle distance de sa place une pièce s'accroche
        const float AnglePose = 32f;
        const float PorteBout = .055f;      // à quelle distance du point la pointe de l'outil travaille
        const int ReperesMax = 24;
        const int TasMax = 12;

        public MoteurEtape Moteur { get; private set; }
        public string OutilEnMain { get; private set; } = "";

        sealed class Vue { public MoteurEtape.EtatPiece Etat; public GameObject Objet; public GameObject Fantome; }

        readonly Dictionary<MoteurEtape.EtatPiece, Vue> vues = new Dictionary<MoteurEtape.EtatPiece, Vue>();
        readonly Dictionary<string, GesteInfo> gestes = new Dictionary<string, GesteInfo>();
        readonly Dictionary<string, OutilDonnees> outils = new Dictionary<string, OutilDonnees>();
        readonly List<Transform> reperes = new List<Transform>();
        readonly List<GameObject> tas = new List<GameObject>();
        ObjetTenu outil;
        ObjetTenu piece;
        MoteurEtape.EtatPiece portee;
        int etape = -1;
        float attente;
        Transform lot;
        readonly List<SurfaceVue> surfaces = new List<SurfaceVue>();

        public void Brancher(Maison m, Joueur j, Manette g, Manette d, Panneau p, Material f, Material r)
        {
            maison = m; joueur = j; gauche = g; droite = d; panneau = p; fantome = f; repere = r;
        }

        void Awake()
        {
            var g = Resources.Load<TextAsset>("commun/gestes");
            if (g) foreach (var x in JsonUtility.FromJson<ListeGestes>(g.text).gestes) gestes[x.nom] = x;
            var o = Resources.Load<TextAsset>("commun/outils");
            if (o) foreach (var x in JsonUtility.FromJson<CommunDonnees>(o.text).outils) outils[x.nom] = x;
        }

        void OnEnable() { if (maison) maison.EtapePrete += Commencer; }
        void OnDisable() { if (maison) maison.EtapePrete -= Commencer; }

        string Cle(int e) => "chantier-" + maison.Nom + "-" + e;

        void Commencer(int e)
        {
            Vider();
            etape = e;
            if (e >= maison.Donnees.etapes.Length) { panneau.Dire("Maison terminée", ""); return; }
            var d = maison.DonneesEtape(e);
            lot = new GameObject("Étape en cours").transform;
            lot.SetParent(maison.transform, false);
            Moteur = new MoteurEtape(d);
            foreach (var p in Moteur.Pieces)
            {
                var v = new Vue { Etat = p, Objet = p.Donnees.sans_forme ? null : maison.Forme(e, p.Donnees.id) };
                vues[p] = v;
                if (!v.Objet) continue;
                v.Objet.transform.SetParent(lot, false);
                v.Objet.transform.localPosition = Repere.Point(p.Donnees.centre);
                v.Objet.SetActive(p.Posee);
            }
            Moteur.PiecePosee += p => { var o = vues[p].Objet; if (o) { o.SetActive(true); Durcir(o); } };
            Moteur.PieceFinie += p => { PlayerPrefs.SetString(Cle(e), Moteur.Enregistrer()); };
            Moteur.EtapeFinie += () => { PlayerPrefs.DeleteKey(Cle(e)); PlayerPrefs.SetInt("chantier-" + maison.Nom, e + 1); PlayerPrefs.Save(); attente = 1.5f; };
            if (d.surfaces != null)
                foreach (var s in d.surfaces) surfaces.Add(new SurfaceVue(s, lot, repere));
            Moteur.Reprendre(PlayerPrefs.GetString(Cle(e), ""));
            RangerTas();
            Afficher();
        }

        /// <summary>Une pièce posée devient dure tout de suite.</summary>
        static void Durcir(GameObject o)
        {
            foreach (var f in o.GetComponentsInChildren<MeshFilter>())
            {
                if (!f.sharedMesh || f.GetComponent<Collider>()) continue;
                var b = f.gameObject.AddComponent<BoxCollider>();
                b.center = f.sharedMesh.bounds.center;
                b.size = Vector3.Max(f.sharedMesh.bounds.size, Vector3.one * .01f);
                f.gameObject.layer = Couches.Monde;
            }
        }

        void Vider()
        {
            Lacher();
            vues.Clear();
            foreach (var s in surfaces) s.Jeter();
            surfaces.Clear();
            foreach (var t in tas) if (t) Destroy(t);
            tas.Clear();
            if (lot) Destroy(lot.gameObject);
            foreach (var r in reperes) r.gameObject.SetActive(false);
            Moteur = null;
        }

        void Update()
        {
            if (Moteur == null || maison.EnChargement) return;
            if (attente > 0f)
            {
                attente -= Time.deltaTime;
                if (attente <= 0f) { Vider(); maison.Aller(etape + 1); }
                return;
            }
            if (surfaces.Count > 0) { Couvrir(); return; }
            if (Moteur.Pieces.Count == 0)
            {
                // creuser, couler, tirer des câbles… : pas encore refait dans Unity
                if (droite.BoutonBas && droite.GachetteAppuyee) attente = .01f;
                return;
            }
            Porter();
            Travailler();
        }

        // ---- prendre et poser ----

        void Porter()
        {
            if (droite.PoigneeAppuyee && !piece) Prendre();
            if (!piece) { MontrerPlaces(null); return; }

            var place = PlaceProche(out var ecart);
            MontrerPlaces(place);
            if (place != null && ecart < PortePose && Aligne(piece.transform.rotation))
            {
                if (droite.PoigneeLachee || droite.GachetteAppuyee)
                {
                    tas.Remove(piece.gameObject);
                    Destroy(piece.gameObject);
                    piece = null;
                    portee = null;
                    droite.Vibrer(.7f, .08f);
                    Moteur.Poser(place);
                    RangerTas();
                    Afficher();
                }
                return;
            }
            if (droite.PoigneeLachee) Lacher();
        }

        void Prendre()
        {
            GameObject choix = null;
            var mieux = .35f;
            foreach (var o in tas)
            {
                if (!o) continue;
                var d = Distance(o, droite.transform.position);
                if (d < mieux) { mieux = d; choix = o; }
            }
            if (!choix) return;
            RangerOutil();
            portee = choix.GetComponent<EtiquettePiece>().Etat;
            foreach (var c in choix.GetComponentsInChildren<Collider>()) Destroy(c);
            choix.transform.SetParent(null, true);
            piece = ObjetTenu.Creer(choix, droite.transform, Vector3.zero, true);
            droite.Vibrer(.4f, .05f);
        }

        void Lacher()
        {
            if (!piece) return;
            // la pièce redevient un objet du tas, là où on l'a lâchée
            var o = piece.gameObject;
            Destroy(piece);
            Destroy(o.GetComponent<Rigidbody>());
            if (Physics.Raycast(o.transform.position + Vector3.up * .1f, Vector3.down, out var h, 6f, 1 << Couches.Monde, QueryTriggerInteraction.Ignore))
            {
                var b = Limites(o);
                o.transform.position += Vector3.down * (b.min.y - h.point.y);
            }
            piece = null;
            portee = null;
        }

        static Bounds Limites(GameObject o)
        {
            var R = o.GetComponentsInChildren<Renderer>();
            if (R.Length == 0) return new Bounds(o.transform.position, Vector3.zero);
            var b = R[0].bounds;
            foreach (var r in R) b.Encapsulate(r.bounds);
            return b;
        }

        static float Distance(GameObject o, Vector3 p) => Vector3.Distance(Limites(o).ClosestPoint(p), p);

        /// <summary>Une pièce peut aller à n'importe quelle place qui attend la même pièce.</summary>
        MoteurEtape.EtatPiece PlaceProche(out float ecart)
        {
            MoteurEtape.EtatPiece r = null;
            ecart = float.MaxValue;
            foreach (var p in Moteur.AFaire())
            {
                if (!p.APoser || !Pareille(p.Donnees, portee.Donnees)) continue;
                var d = Vector3.Distance(maison.transform.TransformPoint(Repere.Point(p.Donnees.centre)), piece.transform.position);
                if (d < ecart) { ecart = d; r = p; }
            }
            return r;
        }

        static bool Pareille(PieceDonnees a, PieceDonnees b)
        {
            if (a == b) return true;
            if (a.nom != b.nom || a.taille == null || b.taille == null) return false;
            for (var i = 0; i < 3; i++) if (Mathf.Abs(a.taille[i] - b.taille[i]) > .01f) return false;
            return true;
        }

        /// <summary>Vrai si la pièce est droite, même retournée d'un demi-tour.</summary>
        bool Aligne(Quaternion q)
        {
            var r = Quaternion.Inverse(maison.transform.rotation) * q;
            foreach (var t in DemiTours) if (Quaternion.Angle(r, t) < AnglePose) return true;
            return false;
        }

        static readonly Quaternion[] DemiTours =
        {
            Quaternion.identity, new Quaternion(1f, 0f, 0f, 0f), new Quaternion(0f, 1f, 0f, 0f), new Quaternion(0f, 0f, 1f, 0f)
        };

        Vue montree;

        void MontrerPlaces(MoteurEtape.EtatPiece p)
        {
            if (p == null && !piece)
                foreach (var q in Moteur.AFaire()) if (q.APoser) { p = q; break; }
            var v = p != null ? vues[p] : null;
            if (v == montree) return;
            if (montree?.Fantome) Destroy(montree.Fantome);
            montree = v;
            if (v == null || !v.Objet) return;
            v.Fantome = Instantiate(v.Objet, lot, false);
            v.Fantome.SetActive(true);
            foreach (var r in v.Fantome.GetComponentsInChildren<Renderer>())
            {
                var m = new Material[r.sharedMaterials.Length];
                for (var i = 0; i < m.Length; i++) m[i] = fantome;
                r.sharedMaterials = m;
            }
        }

        /// <summary>Met au dépôt les pièces du rang en cours, en piles de 1,20 m au plus.</summary>
        void RangerTas()
        {
            tas.RemoveAll(t => !t);
            if (tas.Count > 0) return;
            var d = maison.DonneesEtape(etape);
            var ici = d.depot != null && d.depot.Length >= 3 ? Repere.Point(d.depot) : Repere.Point(new[] { 6.5f, 0f, 8.5f });
            ici.y = d.niveau;
            var x = 0f; var y = 0f; var n = 0; var large = 0f;
            foreach (var p in Moteur.AFaire())
            {
                if (!p.APoser || !vues[p].Objet || n++ >= TasMax) continue;
                var o = Instantiate(vues[p].Objet);
                o.SetActive(true);
                foreach (var c in o.GetComponentsInChildren<Collider>()) Destroy(c);
                o.transform.SetParent(maison.transform, false);
                o.AddComponent<EtiquettePiece>().Etat = p;
                var t = Repere.Taille(p.Donnees.taille);
                // à plat : la plus petite dimension vers le haut
                var q = t.y <= t.x && t.y <= t.z ? Quaternion.identity : t.x <= t.z ? Quaternion.Euler(0f, 0f, 90f) : Quaternion.Euler(90f, 0f, 0f);
                var s = q * t; s = new Vector3(Mathf.Abs(s.x), Mathf.Abs(s.y), Mathf.Abs(s.z));
                if (y + s.y > 1.2f && y > 0f) { x += large + .25f; y = 0f; large = 0f; }
                o.transform.localRotation = q;
                o.transform.localPosition = ici + new Vector3(x + s.x * .5f, y + s.y * .5f, 0f);
                y += s.y + .003f;
                large = Mathf.Max(large, s.x);
                tas.Add(o);
            }
        }

        // ---- couvrir une surface : aspirer, peindre, poncer, enduire ----

        void Couvrir()
        {
            var nom = maison.DonneesEtape(etape).outil;
            Prendre(string.IsNullOrEmpty(nom) ? "aspirateur" : nom);
            var fait = 0f;
            var total = 0f;
            var travaille = false;
            foreach (var s in surfaces)
            {
                if (droite.Gachette && outil && s.Passer(maison.transform.InverseTransformPoint(outil.BoutMonde), LargeurOutil)) travaille = true;
                fait += s.Moteur.Faites;
                total += s.Moteur.Nombre;
            }
            if (travaille) droite.Vibrer(.15f, .02f);
            var k = total > 0f ? fait / total : 1f;
            if (Time.time > prochainTexte)
            {
                prochainTexte = Time.time + .5f;
                var d = maison.DonneesEtape(etape);
                panneau.Dire((etape + 1) + ". " + d.titre + "   " + Mathf.FloorToInt(k * 100f) + " %", d.texte);
            }
            // comme dans le jeu en ligne, les tout derniers recoins sont donnés
            if (k < .97f) return;
            PlayerPrefs.SetInt("chantier-" + maison.Nom, etape + 1);
            PlayerPrefs.Save();
            attente = 1.5f;
        }

        const float LargeurOutil = .16f;
        float prochainTexte;

        // ---- travailler avec un outil ----

        void Travailler()
        {
            // quel outil faut-il ?
            MoteurEtape.EtatPiece but = null;
            var point = -1;
            var mieux = float.MaxValue;
            var nr = 0;
            var main = outil ? outil.BoutMonde : droite.transform.position;
            foreach (var p in Moteur.AFaire())
            {
                if (p.APoser) continue;
                if (p.Points.Length == 0)
                {
                    var d0 = Vector3.Distance(maison.transform.TransformPoint(Repere.Point(p.Donnees.centre)), main);
                    if (d0 < mieux) { mieux = d0; but = p; point = -1; }
                    continue;
                }
                for (var i = 0; i < p.Points.Length; i++)
                {
                    if (p.Points[i] >= 1f) continue;
                    var w = maison.transform.TransformPoint(Repere.Point(p.Courant.points[i].p));
                    var d = Vector3.Distance(w, main);
                    if (d < mieux) { mieux = d; but = p; point = i; }
                    if (nr < ReperesMax && d < 4f) MettreRepere(nr++, w, maison.transform.TransformDirection(Repere.Direction(p.Courant.points[i].n)));
                }
            }
            for (var i = nr; i < reperes.Count; i++) reperes[i].gameObject.SetActive(false);
            if (but == null || piece) return;

            Prendre(but.Courant.outil);
            if (point < 0)
            {
                if (mieux < .8f && droite.GachetteAppuyee) { Moteur.Agir(but, but.Courant.outil); droite.Vibrer(.5f, .06f); Afficher(); }
                return;
            }
            var q = but.Courant.points[point];
            var quantite = Quantite(q, but.Courant.outil, mieux);
            if (quantite <= 0f) return;
            var avant = but.Geste;
            if (Moteur.Travailler(but, point, but.Courant.outil, quantite)) droite.Vibrer(.25f, .02f);
            if (but.Geste != avant || but.Finie) { RangerTas(); Afficher(); }
        }

        /// <summary>Combien de ce geste vient d'être fait, selon la façon dont l'outil se tient et bouge.</summary>
        float Quantite(PointDonnees q, string nom, float distance)
        {
            if (!outil) return 0f;
            if (nom == "marteau" || nom == "massette")
            {
                // un vrai coup : la tête arrive vite sur le point
                if (distance > .07f || outil.VitesseBout < .9f || Time.time < prochainCoup) return 0f;
                prochainCoup = Time.time + .18f;
                droite.Vibrer(1f, .05f);
                return q.geste == "tape" ? .5f : .34f;
            }
            if (q.a != null && q.a.Length == 3 && q.b != null && q.b.Length == 3)
            {
                // un trait, une coupe, un joint : on avance le long de la ligne
                if (!droite.Gachette) return 0f;
                var a = maison.transform.TransformPoint(Repere.Point(q.a));
                var b = maison.transform.TransformPoint(Repere.Point(q.b));
                var ab = b - a;
                var k = Mathf.Clamp01(Vector3.Dot(outil.BoutMonde - a, ab) / Mathf.Max(1e-5f, ab.sqrMagnitude));
                if (Vector3.Distance(a + ab * k, outil.BoutMonde) > .07f) return 0f;
                return Mathf.Min(outil.VitesseBout * Time.deltaTime, .05f) / Mathf.Max(.02f, ab.magnitude);
            }
            if (distance > PorteBout || !droite.Gachette) return 0f;
            gestes.TryGetValue(q.geste ?? "", out var g);
            var duree = q.duree > 0f ? q.duree : g != null && g.duree > 0f ? g.duree : .6f;
            if (g != null && g.mouvement && outil.VitesseBout < .05f) return 0f;     // il faut frotter, pas rester posé
            return Time.deltaTime / duree;
        }

        float prochainCoup;

        void Prendre(string nom)
        {
            if (nom == OutilEnMain && outil) return;
            RangerOutil();
            OutilEnMain = nom;
            var info = outils.TryGetValue(nom, out var i) ? i : null;
            var m = Resources.Load<GameObject>("commun/outils/" + nom);
            GameObject o;
            if (m)
            {
                o = new GameObject("Outil " + nom);
                Instantiate(m, o.transform, false);
            }
            else
            {
                // outil pas encore sorti du jeu en ligne : un simple manche, pour pouvoir continuer
                o = GameObject.CreatePrimitive(PrimitiveType.Cube);
                DestroyImmediate(o.GetComponent<Collider>());
                o.transform.localScale = new Vector3(.03f, .03f, .22f);
                o.name = "Outil provisoire " + nom;
            }
            var bout = info != null ? Repere.Point(info.bout) : new Vector3(0f, 0f, -.2f);
            // dans le jeu en ligne l'outil pointe vers -Z ; dans Unity la main pointe vers +Z
            var tete = new GameObject(o.name).transform;
            tete.SetPositionAndRotation(droite.transform.position, droite.transform.rotation);
            o.transform.SetParent(tete, false);
            o.transform.localRotation = Quaternion.Euler(0f, 180f, 0f);
            outil = ObjetTenu.Creer(tete.gameObject, droite.transform, Quaternion.Euler(0f, 180f, 0f) * bout);
        }

        void RangerOutil()
        {
            if (outil) Destroy(outil.gameObject);
            outil = null;
            OutilEnMain = "";
        }

        void MettreRepere(int i, Vector3 p, Vector3 n)
        {
            while (reperes.Count <= i)
            {
                var o = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
                Destroy(o.GetComponent<Collider>());
                o.name = "Repère";
                o.transform.localScale = new Vector3(.028f, .0012f, .028f);
                o.GetComponent<Renderer>().sharedMaterial = repere;
                reperes.Add(o.transform);
            }
            reperes[i].gameObject.SetActive(true);
            reperes[i].SetPositionAndRotation(p + n * .003f, Quaternion.FromToRotation(Vector3.up, n));
        }

        void Afficher()
        {
            var d = maison.DonneesEtape(etape);
            var suite = "";
            foreach (var p in Moteur.AFaire())
            {
                var g = p.Courant;
                suite = p.APoser ? "À poser : " + p.Donnees.nom : p.Donnees.nom + " : " + Aide(g);
                break;
            }
            if (surfaces.Count > 0) suite = "Garde la gâchette appuyée et passe partout.";
            else if (Moteur.Pieces.Count == 0) suite = "Cette étape n'est pas encore refaite ici. Bouton A et gâchette pour passer.";
            panneau.Dire((etape + 1) + ". " + d.titre + "   " + Mathf.RoundToInt(Moteur.Avancement * 100f) + " %", d.texte + "\n\n" + suite);
        }

        string Aide(GesteDonnees g)
        {
            if (g.points != null && g.points.Length > 0 && gestes.TryGetValue(g.points[0].geste ?? "", out var i) && !string.IsNullOrEmpty(i.aide))
                return i.titre + ", " + i.aide;
            return g.outil;
        }
    }

    /// <summary>Retient à quelle pièce de l'étape correspond un objet du tas.</summary>
    public sealed class EtiquettePiece : MonoBehaviour { public MoteurEtape.EtatPiece Etat; }
}
