import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import questions from "../data/questions.json";

export default function Quiz() {
  const navigate = useNavigate();
  const { level } = useParams();
  const levelNum = Number(level || 1);

  const quizQuestions = useMemo(() => {
    return questions.filter((q) => q.level === levelNum);
  }, [levelNum]);

  const [i, setI] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [wrongIds, setWrongIds] = useState([]);

  const q = quizQuestions[i];

  if (!q) {
    return (
      <div className="rounded-2xl border border-nat-line bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Aucune question pour ce niveau</h2>
        <p className="mt-2 text-sm text-nat-muted">
          Ajoute des questions avec <span className="font-medium">"level": {levelNum}</span> dans{" "}
          <span className="font-medium">src/data/questions.json</span>.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 rounded-xl bg-nat-olive px-4 py-2 text-sm font-medium text-white hover:bg-nat-oliveDark"
        >
          Retour accueil
        </button>
      </div>
    );
  }

  const progress = Math.round(((i + 1) / quizQuestions.length) * 100);

  function choose(choiceId) {
    if (selectedId) return;
    setSelectedId(choiceId);

    const ok = choiceId === q.answerId;
    setIsCorrect(ok);

    if (ok) setScore((s) => s + 1);
    else setWrongIds((w) => [...w, q.id]);
  }

  function next() {
    const isLast = i === quizQuestions.length - 1;

    if (isLast) {
      const finalScore = score + (isCorrect ? 1 : 0);
      const finalWrongIds = isCorrect ? wrongIds : [...wrongIds, q.id];

      localStorage.setItem(
        "naturovae_last_result",
        JSON.stringify({
          level: levelNum,
          score: finalScore,
          total: quizQuestions.length,
          wrongIds: finalWrongIds
        })
      );

      navigate("/results");
      return;
    }

    setI((x) => x + 1);
    setSelectedId(null);
    setIsCorrect(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-nat-muted">
        <div>Niveau {levelNum}</div>
        <div>
          {i + 1}/{quizQuestions.length}
        </div>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-nat-line">
        <div className="h-full bg-nat-olive" style={{ width: `${progress}%` }} />
      </div>

      <section className="rounded-2xl border border-nat-line bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold leading-snug">{q.prompt}</h2>

        {q.image && (
          <img
            src={q.image}
            alt=""
            className="mt-4 w-full rounded-xl border border-nat-line object-cover"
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
          {q.choices.map((c) => {
            const active = selectedId === c.id;

            return (
              <button
                key={c.id}
                onClick={() => choose(c.id)}
                className={[
                  "w-full rounded-xl border px-4 py-3 text-left text-sm transition",
                  "border-nat-line hover:bg-nat-bg",
                  active ? "ring-2 ring-nat-pollenLogo" : ""
                ].join(" ")}
              >
                {c.text}
              </button>
            );
          })}
        </div>

        {selectedId && (
          <div className="mt-4 rounded-xl border border-nat-line bg-nat-bg p-4 text-sm">
            <div className="font-medium">
              {isCorrect ? (
                <span className="text-nat-olive">Correct</span>
              ) : (
                <span className="text-nat-muted">Incorrect</span>
              )}
            </div>
            <div className="mt-1 text-nat-muted">{q.explain}</div>

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={next}
                className="rounded-xl bg-nat-olive px-4 py-2 text-sm font-medium text-white hover:bg-nat-oliveDark"
              >
                Suivant
              </button>

              {q.speciesUrl && (
                <a
                  href={q.speciesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-nat-line bg-white px-4 py-2 text-sm hover:bg-nat-bg"
                >
                  Voir la fiche
                </a>
              )}
            </div>
          </div>
        )}
      </section>

      <div className="text-xs text-nat-muted">
        Astuce : vise l’indice discriminant (écorce/bourgeon/fruit) avant de mémoriser.
      </div>
    </div>
  );
}
