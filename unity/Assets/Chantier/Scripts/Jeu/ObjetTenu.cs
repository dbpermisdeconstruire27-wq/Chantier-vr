using UnityEngine;

namespace Chantier
{
    /// <summary>
    /// Un outil ou une pièce en main. Il suit la manette par la physique : il s'arrête devant un mur, un meuble ou la dalle,
    /// au lieu de passer au travers.
    /// </summary>
    [RequireComponent(typeof(Rigidbody))]
    public sealed class ObjetTenu : MonoBehaviour
    {
        const float TropLoin = 1.3f;

        public Transform Main { get; set; }
        /// <summary>Où la main tient l'objet : on garde la prise qu'on avait en l'attrapant.</summary>
        public Vector3 PrisePosition { get; set; }
        public Quaternion PriseRotation { get; set; } = Quaternion.identity;
        Vector3 ButPosition => Main.TransformPoint(PrisePosition);
        Quaternion ButRotation => Main.rotation * PriseRotation;
        /// <summary>La pointe qui travaille, dans le repère de l'objet.</summary>
        public Vector3 Bout { get; set; }
        public Vector3 BoutMonde => transform.TransformPoint(Bout);
        public float VitesseBout { get; private set; }

        Rigidbody corps;
        Vector3 dernierBout;
        float retenu;

        void Awake()
        {
            corps = GetComponent<Rigidbody>();
            corps.useGravity = false;
            corps.mass = .5f;
            corps.maxAngularVelocity = 40f;
            corps.interpolation = RigidbodyInterpolation.Interpolate;
            corps.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic;
            dernierBout = BoutMonde;
        }

        void FixedUpdate()
        {
            var b = BoutMonde;
            VitesseBout = (b - dernierBout).magnitude / Time.fixedDeltaTime;
            dernierBout = b;
            if (!Main) return;

            var but = ButPosition;
            var tourne = ButRotation;
            var ecart = but - corps.position;
            // resté coincé loin de la main : il revient, mais seulement si la place est libre
            retenu = ecart.magnitude > .25f ? retenu + Time.fixedDeltaTime : 0f;
            if (ecart.magnitude > TropLoin || retenu > .6f)
            {
                if (Libre(but)) { corps.position = but; corps.rotation = tourne; Vitesse(Vector3.zero, Vector3.zero); retenu = 0f; return; }
                retenu = 0f;
            }
            var q = tourne * Quaternion.Inverse(corps.rotation);
            if (q.w < 0f) q = new Quaternion(-q.x, -q.y, -q.z, -q.w);
            q.ToAngleAxis(out var a, out var axe);
            var w = float.IsInfinity(axe.x) || Mathf.Abs(a) < .05f ? Vector3.zero : axe * (a * Mathf.Deg2Rad / Time.fixedDeltaTime * .6f);
            Vitesse(ecart / Time.fixedDeltaTime * .8f, w);
        }

        bool Libre(Vector3 p)
        {
            // le trajet de l'épaule à la main ne doit pas traverser un mur
            var de = Camera.main ? Camera.main.transform.position + Vector3.down * .25f : p;
            return !Physics.Linecast(de, p, 1 << Couches.Monde, QueryTriggerInteraction.Ignore);
        }

        void Vitesse(Vector3 v, Vector3 w)
        {
#if UNITY_6000_0_OR_NEWER
            corps.linearVelocity = v;
#else
            corps.velocity = v;
#endif
            corps.angularVelocity = w;
        }

        /// <summary>Met une forme dans la main, avec une boîte dure autour de chaque morceau.</summary>
        public static ObjetTenu Creer(GameObject forme, Transform main, Vector3 bout, bool garderPrise = false, float marge = .004f)
        {
            if (!garderPrise) forme.transform.SetPositionAndRotation(main.position, main.rotation);
            foreach (var f in forme.GetComponentsInChildren<MeshFilter>())
            {
                f.gameObject.layer = Couches.Main;
                if (!f.sharedMesh) continue;
                var t = f.sharedMesh.bounds.size;
                // les détails de moins de 2 cm n'arrêtent rien
                if (Mathf.Max(t.x, Mathf.Max(t.y, t.z)) < .02f) continue;
                var b = f.gameObject.AddComponent<BoxCollider>();
                b.center = f.sharedMesh.bounds.center;
                b.size = Vector3.Max(t - Vector3.one * marge, Vector3.one * .004f);
            }
            forme.layer = Couches.Main;
            if (!forme.GetComponent<Rigidbody>()) forme.AddComponent<Rigidbody>();
            var o = forme.AddComponent<ObjetTenu>();
            o.Main = main;
            o.Bout = bout;
            if (garderPrise)
            {
                o.PrisePosition = main.InverseTransformPoint(forme.transform.position);
                o.PriseRotation = Quaternion.Inverse(main.rotation) * forme.transform.rotation;
            }
            o.dernierBout = o.BoutMonde;
            return o;
        }
    }
}
