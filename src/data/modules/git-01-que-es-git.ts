import type { ModuleData } from "@/types";

export const queEsGitModule: ModuleData = {
  slug: "que-es-git",
  title: "Que es Git?",
  description:
    "Descubre que es Git, por que es indispensable para todo desarrollador y como funciona internamente como sistema de control de versiones distribuido.",
  order: 1,
  category: "git-fundamentals",
  icon: "GitBranch",
  dojo: "git",
  lessons: [
    {
      id: "git01-leccion-01",
      title: "Que es Git?",
      content: `## Que es Git?

**Git** es un **sistema de control de versiones distribuido (DVCS)** creado por Linus Torvalds en 2005 para el desarrollo del kernel de Linux. Hoy es el estandar de facto para versionar codigo en la industria del software.

### Para que sirve?

- **Historial:** registra cada cambio en tu codigo, quien lo hizo y por que.
- **Colaboracion:** permite que muchas personas trabajen en el mismo proyecto sin pisarse.
- **Ramas (branches):** experimentar sin romper el codigo principal.
- **Vuelta atras:** regresar a cualquier version anterior si algo sale mal.
- **Distribuido:** cada copia del repositorio tiene la historia completa.

### Sistema centralizado vs distribuido

| Centralizado (SVN, CVS) | Distribuido (Git) |
|------------------------|-------------------|
| Un servidor unico | Cada clon es un repositorio completo |
| Sin red, no se puede commitear | Trabajas offline sin problema |
| Branching costoso | Branching instantaneo y barato |

> **Dato:** Linus Torvalds creo Git en 10 dias despues de que BitKeeper retirara la licencia gratuita para el kernel. Igual que Brendan Eich con JavaScript, los grandes lenguajes/herramientas nacen de necesidad urgente.`,
      order: 1,
    },
    {
      id: "git01-leccion-02",
      title: "Los 3 estados de Git",
      content: `## Los 3 estados de Git

Cada archivo en un repositorio Git puede estar en uno de tres estados:

### 1. Working Directory (directorio de trabajo)
Los archivos tal como los ves en el disco. Donde editas codigo.

### 2. Staging Area (area de preparacion / index)
Donde "preparas" los cambios que quieres incluir en el proximo commit. Es como una zona de embarque antes de despegar.

### 3. Repository (repositorio)
Donde Git almacena permanentemente los commits con su historia completa.

\`\`\`
[Working Directory] --git add--> [Staging Area] --git commit--> [Repository]
       ^                                                              |
       |________________________ git checkout _______________________|
\`\`\`

### El flujo basico

1. **Modificas** archivos en tu working directory.
2. Haces \`git add\` para mover los cambios al staging area.
3. Haces \`git commit\` para guardarlos permanentemente en el repository.

> **Mensaje clave:** la staging area es lo que diferencia a Git de otros VCS. Te permite **elegir exactamente que cambios** entran en cada commit, no necesariamente todo lo que modificaste.`,
      order: 2,
    },
    {
      id: "git01-leccion-03",
      title: "Snapshots, no diffs",
      content: `## Snapshots, no diffs

Otros sistemas de control de versiones (como SVN) almacenan **diferencias** entre versiones de archivos. Git es diferente: almacena **snapshots** (fotografias) del proyecto entero.

### Como funciona

Cada commit es una **foto completa** del estado de tu proyecto en ese momento.

- Si un archivo no cambio, Git no lo duplica: guarda solo una **referencia** al archivo identico anterior (mediante un hash SHA-1).
- Si cambio, guarda la nueva version completa.

\`\`\`
Commit 1:  [archivo-A v1]  [archivo-B v1]  [archivo-C v1]
Commit 2:  [archivo-A v1]  [archivo-B v2]  [archivo-C v1]   <-- solo B cambio
Commit 3:  [archivo-A v1]  [archivo-B v2]  [archivo-C v2]
\`\`\`

### Por que esto importa?

- **Velocidad:** moverse entre versiones es casi instantaneo.
- **Integridad:** todo se identifica con un hash SHA-1 (40 caracteres hexadecimales). Si el contenido cambia, el hash cambia.
- **Operaciones locales:** la mayoria de operaciones de Git son locales y rapidas porque no requieren red.

> **Curiosidad:** ese hash de 40 caracteres que veras todo el tiempo (\`a1b2c3d...\`) es el **identificador unico** de cada commit. Puedes referenciar un commit por sus primeros 7 caracteres.`,
      order: 3,
    },
  ],
  exercises: [
    {
      id: "git01-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Quien creo Git y para que proyecto fue desarrollado originalmente?",
      options: [
        { id: "a", text: "Brendan Eich, para Netscape", isCorrect: false },
        { id: "b", text: "Linus Torvalds, para el kernel de Linux", isCorrect: true },
        { id: "c", text: "Linus Torvalds, para Mozilla Firefox", isCorrect: false },
        { id: "d", text: "Tim Berners-Lee, para la WWW", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "El mismo creador del sistema operativo libre mas popular del mundo.",
      explanation:
        "Linus Torvalds creo Git en 2005 para el desarrollo del kernel de Linux, despues de que BitKeeper (la herramienta que usaban) retirara la licencia gratuita.",
    },
    {
      id: "git01-ej-02",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 2,
      prompt: "Cuales son los 3 estados principales de Git?",
      options: [
        { id: "a", text: "Local, Remote, Origin", isCorrect: false },
        { id: "b", text: "Working Directory, Staging Area, Repository", isCorrect: true },
        { id: "c", text: "Add, Commit, Push", isCorrect: false },
        { id: "d", text: "Init, Clone, Branch", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Son los lugares donde un archivo puede vivir antes de ser parte de la historia permanente.",
      explanation:
        "Working Directory (donde editas), Staging Area (donde preparas el commit) y Repository (donde se guarda permanentemente). El staging area es lo que hace a Git unico.",
    },
    {
      id: "git01-ej-03",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Arrastra cada concepto a su descripcion correcta:",
      dragItems: [
        { id: "drag-1", content: "Working Directory", correctZone: "zone-edit" },
        { id: "drag-2", content: "Staging Area", correctZone: "zone-prepare" },
        { id: "drag-3", content: "Repository", correctZone: "zone-store" },
        { id: "drag-4", content: "SHA-1", correctZone: "zone-hash" },
      ],
      dropZones: [
        { id: "zone-edit", label: "Donde editas tus archivos en el disco" },
        { id: "zone-prepare", label: "Zona donde preparas los cambios para commit" },
        { id: "zone-store", label: "Lugar donde se almacena la historia completa" },
        { id: "zone-hash", label: "Algoritmo que identifica cada commit con un hash" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-edit",
          "drag-2": "zone-prepare",
          "drag-3": "zone-store",
          "drag-4": "zone-hash",
        },
      },
      hint: "El working dir es donde 'trabajas', el staging es donde 'preparas', el repo es donde se 'guarda'.",
      explanation:
        "Working Directory = archivos en disco. Staging Area = zona de preparacion. Repository = base de datos de Git. SHA-1 = hash de 40 chars que identifica cada commit.",
    },
    {
      id: "git01-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Cual es la principal diferencia entre Git y sistemas centralizados como SVN?",
      options: [
        { id: "a", text: "Git es mas lento", isCorrect: false },
        { id: "b", text: "Git es distribuido: cada clon tiene la historia completa y trabajas offline", isCorrect: true },
        { id: "c", text: "Git solo funciona en Linux", isCorrect: false },
        { id: "d", text: "Git no soporta branches", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Piensa que pasa si pierdes la conexion al servidor.",
      explanation:
        "Git es distribuido: cada clonacion contiene la historia completa del proyecto. Esto te permite trabajar offline, hacer commits locales, y los branches son baratos. SVN requiere conexion al servidor central para muchas operaciones.",
    },
    {
      id: "git01-ej-05",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 5,
      prompt: "Como almacena Git las versiones de tu proyecto?",
      options: [
        { id: "a", text: "Como diferencias (diffs) entre versiones", isCorrect: false },
        { id: "b", text: "Como snapshots (fotografias) del proyecto completo", isCorrect: true },
        { id: "c", text: "Comprimido en un solo archivo", isCorrect: false },
        { id: "d", text: "En una base de datos SQL", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Cada commit es una 'foto' del estado del proyecto en ese instante.",
      explanation:
        "Git almacena snapshots completos. Si un archivo no cambio, guarda solo una referencia al anterior (sin duplicar). Esto hace las operaciones locales muy rapidas.",
    },
  ],
};
