import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { loadProgress, saveProgress, addBadge } from "../lib/progress";

export default function Results() {
  const raw = localStorage.getItem("naturovae_last_result");
  const result = raw
    ? JSON.parse(raw)
    : { level: 1, score: 0, total: 0, wrongIds: [] };

  const percent = useMemo(() => {
    return result.total ? Math.round((result.score / result.total) * 100) : 0;
  }, [result.score, result.total]);

  const [progress, setProgress] = useState(() => loadProgress());

  useEffect(() => {
    if (!result.total) return;

    const p = loadProgress();
    const level = Number(result.level || 1);

    const prevBest = p.best?.[level] ?? 0;
    if (percent > prevBest) p.best[level] = percent;

    if (percent === 100) addBadge(p, `perfect_L${level}`);

    if (percent >= 70) {
      p.unlockedLevel = Math.max(p.unlockedLevel ?? 1, level + 1);
    }

    saveProgress(p);
    setProgress(p);
  }, [percent, result.level, result.total]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-nat-line bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Résultats</h1>

        <div className="mt-3 rounded-xl border border-nat-line bg-nat-bg p-4">
          <div className="text-sm text-nat-muted">
            Niveau : <span className="font-semibold text-nat-ink">{result.level ?? 1}</span>
          </div>

          <div className="mt-1 text-sm text-nat-muted">
            Score : <span className="font-semibold text-nat-ink">{result.score}</span> / {result.total}{" "}
            <span className="text-nat-pollenText">({percent}%)</span>
          </div>

          {result.wrongIds?.length > 0 ? (
            <div className="mt-2 text-sm text-nat-muted">
              Questions à revoir :{" "}
              <span className="font-medium text-nat-ink">{result.wrongIds.join(", ")}</span>
            </div>
          ) : (
            <div className="mt-2 text-sm text-nat-muted">
              Série parfaite. Aucun point faible détecté sur ce niveau.
            </div>
          )}

          <div className="mt-3 text-sm text-nat-muted">
            Niveau débloqué :{" "}
            <span className="font-medium text-nat-ink">{progress.unlockedLevel ?? 1}</span>
          </div>

          {progress.badges?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {progress.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-xl border border-nat-line bg-white px-3 py-1 text-xs font-medium text-nat-ink"
                >
                  <span className="text-nat-pollenLogo">●</span> {b}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            to={`/quiz/${result.level ?? 1}`}
            className="rounded-xl bg-nat-olive px-4 py-2 text-sm font-medium text-white hover:bg-nat-oliveDark"
          >
            Refaire ce niveau
          </Link>

          <Link
            to={`/review/${result.level ?? 1}`}
            className="rounded-xl border border-nat-line bg-white px-4 py-2 text-sm hover:bg-nat-bg"
          >
            Réviser mes erreurs
          </Link>

          <Link
            to="/"
            className="rounded-xl border border-nat-line bg-white px-4 py-2 text-sm hover:bg-nat-bg"
          >
            Retour accueil
          </Link>

          {(progress.unlockedLevel ?? 1) >= 2 && (
            <Link
              to="/quiz/2"
              className="rounded-xl border border-nat-line bg-white px-4 py-2 text-sm hover:bg-nat-bg"
            >
              Aller niveau 2
            </Link>
          )}

          {(progress.unlockedLevel ?? 1) >= 3 && (
            <Link
              to="/quiz/3"
              className="rounded-xl border border-nat-line bg-white px-4 py-2 text-sm hover:bg-nat-bg"
            >
              Aller niveau 3
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
