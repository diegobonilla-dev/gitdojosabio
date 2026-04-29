import type { ModuleData } from "@/types";

export const githubCollaborationModule: ModuleData = {
  slug: "github-collaboration",
  title: "Colaboracion: code review y branch protection",
  description:
    "Aprende a hacer code review profesional, configurar branch protection rules y workflows de equipo que escalan.",
  order: 14,
  category: "github-collaboration",
  icon: "Users",
  dojo: "github",
  lessons: [
    {
      id: "gh04-leccion-01",
      title: "Code Review: el arte de revisar PRs",
      content: `## Code Review: el arte de revisar PRs

Hacer code review es **tan importante** como escribir codigo. Como reviewer, tu trabajo es:

1. **Verificar que hace lo que dice** que hace.
2. **Detectar bugs**.
3. **Sugerir mejoras** de calidad/legibilidad.
4. **Compartir conocimiento** con el equipo.

### Tipos de comentarios

| Tipo | Cuando |
|------|--------|
| **Sugerencia** | "Que tal si extraemos esto en una funcion?" |
| **Pregunta** | "Por que decidiste hacerlo asi?" |
| **Bloqueo** | "Esto rompe X" o "Falta validar Y" |
| **Nit** | Detalle pequeno, opcional (ej: typo, formato) |

### Niveles de aprobacion

GitHub tiene 3:
- **Approve:** todo bien, mergear.
- **Request changes:** algo importante a corregir.
- **Comment:** observaciones sin bloquear.

### Buenas practicas como reviewer

- **Sé especifico:** "esta linea hace X, pero deberia hacer Y" en vez de "esto esta mal".
- **Sé amable:** el codigo es del autor, no su persona. Critica al codigo, no a quien lo escribio.
- **Pregunta antes de afirmar:** "podria romper en caso X?" mejor que "esto rompe en X".
- **Aprueba pronto:** si esta bien, no esperes a tener algo critico que decir. Bloquear PRs por nits ralentiza al equipo.
- **Lee TODO el PR antes de comentar:** evita comentarios contradictorios.
- **Una cosa a la vez:** no pidas refactors enormes en un PR de fix pequeño.

### Como autor

- **PRs pequeños:** mas faciles de revisar.
- **Descripcion completa:** ahorra preguntas.
- **No te tomes los comentarios personal:** son del codigo, no de ti.
- **Responde TODOS los comentarios:** aunque sea con un emoji o "done".

### Suggested changes

GitHub permite sugerir codigo directamente:

\`\`\`suggestion
const result = data.filter(item => item.active);
\`\`\`

El autor puede aplicar con un click. Util para typos y cambios pequeños.

> **Mensaje clave:** "El PR perfecto en revisar es el que ya esta cerrado. Aprueba pronto y mueve la accion."`,
      order: 1,
    },
    {
      id: "gh04-leccion-02",
      title: "Branch Protection Rules",
      content: `## Branch Protection Rules

GitHub permite proteger branches para evitar accidentes en \`main\` (o cualquier branch critico).

### Configurar (Settings → Branches → Add rule)

#### Reglas comunes

\`\`\`
Branch name pattern: main

[x] Require a pull request before merging
    [x] Require approvals (1 o mas)
    [x] Dismiss stale approvals when new commits pushed

[x] Require status checks to pass before merging
    [x] Require branches to be up to date
    - tests
    - linter
    - type-check

[x] Require conversation resolution before merging
    (no se puede mergear si hay comentarios sin resolver)

[x] Do not allow bypassing the above settings
    (ni los admins)

[x] Restrict who can push to matching branches
    (lista de devs autorizados)

[ ] Allow force pushes      <- DEJA SIEMPRE EN OFF
[ ] Allow deletions          <- DEJA SIEMPRE EN OFF
\`\`\`

### Que evita esto?

- Pushes directos a \`main\` sin PR.
- Mergeo sin review.
- Mergeo con tests fallando.
- Force push que reescriba historia.
- Borrar la branch principal por error.

### CODEOWNERS

Archivo \`.github/CODEOWNERS\` define **quien debe revisar que**:

\`\`\`
# Cualquier cambio en /auth requiere review del equipo de seguridad
/src/auth/    @org/security-team

# Cambios en docs solo necesitan review de docs
/docs/        @org/docs-team

# Cambios en CI requieren review de DevOps
/.github/     @org/devops

# Frontend
/src/components/  @maria @carlos

# Default fallback
*             @diego @ana
\`\`\`

GitHub asigna **automaticamente** a los reviewers correctos cuando se abre un PR.

### Resena: el flujo profesional

1. **Branch:** crear branch desde main actualizado.
2. **Trabajar:** commits atomicos.
3. **Push + PR:** abrir PR con descripcion completa.
4. **CI corre:** tests + linter + type-check.
5. **Review:** reviewers comentan.
6. **Iterar:** responder comentarios, hacer fixes.
7. **Approval:** uno o mas approve.
8. **Merge:** squash-merge a main (o el flujo del equipo).
9. **Borrar branch:** GitHub te ofrece boton.
10. **Pull main:** localmente, ya con tu cambio.

> **Mensaje clave:** un buen workflow no es burocracia, es **calidad**. Ahorra horas de bugs en produccion.`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "gh04-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Cual es la regla MAS importante al hacer code review?",
      options: [
        { id: "a", text: "Encontrar al menos 5 errores", isCorrect: false },
        { id: "b", text: "Critica al codigo, no a la persona; sé especifico y amable", isCorrect: true },
        { id: "c", text: "Aprobar siempre", isCorrect: false },
        { id: "d", text: "Bloquear todos los PRs", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "El feedback es sobre el codigo, no sobre quien lo escribio.",
      explanation:
        "Code review es tecnico, no personal. Sé especifico ('esta linea hace X pero deberia Y') y amable. El objetivo es mejorar el codigo y compartir conocimiento, no probar quien sabe mas.",
    },
    {
      id: "gh04-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Arrastra cada nivel de comentario en code review:",
      dragItems: [
        { id: "drag-1", content: "Approve", correctZone: "zone-approve" },
        { id: "drag-2", content: "Request changes", correctZone: "zone-changes" },
        { id: "drag-3", content: "Comment", correctZone: "zone-comment" },
      ],
      dropZones: [
        { id: "zone-approve", label: "Todo bien, mergear" },
        { id: "zone-changes", label: "Algo importante a corregir antes de mergear" },
        { id: "zone-comment", label: "Observaciones sin bloquear" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-approve",
          "drag-2": "zone-changes",
          "drag-3": "zone-comment",
        },
      },
      hint: "Approve = listo. Request changes = arregla. Comment = solo opina.",
      explanation:
        "Approve: todo bien, mergear. Request changes: hay algo critico. Comment: opinas pero no bloqueas. Usa request changes solo cuando es realmente necesario, no por nits.",
    },
    {
      id: "gh04-ej-03",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Que es Branch Protection Rules y por que es importante?",
      options: [
        { id: "a", text: "Es un firewall de GitHub", isCorrect: false },
        { id: "b", text: "Reglas que protegen branches criticos (ej: main) de pushes directos, force push y mergeo sin review", isCorrect: true },
        { id: "c", text: "Encripta los commits", isCorrect: false },
        { id: "d", text: "Bloquea forks", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es lo que evita que alguien rompa main por accidente.",
      explanation:
        "Branch Protection Rules previenen accidentes en branches criticos: requiere PR + approval, requiere CI en verde, evita force push, evita borrar el branch. Es la base de un workflow profesional.",
    },
    {
      id: "gh04-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Para que sirve el archivo .github/CODEOWNERS?",
      options: [
        { id: "a", text: "Lista los dueños del repo", isCorrect: false },
        { id: "b", text: "Define quien debe revisar que partes del codigo automaticamente al abrir un PR", isCorrect: true },
        { id: "c", text: "Asigna XP al equipo", isCorrect: false },
        { id: "d", text: "Configura permisos de lectura", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Mapea rutas/archivos a usuarios o equipos que deben revisar.",
      explanation:
        "CODEOWNERS asocia rutas (ej: /src/auth/) con usuarios o teams. Cuando alguien abre un PR que toca esos archivos, GitHub auto-asigna a los owners como reviewers requeridos. Indispensable en proyectos grandes.",
    },
    {
      id: "gh04-ej-05",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 5,
      prompt: "Cual es la regla de oro para PRs como autor?",
      options: [
        { id: "a", text: "Hacer PRs gigantes para cubrir muchas cosas", isCorrect: false },
        { id: "b", text: "PRs pequeños y enfocados, con descripcion completa, una cosa a la vez", isCorrect: true },
        { id: "c", text: "Sin descripcion, el codigo se explica solo", isCorrect: false },
        { id: "d", text: "Solo abrir PR los lunes", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Mas chico = mas facil revisar = mas rapido se mergea.",
      explanation:
        "PRs pequeños son la senal de un dev senior. Cada PR debe hacer UNA cosa. Descripcion clara con QUE, POR QUE y COMO probar. Eso ahorra horas al reviewer y aumenta probabilidad de mergeo rapido.",
    },
  ],
};
