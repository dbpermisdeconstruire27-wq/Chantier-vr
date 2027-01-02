using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using Chantier;

// Joue toutes les étapes de chaque maison avec les règles du jeu, sans casque et sans Unity.
// dotnet run --project Verification
static class Programme
{
    static int erreurs;
    static void Exige(bool ok, string quoi) { if (ok) return; erreurs++; if (erreurs < 30) Console.WriteLine("  ERREUR " + quoi); }

    static int Main(string[] args)
    {
        var racine = args.Length > 0 ? args[0] : Path.Combine(AppContext.BaseDirectory, "../../../../Assets/Chantier/Resources/maisons");
        var opt = new JsonSerializerOptions { IncludeFields = true };
        foreach (var dossier in Directory.GetDirectories(racine).Where(d => File.Exists(Path.Combine(d, "etapes.json"))).OrderBy(x => x))
        {
            var m = JsonSerializer.Deserialize<MaisonDonnees>(File.ReadAllText(Path.Combine(dossier, "etapes.json")), opt);
            var chrono = new Chronologie(m);
            int pieces = 0, points = 0, cases = 0, avec = 0;
            foreach (var e in m.etapes)
            {
                if (e.pieces != null || e.surfaces != null) avec++;
                var (p, q) = Jouer(e);
                pieces += p; points += q;
                foreach (var s in e.surfaces ?? Array.Empty<SurfaceDonnees>()) cases += Couvrir(e, s);
                Reprise(e);
                foreach (var id in e.disparait ?? Array.Empty<string>())
                {
                    var n = Chronologie.Naissance(id);
                    Exige(n <= e.n, e.titre + " : " + id + " disparaît avant d'apparaître");
                    Exige(!chrono.Visible(id, n, e.n + 1), e.titre + " : " + id + " reste visible");
                }
            }
            var formes = Path.Combine(dossier, "formes");
            var fichiers = Directory.Exists(formes) ? Formes(m, formes) : "formes non fournies";
            Console.WriteLine($"{m.maison,-10} {m.etapes.Length} étapes, {avec} avec leurs gestes, {pieces} pièces, {points} points de travail, {cases} cases, {fichiers}");
        }
        Console.WriteLine(erreurs == 0 ? "Tout est bon" : erreurs + " erreurs");
        return erreurs == 0 ? 0 : 1;
    }

    static (int, int) Jouer(EtapeDonnees e)
    {
        var M = new MoteurEtape(e);
        int finies = 0, points = 0, etapes = 0, tours = 0;
        M.PieceFinie += _ => finies++;
        M.PointFini += (_, _, _) => points++;
        M.EtapeFinie += () => etapes++;
        // un mauvais outil ou une pièce d'un rang plus haut ne doivent rien faire
        foreach (var p in M.Pieces) if (!p.Finie && p.Donnees.rang > M.RangCourant) { Exige(!M.Poser(p), e.titre + " : pièce posée avant son rang"); break; }
        var av = M.Avancement;
        while (!M.Finie && tours++ < 200000)
        {
            var p = M.AFaire().First();
            var outil = p.Courant.outil;
            if (p.APoser) { Exige(M.Poser(p), e.titre + " : " + p.Donnees.nom + " ne se pose pas"); }
            else if (p.Points.Length > 0)
            {
                var i = Array.FindIndex(p.Points, x => x < 1f);
                Exige(!M.Travailler(p, i, "mauvais outil", 1f), e.titre + " : un mauvais outil marche");
                Exige(M.Travailler(p, i, outil, .6f), e.titre + " : " + p.Donnees.nom + " bloqué au geste " + outil);
            }
            else Exige(M.Agir(p, outil), e.titre + " : " + p.Donnees.nom + " bloqué au geste " + outil);
            var a = M.Avancement;
            Exige(a >= av - 1e-4f, e.titre + " : l'avancement recule");
            av = a;
        }
        Exige(M.Finie, e.titre + " : ne se finit pas");
        Exige(M.Pieces.Count == 0 || etapes == 1, e.titre + " : fin annoncée " + etapes + " fois");
        Exige(finies == M.Pieces.Count(p => p.NombreGestes > 0), e.titre + " : pièces finies " + finies);
        return (M.Pieces.Count, points);
    }

