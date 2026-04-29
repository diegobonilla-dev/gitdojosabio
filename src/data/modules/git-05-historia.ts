import type { ModuleData } from "@/types";

export const historiaModule: ModuleData = {
  slug: "historia",
  title: "Ver la historia: log, diff, show",
  description:
    "Aprende a explorar el pasado de tu proyecto con git log, git diff y git show. Investigar la historia es la mitad del trabajo de un buen developer.",
  order: 5,
  category: "git-fundamentals",
  icon: "History",
  dojo: "git",
  lessons: [
    {
      id: "git05-leccion-01",
      title: "git log — historial de commits",
      content: `## git log — historial de commits

\`git log\` muestra los commits del branch actual, del mas reciente al mas antiguo.

### Salida basica

\`\`\`bash
$ git log
commit a1b2c3d4e5f6... (HEAD -> main, origin/main)
Author: Diego Bonilla <diego@sabio.com.co>
Date:   Mon Apr 28 10:30:00 2026 -0500

    feat(auth): agrega validacion de email

commit 9f8e7d6c5b4a...
Author: Maria Garcia <maria@example.com>
Date:   Sun Apr 27 18:15:00 2026 -0500

    fix(api): corrige timeout en endpoint /users
\`\`\`

### Formatos utiles

\`\`\`bash
# Compacto: una linea por commit
git log --oneline

# Con grafico ASCII de branches
git log --graph --oneline --all

# Con estadisticas (lineas agregadas/eliminadas)
git log --stat

# Con el diff completo
git log -p

# Solo los ultimos N
git log -5

# Por autor
git log --author="Diego"

# Buscar en mensajes
git log --grep="auth"

# Por fecha
git log --since="2 weeks ago"
git log --until="2026-01-01"

# Que cambios afectan a un archivo
git log -- src/auth.js

# Combinacion poderosa
git log --oneline --graph --all --decorate
\`\`\`

### Alias recomendado

\`\`\`bash
git config --global alias.lg "log --oneline --graph --all --decorate"
\`\`\`

Ahora puedes hacer simplemente \`git lg\`.

> **Habito profesional:** Antes de empezar a trabajar en un proyecto desconocido, hacer \`git lg\` para entender la historia y como evoluciono.`,
      order: 1,
    },
    {
      id: "git05-leccion-02",
      title: "git diff — ver cambios",
      content: `## git diff — ver cambios

\`git diff\` muestra **diferencias** entre versiones de archivos.

### Variantes mas usadas

\`\`\`bash
# Cambios no staged (working dir vs staging)
git diff

# Cambios staged (staging vs ultimo commit)
git diff --staged
# o sinonimo:
git diff --cached

# TODO lo modificado vs ultimo commit (staged + unstaged)
git diff HEAD

# Diferencia entre dos commits
git diff abc123 def456

# Diferencia entre dos branches
git diff main feature-login

# Solo nombres de archivos cambiados
git diff --name-only

# Estadisticas
git diff --stat
\`\`\`

### Como leer un diff

\`\`\`diff
diff --git a/src/app.js b/src/app.js
index 1a2b3c4..5d6e7f8 100644
--- a/src/app.js
+++ b/src/app.js
@@ -10,7 +10,7 @@ function login() {
   const email = req.body.email;
   const password = req.body.password;

-  if (!email) return res.status(400);
+  if (!email || !password) return res.status(400).json({ error: "Faltan datos" });

   // ...
\`\`\`

| Simbolo | Significado |
|---------|-------------|
| \`---\` | Version vieja |
| \`+++\` | Version nueva |
| \`@@ -10,7 +10,7 @@\` | A partir de la linea 10, 7 lineas |
| \`-\` | Linea eliminada |
| \`+\` | Linea agregada |

> **Tip:** En la terminal moderna, los diffs se muestran con colores: rojo = eliminado, verde = agregado.`,
      order: 2,
    },
    {
      id: "git05-leccion-03",
      title: "git show y git blame",
      content: `## git show — ver un commit especifico

\`\`\`bash
# Ultimo commit (HEAD)
git show

# Commit especifico (por hash)
git show a1b2c3d

# Solo el mensaje, sin diff
git show --no-patch a1b2c3d

# Un archivo en un commit pasado
git show a1b2c3d:src/app.js
\`\`\`

\`git show\` te muestra: autor, fecha, mensaje y el diff completo de ese commit.

## git blame — quien cambio cada linea

\`\`\`bash
git blame archivo.js
\`\`\`

Salida:

\`\`\`
a1b2c3d4 (Diego Bonilla   2026-04-25 10:30:00) function login() {
9f8e7d6c (Maria Garcia    2026-03-15 14:20:00)   const { email } = req.body;
a1b2c3d4 (Diego Bonilla   2026-04-25 10:30:00)   if (!email) return null;
\`\`\`

Te muestra **quien escribio cada linea, en que commit, y cuando**.

### Cuando usar blame?

- **Investigar bugs:** "quien cambio esta linea y por que?"
- **Entender contexto:** "este codigo raro tiene historia, voy a ver que commit lo introdujo"
- **Auditoria:** quien aprobo este cambio?

### git blame con linea especifica

\`\`\`bash
git blame -L 10,20 archivo.js
# Solo lineas 10 a 20
\`\`\`

> **Mensaje:** "blame" suena agresivo pero la idea es **entender contexto**, no acusar. En proyectos serios, esta info es oro para entender por que el codigo es como es.

## git reflog — el historial secreto

\`\`\`bash
git reflog
\`\`\`

Muestra **todas** las acciones que hiciste en HEAD: commits, checkouts, resets, merges, rebases. Incluyendo cosas que ya no estan en el log.

> **Es tu paracaidas:** si "perdiste" un commit por un reset --hard accidental, casi siempre puedes recuperarlo con reflog.`,
      order: 3,
    },
  ],
  exercises: [
    {
      id: "git05-ej-01",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Completa el comando para ver el log compacto (una linea por commit):",
      codeTemplate: {
        html: "",
        cssPrefix: "git log ",
        cssSuffix: "",
        blanks: ["--oneline"],
      },
      validation: { type: "regex", answer: "--oneline" },
      hint: "La flag que muestra cada commit en una sola linea.",
      explanation:
        "git log --oneline muestra cada commit como: <hash-corto> <mensaje>. Es el formato mas compacto y util para overview rapido.",
    },
    {
      id: "git05-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Arrastra cada comando a lo que muestra:",
      dragItems: [
        { id: "drag-1", content: "git diff", correctZone: "zone-unstaged" },
        { id: "drag-2", content: "git diff --staged", correctZone: "zone-staged" },
        { id: "drag-3", content: "git diff HEAD", correctZone: "zone-all" },
        { id: "drag-4", content: "git diff main feature", correctZone: "zone-branches" },
      ],
      dropZones: [
        { id: "zone-unstaged", label: "Cambios no staged (working dir vs staging)" },
        { id: "zone-staged", label: "Cambios staged vs ultimo commit" },
        { id: "zone-all", label: "TODOS los cambios vs ultimo commit" },
        { id: "zone-branches", label: "Diferencia entre dos branches" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-unstaged",
          "drag-2": "zone-staged",
          "drag-3": "zone-all",
          "drag-4": "zone-branches",
        },
      },
      hint: "Sin args = unstaged. --staged = staged. HEAD = todo. Dos refs = comparar.",
      explanation:
        "git diff (sin args) compara working dir contra staging. --staged compara staging contra HEAD. HEAD compara todo contra ultimo commit. Pasarle dos refs compara esos puntos.",
    },
    {
      id: "git05-ej-03",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Para que sirve git blame?",
      options: [
        { id: "a", text: "Para acusar al autor de un bug", isCorrect: false },
        { id: "b", text: "Para ver quien cambio cada linea de un archivo y en que commit", isCorrect: true },
        { id: "c", text: "Para borrar commits", isCorrect: false },
        { id: "d", text: "Para reportar errores a GitHub", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Aunque el nombre suena agresivo, es para entender contexto.",
      explanation:
        "git blame muestra para cada linea: quien la escribio, en que commit, y cuando. Es indispensable para entender por que cierto codigo existe o investigar bugs historicos.",
    },
    {
      id: "git05-ej-04",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 4,
      prompt: "Cual es el comando MAS UTIL para investigar un bug que aparecio en un archivo?",
      options: [
        { id: "a", text: "git status", isCorrect: false },
        { id: "b", text: "git log --oneline -- archivo.js", isCorrect: true },
        { id: "c", text: "git push", isCorrect: false },
        { id: "d", text: "git init", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es la combinacion de log compacto filtrado por archivo.",
      explanation:
        "git log --oneline -- archivo.js te muestra solo los commits que tocaron ese archivo. Es el primer paso para investigar un bug: 'que commits modificaron esto recientemente?'",
    },
    {
      id: "git05-ej-05",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 5,
      prompt: "Que es git reflog y por que es tu 'paracaidas'?",
      options: [
        { id: "a", text: "Es lo mismo que git log", isCorrect: false },
        { id: "b", text: "Registra TODAS las acciones en HEAD (incluso commits 'perdidos'); permite recuperarlos", isCorrect: true },
        { id: "c", text: "Borra commits", isCorrect: false },
        { id: "d", text: "Sube cambios al servidor", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "El log normal solo muestra el historial 'oficial'. Hay otro que ve TODO.",
      explanation:
        "git reflog registra cada movimiento de HEAD: commits, checkouts, resets, rebases. Si haces un reset --hard accidental y 'pierdes' commits, casi siempre los puedes recuperar usando reflog para encontrar el hash y hacer git reset --hard <hash>.",
    },
  ],
};
