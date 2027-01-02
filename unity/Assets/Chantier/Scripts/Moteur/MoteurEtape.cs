using System;
using System.Collections.Generic;

namespace Chantier
{
    /// <summary>
    /// Les règles d'une étape : quelles pièces sont à faire, dans quel ordre, avec quel geste.
    /// Aucune dépendance à Unity : ces règles se vérifient sans casque et sans éditeur.
    /// </summary>
    public sealed class MoteurEtape
    {
        public sealed class EtatPiece
        {
            public PieceDonnees Donnees;
            /// <summary>Numéro du geste en cours. Égal au nombre de gestes quand la pièce est finie.</summary>
            public int Geste;
            /// <summary>Avancement de chaque point du geste en cours, de 0 à 1.</summary>
            public float[] Points = Array.Empty<float>();
            public int Coups;
            public bool Posee;

            public bool Finie => Geste >= NombreGestes;
            public int NombreGestes => Donnees.gestes == null ? 0 : Donnees.gestes.Length;
            public GesteDonnees Courant => Finie ? null : Donnees.gestes[Geste];
            public bool APoser => !Finie && Courant.outil == "poser";
        }

        public EtapeDonnees Etape { get; }
        public IReadOnlyList<EtatPiece> Pieces => pieces;

        /// <summary>La pièce vient d'être mise en place.</summary>
        public event Action<EtatPiece> PiecePosee;
        /// <summary>Un point de travail vient d'être fini : (pièce, numéro du geste, numéro du point).</summary>
        public event Action<EtatPiece, int, int> PointFini;
        public event Action<EtatPiece> PieceFinie;
        public event Action EtapeFinie;

        readonly List<EtatPiece> pieces = new List<EtatPiece>();
        bool annoncee;

        public MoteurEtape(EtapeDonnees etape)
        {
            Etape = etape ?? throw new ArgumentNullException(nameof(etape));
            if (etape.pieces == null) return;
            foreach (var d in etape.pieces)
            {
                var e = new EtatPiece { Donnees = d };
                pieces.Add(e);
                // Une pièce qui n'a aucun geste « poser » est déjà en place (un trait, un joint, un trou).
                e.Posee = d.gestes == null || Array.FindIndex(d.gestes, g => g.outil == "poser") < 0;
                Prepare(e);
            }
        }

        public bool Finie => pieces.TrueForAll(p => p.Finie);

        /// <summary>Le rang en cours : le plus petit rang qui a encore du travail.</summary>
        public float RangCourant
        {
            get
            {
                var r = float.MaxValue;
                foreach (var p in pieces) if (!p.Finie && p.Donnees.rang < r) r = p.Donnees.rang;
                return r;
            }
        }

        /// <summary>Les pièces sur lesquelles on peut travailler maintenant.</summary>
        public IEnumerable<EtatPiece> AFaire()
        {
            var r = RangCourant;
            foreach (var p in pieces) if (!p.Finie && p.Donnees.rang == r) yield return p;
        }

        public float Avancement
        {
            get
            {
                if (pieces.Count == 0) return 1f;
                var s = 0f;
                foreach (var p in pieces)
                {
                    if (p.Finie || p.NombreGestes == 0) { s += 1f; continue; }
                    var dans = 0f;
                    if (p.Points.Length > 0) { foreach (var q in p.Points) dans += q; dans /= p.Points.Length; }
                    s += (p.Geste + dans) / p.NombreGestes;
                }
                return s / pieces.Count;
            }
        }

        bool EstAFaire(EtatPiece p) => p != null && !p.Finie && p.Donnees.rang == RangCourant;

        /// <summary>Met la pièce en place. Faux si ce n'est pas encore son tour.</summary>
        public bool Poser(EtatPiece p)
        {
            if (!EstAFaire(p) || !p.APoser) return false;
            p.Posee = true;
            PiecePosee?.Invoke(p);
            Avance(p);
            return true;
        }

