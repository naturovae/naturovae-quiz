import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadProgress } from "../lib/progress";

function LevelButton({ level, unlockedLevel, onClick }) {
  const locked = level > unlockedLevel;

  return (
    <button
      onClick={onClick}
      disabled={locked}
      className={[
        "w-full rounded-2xl border border-nat-line p-4 text-left shadow-sm transition",
        locked ? "cursor-not-allowed bg-white text-nat-muted/60" : "bg-white hover:bg-white/70"
      ].join(" ")}
    >
      <div className="flex items-center justify-between">
        <div className="text-base font-semibold">Niveau {level}</div>
        <div className="text-sm">{locked ? "Verrouillé" : "Disponible"}</div>
      </div>

      <div className="mt-1 text-sm text-nat-muted">
        {level === 1 && "Identification (bases + espèces fréquentes)"}
        {level === 2 && "Confusions (trancher avec un indice discriminant)"}
        {level === 3 && "Écologie/station (lecture terrain + interprétation)"}
      </div>

      {!locked && (
        <div className="mt-3 inline-flex rounded-xl bg-nat-olive px-3 py-1 text-xs font-medium text-white hover:bg-nat-oliveDark">
          Commencer
        </div>
      )}
    </button>
  );
}

function SmallAction({ label, onClick, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "rounded-xl border border-nat-line px-4 py-2 text-sm transition",
        disabled
          ? "cursor-not-allowed bg-white text-nat-muted/60"
          : "bg-white hover:bg-white/70"
      ].join(" ")}
    >
      {label}
    </button>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [unlockedLevel, setUnlockedLevel] = useState(1);
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    const p = loadProgress();
    setUnlockedLevel(p.unlockedLevel ?? 1);
    setBadges(p.badges ?? []);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-nat-line bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">
          Naturovae — <span className="text-nat-olive">Quiz d’identification</span>
        </h1>
        <p className="mt-2 text-nat-muted">
          Une question par écran. Feedback immédiat. Progression par niveaux.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://naturovae.fr"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-nat-line bg-white px-4 py-2 text-sm hover:bg-white/70"
          >
            Aller sur Naturovae
          </a>

          <button
            onClick={() => {
              localStorage.removeItem("naturovae_progress_v1");
              localStorage.removeItem("naturovae_last_result");
              localStorage.removeItem("naturovae_last_confusions");
              setUnlockedLevel(1);
              setBadges([]);
            }}
            className="rounded-xl border border-nat-line bg-white px-4 py-2 text-sm hover:bg-white/70"
          >
            Réinitialiser progression
          </button>
        </div>
      </section>

      {/* Levels */}
      <section className="grid gap-3">
        <LevelButton level={1} unlockedLevel={unlockedLevel} onClick={() => navigate("/quiz/1")} />
        <LevelButton level={2} unlockedLevel={unlockedLevel} onClick={() => navigate("/quiz/2")} />
        <LevelButton level={3} unlockedLevel={unlockedLevel} onClick={() => navigate("/quiz/3")} />
      </section>

      {/* Targeted trainings */}
      <section className="rounded-2xl border border-nat-line bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Entraînements ciblés</h2>
        <p className="mt-2 text-sm text-nat-muted">
          Mode “Confusions” = uniquement les questions qui ont{" "}
          <span className="font-medium text-nat-olive">tags: ["confusion"]</span>.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <SmallAction label="Confusions — Niveau 1" onClick={() => navigate("/confusions/1")} />
          <SmallAction
            label="Confusions — Niveau 2"
            onClick={() => navigate("/confusions/2")}
            disabled={unlockedLevel < 2}
          />
          <SmallAction
            label="Confusions — Niveau 3"
            onClick={() => navigate("/confusions/3")}
            disabled={unlockedLevel < 3}
          />
        </div>

        <div className="mt-4 text-xs text-nat-muted">
          Conseil : tague d’abord 10 questions “paires” (Quercus robur/petraea, Acer platanoides/pseudoplatanus, etc.).
        </div>
      </section>

      {/* Badges */}
      <section className="rounded-2xl border border-nat-line bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Badges</h2>
        {badges.length === 0 ? (
          <p className="mt-2 text-sm text-nat-muted">
            Aucun badge pour le moment. Objectif : 100% sur un niveau.
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b}
                className="rounded-xl border border-nat-line bg-nat-bg px-3 py-1 text-xs font-medium text-nat-ink"
              >
                <span className="text-nat-pollenLogo">●</span> {b}
              </span>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
