using System.Collections.Generic;
using System.Text;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.XR;

namespace Chantier
{
    public static class Outils
    {
        const string Dossier = "Assets/Chantier/Genere";

        [MenuItem("Chantier/2. Vérifier les données")]
        public static void Verifier()
        {
            var t = Resources.Load<TextAsset>("maisons/famille/etapes");
            if (!t) { Debug.LogError("etapes.json absent de Assets/Chantier/Resources/maisons/famille"); return; }
            var d = JsonUtility.FromJson<MaisonDonnees>(t.text);
            var manque = new StringBuilder();
            int vues = 0, absentes = 0, decalees = 0;
            try
            {
                for (var i = 0; i < d.etapes.Length; i++)
                {
                    var e = d.etapes[i];
                    EditorUtility.DisplayProgressBar("Vérification", e.titre, i / (float)d.etapes.Length);
                    if (string.IsNullOrEmpty(e.fichier)) continue;
                    var m = Resources.Load<GameObject>("maisons/famille/formes/" + e.fichier);
                    if (!m) { manque.AppendLine("Fichier illisible : " + e.fichier + ".glb"); continue; }
                    var r = Maison.Racine(m.transform);
                    if (e.pieces != null)
                        foreach (var p in e.pieces)
                        {
                            if (p.sans_forme) continue;
                            var q = r.Find(p.id);
                            if (!q) { absentes++; continue; }
                            vues++;
                            // si les deux repères ne vont pas ensemble, toutes les pièces sont décalées
                            if (Vector3.Distance(m.transform.InverseTransformPoint(q.position), Repere.Point(p.centre)) > .01f) decalees++;
                        }
                }
            }
            finally { EditorUtility.ClearProgressBar(); }
            var texte = d.etapes.Length + " étapes, " + vues + " pièces trouvées, " + absentes + " absentes, " + decalees + " mal placées.\n" + manque;
            if (absentes + decalees + manque.Length > 0) Debug.LogError(texte); else Debug.Log(texte);
        }

        [MenuItem("Chantier/3. Créer les scènes d'essai")]
        public static void CreerScenes()
        {
            if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;
            if (!AssetDatabase.IsValidFolder(Dossier)) AssetDatabase.CreateFolder("Assets/Chantier", "Genere");
            var L = new List<EditorBuildSettingsScene>
            {
                Scene("Essai agglos", "Monter les murs", new Vector3(6f, 0f, 9f)),
                Scene("Essai placo", "Plafond et première face", new Vector3(-2f, .4f, 1f)),
                Scene("Maison finie", "Maison terminée", new Vector3(8f, 0f, 11f)),
                Scene("Partie", "", new Vector3(6f, 0f, 9f))
            };
            EditorBuildSettings.scenes = L.ToArray();
            Debug.Log("Quatre scènes créées dans " + Dossier);
        }

