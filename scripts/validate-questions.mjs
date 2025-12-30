import fs from "node:fs";

const path = "src/data/questions.json";
const raw = fs.readFileSync(path, "utf-8");
let data;

try {
  data = JSON.parse(raw);
} catch (e) {
  console.error("JSON invalide:", e.message);
  process.exit(1);
}

if (!Array.isArray(data)) {
  console.error("Le fichier doit contenir un tableau de questions.");
  process.exit(1);
}

const ids = new Set();
let errors = 0;

for (const q of data) {
  if (!q.id) {
    console.error("Question sans id:", q);
    errors++;
    continue;
  }
  if (ids.has(q.id)) {
    console.error("ID dupliqué:", q.id);
    errors++;
  }
  ids.add(q.id);

  if (![1, 2, 3].includes(q.level)) {
    console.error(`Level invalide pour ${q.id}:`, q.level);
    errors++;
  }

  if (!q.prompt || typeof q.prompt !== "string") {
    console.error(`Prompt manquant/invalide pour ${q.id}`);
    errors++;
  }

  if (!Array.isArray(q.choices) || q.choices.length < 2 || q.choices.length > 4) {
    console.error(`Choices invalides pour ${q.id} (2 à 4 choix requis)`);
    errors++;
  } else {
    const choiceIds = q.choices.map((c) => c.id);
    if (!q.answerId || !choiceIds.includes(q.answerId)) {
      console.error(`answerId invalide pour ${q.id}:`, q.answerId, "choices:", choiceIds);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(`\nValidation échouée: ${errors} erreur(s).`);
  process.exit(1);
}

console.log(`Validation OK: ${data.length} question(s).`);
