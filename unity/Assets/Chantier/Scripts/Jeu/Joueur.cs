using UnityEngine;
using UnityEngine.XR;

namespace Chantier
{
    /// <summary>
    /// Le corps du joueur : marche au stick gauche, tourne au stick droit, et ne traverse rien,
    /// même en marchant pour de vrai. La tête peut dépasser le corps de 30 cm pour se pencher.
    /// </summary>
    [RequireComponent(typeof(CharacterController))]
    [DefaultExecutionOrder(-90)]
    public sealed class Joueur : MonoBehaviour
    {
        [SerializeField] Transform tete;
        [SerializeField] Manette gauche;
        [SerializeField] Manette droite;
        [SerializeField] float vitesse = 1.7f;
        [SerializeField] float angle = 30f;
        [SerializeField] float depasse = .3f;

        CharacterController corps;
        InputDevice casque;
        float chute;
        bool tourne;

        public Transform Tete => tete;
        public void Brancher(Transform t, Manette g, Manette d) { tete = t; gauche = g; droite = d; }

        void Awake()
        {
            corps = GetComponent<CharacterController>();
            corps.radius = .2f;
            corps.stepOffset = .28f;
            corps.slopeLimit = 50f;
            corps.skinWidth = .02f;
        }

        void Start()
        {
            var L = new System.Collections.Generic.List<XRInputSubsystem>();
            SubsystemManager.GetInstances(L);
            foreach (var s in L) s.TrySetTrackingOriginMode(TrackingOriginModeFlags.Floor);
        }

        void OnEnable() => Application.onBeforeRender += Regarder;
        void OnDisable() => Application.onBeforeRender -= Regarder;

        void Regarder()
        {
            if (!casque.isValid) casque = InputDevices.GetDeviceAtXRNode(XRNode.CenterEye);
            if (!casque.isValid) return;
            if (casque.TryGetFeatureValue(CommonUsages.centerEyePosition, out var p)) tete.localPosition = p;
            if (casque.TryGetFeatureValue(CommonUsages.centerEyeRotation, out var r)) tete.localRotation = r;
        }

        void Update()
        {
            Regarder();
            Tourner();

            var h = Mathf.Clamp(tete.localPosition.y, .6f, 2f);
            corps.height = h;
            var c = corps.center;
            c.y = h * .5f + corps.skinWidth;
            corps.center = c;

            // 1. le corps essaie de rejoindre la tête
            var la = transform.TransformPoint(new Vector3(corps.center.x, 0f, corps.center.z));
            var vers = tete.position - la; vers.y = 0f;
            var avant = transform.position;
            if (vers.sqrMagnitude > 1e-6f) corps.Move(vers);
            var fait = transform.position - avant;
            // corps.Move déplace tout le jeu de la pièce : on le remet, et on décale seulement le corps
            corps.enabled = false;
            transform.position = new Vector3(avant.x, transform.position.y, avant.z);
            var local = transform.InverseTransformVector(new Vector3(fait.x, 0f, fait.z));
            corps.center += new Vector3(local.x, 0f, local.z);
            corps.enabled = true;

            // 2. un mur a retenu le corps et la tête est trop loin : on recule le joueur
            var reste = tete.position - transform.TransformPoint(new Vector3(corps.center.x, 0f, corps.center.z)); reste.y = 0f;
            if (reste.magnitude > depasse) Pousser(-reste.normalized * (reste.magnitude - depasse));

            // 3. la marche au stick
            var s = gauche ? gauche.Stick : Vector2.zero;
            if (s.magnitude < .15f) s = Vector2.zero;
            var f = tete.forward; f.y = 0f; f.Normalize();
            var d = new Vector3(f.z, 0f, -f.x);
            chute = corps.isGrounded ? -1f : chute - 9.81f * Time.deltaTime;
            corps.Move(((f * s.y + d * s.x) * vitesse + Vector3.up * chute) * Time.deltaTime);
        }

        void Pousser(Vector3 v)
        {
            corps.enabled = false;
            transform.position += v;
            corps.center -= transform.InverseTransformVector(v);
            corps.enabled = true;
        }

        void Tourner()
        {
            var x = droite ? droite.Stick.x : 0f;
            if (Mathf.Abs(x) < .3f) { tourne = false; return; }
            if (tourne || Mathf.Abs(x) < .7f) return;
            tourne = true;
            corps.enabled = false;
            var pivot = tete.position;
            transform.RotateAround(pivot, Vector3.up, Mathf.Sign(x) * angle);
            corps.enabled = true;
        }

        public void Placer(Vector3 position, float cap)
        {
            corps.enabled = false;
            transform.rotation = Quaternion.Euler(0f, cap, 0f);
            var t = transform.TransformVector(new Vector3(tete.localPosition.x, 0f, tete.localPosition.z));
            transform.position = position - t;
            corps.center = new Vector3(tete.localPosition.x, corps.center.y, tete.localPosition.z);
            chute = 0f;
            corps.enabled = true;
        }
    }
}
