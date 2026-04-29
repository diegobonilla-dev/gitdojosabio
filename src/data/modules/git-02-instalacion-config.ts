import type { ModuleData } from "@/types";

export const instalacionConfigModule: ModuleData = {
  slug: "instalacion-config",
  title: "Instalacion y Configuracion",
  description:
    "Aprende a instalar Git en cualquier sistema operativo y a configurarlo correctamente con tu identidad y preferencias.",
  order: 2,
  category: "git-fundamentals",
  icon: "Settings",
  dojo: "git",
  lessons: [
    {
      id: "git02-leccion-01",
      title: "Instalar Git",
      content: `## Instalar Git

Git es gratuito y multiplataforma. Aqui las formas de instalarlo:

### Windows
- Descarga **Git for Windows** desde [git-scm.com](https://git-scm.com).
- Incluye **Git Bash**, una terminal estilo Linux que funciona en Windows.
- Tambien instala Git GUI (que casi nadie usa).

### macOS
\`\`\`bash
# Opcion 1: con Homebrew
brew install git

# Opcion 2: ya viene con Xcode Command Line Tools
xcode-select --install
\`\`\`

### Linux
\`\`\`bash
# Debian / Ubuntu
sudo apt install git

# Fedora
sudo dnf install git

# Arch
sudo pacman -S git
\`\`\`

### Verificar instalacion

\`\`\`bash
git --version
# git version 2.43.0
\`\`\`

> **Importante:** en Windows, usa **Git Bash** (no PowerShell ni CMD) para tener una experiencia consistente con tutoriales y documentacion. La mayoria asume sintaxis tipo Unix.`,
      order: 1,
    },
    {
      id: "git02-leccion-02",
      title: "Configuracion inicial",
      content: `## Configuracion inicial

Antes de hacer tu primer commit, **debes** identificarte con Git. Cada commit lleva tu nombre y email.

### Configurar identidad (obligatorio)

\`\`\`bash
git config --global user.name "Tu Nombre Completo"
git config --global user.email "tu-email@ejemplo.com"
\`\`\`

> **Tip:** usa el mismo email que en GitHub. Asi tus commits se asocian con tu perfil.

### Niveles de configuracion

| Nivel | Donde se guarda | Para que sirve |
|-------|----------------|----------------|
| \`--system\` | Todo el sistema | Configuracion para todos los usuarios (raro) |
| \`--global\` | Tu usuario | Tu identidad y defaults personales |
| \`--local\` | Solo este repo | Override por proyecto (default cuando estas dentro de un repo) |

### Configuraciones recomendadas

\`\`\`bash
# Editor por defecto (cuando Git pide un mensaje)
git config --global core.editor "code --wait"

# Nombre del branch por defecto
git config --global init.defaultBranch main

# Alias utiles
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.lg "log --oneline --graph --all"

# Configurar pull para usar rebase (mas limpio)
git config --global pull.rebase false

# Ver diferencias en color
git config --global color.ui auto
\`\`\`

### Ver tu configuracion

\`\`\`bash
# Listar todo
git config --list

# Ver un valor especifico
git config user.name

# Ver donde esta cada config
git config --list --show-origin
\`\`\`

> **Mensaje clave:** \`--global\` es lo que usaras 99% del tiempo. Solo usa \`--local\` cuando un proyecto especifico necesite distinta identidad (ej: cuenta personal vs cuenta empresa).`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "git02-ej-01",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Completa el comando para verificar la version de Git instalada:",
      codeTemplate: {
        html: "",
        cssPrefix: "git ",
        cssSuffix: "",
        blanks: ["--version"],
      },
      validation: { type: "regex", answer: "--version|-v" },
      hint: "Es la opcion estandar para preguntar la version a un comando CLI.",
      explanation:
        "git --version muestra la version instalada. Es el primer comando para verificar que Git este disponible.",
    },
    {
      id: "git02-ej-02",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 2,
      prompt: "Completa el comando para configurar tu nombre globalmente:",
      codeTemplate: {
        html: "",
        cssPrefix: "git config ",
        cssSuffix: ' user.name "Diego Bonilla"',
        blanks: ["--global"],
      },
      validation: { type: "regex", answer: "--global" },
      hint: "Es la flag que aplica la configuracion a todos los repos de tu usuario.",
      explanation:
        "--global aplica la configuracion a tu usuario en todos los repos. Sin esta flag, solo aplicaria al repo actual (--local es el default).",
    },
    {
      id: "git02-ej-03",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Arrastra cada nivel de configuracion a su uso correcto:",
      dragItems: [
        { id: "drag-1", content: "--system", correctZone: "zone-all-users" },
        { id: "drag-2", content: "--global", correctZone: "zone-user" },
        { id: "drag-3", content: "--local", correctZone: "zone-repo" },
      ],
      dropZones: [
        { id: "zone-all-users", label: "Todos los usuarios del sistema (raro)" },
        { id: "zone-user", label: "Tu usuario, todos tus repositorios" },
        { id: "zone-repo", label: "Solo este repositorio especifico" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-all-users",
          "drag-2": "zone-user",
          "drag-3": "zone-repo",
        },
      },
      hint: "system > global > local. De mas amplio a mas especifico.",
      explanation:
        "system afecta todos los usuarios. global es por usuario (lo mas comun). local es por repo y suele usarse para overrides como email distinto en proyectos de empresa.",
    },
    {
      id: "git02-ej-04",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 4,
      prompt: "Por que es importante configurar tu user.name y user.email antes del primer commit?",
      options: [
        { id: "a", text: "Sin eso Git no funciona", isCorrect: false },
        { id: "b", text: "Cada commit registra autor y email; sin esa info, los commits seran anonimos o fallaran", isCorrect: true },
        { id: "c", text: "GitHub lo exige", isCorrect: false },
        { id: "d", text: "Es opcional, no importa", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Cada commit lleva una 'firma' de quien lo creo.",
      explanation:
        "Cada commit guarda el autor y email. Sin configurarlos, Git pedira la info o usara una basada en variables del sistema, y los commits no se asociaran correctamente con tu perfil de GitHub.",
    },
    {
      id: "git02-ej-05",
      type: "code-completion",
      difficulty: 2,
      xpReward: 20,
      order: 5,
      prompt: "Completa el comando para crear un alias 'lg' que muestre el log de forma compacta con grafo:",
      codeTemplate: {
        html: "",
        cssPrefix: "git config --global ",
        cssSuffix: '.lg "log --oneline --graph --all"',
        blanks: ["alias"],
      },
      validation: { type: "regex", answer: "alias" },
      hint: "El namespace que usa Git para guardar atajos personalizados.",
      explanation:
        "git config alias.NOMBRE 'comando' crea un alias. Despues podras escribir 'git lg' en vez de 'git log --oneline --graph --all'. Los alias ahorran muchisimo tiempo.",
    },
  ],
};
