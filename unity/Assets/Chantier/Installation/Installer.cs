using UnityEditor;
using UnityEditor.PackageManager;
using UnityEditor.PackageManager.Requests;
using UnityEngine;

namespace Chantier
{
    /// <summary>Étape 1 : ajoute au projet les paquets dont le jeu a besoin. Unity choisit les versions qui vont avec l'éditeur.</summary>
    public static class Installer
    {
        static readonly string[] Paquets =
        {
            "com.unity.cloud.gltfast",              // lit les formes .glb
            "com.unity.render-pipelines.universal", // rendu adapté au Quest
            "com.unity.xr.management",
            "com.unity.xr.openxr"
        };

        static int rang;
        static AddRequest demande;

        [MenuItem("Chantier/1. Installer les paquets")]
        public static void Lancer()
        {
            if (demande != null) return;
            rang = 0;
            Suivant();
            EditorApplication.update += Attendre;
        }

        static void Suivant() => demande = Client.Add(Paquets[rang]);

        static void Attendre()
        {
            if (!demande.IsCompleted) return;
            if (demande.Status == StatusCode.Success) Debug.Log("Installé : " + demande.Result.packageId);
            else Debug.LogError("Pas installé : " + Paquets[rang] + " (" + demande.Error?.message + ")");
            if (++rang < Paquets.Length) { Suivant(); return; }
            demande = null;
            EditorApplication.update -= Attendre;
            Debug.Log("Paquets terminés. Ensuite : menu Chantier, 2. Vérifier les données.");
        }
    }
}