        /// <summary>
        /// Travaille un point avec un outil. <paramref name="quantite"/> : part du geste faite (1 = le geste entier).
        /// Faux si ce n'est pas le bon outil ou pas le moment.
        /// </summary>
        public bool Travailler(EtatPiece p, int point, string outil, float quantite)
        {
            if (!EstAFaire(p) || p.APoser || p.Courant.outil != outil) return false;
            if (point < 0 || point >= p.Points.Length || p.Points[point] >= 1f || quantite <= 0f) return false;
            p.Points[point] = Math.Min(1f, p.Points[point] + quantite);
            if (p.Points[point] >= 1f)
            {
                PointFini?.Invoke(p, p.Geste, point);
                if (Array.TrueForAll(p.Points, q => q >= 1f)) Avance(p);
            }
            return true;
        }

        /// <summary>Geste sans point précis (dérouler, attacher le cordeau) : on compte les actions.</summary>
        public bool Agir(EtatPiece p, string outil)
        {
            if (!EstAFaire(p) || p.APoser || p.Courant.outil != outil || p.Points.Length > 0) return false;
            p.Coups++;
            if (p.Coups >= Math.Max(1, Math.Max(p.Courant.fois, p.Courant.bouts?.Length ?? 0))) Avance(p);
            return true;
        }

        /// <summary>Finit tout d'un coup : pour reprendre une partie ou passer un morceau.</summary>
        public void ToutFinir()
        {
            foreach (var p in pieces)
            {
                if (p.Finie) continue;
                if (!p.Posee) { p.Posee = true; PiecePosee?.Invoke(p); }
                p.Geste = p.NombreGestes;
                p.Points = Array.Empty<float>();
                PieceFinie?.Invoke(p);
            }
            Annonce();
        }

        void Avance(EtatPiece p)
        {
            p.Geste++;
            p.Coups = 0;
            Prepare(p);
            if (!p.Finie) return;
            PieceFinie?.Invoke(p);
            Annonce();
        }

        void Annonce()
        {
            if (annoncee || !Finie) return;
            annoncee = true;
            EtapeFinie?.Invoke();
        }

        static void Prepare(EtatPiece p)
        {
            var g = p.Courant;
            p.Points = g?.points == null || g.points.Length == 0 ? Array.Empty<float>() : new float[g.points.Length];
        }

        // ---- sauvegarde : une ligne par pièce, « geste:point,point » ----

        public string Enregistrer()
        {
            var L = new string[pieces.Count];
            for (var i = 0; i < L.Length; i++)
            {
                var p = pieces[i];
                var faits = new List<string>();
                for (var j = 0; j < p.Points.Length; j++) if (p.Points[j] >= 1f) faits.Add(j.ToString());
                L[i] = p.Geste + ":" + string.Join(",", faits);
            }
            return string.Join(";", L);
        }

        public void Reprendre(string texte)
        {
            if (string.IsNullOrEmpty(texte)) return;
            var L = texte.Split(';');
            // Si l'étape a changé depuis la sauvegarde, on la recommence plutôt que de mélanger les pièces.
            if (L.Length != pieces.Count) return;
            for (var i = 0; i < L.Length; i++)
            {
                var p = pieces[i];
                var q = L[i].Split(':');
                if (!int.TryParse(q[0], out var g)) continue;
                p.Geste = Math.Max(0, Math.Min(g, p.NombreGestes));
                Prepare(p);
                if (!p.Posee)
                {
                    var pose = Array.FindIndex(p.Donnees.gestes, x => x.outil == "poser");
                    if (pose < p.Geste) { p.Posee = true; PiecePosee?.Invoke(p); }
                }
                if (q.Length < 2) continue;
                foreach (var s in q[1].Split(','))
                    if (int.TryParse(s, out var j) && j >= 0 && j < p.Points.Length) p.Points[j] = 1f;
            }
            Annonce();
        }
    }
}
