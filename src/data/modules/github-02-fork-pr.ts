import type { ModuleData } from "@/types";

export const githubForkPrModule: ModuleData = {
  slug: "github-fork-pr",
  title: "Fork y Pull Requests",
  description:
    "Aprende a contribuir a proyectos open source con forks y Pull Requests, el flujo estandar de colaboracion en GitHub.",
  order: 12,
  category: "github-collaboration",
  icon: "GitPullRequest",
  dojo: "github",
  lessons: [
    {
      id: "gh02-leccion-01",
      title: "Fork: tu copia personal",
      content: `## Que es un fork?

Un **fork** es una copia personal de un repositorio ajeno **en tu cuenta de GitHub**. Como un git clone pero del lado del servidor.

\`\`\`
[github.com/facebook/react]  --(fork)-->  [github.com/tu-user/react]
                                                  |
                                                  v (clone)
                                              [tu-maquina-local]
\`\`\`

### Cuando usar fork?

- **No tienes permisos** para pushear al repo original.
- **Quieres contribuir** a un proyecto open source.
- **Quieres experimentar** sin afectar el repo original.

### El flujo completo

\`\`\`bash
# 1. En GitHub: click "Fork" en el repo original
# 2. Clonar TU fork (no el original)
git clone https://github.com/tu-user/proyecto.git
cd proyecto

# 3. Agregar el repo original como remoto 'upstream'
git remote add upstream https://github.com/original/proyecto.git

# 4. Verificar
git remote -v
# origin    https://github.com/tu-user/proyecto.git    (tu fork)
# upstream  https://github.com/original/proyecto.git    (el original)
\`\`\`

### Mantener tu fork sincronizado

\`\`\`bash
# Bajar cambios del original
git fetch upstream

# Mergear a tu main local
git switch main
git merge upstream/main

# Subir a TU fork
git push origin main
\`\`\`

> **Mensaje clave:** \`origin\` = tu fork. \`upstream\` = el original. Por convencion universal en open source.`,
      order: 1,
    },
    {
      id: "gh02-leccion-02",
      title: "Pull Request: proponer cambios",
      content: `## Que es un Pull Request?

Un **Pull Request (PR)** es una propuesta de cambio que haces de un branch a otro (puede ser entre branches del mismo repo o entre tu fork y el original).

> **Nota:** GitLab los llama "Merge Requests" pero es lo mismo.

### Por que existen los PRs?

- **Code review:** otros devs revisan antes de mergear.
- **Discusion:** comentarios linea por linea.
- **CI/CD:** Actions corre tests automaticamente.
- **Auditoria:** queda historico de quien aprobo que.

### Flujo tipico de PR

\`\`\`bash
# 1. Crear branch para tu feature
git switch -c feature-mi-cambio

# 2. Hacer cambios y commitear
# ... edits ...
git add .
git commit -m "feat: agrega X"

# 3. Push a tu fork
git push origin feature-mi-cambio

# 4. En GitHub:
#    - Ir a tu fork
#    - Aparece banner "Compare & pull request" → click
#    - O ir a "Pull requests" → "New pull request"
#    - Llenar titulo, descripcion, asignar reviewers
#    - Submit
\`\`\`

### Anatomia de un buen PR

**Titulo:** Conciso, en imperativo, formato Conventional Commits.

\`\`\`
feat(auth): agrega login con Google OAuth
\`\`\`

**Descripcion:**

\`\`\`markdown
## Que hace
Agrega login con Google usando OAuth2.

## Por que
Reducir friccion de signup. Drop-off del 40% con email/password.

## Como probarlo
1. npm run dev
2. Click "Login with Google"
3. Verificar redirect y sesion

## Screenshots
[adjuntar imagenes si es UI]

Closes #142
\`\`\`

### Como se ve para el reviewer

- **Files changed:** ve el diff completo.
- **Comentar lineas:** click en la linea para sugerir cambios.
- **Approve / Request changes / Comment:** decision.
- **Conversaciones:** discusion threaded.

### Que pasa al mergear?

GitHub ofrece 3 opciones:

| Opcion | Resultado |
|--------|-----------|
| **Merge commit** | Crea merge commit (preserva branches) |
| **Squash and merge** | Aplasta todos los commits en uno (lineal) |
| **Rebase and merge** | Reaplica commits encima (lineal, sin merge commit) |

La convencion comun es **Squash and merge**: cada PR = un commit en main. Historia limpia.

> **Habito profesional:** Despues de mergear el PR, **borra el branch** (GitHub te ofrece un boton). Mantiene el repo limpio.`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "gh02-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Que es un fork?",
      options: [
        { id: "a", text: "Un comando de Git", isCorrect: false },
        { id: "b", text: "Una copia personal de un repo ajeno en tu cuenta de GitHub", isCorrect: true },
        { id: "c", text: "Un tipo de branch", isCorrect: false },
        { id: "d", text: "Un commit", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es lo que haces cuando quieres contribuir a un proyecto sin tener permisos directos.",
      explanation:
        "Un fork es una copia del repo en tu cuenta de GitHub. Lo necesitas cuando no tienes permisos de push al original (ej: contribuir a open source). Despues clonas TU fork, no el original.",
    },
    {
      id: "gh02-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Ordena los pasos del flujo de contribucion via fork + PR:",
      dragItems: [
        { id: "drag-1", content: "Click 'Fork' en el repo original", correctZone: "zone-1" },
        { id: "drag-2", content: "git clone de TU fork", correctZone: "zone-2" },
        { id: "drag-3", content: "Crear branch, hacer cambios, commit", correctZone: "zone-3" },
        { id: "drag-4", content: "git push origin feature-x", correctZone: "zone-4" },
        { id: "drag-5", content: "Crear Pull Request hacia el repo original", correctZone: "zone-5" },
      ],
      dropZones: [
        { id: "zone-1", label: "1. Fork" },
        { id: "zone-2", label: "2. Clonar local" },
        { id: "zone-3", label: "3. Trabajar en branch" },
        { id: "zone-4", label: "4. Push al fork" },
        { id: "zone-5", label: "5. Abrir PR" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-1",
          "drag-2": "zone-2",
          "drag-3": "zone-3",
          "drag-4": "zone-4",
          "drag-5": "zone-5",
        },
      },
      hint: "Fork -> clone -> branch + cambios -> push -> PR.",
      explanation:
        "1. Fork desde GitHub. 2. Clonas tu fork. 3. Branch + commits localmente. 4. Push al branch en tu fork. 5. Abres PR del branch del fork hacia main del original. Es el flujo estandar de open source.",
    },
    {
      id: "gh02-ej-03",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Que significan 'origin' y 'upstream' en el flujo de fork?",
      options: [
        { id: "a", text: "Son lo mismo", isCorrect: false },
        { id: "b", text: "origin = tu fork. upstream = el repo original", isCorrect: true },
        { id: "c", text: "origin = el original. upstream = tu fork", isCorrect: false },
        { id: "d", text: "Son nombres aleatorios", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "'origin' es lo que clonaste (tu fork). 'upstream' es el original 'rio arriba'.",
      explanation:
        "Convencion universal: origin apunta a TU fork (donde haces push). upstream apunta al repo ORIGINAL (de donde traes actualizaciones con git fetch upstream).",
    },
    {
      id: "gh02-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Cual es la diferencia principal entre 'Merge commit', 'Squash and merge' y 'Rebase and merge' al cerrar un PR?",
      options: [
        { id: "a", text: "Solo cosmetica", isCorrect: false },
        { id: "b", text: "Merge commit preserva branches; Squash aplasta todos los commits en uno; Rebase reaplica commits sin merge commit", isCorrect: true },
        { id: "c", text: "Solo Merge commit funciona", isCorrect: false },
        { id: "d", text: "Squash es mas lento", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Cada uno produce una historia distinta en main.",
      explanation:
        "Merge commit: crea merge commit, preserva la 'forma' del branch. Squash: combina TODOS los commits del PR en UNO solo (historia lineal, comun en proyectos con commits 'wip' que quieres limpiar). Rebase: reaplica los commits originales sin merge commit (lineal pero preserva commits individuales).",
    },
    {
      id: "gh02-ej-05",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 5,
      prompt: "Cual es el componente MAS importante de un buen Pull Request?",
      options: [
        { id: "a", text: "Tener muchos commits", isCorrect: false },
        { id: "b", text: "Una descripcion clara que explique QUE, POR QUE y COMO probarlo", isCorrect: true },
        { id: "c", text: "Que sea el primer PR del dia", isCorrect: false },
        { id: "d", text: "Que tenga mas de 1000 lineas", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Lo que hace facil al reviewer hacer su trabajo.",
      explanation:
        "Un buen PR tiene descripcion clara: que hace, por que es necesario, como probarlo, screenshots si es UI, link a issue. Le ahorra horas al reviewer y aumenta probabilidad de aprobacion rapida. Y SIEMPRE PRs pequeños — cada PR debe hacer UNA cosa.",
    },
  ],
};
