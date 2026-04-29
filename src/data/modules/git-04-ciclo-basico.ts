import type { ModuleData } from "@/types";

export const cicloBasicoModule: ModuleData = {
  slug: "ciclo-basico",
  title: "Ciclo basico: status, add, commit",
  description:
    "Domina el flujo dia a dia de Git: ver el estado de tus archivos, agregarlos al staging y hacer commits con mensajes utiles.",
  order: 4,
  category: "git-fundamentals",
  icon: "GitCommit",
  dojo: "git",
  lessons: [
    {
      id: "git04-leccion-01",
      title: "git status — ver el estado",
      content: `## git status — ver el estado

\`git status\` te muestra que archivos han cambiado, cuales estan en staging y cuales son nuevos. Es **el comando que mas vas a usar** en tu vida.

### Ejemplo de salida

\`\`\`bash
$ git status
On branch main
Your branch is up to date with 'origin/main'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        modified:   src/app.js

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   README.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        nuevo-archivo.txt
\`\`\`

### Las 3 categorias

| Categoria | Que es | Comando para mover |
|-----------|--------|--------------------|
| **Changes to be committed** | Cambios en staging, listos para commit | (ya estan listos) |
| **Changes not staged for commit** | Archivos modificados pero NO en staging | \`git add\` |
| **Untracked files** | Archivos nuevos que Git aun no rastrea | \`git add\` |

### Modo corto

\`\`\`bash
git status -s
\`\`\`

Salida:
\`\`\`
 M README.md       <-- modified, no staged
M  src/app.js      <-- modified, staged
?? nuevo.txt       <-- untracked
A  archivo.txt     <-- nuevo, staged
\`\`\`

> **Habito profesional:** Hacer \`git status\` ANTES de cualquier operacion (commit, push, pull). Te evita commits accidentales o subir archivos sensibles.`,
      order: 1,
    },
    {
      id: "git04-leccion-02",
      title: "git add — preparar cambios",
      content: `## git add — preparar cambios

\`git add\` mueve cambios del working directory al staging area. Aqui decides **que entra al proximo commit**.

### Variantes

\`\`\`bash
# Un archivo especifico
git add archivo.txt

# Varios archivos
git add file1.txt file2.txt

# Todos los archivos modificados/nuevos en la carpeta actual
git add .

# Todos los cambios en TODO el repo (incluso en otras carpetas)
git add -A

# Solo archivos modificados (no nuevos)
git add -u

# Modo interactivo: te pregunta archivo por archivo
git add -i

# Patch mode: agregar solo PARTES de un archivo
git add -p archivo.txt
\`\`\`

### add . vs add -A

| Comando | Que hace |
|---------|----------|
| \`git add .\` | Agrega cambios desde el directorio actual hacia abajo |
| \`git add -A\` | Agrega TODO en el repo, sin importar donde estes |
| \`git add -u\` | Solo modificados/eliminados, NO archivos nuevos |

### El patch mode (-p) es magia

\`\`\`bash
git add -p
\`\`\`

Te muestra cada cambio (hunk) y te pregunta:
- \`y\` (yes): incluirlo
- \`n\` (no): saltarlo
- \`s\` (split): dividir en pedazos mas pequenos
- \`q\` (quit): salir

Util para hacer commits **atomicos** (un commit = un cambio logico) cuando hiciste varios cambios mezclados.

> **Mensaje clave:** \`git add\` NO commitea. Solo prepara. Puedes hacer \`git add\` muchas veces antes del commit final.`,
      order: 2,
    },
    {
      id: "git04-leccion-03",
      title: "git commit — guardar permanentemente",
      content: `## git commit — guardar permanentemente

\`git commit\` toma todo lo que tienes en staging y crea un nuevo punto en la historia del repositorio.

### Sintaxis basica

\`\`\`bash
# Con mensaje en linea (lo mas comun)
git commit -m "Agrega validacion al login"

# Sin -m: abre tu editor para escribir el mensaje
git commit

# Mensaje multilinea (titulo + descripcion)
git commit -m "Refactoriza el modulo de auth" -m "Separa la logica de JWT en un servicio aparte para facilitar testing."

# Add y commit en uno (solo archivos ya rastreados)
git commit -am "Mensaje"
\`\`\`

### Que hace internamente

1. Crea un objeto **commit** con: tu identidad, timestamp, mensaje, hash del snapshot, hash del commit padre.
2. Mueve el branch actual para apuntar al nuevo commit.
3. El commit anterior queda como "padre".

### Anatomia de un buen mensaje de commit

\`\`\`
<tipo>(<scope>): <descripcion corta en imperativo, max 50 chars>

<cuerpo opcional explicando el POR QUE, max 72 chars por linea>

<footer opcional con referencia a issues>
\`\`\`

Ejemplo (Conventional Commits):

\`\`\`
feat(auth): agrega login con Google OAuth

Implementa OAuth2 con Google para reducir friccion de registro.
Antes solo soportabamos email/password lo que causaba un drop-off
de 40% en el funnel de signup.

Closes #142
\`\`\`

### Tipos comunes (Conventional Commits)

| Tipo | Cuando usar |
|------|-------------|
| \`feat\` | Nueva feature |
| \`fix\` | Bug fix |
| \`docs\` | Cambios en documentacion |
| \`style\` | Formato (no afecta logica) |
| \`refactor\` | Refactor sin cambiar comportamiento |
| \`test\` | Agregar/modificar tests |
| \`chore\` | Mantenimiento, deps, configs |

### Buenas practicas

- **Imperativo:** "Agrega X" (no "Agregado X" ni "Agregando X").
- **Especifico:** "Agrega validacion de email" (no "fix").
- **Atomico:** un commit = un cambio logico. No mezcles features con bug fixes.
- **Frecuente:** muchos commits pequeños > pocos commits enormes.

> **Regla de oro:** el mensaje debe responder "**Por que** este cambio?", no solo "**Que** cambio". El que ya esta en el diff.`,
      order: 3,
    },
  ],
  exercises: [
    {
      id: "git04-ej-01",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Completa el comando para ver el estado actual del repositorio:",
      codeTemplate: {
        html: "",
        cssPrefix: "git ",
        cssSuffix: "",
        blanks: ["status"],
      },
      validation: { type: "regex", answer: "status" },
      hint: "El comando que muestra el 'estado' de los archivos.",
      explanation:
        "git status muestra que archivos estan modified, staged, untracked. Es el comando que mas vas a usar.",
    },
    {
      id: "git04-ej-02",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 2,
      prompt: "Completa el comando para agregar TODOS los cambios del directorio actual al staging:",
      codeTemplate: {
        html: "",
        cssPrefix: "git add ",
        cssSuffix: "",
        blanks: ["."],
      },
      validation: { type: "regex", answer: "\\.|-A|--all" },
      hint: "Un solo caracter para 'todo lo de aqui'.",
      explanation:
        "git add . agrega cambios desde el directorio actual hacia abajo. git add -A agrega TODO el repo. Ambos son comunes.",
    },
    {
      id: "git04-ej-03",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 3,
      prompt: "Completa el comando para hacer commit con un mensaje:",
      codeTemplate: {
        html: "",
        cssPrefix: 'git commit ',
        cssSuffix: ' "Agrega login"',
        blanks: ["-m"],
      },
      validation: { type: "regex", answer: "-m" },
      hint: "La flag para 'message'.",
      explanation:
        "git commit -m 'mensaje' crea un commit con ese mensaje en una sola linea. Sin -m, Git abre tu editor para que escribas un mensaje multilinea.",
    },
    {
      id: "git04-ej-04",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Ordena los pasos del flujo basico de Git (1 = primero):",
      dragItems: [
        { id: "drag-1", content: "Editar archivos en el working directory", correctZone: "zone-1" },
        { id: "drag-2", content: "git status para ver que cambio", correctZone: "zone-2" },
        { id: "drag-3", content: "git add para mover al staging", correctZone: "zone-3" },
        { id: "drag-4", content: "git commit -m 'mensaje' para guardar en historia", correctZone: "zone-4" },
      ],
      dropZones: [
        { id: "zone-1", label: "1. Modificar" },
        { id: "zone-2", label: "2. Verificar" },
        { id: "zone-3", label: "3. Preparar" },
        { id: "zone-4", label: "4. Confirmar" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-1",
          "drag-2": "zone-2",
          "drag-3": "zone-3",
          "drag-4": "zone-4",
        },
      },
      hint: "El flujo es siempre: modificar -> ver que cambio -> preparar -> confirmar.",
      explanation:
        "Editar -> status -> add -> commit. Es el ciclo basico. Con el tiempo lo haras automaticamente. El status entre cada paso es opcional pero recomendado.",
    },
    {
      id: "git04-ej-05",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 5,
      prompt: "Cual de estos es un BUEN mensaje de commit?",
      options: [
        { id: "a", text: '"fix"', isCorrect: false },
        { id: "b", text: '"actualizando cosas"', isCorrect: false },
        { id: "c", text: '"feat(auth): agrega validacion de email en formulario de registro"', isCorrect: true },
        { id: "d", text: '"jaja"', isCorrect: false },
      ],
      validation: { type: "exact", answer: "c" },
      hint: "Conventional Commits: tipo(scope): descripcion en imperativo.",
      explanation:
        "Un buen mensaje es especifico, en imperativo y describe QUE y POR QUE. 'feat(auth): agrega validacion de email' cumple. 'fix' no dice nada. 'jaja' es para evitar siempre.",
    },
    {
      id: "git04-ej-06",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 6,
      prompt: "Que hace 'git commit -am \"mensaje\"'?",
      options: [
        { id: "a", text: "Solo hace commit, sin add", isCorrect: false },
        { id: "b", text: "Hace add y commit en un paso, pero solo de archivos YA rastreados", isCorrect: true },
        { id: "c", text: "Hace commit y push", isCorrect: false },
        { id: "d", text: "Es lo mismo que git commit", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "La 'a' es de 'all (already tracked)'.",
      explanation:
        "-a hace add automatico de archivos modificados/eliminados que YA esten siendo rastreados por Git. NO incluye archivos nuevos (untracked). Para esos sigues necesitando git add explicito.",
    },
    {
      id: "git04-ej-07",
      type: "code-completion",
      difficulty: 3,
      xpReward: 30,
      order: 7,
      prompt: "Completa el comando para entrar en modo interactivo y agregar solo PARTES de un archivo:",
      codeTemplate: {
        html: "",
        cssPrefix: "git add ",
        cssSuffix: " archivo.txt",
        blanks: ["-p"],
      },
      validation: { type: "regex", answer: "-p|--patch" },
      hint: "La flag de 'patch'.",
      explanation:
        "git add -p (patch mode) muestra cada cambio (hunk) y te pregunta si lo agregas o no. Util para commits atomicos cuando hiciste muchos cambios mezclados en un mismo archivo.",
    },
  ],
};
