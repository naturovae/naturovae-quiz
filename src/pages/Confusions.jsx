import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import questions from "../data/questions.json";

export default function Confusions() {
  const navigate = useNavigate();
  const { level } = useParams();
  const levelNum = Number(level || 1);

  const confQuestions = useMemo(() => {
    return questions.filter(
      (q) =>
        q.level === levelNum &&
        Array.isArray(q.tags) &&
        q.tags.includes("confusion")
    );
  }, [levelNum]);

  const [i, setI] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);

  const q = confQuestions[i];

  if (!q) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Aucune question “confusion”</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Ajoute <span className="font-medium">"tags": ["confusion"]</span> à tes
          questions du niveau {levelNum}.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => navigate(`/quiz/${levelNum}`)}
            className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Aller au quiz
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

  const progress = Math.round(((i + 1) / confQuestions.length) * 100);

  function choose(choiceId) {
    if (selectedId) return;
    setSelectedId(choiceId);

    const ok = choiceId === q.answerId;
    setIsCorrect(ok);
    if (ok) setScore((s) => s + 1);
  }

  function next() {
    const isLast = i === confQuestions.length - 1;

    if (isLast) {
      // Stocke un résultat “mode confusions” (optionnel)
      localStorage.setItem(
        "naturovae_last_confusions",
        JSON.stringify({
          level: levelNum,
          score,
          total: confQuestions.length
        })
      );
      navigate("/results"); // ou créer /confusions-results si tu veux plus tard
      return;
    }

    setI((x) => x + 1);
    setSelectedId(null);
    setIsCorrect(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-zinc-600">
        <div>Confusions — Niveau {levelNum}</div>
        <div>
          {i + 1}/{confQuestions.length}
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

      <div className="text-xs text-zinc-500">
        But : trancher vite. Tu dois pouvoir citer l’indice discriminant en une phrase.
      </div>
    </div>
  );
}
