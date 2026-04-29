import type { ModuleData } from "@/types";

export const githubIntroModule: ModuleData = {
  slug: "github-introduccion",
  title: "Introduccion a GitHub",
  description:
    "Que es GitHub, en que se diferencia de Git, y como crear tu primer repositorio. La plataforma de colaboracion mas grande del mundo del software.",
  order: 11,
  category: "github-fundamentals",
  icon: "Github",
  dojo: "github",
  lessons: [
    {
      id: "gh01-leccion-01",
      title: "Git vs GitHub",
      content: `## Git vs GitHub — no son lo mismo

Una de las confusiones mas comunes entre principiantes:

| Git | GitHub |
|-----|--------|
| Herramienta CLI de control de versiones | Plataforma online (servicio) |
| Funciona offline | Necesita internet |
| Open source, gratuita | Propiedad de Microsoft (con plan gratis) |
| Creada por Linus Torvalds (2005) | Fundada en 2008, comprada por Microsoft (2018) |

**Git** es el motor. **GitHub** es uno de muchos lugares donde "vive" tu repo en la nube.

Otros similares: **GitLab**, **Bitbucket**, **Gitea**, **SourceForge**.

> Puedes usar Git sin GitHub. Pero GitHub sin Git no existe.

### Que agrega GitHub sobre Git puro?

- **Hosting** de repositorios (publicos y privados).
- **Pull Requests** (revision de codigo).
- **Issues** (bugs, features, tareas).
- **Actions** (CI/CD: tests, deploys automaticos).
- **Pages** (hosting estatico gratis).
- **Wiki** y documentacion.
- **Releases** y empaquetado.
- **Comunidad:** seguir devs, fork, stars.
- **Copilot** (IA para programar).
- **Codespaces** (VSCode en la nube).

### Por que es tan importante?

- **El 90%+ de la industria** lo usa o conoce.
- **El portafolio publico** de un developer.
- **Los reclutadores** miran tu perfil de GitHub.
- **Open source vive aqui:** millones de proyectos.

> **Mensaje clave:** "Tener un perfil de GitHub activo es como tener un CV vivo. Cada commit es una linea en el."`,
      order: 1,
    },
    {
      id: "gh01-leccion-02",
      title: "Crear tu primer repositorio",
      content: `## Crear tu primer repositorio en GitHub

### Opcion 1: Crear en GitHub primero

1. Login en [github.com](https://github.com).
2. Click en el "+" arriba a la derecha → "New repository".
3. Llenar:
   - **Name:** \`mi-primer-repo\`
   - **Description:** breve descripcion.
   - **Public/Private:** publico es lo normal para portfolio.
   - **Add a README** (opcional pero recomendado).
   - **Add .gitignore:** elegir template (Node, Python, etc.).
   - **License:** MIT es la mas comun y permisiva.
4. Click en "Create repository".

GitHub te muestra un panel con instrucciones para empezar.

### Opcion 2: Crear local, luego conectar a GitHub

\`\`\`bash
# Crear local
mkdir mi-proyecto && cd mi-proyecto
git init
echo "# Mi proyecto" > README.md
git add README.md
git commit -m "feat: initial commit"

# Crear repo VACIO en GitHub (sin README ni gitignore)
# ... despues:

git remote add origin https://github.com/tu-user/mi-proyecto.git
git branch -M main
git push -u origin main
\`\`\`

### El README.md

El \`README.md\` es la **portada** del repo. Lo primero que ven los visitantes.

Estructura recomendada:

\`\`\`markdown
# Nombre del proyecto

Una linea descriptiva de que hace.

## Caracteristicas

- Feature 1
- Feature 2

## Instalacion

\\\`\\\`\\\`bash
npm install
\\\`\\\`\\\`

## Uso

\\\`\\\`\\\`bash
npm run dev
\\\`\\\`\\\`

## Tecnologias

- Next.js
- TypeScript
- MongoDB

## Licencia

MIT
\`\`\`

### Repositorio publico vs privado

| Publico | Privado |
|---------|---------|
| Cualquiera puede ver | Solo invitados |
| Open source | Empresa, prototipos |
| Aparece en tu perfil | No aparece (a menos que lo permitas) |
| GitHub free: ilimitados | GitHub free: ilimitados |

> **Tip de portafolio:** mientras mas repos publicos con commits regulares, mejor se ve tu perfil ante reclutadores.`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "gh01-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Cual es la diferencia entre Git y GitHub?",
      options: [
        { id: "a", text: "Son sinonimos", isCorrect: false },
        { id: "b", text: "Git es la herramienta CLI; GitHub es una plataforma online (servicio) que hostea repos Git", isCorrect: true },
        { id: "c", text: "GitHub es mas viejo que Git", isCorrect: false },
        { id: "d", text: "GitHub es la version gratis de Git", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Uno es la herramienta, el otro es donde la usas en la nube.",
      explanation:
        "Git (2005) es la herramienta CLI de control de versiones, creada por Linus Torvalds. GitHub (2008) es una plataforma online que hostea repos Git y agrega features de colaboracion (PRs, issues, Actions). Son cosas distintas pero complementarias.",
    },
    {
      id: "gh01-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Arrastra cada caracteristica al lugar correcto:",
      dragItems: [
        { id: "drag-1", content: "Funciona offline", correctZone: "zone-git" },
        { id: "drag-2", content: "Pull Requests", correctZone: "zone-github" },
        { id: "drag-3", content: "Comando 'commit'", correctZone: "zone-git" },
        { id: "drag-4", content: "Issues y CI/CD (Actions)", correctZone: "zone-github" },
      ],
      dropZones: [
        { id: "zone-git", label: "Git (CLI)" },
        { id: "zone-github", label: "GitHub (plataforma)" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-git",
          "drag-2": "zone-github",
          "drag-3": "zone-git",
          "drag-4": "zone-github",
        },
      },
      hint: "PRs, issues y Actions son features de GitHub. Comandos y offline son de Git.",
      explanation:
        "Git: funciona offline, comandos como commit/push/pull. GitHub: features colaborativos como PRs, issues, Actions, Pages, Codespaces.",
    },
    {
      id: "gh01-ej-03",
      type: "code-completion",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Completa el comando para conectar tu repo local a un remoto en GitHub:",
      codeTemplate: {
        html: "",
        cssPrefix: "git remote ",
        cssSuffix: " origin https://github.com/user/repo.git",
        blanks: ["add"],
      },
      validation: { type: "regex", answer: "add" },
      hint: "El verbo para 'agregar' un remoto.",
      explanation:
        "git remote add <nombre> <url> agrega un nuevo remoto. La convencion es nombrar al principal 'origin'. Despues podras hacer git push origin main.",
    },
    {
      id: "gh01-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Por que es importante un buen README.md en tu repo?",
      options: [
        { id: "a", text: "Es obligatorio en GitHub", isCorrect: false },
        { id: "b", text: "Es la portada del repo: lo primero que ven visitantes y reclutadores", isCorrect: true },
        { id: "c", text: "Sirve de configuracion", isCorrect: false },
        { id: "d", text: "GitHub te da XP por tenerlo", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Piensa en lo primero que ves al entrar a un repo.",
      explanation:
        "El README.md se renderiza automaticamente en la pagina principal del repo. Es la 'portada': debe explicar que hace el proyecto, como instalarlo y como usarlo. Reclutadores y otros devs lo leen primero.",
    },
    {
      id: "gh01-ej-05",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 5,
      prompt: "Cual es la licencia mas comun y permisiva para proyectos open source?",
      options: [
        { id: "a", text: "GPL", isCorrect: false },
        { id: "b", text: "MIT", isCorrect: true },
        { id: "c", text: "Apache 2.0", isCorrect: false },
        { id: "d", text: "BSD", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es de 3 letras y la mas usada en proyectos JS/Node.",
      explanation:
        "MIT es la licencia mas usada y permisiva. Permite a cualquiera usar, modificar y vender tu codigo, solo con mantener el aviso de copyright. Apache 2.0 es similar pero con clausulas de patentes. GPL es 'copyleft' (mas restrictiva).",
    },
  ],
};