    static void Reprise(EtapeDonnees e)
    {
        var A = new MoteurEtape(e);
        for (var k = 0; k < 40 && !A.Finie; k++)
        {
            var p = A.AFaire().First();
            if (p.APoser) A.Poser(p);
            else if (p.Points.Length > 0) A.Travailler(p, Array.FindIndex(p.Points, x => x < 1f), p.Courant.outil, 1f);
            else A.Agir(p, p.Courant.outil);
        }
        var B = new MoteurEtape(e);
        B.Reprendre(A.Enregistrer());
        Exige(B.Enregistrer() == A.Enregistrer() && Math.Abs(A.Avancement - B.Avancement) < 1e-4f, e.titre + " : la reprise change la partie");
        Exige(A.Pieces.Zip(B.Pieces, (x, y) => x.Posee == y.Posee).All(x => x), e.titre + " : pièces posées perdues à la reprise");
    }

    static int Couvrir(EtapeDonnees e, SurfaceDonnees s)
    {
        var M = new MoteurSurface(s.largeur, s.hauteur);
        for (var v = 0f; v <= s.hauteur + .1f; v += .12f) for (var u = 0f; u <= s.largeur + .1f; u += .06f) M.Passer(u, v, .16f);
        Exige(M.Avancement >= .97f, e.titre + " : surface couverte à " + M.Avancement);
        return M.Nombre;
    }

    /// <summary>Chaque nom cité dans etapes.json doit exister dans le bon fichier de formes, à la bonne place.</summary>
    static string Formes(MaisonDonnees m, string dossier)
    {
        var vus = new HashSet<string>();
        var n = 0;
        foreach (var f in Directory.GetFiles(dossier, "*.glb"))
        {
            n++;
            using var r = new BinaryReader(File.OpenRead(f));
            r.ReadUInt32(); r.ReadUInt32(); r.ReadUInt32();
            var l = r.ReadInt32(); r.ReadUInt32();
            using var j = JsonDocument.Parse(r.ReadBytes(l));
            var N = j.RootElement.GetProperty("nodes");
            if (j.RootElement.TryGetProperty("images", out var images))
                foreach (var im in images.EnumerateArray())
                {
                    var uri = im.GetProperty("uri").GetString();
                    Exige(File.Exists(Path.Combine(dossier, uri)), Path.GetFileName(f) + " : image absente " + uri);
                }
            var ou = new Dictionary<string, JsonElement>();
            foreach (var i in j.RootElement.GetProperty("scenes")[0].GetProperty("nodes").EnumerateArray())
            {
                var q = N[i.GetInt32()];
                var nom = q.GetProperty("name").GetString();
                Exige(vus.Add(nom), "nom en double : " + nom);
                ou[nom] = q;
            }
            var e = m.etapes.FirstOrDefault(x => x.fichier == Path.GetFileNameWithoutExtension(f));
            if (e == null) continue;
            foreach (var p in e.pieces ?? Array.Empty<PieceDonnees>())
            {
                if (p.sans_forme) continue;
                if (!ou.TryGetValue(p.id, out var q)) { Exige(false, e.titre + " : forme absente " + p.id); continue; }
                var t = q.GetProperty("translation").EnumerateArray().Select(x => x.GetSingle()).ToArray();
                Exige(Enumerable.Range(0, 3).All(k => Math.Abs(t[k] - p.centre[k]) < .002f), e.titre + " : " + p.id + " mal placée");
            }
            foreach (var id in e.apparait ?? Array.Empty<string>()) Exige(ou.ContainsKey(id), e.titre + " : forme absente " + id);
        }
        return n + " fichiers de formes vérifiés";
    }
}
