# Naturovae Quiz — Guide contenu

## Ce que tu modifies au quotidien
- `src/data/questions.json` : questions
- `public/media/images/` : images
- `public/media/audio/` : sons

## Format d’une question (template)
- `id` : unique (ex: "q012")
- `level` : 1, 2, ou 3
- `prompt` : question
- `choices` : 2 à 4 choix, chaque choix a un `id` ("a","b","c","d") + `text`
- `answerId` : doit correspondre à un `id` de choice
- `explain` : 1 à 3 lignes, utile et terrain
- `speciesUrl` : lien vers ta fiche Naturovae (optionnel)
- `image` : chemin depuis /public (optionnel) ex: "/media/images/q012.jpg"
- `audio` : chemin depuis /public (optionnel) ex: "/media/audio/q012.mp3"

## Règles simples (anti-brouillon)
- 1 seule idée par question
- réponses courtes (1–6 mots)
- explication courte (2–3 lignes)
- maximum 4 choix
- IDs uniques

## Nommer tes médias
- Images : q012.jpg, q013.jpg…
- Audio : q012.mp3, q013.mp3…
