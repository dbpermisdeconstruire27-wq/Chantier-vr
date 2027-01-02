using UnityEngine;
using UnityEngine.XR;

namespace Chantier
{
    /// <summary>Lit une manette du casque et dit où elle est. Marche avec OpenXR sans autre paquet.</summary>
    [DefaultExecutionOrder(-100)]
    public sealed class Manette : MonoBehaviour
    {
        [SerializeField] XRNode cote = XRNode.RightHand;

        public bool Gachette { get; private set; }
        public bool GachetteAppuyee { get; private set; }
        public bool Poignee { get; private set; }
        public bool PoigneeAppuyee { get; private set; }
        public bool PoigneeLachee { get; private set; }
        public bool BoutonBas { get; private set; }
        public Vector2 Stick { get; private set; }
        public XRNode Cote { get => cote; set => cote = value; }

        InputDevice appareil;

        void OnEnable() => Application.onBeforeRender += Place;
        void OnDisable() => Application.onBeforeRender -= Place;

        void Update()
        {
            if (!appareil.isValid) appareil = InputDevices.GetDeviceAtXRNode(cote);
            appareil.TryGetFeatureValue(CommonUsages.trigger, out var t);
            appareil.TryGetFeatureValue(CommonUsages.grip, out var g);
            appareil.TryGetFeatureValue(CommonUsages.primaryButton, out var b);
            appareil.TryGetFeatureValue(CommonUsages.primary2DAxis, out var s);
            // deux seuils : un doigt qui tremble ne lâche pas la pièce
            var gachette = Gachette ? t > .35f : t > .6f;
            var poignee = Poignee ? g > .35f : g > .6f;
            GachetteAppuyee = gachette && !Gachette;
            PoigneeAppuyee = poignee && !Poignee;
            PoigneeLachee = !poignee && Poignee;
            Gachette = gachette;
            Poignee = poignee;
            BoutonBas = b;
            Stick = s;
            Place();
        }

        void Place()
        {
            if (!appareil.isValid) return;
            if (appareil.TryGetFeatureValue(CommonUsages.devicePosition, out var p)) transform.localPosition = p;
            if (appareil.TryGetFeatureValue(CommonUsages.deviceRotation, out var r)) transform.localRotation = r;
        }

        public void Vibrer(float force, float duree)
        {
            if (appareil.isValid) appareil.SendHapticImpulse(0u, Mathf.Clamp01(force), duree);
        }
    }
}
