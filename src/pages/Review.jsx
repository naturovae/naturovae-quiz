import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import questions from "../data/questions.json";

export default function Review() {
  const navigate = useNavigate();
  const { level } = useParams();
  const levelNum = Number(level || 1);

  const raw = localStorage.getItem("naturovae_last_result");
  const last = raw ? JSON.parse(raw) : null;

  const reviewIds = useMemo(() => {
    if (!last || !Array.isArray(last.wrongIds)) return [];
    // On ne révise que les erreurs du même niveau
    if (Number(last.level || 1) !== levelNum) return [];
    return last.wrongIds;
  }, [last, levelNum]);

  const reviewQuestions = useMemo(() => {
    const pool = questions.filter((q) => q.level === levelNum);
    return pool.filter((q) => reviewIds.includes(q.id));
  }, [levelNum, reviewIds]);

  const [i, setI] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const q = reviewQuestions[i];

  if (!last) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Aucune session précédente</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Termine un quiz pour générer une liste d’erreurs à réviser.
        </p>
        <button
          onClick={() => navigate(`/quiz/${levelNum}`)}
          className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Aller au quiz
        </button>
      </div>
    );
  }

  if (reviewIds.length === 0) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Rien à réviser</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Tu n’as aucune erreur enregistrée sur le niveau {levelNum}. Excellent.
        </p>
        <button
          onClick={() => navigate(`/quiz/${levelNum}`)}
          className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Refaire le niveau
        </button>
      </div>
    );
  }

  if (!q) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Révision terminée</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Tu as revu toutes tes erreurs du niveau {levelNum}.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => navigate(`/quiz/${levelNum}`)}
            className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Refaire le niveau
          </button>
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border px-4 py-2 text-sm hover:bg-zinc-50"
          >
            Accueil
          </button>
        </div>
      </div>
    );
  }

  function choose(choiceId) {
    if (selectedId) return;
    setSelectedId(choiceId);
    setIsCorrect(choiceId === q.answerId);
  }

  function next() {
    setI((x) => x + 1);
    setSelectedId(null);
    setIsCorrect(null);
  }

  const progress = Math.round(((i + 1) / reviewQuestions.length) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-zinc-600">
        <div>Révision — Niveau {levelNum}</div>
        <div>
          {i + 1}/{reviewQuestions.length}
        </div>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
        <div className="h-full bg-zinc-900" style={{ width: `${progress}%` }} />
      </div>

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold leading-snug">{q.prompt}</h2>

        {q.image && (
          <img
            src={q.image}
            alt=""
            className="mt-4 w-full rounded-xl border object-cover"
          />
        )}

        {q.audio && (
          <div className="mt-4">
            <audio controls className="w-full">
              <source src={q.audio} />
            </audio>
          </div>
        )}

        <div className="mt-4 grid gap-2">
          {q.choices.map((c) => (
            <button
              key={c.id}
              onClick={() => choose(c.id)}
              className={[
                "w-full rounded-xl border px-4 py-3 text-left text-sm transition hover:bg-zinc-50",
                selectedId === c.id ? "border-zinc-900" : "border-zinc-200"
              ].join(" ")}
            >
              {c.text}
            </button>
          ))}
        </div>

        {selectedId && (
          <div className="mt-4 rounded-xl border bg-zinc-50 p-4 text-sm">
            <div className="font-medium">{isCorrect ? "Correct" : "Incorrect"}</div>
            <div className="mt-1 text-zinc-700">{q.explain}</div>

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={next}
                className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Suivant
              </button>

              {q.speciesUrl && (
                <a
                  href={q.speciesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border px-4 py-2 text-sm hover:bg-white"
                >
                  Voir la fiche
                </a>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
