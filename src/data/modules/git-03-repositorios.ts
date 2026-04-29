import type { ModuleData } from "@/types";

export const repositoriosModule: ModuleData = {
  slug: "repositorios",
  title: "Repositorios: init y clone",
  description:
    "Aprende a crear un repositorio Git desde cero con git init o a copiar uno existente con git clone.",
  order: 3,
  category: "git-fundamentals",
  icon: "FolderGit",
  dojo: "git",
  lessons: [
    {
      id: "git03-leccion-01",
      title: "Crear un repositorio: git init",
      content: `## Crear un repositorio: git init

\`git init\` convierte una carpeta normal en un **repositorio Git**. Crea un directorio oculto \`.git/\` donde Git guarda toda la historia y metadata.

### Sintaxis

\`\`\`bash
# En la carpeta actual
git init

# Crear nueva carpeta y empezar repo en ella
git init mi-proyecto
\`\`\`

### Que pasa cuando ejecutas git init?

\`\`\`
mi-proyecto/
├── .git/              <-- nuevo, es el "cerebro" de Git
│   ├── HEAD
│   ├── config
│   ├── description
│   ├── hooks/
│   ├── info/
│   ├── objects/        <-- aqui se almacena todo (commits, blobs, trees)
│   └── refs/
└── (tus archivos)
\`\`\`

> **NUNCA borres el .git** a menos que quieras destruir TODA la historia del repositorio. Tampoco lo edites a mano.

### El branch por defecto

Cuando inicias un repo, Git crea un branch por defecto. Antes era \`master\`, ahora la convencion moderna es \`main\`.

\`\`\`bash
# Configurar el branch por defecto a main (una sola vez)
git config --global init.defaultBranch main

# O renombrar despues de init
git branch -m master main
\`\`\``,
      order: 1,
    },
    {
      id: "git03-leccion-02",
      title: "Clonar un repositorio: git clone",
      content: `## Clonar un repositorio: git clone

\`git clone\` **descarga** una copia completa de un repositorio remoto a tu maquina, con TODA su historia.

### Sintaxis

\`\`\`bash
git clone <url>

# Clonar en una carpeta con nombre distinto
git clone <url> mi-carpeta

# Clonar solo el ultimo commit (mas rapido, ideal para proyectos enormes)
git clone --depth 1 <url>

# Clonar solo un branch especifico
git clone --branch develop <url>
\`\`\`

### Tipos de URLs

| Tipo | Ejemplo | Cuando usar |
|------|---------|-------------|
| **HTTPS** | \`https://github.com/user/repo.git\` | Mas facil de empezar, requiere usuario/token |
| **SSH** | \`git@github.com:user/repo.git\` | Recomendado, requiere configurar llaves SSH una vez |

### Ejemplo completo

\`\`\`bash
# Clonar el repo de Next.js
git clone https://github.com/vercel/next.js.git

# Esto crea la carpeta next.js/ con TODO su historial
cd next.js
git log
\`\`\`

### init vs clone

| git init | git clone |
|----------|-----------|
| Crea repo vacio | Copia repo existente |
| Para empezar tu proyecto desde cero | Para colaborar en proyecto ajeno o tuyo en otro lado |
| Sin remoto configurado | Configura \`origin\` automaticamente al remoto |

> **Mensaje clave:** Despues de clonar, ya tienes la historia completa local. Por eso decimos que Git es **distribuido**. Si manana se cae GitHub, tu repo sigue funcionando.`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "git03-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Que carpeta crea git init y que NO debes hacer con ella?",
      options: [
        { id: "a", text: ".git/ — no debes borrarla ni editarla a mano", isCorrect: true },
        { id: "b", text: ".repo/ — no debes copiarla", isCorrect: false },
        { id: "c", text: "node_modules/ — no debes versionarla", isCorrect: false },
        { id: "d", text: "git_data/ — no debes moverla", isCorrect: false },
      ],
      validation: { type: "exact", answer: "a" },
      hint: "Es una carpeta oculta (empieza con punto) que aparece tras ejecutar 'git init'.",
      explanation:
        "git init crea .git/ donde se almacena toda la historia, configuracion y metadata. Borrarla destruye el repositorio. Editarla a mano puede corromperlo.",
    },
    {
      id: "git03-ej-02",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 2,
      prompt: "Completa el comando para inicializar un repositorio Git en la carpeta actual:",
      codeTemplate: {
        html: "",
        cssPrefix: "git ",
        cssSuffix: "",
        blanks: ["init"],
      },
      validation: { type: "regex", answer: "init" },
      hint: "El comando que 'inicia' un nuevo repositorio.",
      explanation:
        "git init crea un repositorio nuevo en la carpeta actual. Crea el directorio .git/ con la metadata necesaria.",
    },
    {
      id: "git03-ej-03",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 3,
      prompt: "Completa el comando para clonar un repositorio desde GitHub:",
      codeTemplate: {
        html: "",
        cssPrefix: "git ",
        cssSuffix: " https://github.com/vercel/next.js.git",
        blanks: ["clone"],
      },
      validation: { type: "regex", answer: "clone" },
      hint: "El comando para 'clonar' (copiar) un repositorio remoto.",
      explanation:
        "git clone <url> descarga una copia completa del repo remoto, incluyendo toda su historia. Crea automaticamente la carpeta con el nombre del repo.",
    },
    {
      id: "git03-ej-04",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Arrastra cada situacion al comando que la resuelve:",
      dragItems: [
        { id: "drag-1", content: "Empezar un proyecto nuevo desde cero", correctZone: "zone-init" },
        { id: "drag-2", content: "Bajar el repo de un compañero a tu maquina", correctZone: "zone-clone" },
        { id: "drag-3", content: "Trabajar en un fork tuyo de un proyecto open source", correctZone: "zone-clone" },
        { id: "drag-4", content: "Convertir una carpeta existente en un repositorio Git", correctZone: "zone-init" },
      ],
      dropZones: [
        { id: "zone-init", label: "git init" },
        { id: "zone-clone", label: "git clone" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-init",
          "drag-2": "zone-clone",
          "drag-3": "zone-clone",
          "drag-4": "zone-init",
        },
      },
      hint: "init = empezar de cero. clone = traer algo que ya existe.",
      explanation:
        "Usa init cuando empiezas algo nuevo o conviertes una carpeta existente en repo. Usa clone cuando bajas algo que ya existe en un servidor remoto.",
    },
    {
      id: "git03-ej-05",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 5,
      prompt: "Cual es la diferencia entre clonar con HTTPS vs con SSH?",
      options: [
        { id: "a", text: "HTTPS es mas seguro que SSH", isCorrect: false },
        { id: "b", text: "Solo HTTPS funciona detras de un proxy corporativo", isCorrect: false },
        { id: "c", text: "SSH usa llaves criptograficas configuradas una vez; HTTPS pide usuario/token cada push", isCorrect: true },
        { id: "d", text: "No hay diferencia", isCorrect: false },
      ],
      validation: { type: "exact", answer: "c" },
      hint: "Una requiere configuracion inicial pero despues no pide credenciales.",
      explanation:
        "SSH usa pares de llaves publica/privada que configuras una sola vez en GitHub. Despues los pushes son automaticos sin pedir credenciales. HTTPS pide usuario y token (PAT) cada vez (aunque puedes usar credential helpers).",
    },
  ],
};