        static EditorBuildSettingsScene Scene(string nom, string etape, Vector3 place)
        {
            var s = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            var soleil = new GameObject("Soleil").AddComponent<Light>();
            soleil.type = LightType.Directional;
            soleil.color = new Color(1f, .95f, .86f);
            soleil.intensity = 1.4f;
            soleil.shadows = LightShadows.Soft;
            soleil.transform.rotation = Quaternion.LookRotation(-Repere.Direction(new[] { 5f, 34f, 29f }));
            RenderSettings.sun = soleil;
            RenderSettings.ambientMode = AmbientMode.Trilight;
            RenderSettings.ambientSkyColor = new Color(.62f, .72f, .85f);
            RenderSettings.ambientEquatorColor = new Color(.55f, .55f, .52f);
            RenderSettings.ambientGroundColor = new Color(.34f, .31f, .27f);

            var maison = new GameObject("Maison").AddComponent<Maison>();

            var corps = new GameObject("Joueur") { layer = Couches.Joueur };
            corps.AddComponent<CharacterController>();
            var joueur = corps.AddComponent<Joueur>();
            var tete = new GameObject("Tête") { tag = "MainCamera" };
            tete.transform.SetParent(corps.transform, false);
            tete.transform.localPosition = new Vector3(0f, 1.65f, 0f);
            var cam = tete.AddComponent<Camera>();
            cam.nearClipPlane = .05f;
            cam.farClipPlane = 400f;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color(.6f, .76f, .92f);
            tete.AddComponent<AudioListener>();
            var gauche = Main(corps.transform, "Main gauche", XRNode.LeftHand, new Vector3(-.2f, 1.1f, .3f));
            var droite = Main(corps.transform, "Main droite", XRNode.RightHand, new Vector3(.2f, 1.1f, .3f));
            joueur.Brancher(tete.transform, gauche, droite);

            var panneau = new GameObject("Panneau").AddComponent<Panneau>();
            panneau.Brancher(Texte(panneau.transform, "Titre", .16f, 64, .011f), Texte(panneau.transform, "Texte", .1f, 48, .008f), tete.transform, gauche);

            var atelier = new GameObject("Atelier").AddComponent<Atelier>();
            atelier.Brancher(maison, joueur, gauche, droite, panneau,
                Matiere("Fantome", new Color(.37f, .86f, .96f, .35f), true),
                Matiere("Repere", new Color(1f, .48f, .16f, 1f), false));
            new GameObject("Fluidité").AddComponent<Fluidite>().Brancher(panneau, droite);
            new GameObject("Départ").AddComponent<Depart>().Brancher(maison, joueur, panneau, etape, place);

            var chemin = Dossier + "/" + nom + ".unity";
            EditorSceneManager.SaveScene(s, chemin);
            return new EditorBuildSettingsScene(chemin, true);
        }

        static Manette Main(Transform parent, string nom, XRNode cote, Vector3 p)
        {
            var o = new GameObject(nom) { layer = Couches.Main };
            o.transform.SetParent(parent, false);
            o.transform.localPosition = p;
            var m = o.AddComponent<Manette>();
            m.Cote = cote;
            // une main simple, en attendant les vrais gants
            var v = GameObject.CreatePrimitive(PrimitiveType.Cube);
            Object.DestroyImmediate(v.GetComponent<Collider>());
            v.name = "Gant provisoire";
            v.transform.SetParent(o.transform, false);
            v.transform.localScale = new Vector3(.07f, .035f, .1f);
            return m;
        }

        static TextMesh Texte(Transform parent, string nom, float y, int taille, float echelle)
        {
            var o = new GameObject(nom);
            o.transform.SetParent(parent, false);
            o.transform.localPosition = new Vector3(0f, y, 0f);
            o.transform.localScale = Vector3.one * echelle * .25f;
            var t = o.AddComponent<TextMesh>();
            t.fontSize = taille;
            t.anchor = TextAnchor.UpperCenter;
            t.alignment = TextAlignment.Center;
            t.color = new Color(.05f, .1f, .14f);
            return t;
        }

        static Material Matiere(string nom, Color c, bool verre)
        {
            var chemin = Dossier + "/" + nom + ".mat";
            var m = AssetDatabase.LoadAssetAtPath<Material>(chemin);
            if (m) return m;
            var s = Shader.Find("Universal Render Pipeline/Unlit");
            if (!s) s = Shader.Find("Unlit/Color");
            m = new Material(s) { color = c };
            if (verre && m.HasProperty("_Surface"))
            {
                m.SetFloat("_Surface", 1f);
                m.SetOverrideTag("RenderType", "Transparent");
                m.SetInt("_SrcBlend", (int)BlendMode.SrcAlpha);
                m.SetInt("_DstBlend", (int)BlendMode.OneMinusSrcAlpha);
                m.SetInt("_ZWrite", 0);
                m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT");
                m.renderQueue = (int)RenderQueue.Transparent;
            }
            if (m.HasProperty("_BaseColor")) m.SetColor("_BaseColor", c);
            AssetDatabase.CreateAsset(m, chemin);
            return m;
        }
    }
}
