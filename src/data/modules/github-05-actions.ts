import type { ModuleData } from "@/types";

export const githubActionsModule: ModuleData = {
  slug: "github-actions",
  title: "GitHub Actions: CI/CD",
  description:
    "Aprende los conceptos basicos de GitHub Actions para correr tests, linters y deploys automaticos cuando alguien hace push o abre un PR.",
  order: 15,
  category: "github-actions",
  icon: "Zap",
  dojo: "github",
  lessons: [
    {
      id: "gh05-leccion-01",
      title: "Que es CI/CD?",
      content: `## Que es CI/CD?

- **CI (Continuous Integration):** automatizar la **verificacion** del codigo cada vez que cambia. Tipico: tests, linter, type-check.
- **CD (Continuous Delivery/Deployment):** automatizar el **deploy** del codigo a entornos (staging, produccion).

### Por que es importante?

| Sin CI/CD | Con CI/CD |
|-----------|-----------|
| Bugs llegan a produccion | Tests bloquean PRs malos |
| Deploys manuales y propensos a error | Deploys consistentes |
| "En mi maquina funciona" | Tests corren en entorno limpio |
| Reviewers verifican manualmente | CI automatiza verificacion |

### GitHub Actions

GitHub Actions es la plataforma de CI/CD nativa de GitHub. Define **workflows** en archivos YAML dentro de \`.github/workflows/\`.

\`\`\`
mi-proyecto/
└── .github/
    └── workflows/
        ├── ci.yml          <-- corre tests en cada push/PR
        ├── deploy.yml      <-- deploy a produccion en push a main
        └── release.yml     <-- crea release en tags
\`\`\`

### Disparadores (triggers)

Los workflows se disparan por **eventos**:

- \`push\` a un branch
- \`pull_request\` abierto/actualizado
- \`schedule\` (cron)
- \`workflow_dispatch\` (manual)
- \`release\`, \`issue\`, etc.

### Costo

- **Repos publicos:** gratis (uso ilimitado en runners de GitHub).
- **Repos privados:** plan free incluye 2000 minutos/mes.

> **Mensaje clave:** "Si no tienes CI, no tienes garantia de que tu codigo funciona. Cada PR sin tests pasando es una bomba de tiempo."`,
      order: 1,
    },
    {
      id: "gh05-leccion-02",
      title: "Tu primer workflow",
      content: `## Tu primer workflow

Crear \`.github/workflows/ci.yml\`:

\`\`\`yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Test
        run: npm test
\`\`\`

### Anatomia

| Campo | Significado |
|-------|-------------|
| \`name\` | Nombre del workflow (aparece en la UI) |
| \`on\` | Que eventos lo disparan |
| \`jobs\` | Trabajos a ejecutar (en paralelo por default) |
| \`runs-on\` | Sistema operativo del runner |
| \`steps\` | Pasos secuenciales del job |
| \`uses\` | Reusar una action publicada |
| \`run\` | Ejecutar comando shell |

### Actions de la marketplace

\`actions/checkout@v4\` y \`actions/setup-node@v4\` son **actions reutilizables** del marketplace de GitHub. Hay miles para casi cualquier necesidad.

### Status checks

Cuando el workflow corre, aparece como **status check** en el PR. Si falla, el merge se bloquea (si configuraste branch protection).

### Variables y secretos

\`\`\`yaml
env:
  NODE_ENV: test

steps:
  - name: Deploy
    run: ./deploy.sh
    env:
      API_KEY: \${{ secrets.API_KEY }}
\`\`\`

Los **secrets** se guardan en Settings → Secrets and variables → Actions. NUNCA commiteas secrets en el YAML.

### Ejemplo: deploy a Vercel

\`\`\`yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
\`\`\`

> **Mensaje:** GitHub Actions tiene curva de aprendizaje moderada, pero invertir 1 dia en aprenderlo te ahorra cientos de horas en deploys manuales y bugs en prod.`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "gh05-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Que significa CI/CD?",
      options: [
        { id: "a", text: "Code Integration / Code Deployment", isCorrect: false },
        { id: "b", text: "Continuous Integration / Continuous Delivery (o Deployment)", isCorrect: true },
        { id: "c", text: "Compile / Deploy", isCorrect: false },
        { id: "d", text: "Continuous Improvement / Constant Debugging", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Las dos C son de 'Continuous'.",
      explanation:
        "CI = Continuous Integration (verificacion automatica al cambiar codigo). CD = Continuous Delivery o Deployment (deploy automatico). Juntas son la base del software moderno.",
    },
    {
      id: "gh05-ej-02",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 2,
      prompt: "Completa la ruta donde van los workflows de GitHub Actions:",
      codeTemplate: {
        html: "",
        cssPrefix: ".github/",
        cssSuffix: "/ci.yml",
        blanks: ["workflows"],
      },
      validation: { type: "regex", answer: "workflows" },
      hint: "El folder donde GitHub busca los workflows automaticamente.",
      explanation:
        ".github/workflows/ es la ruta donde GitHub detecta automaticamente los workflows YAML. Cualquier archivo .yml ahi se carga al activar Actions.",
    },
    {
      id: "gh05-ej-03",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Arrastra cada campo del YAML a su significado:",
      dragItems: [
        { id: "drag-1", content: "on", correctZone: "zone-trigger" },
        { id: "drag-2", content: "jobs", correctZone: "zone-jobs" },
        { id: "drag-3", content: "runs-on", correctZone: "zone-os" },
        { id: "drag-4", content: "steps", correctZone: "zone-steps" },
      ],
      dropZones: [
        { id: "zone-trigger", label: "Eventos que disparan el workflow" },
        { id: "zone-jobs", label: "Trabajos a ejecutar" },
        { id: "zone-os", label: "Sistema operativo del runner" },
        { id: "zone-steps", label: "Pasos secuenciales del job" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-trigger",
          "drag-2": "zone-jobs",
          "drag-3": "zone-os",
          "drag-4": "zone-steps",
        },
      },
      hint: "on = cuando. jobs = que. runs-on = donde. steps = pasos.",
      explanation:
        "on define los triggers (push, pull_request, etc.). jobs son tareas (corren en paralelo). runs-on es el OS del runner (ubuntu-latest, macos-latest, windows-latest). steps son los pasos secuenciales dentro de un job.",
    },
    {
      id: "gh05-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Como se accede a un secret en un workflow YAML?",
      options: [
        { id: "a", text: "secret.API_KEY", isCorrect: false },
        { id: "b", text: "${{ secrets.API_KEY }}", isCorrect: true },
        { id: "c", text: "$API_KEY", isCorrect: false },
        { id: "d", text: "process.env.API_KEY", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Sintaxis especial de GitHub Actions con dolar y dobles llaves.",
      explanation:
        "${{ secrets.API_KEY }} accede a un secret. Los secrets se configuran en Settings -> Secrets and variables -> Actions. NUNCA pongas valores reales en el YAML, siempre usa secrets.",
    },
    {
      id: "gh05-ej-05",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 5,
      prompt: "Como se vincula GitHub Actions con Branch Protection?",
      options: [
        { id: "a", text: "No se vinculan", isCorrect: false },
        { id: "b", text: "Cada workflow es un 'status check'; puedes requerirlo para mergear en branch protection", isCorrect: true },
        { id: "c", text: "Solo via API", isCorrect: false },
        { id: "d", text: "Se compran por separado", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Los workflows aparecen como checks en el PR.",
      explanation:
        "Cada job de Actions aparece como 'status check' en los PRs. En Branch Protection puedes marcar 'Require status checks to pass' y elegir cuales son requeridos. Asi un PR no se mergea si los tests fallan. Es la combinacion clave del workflow profesional.",
    },
  ],
};
