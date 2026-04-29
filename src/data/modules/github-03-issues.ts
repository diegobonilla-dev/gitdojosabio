import type { ModuleData } from "@/types";

export const githubIssuesModule: ModuleData = {
  slug: "github-issues",
  title: "Issues, labels y milestones",
  description:
    "Aprende a usar el sistema de issues de GitHub para gestionar bugs, features y tareas. Es el corazon de la organizacion en proyectos open source y empresas.",
  order: 13,
  category: "github-collaboration",
  icon: "Circle",
  dojo: "github",
  lessons: [
    {
      id: "gh03-leccion-01",
      title: "Que son los Issues?",
      content: `## Que son los Issues?

Los **Issues** son tickets que describen **algo que necesita atencion** en el proyecto:

- **Bugs:** "El boton de login no funciona en Safari"
- **Features:** "Agregar dark mode"
- **Tareas:** "Migrar de Webpack a Vite"
- **Preguntas:** "Como configuro X?"
- **Documentacion:** "Falta documentar la API"

### Anatomia de un buen issue

\`\`\`markdown
# Titulo: descriptivo y especifico

## Descripcion
Que esta pasando o que se necesita.

## Pasos para reproducir (si es bug)
1. Ir a /login
2. Click en "Sign in"
3. Ver error en consola

## Comportamiento esperado
Deberia abrir la modal de OAuth.

## Comportamiento actual
Aparece error 500.

## Screenshots / videos
[adjuntar]

## Entorno
- Navegador: Safari 17.2
- OS: macOS Sonoma
- Version de la app: 2.4.1
\`\`\`

### Issues vs Discussions

GitHub tambien tiene **Discussions** (foro):

| Issues | Discussions |
|--------|-------------|
| Algo accionable (se resuelve) | Conversacion abierta |
| Bugs, features, tareas | Q&A, ideas, anuncios |
| Se cierra | Se marca como respondida |

> **Mensaje:** "Si tu primer instinto al encontrar algo raro es tuitear, mejor hazlo en un issue. Asi tu queja se vuelve una accion."`,
      order: 1,
    },
    {
      id: "gh03-leccion-02",
      title: "Labels, milestones y assignees",
      content: `## Labels — categorizar issues

Las **labels** son etiquetas de colores que clasifican issues. GitHub trae unas por defecto, pero puedes crear las tuyas.

### Labels comunes

| Label | Color | Significado |
|-------|-------|-------------|
| \`bug\` | rojo | Algo no funciona |
| \`enhancement\` | azul | Nueva feature |
| \`documentation\` | morado | Falta o mejorar docs |
| \`good first issue\` | verde claro | Facil para nuevos |
| \`help wanted\` | verde | Buscan voluntarios |
| \`wontfix\` | gris | No se va a hacer |
| \`duplicate\` | gris | Ya existe otro igual |
| \`question\` | rosa | Solicita informacion |

### Labels custom utiles

- **Por prioridad:** \`priority: high\`, \`priority: low\`
- **Por area:** \`area: auth\`, \`area: ui\`, \`area: api\`
- **Por estado:** \`needs review\`, \`in progress\`, \`blocked\`

## Milestones — agrupar por release

Un **milestone** agrupa issues hacia un objetivo (ej: "v2.0", "Sprint 23", "Q2 release"). Te dice **cuanto falta**.

\`\`\`
Milestone "v2.0"
├── #45 (closed) Add OAuth ✅
├── #46 (closed) Refactor auth ✅
├── #47 (open)   Update docs
└── #48 (open)   Performance audit

Progreso: 2/4 (50%)
\`\`\`

## Assignees — quien lo trabaja

Asignar un issue a alguien dice "esto es tu responsabilidad". Util para planning.

> **Mensaje clave:** Issues SIN labels ni assignees son issues que se pierden. Mantener el board organizado es trabajo del Tech Lead, pero todos colaboran.`,
      order: 2,
    },
    {
      id: "gh03-leccion-03",
      title: "Vincular issues con commits y PRs",
      content: `## Vincular issues con commits y PRs

GitHub detecta automaticamente referencias a issues en mensajes de commit y descripciones de PR.

### Sintaxis basica

En un mensaje de commit o PR description:

\`\`\`
fix(auth): corrige redireccion despues de login

Closes #142
\`\`\`

GitHub:
- Crea un link clickeable en el commit/PR.
- Cuando el PR se mergea, **cierra automaticamente** el issue #142.

### Palabras clave que cierran issues

\`\`\`
Closes #123
Fixes #456
Resolves #789
\`\`\`

Tambien funcionan en plural y con multiples:

\`\`\`
Closes #1, fixes #2, resolves #3
\`\`\`

### Solo referenciar (sin cerrar)

Sin las palabras clave, solo crea un link:

\`\`\`
Related to #142
See also #999
\`\`\`

### Cross-repo references

\`\`\`
Closes user/otro-repo#42
\`\`\`

### Mencionar usuarios

\`\`\`
@diegobonilla puedes revisar?
\`\`\`

GitHub envia notificacion al usuario.

### Issue templates

Repos serios definen **plantillas** para que los issues lleguen con info estructurada. Se configuran en \`.github/ISSUE_TEMPLATE/\`:

\`\`\`
.github/
└── ISSUE_TEMPLATE/
    ├── bug_report.md
    ├── feature_request.md
    └── question.md
\`\`\`

> **Habito profesional:** SIEMPRE referenciar issues en tus commits/PRs con \`Closes #N\`. Asi se conecta el "que" (commit) con el "por que" (issue).`,
      order: 3,
    },
  ],
  exercises: [
    {
      id: "gh03-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Para que sirven los Issues en GitHub?",
      options: [
        { id: "a", text: "Para criticar al equipo", isCorrect: false },
        { id: "b", text: "Para gestionar tickets de bugs, features, tareas y preguntas del proyecto", isCorrect: true },
        { id: "c", text: "Para subir codigo", isCorrect: false },
        { id: "d", text: "Para hacer commits", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es el sistema de tickets nativo de GitHub.",
      explanation:
        "Issues son tickets para gestionar todo lo que necesita atencion: bugs, features, tareas, documentacion, preguntas. Es el corazon de la gestion de proyectos en GitHub.",
    },
    {
      id: "gh03-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Arrastra cada label a su uso correcto:",
      dragItems: [
        { id: "drag-1", content: "bug", correctZone: "zone-bug" },
        { id: "drag-2", content: "enhancement", correctZone: "zone-feature" },
        { id: "drag-3", content: "good first issue", correctZone: "zone-newcomer" },
        { id: "drag-4", content: "wontfix", correctZone: "zone-rejected" },
      ],
      dropZones: [
        { id: "zone-bug", label: "Algo no funciona" },
        { id: "zone-feature", label: "Solicitud de nueva feature" },
        { id: "zone-newcomer", label: "Facil, ideal para contribuidores nuevos" },
        { id: "zone-rejected", label: "No se va a implementar" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-bug",
          "drag-2": "zone-feature",
          "drag-3": "zone-newcomer",
          "drag-4": "zone-rejected",
        },
      },
      hint: "bug = bug. enhancement = feature. good first issue = nuevo. wontfix = no se hace.",
      explanation:
        "Estas son labels estandar de GitHub. 'good first issue' es especialmente util en open source para atraer contribuidores nuevos.",
    },
    {
      id: "gh03-ej-03",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Que palabra clave cierra automaticamente un issue cuando el PR se mergea?",
      options: [
        { id: "a", text: "Cancels #N", isCorrect: false },
        { id: "b", text: "Closes #N (o Fixes #N, Resolves #N)", isCorrect: true },
        { id: "c", text: "Done #N", isCorrect: false },
        { id: "d", text: "End #N", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es la palabra que indica 'cierra esto'.",
      explanation:
        "Closes #N (o Fixes/Resolves) en mensaje de commit/descripcion de PR cierra automaticamente el issue cuando el PR se mergea. Conecta automaticamente el 'que' (commit) con el 'por que' (issue).",
    },
    {
      id: "gh03-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Para que sirven los Milestones?",
      options: [
        { id: "a", text: "Son lo mismo que labels", isCorrect: false },
        { id: "b", text: "Agrupan issues hacia un objetivo (release, sprint) y te muestran progreso", isCorrect: true },
        { id: "c", text: "Son commits importantes", isCorrect: false },
        { id: "d", text: "Son issues cerrados", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es como una 'meta' que agrupa issues relacionados.",
      explanation:
        "Milestones agrupan issues con un objetivo comun (ej: 'v2.0', 'Sprint 23'). GitHub te muestra el progreso (X de Y cerrados). Util para planning y releases.",
    },
    {
      id: "gh03-ej-05",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 5,
      prompt: "Cual es la diferencia entre Issues y Discussions?",
      options: [
        { id: "a", text: "Son lo mismo", isCorrect: false },
        { id: "b", text: "Issues = algo accionable que se resuelve. Discussions = conversacion abierta (foro)", isCorrect: true },
        { id: "c", text: "Discussions es de pago", isCorrect: false },
        { id: "d", text: "Solo los profesores pueden crear Discussions", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Una se resuelve, la otra es para conversar.",
      explanation:
        "Issues son accionables: se asignan, se trabajan, se cierran. Discussions son tipo foro: Q&A, ideas, anuncios. Si tu queja/idea NO requiere accion concreta, va en Discussions.",
    },
  ],
};
