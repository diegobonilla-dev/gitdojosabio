import type { ModuleData } from "@/types";

export const branchesModule: ModuleData = {
  slug: "branches",
  title: "Branches: ramas en Git",
  description:
    "Aprende a crear, cambiar y mergear ramas. Las ramas son la herramienta mas poderosa de Git y la base del trabajo en equipo.",
  order: 6,
  category: "git-intermediate",
  icon: "GitBranch",
  dojo: "git",
  lessons: [
    {
      id: "git06-leccion-01",
      title: "Que es un branch?",
      content: `## Que es un branch?

Un **branch (rama)** es un **puntero movil** a un commit. Cuando haces commits, el branch se mueve al nuevo commit.

\`\`\`
              main
                |
                v
A --- B --- C
\`\`\`

Si haces un branch nuevo (\`feature\`), apunta al mismo commit:

\`\`\`
              main
                |
                v
A --- B --- C
                ^
                |
              feature
\`\`\`

Cuando haces un commit en \`feature\`, solo \`feature\` se mueve:

\`\`\`
              main
                |
                v
A --- B --- C --- D
                          ^
                          |
                        feature
\`\`\`

### Por que usar branches?

- **Aislar features:** trabajas sin afectar el codigo principal.
- **Experimentar:** si sale mal, borras el branch.
- **Colaborar:** cada developer en su branch.
- **Code review:** se hace via Pull Request entre branches.

### El branch principal

Por convencion se llama \`main\` (antes \`master\`). Es la rama "estable" que representa el codigo productivo o listo para release.

> **Mensaje clave:** branches en Git son **baratos**. Crear uno cuesta milisegundos. NO esperes a tener un cambio "grande" para crear branch — usa branches para CUALQUIER cambio no trivial.`,
      order: 1,
    },
    {
      id: "git06-leccion-02",
      title: "Crear y cambiar de branch",
      content: `## Crear y cambiar de branch

### Listar branches

\`\`\`bash
# Locales
git branch

# Locales y remotos
git branch -a

# Solo remotos
git branch -r
\`\`\`

El branch actual se marca con \`*\`.

### Crear un branch

\`\`\`bash
# Crear (sin cambiar a el)
git branch feature-login

# Crear y cambiar a el (lo mas comun)
git checkout -b feature-login

# Sintaxis moderna (Git 2.23+, recomendada)
git switch -c feature-login
\`\`\`

### Cambiar de branch

\`\`\`bash
# Forma clasica
git checkout main

# Forma moderna (mas clara)
git switch main
\`\`\`

> **switch vs checkout:** Git introdujo \`switch\` y \`restore\` en 2.23 para separar dos responsabilidades que tenia \`checkout\`. \`switch\` solo cambia branches. Es mas claro y seguro.

### Borrar un branch

\`\`\`bash
# Borrar (solo si esta mergeado)
git branch -d nombre-branch

# Forzar borrado (incluso si NO esta mergeado)
git branch -D nombre-branch

# Borrar branch remoto
git push origin --delete nombre-branch
\`\`\`

### Renombrar un branch

\`\`\`bash
# Renombrar el actual
git branch -m nuevo-nombre

# Renombrar otro
git branch -m viejo-nombre nuevo-nombre
\`\`\``,
      order: 2,
    },
    {
      id: "git06-leccion-03",
      title: "Merge: integrar cambios",
      content: `## git merge — integrar cambios

\`git merge\` integra los cambios de un branch en otro.

### Flujo tipico

\`\`\`bash
# Estoy en feature-login
git switch feature-login
# ... hago varios commits ...

# Quiero integrar a main
git switch main
git merge feature-login
\`\`\`

### Tipos de merge

#### 1. Fast-forward (lineal)

Si \`main\` no tiene commits nuevos, Git solo "mueve el puntero":

\`\`\`
ANTES:
A --- B --- C            (main)
              \\
               D --- E   (feature)

DESPUES (fast-forward):
A --- B --- C --- D --- E   (main, feature)
\`\`\`

No crea commit de merge. Es el caso mas limpio.

#### 2. Merge de 3 vias (con commit de merge)

Si \`main\` y \`feature\` divergieron:

\`\`\`
ANTES:
A --- B --- C --- F      (main)
              \\
               D --- E    (feature)

DESPUES:
A --- B --- C --- F --- M    (main)
              \\          /
               D --- E       (feature)
\`\`\`

Git crea un **merge commit** \`M\` que tiene DOS padres: \`F\` y \`E\`.

### Forzar siempre commit de merge

\`\`\`bash
git merge --no-ff feature-login
\`\`\`

Util para preservar la "historia" de que existio un branch.

### Que pasa si hay conflictos?

Si los dos branches modificaron las MISMAS lineas, Git no puede decidir. Vemos eso en el siguiente modulo.

### Borrar el branch despues de mergear

\`\`\`bash
git branch -d feature-login
\`\`\`

> **Buena practica:** despues de mergear y verificar que todo funciona, borra el branch para mantener el repo limpio.`,
      order: 3,
    },
  ],
  exercises: [
    {
      id: "git06-ej-01",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Completa el comando para crear y cambiar a un branch llamado 'feature-x' (forma moderna):",
      codeTemplate: {
        html: "",
        cssPrefix: "git switch ",
        cssSuffix: " feature-x",
        blanks: ["-c"],
      },
      validation: { type: "regex", answer: "-c" },
      hint: "La flag de 'create' al cambiar.",
      explanation:
        "git switch -c crea y cambia al nuevo branch en un paso. Equivalente a 'git checkout -b' pero mas claro semanticamente.",
    },
    {
      id: "git06-ej-02",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 2,
      prompt: "Completa el comando para listar TODOS los branches (locales y remotos):",
      codeTemplate: {
        html: "",
        cssPrefix: "git branch ",
        cssSuffix: "",
        blanks: ["-a"],
      },
      validation: { type: "regex", answer: "-a|--all" },
      hint: "La flag de 'all'.",
      explanation:
        "git branch -a lista locales y remotos. Sin flag, solo muestra locales. -r muestra solo remotos.",
    },
    {
      id: "git06-ej-03",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Arrastra cada comando a su accion:",
      dragItems: [
        { id: "drag-1", content: "git switch main", correctZone: "zone-switch" },
        { id: "drag-2", content: "git switch -c nueva", correctZone: "zone-create" },
        { id: "drag-3", content: "git merge feature", correctZone: "zone-merge" },
        { id: "drag-4", content: "git branch -d feature", correctZone: "zone-delete" },
      ],
      dropZones: [
        { id: "zone-switch", label: "Cambiar al branch existente" },
        { id: "zone-create", label: "Crear y cambiar al branch nuevo" },
        { id: "zone-merge", label: "Integrar cambios de un branch al actual" },
        { id: "zone-delete", label: "Borrar branch (si esta mergeado)" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-switch",
          "drag-2": "zone-create",
          "drag-3": "zone-merge",
          "drag-4": "zone-delete",
        },
      },
      hint: "switch sin -c cambia. Con -c crea. merge integra. branch -d borra.",
      explanation:
        "switch cambia. switch -c crea+cambia. merge integra cambios de OTRO branch al actual. branch -d borra (mayuscula -D fuerza).",
    },
    {
      id: "git06-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Que es un fast-forward merge?",
      options: [
        { id: "a", text: "Un merge mas rapido que el normal", isCorrect: false },
        { id: "b", text: "Cuando el branch destino no tiene commits nuevos y Git solo mueve el puntero", isCorrect: true },
        { id: "c", text: "Un merge que omite los conflictos", isCorrect: false },
        { id: "d", text: "Un merge automatico sin tu intervencion", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Sucede cuando no hay nada nuevo en el branch destino.",
      explanation:
        "Fast-forward = el branch destino no avanzo desde donde salio el branch origen. Git puede simplemente 'mover el puntero' sin necesidad de un merge commit. Es el caso mas limpio.",
    },
    {
      id: "git06-ej-05",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 5,
      prompt: "Tienes branch 'feature' con cambios mergeados a main. Cual es la mejor forma de mantener limpio el repo?",
      options: [
        { id: "a", text: "Dejar el branch para siempre", isCorrect: false },
        { id: "b", text: "git branch -d feature (borrarlo despues de mergear)", isCorrect: true },
        { id: "c", text: "git push -f main", isCorrect: false },
        { id: "d", text: "git reset --hard", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Despues de mergear, el branch ya no tiene proposito.",
      explanation:
        "Despues de mergear, borra el branch para mantener el repo limpio. -d (minuscula) solo borra si esta mergeado. -D (mayuscula) fuerza incluso sin merge — usalo con cuidado, podrias perder trabajo.",
    },
  ],
};
