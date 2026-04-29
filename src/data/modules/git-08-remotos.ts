import type { ModuleData } from "@/types";

export const remotosModule: ModuleData = {
  slug: "remotos",
  title: "Repositorios remotos: push, pull, fetch",
  description:
    "Aprende a sincronizar tu repositorio local con remotos como GitHub. Push, pull, fetch y como manejar el flujo de equipo.",
  order: 8,
  category: "git-intermediate",
  icon: "Cloud",
  dojo: "git",
  lessons: [
    {
      id: "git08-leccion-01",
      title: "Que es un remoto?",
      content: `## Que es un remoto?

Un **remote** es una version de tu repositorio que vive en otro lugar (servidor). Lo mas comun es **GitHub**, pero hay otras opciones (GitLab, Bitbucket, server propio).

\`\`\`
[Tu maquina local]  <-->  [Remoto: GitHub]
       repo.git                 repo.git
\`\`\`

### Por que tener remoto?

- **Backup:** si tu disco se daña, no pierdes el codigo.
- **Colaboracion:** varios devs trabajando en el mismo proyecto.
- **CI/CD:** los pipelines de tests y deploy corren ahi.
- **Visibilidad:** code review, issues, pull requests.

### El nombre 'origin'

Cuando clonas un repo, Git automaticamente nombra al remoto como \`origin\`. Es solo un alias.

\`\`\`bash
$ git clone https://github.com/user/repo.git
$ cd repo
$ git remote -v
origin  https://github.com/user/repo.git (fetch)
origin  https://github.com/user/repo.git (push)
\`\`\`

### Ver, agregar y quitar remotos

\`\`\`bash
# Listar remotos
git remote -v

# Agregar uno
git remote add origin https://github.com/user/repo.git

# Cambiar la URL
git remote set-url origin git@github.com:user/repo.git

# Quitar
git remote remove origin

# Renombrar
git remote rename origin upstream
\`\`\`

> **Mensaje:** \`origin\` es solo una convencion. Puedes tener varios remotos con nombres distintos. Comun: \`origin\` para tu fork y \`upstream\` para el repo original.`,
      order: 1,
    },
    {
      id: "git08-leccion-02",
      title: "git push — subir cambios",
      content: `## git push — subir cambios al remoto

\`\`\`bash
# Subir el branch actual al remoto 'origin'
git push origin main

# Si configuraste tracking, basta con
git push

# Primera vez: crear el branch remoto y configurar tracking
git push -u origin feature-login
\`\`\`

### El argumento -u (--set-upstream)

La primera vez que pusheas un branch, usa \`-u\`:

\`\`\`bash
git push -u origin feature-login
\`\`\`

Esto crea el branch remoto Y configura el tracking. Despues bastara con \`git push\` y \`git pull\` sin args.

### Push forzado: --force-with-lease

A veces necesitas reescribir historia (rebase, amend) y el push normal falla porque "tu historia es distinta". Usa:

\`\`\`bash
# NUNCA en main, solo en branches propios
git push --force-with-lease
\`\`\`

| Flag | Cuando usar |
|------|-------------|
| \`--force\` (\`-f\`) | NUNCA en branches compartidos. Sobreescribe ciegamente |
| \`--force-with-lease\` | Mas seguro: falla si alguien mas pusheo entre tanto |

> **REGLA DE ORO:** **JAMAS hagas force push a main**. Sobreescribira commits del equipo. \`--force-with-lease\` es el unico force aceptable, y solo en tus branches.`,
      order: 2,
    },
    {
      id: "git08-leccion-03",
      title: "git fetch vs git pull",
      content: `## git fetch — descargar sin integrar

\`git fetch\` baja los cambios del remoto pero **NO los integra** a tu branch local.

\`\`\`bash
# Bajar todos los cambios del remoto
git fetch origin

# Ver que cambio antes de mergear
git log main..origin/main
git diff main origin/main
\`\`\`

Despues puedes decidir como integrar:

\`\`\`bash
git merge origin/main
# o
git rebase origin/main
\`\`\`

## git pull — descargar e integrar

\`git pull\` = \`git fetch\` + \`git merge\` (o \`git rebase\`).

\`\`\`bash
git pull origin main
\`\`\`

### pull con merge vs pull con rebase

\`\`\`bash
# Default: usa merge (genera commit de merge si hay divergencia)
git pull

# Con rebase: tu trabajo local se reaplica encima del remoto
git pull --rebase

# Configurar como default
git config --global pull.rebase true
\`\`\`

| Estrategia | Resultado |
|-----------|-----------|
| \`pull\` (merge) | Crea commit de merge si divergieron, historia con "y griegas" |
| \`pull --rebase\` | Reescribe tus commits encima del remoto, historia lineal |

### Cual elegir?

- **Equipos grandes / open source:** \`pull --rebase\` para historia lineal.
- **Equipos chicos:** cualquiera funciona.
- **Convencion del equipo:** sigue la que el equipo decidio.

## fetch + status: workflow seguro

\`\`\`bash
# 1. Bajar info del remoto sin integrar
git fetch

# 2. Ver que cambio
git status
# Tu branch esta 3 commits behind 'origin/main'

# 3. Decidir como integrar
git merge origin/main
# o
git rebase origin/main
\`\`\`

> **Habito profesional:** Antes de empezar el dia, hacer \`git fetch\` para ver que paso desde la ultima vez. Asi no te sorprenden conflictos.`,
      order: 3,
    },
  ],
  exercises: [
    {
      id: "git08-ej-01",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Completa el comando para subir un nuevo branch al remoto y configurar tracking:",
      codeTemplate: {
        html: "",
        cssPrefix: "git push ",
        cssSuffix: " origin feature-x",
        blanks: ["-u"],
      },
      validation: { type: "regex", answer: "-u|--set-upstream" },
      hint: "La flag de 'set upstream' (tracking).",
      explanation:
        "git push -u origin <branch> sube el branch Y configura el tracking. Despues bastara con git push y git pull sin args.",
    },
    {
      id: "git08-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Arrastra cada comando a lo que hace:",
      dragItems: [
        { id: "drag-1", content: "git fetch", correctZone: "zone-fetch" },
        { id: "drag-2", content: "git pull", correctZone: "zone-pull" },
        { id: "drag-3", content: "git push", correctZone: "zone-push" },
        { id: "drag-4", content: "git remote -v", correctZone: "zone-remote" },
      ],
      dropZones: [
        { id: "zone-fetch", label: "Descarga del remoto SIN integrar a local" },
        { id: "zone-pull", label: "Descarga + integra (= fetch + merge)" },
        { id: "zone-push", label: "Sube tus commits locales al remoto" },
        { id: "zone-remote", label: "Lista los remotos configurados" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-fetch",
          "drag-2": "zone-pull",
          "drag-3": "zone-push",
          "drag-4": "zone-remote",
        },
      },
      hint: "fetch solo descarga. pull descarga e integra. push sube. remote -v lista.",
      explanation:
        "fetch baja info sin tocar tu branch. pull = fetch + merge. push sube. remote -v lista los remotos con sus URLs.",
    },
    {
      id: "git08-ej-03",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 3,
      prompt: "Cual flag de --force es la SEGURA cuando necesitas force push?",
      options: [
        { id: "a", text: "--force (siempre)", isCorrect: false },
        { id: "b", text: "--force-with-lease (falla si alguien mas pusheo)", isCorrect: true },
        { id: "c", text: "-f", isCorrect: false },
        { id: "d", text: "Ninguna es segura", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Una verifica si alguien mas pusheo antes de sobreescribir.",
      explanation:
        "--force-with-lease falla si alguien mas pusheo desde tu ultimo fetch. Eso te protege de borrar trabajo del equipo. --force es ciego y peligroso. JAMAS force push a main.",
    },
    {
      id: "git08-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Por que se llama 'origin' al remoto por defecto?",
      options: [
        { id: "a", text: "Es un nombre obligatorio en Git", isCorrect: false },
        { id: "b", text: "Es solo una convencion: el alias que Git pone automaticamente al clonar", isCorrect: true },
        { id: "c", text: "Significa 'el primero'", isCorrect: false },
        { id: "d", text: "Es el unico remoto que puedes tener", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es solo un alias, puedes tener varios remotos.",
      explanation:
        "origin es solo una convencion: el alias que Git pone al remoto principal cuando clonas. Puedes renombrarlo o tener varios remotos. Comun: 'origin' para tu fork y 'upstream' para el repo original.",
    },
    {
      id: "git08-ej-05",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 5,
      prompt: "Cual es la diferencia entre 'git pull' y 'git pull --rebase'?",
      options: [
        { id: "a", text: "Ninguna", isCorrect: false },
        { id: "b", text: "pull crea merge commit si divergieron; pull --rebase reescribe tus commits encima del remoto (historia lineal)", isCorrect: true },
        { id: "c", text: "pull --rebase es mas lento", isCorrect: false },
        { id: "d", text: "pull --rebase es solo para equipos grandes", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Una crea merge commits, otra mantiene historia lineal.",
      explanation:
        "git pull = fetch + merge (puede crear merge commits si divergieron). git pull --rebase = fetch + rebase (reescribe tus commits encima del remoto). Rebase produce historia lineal mas limpia, comun en equipos grandes.",
    },
  ],
};
