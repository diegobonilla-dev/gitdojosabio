import type { ModuleData } from "@/types";

export const gitignoreModule: ModuleData = {
  slug: "gitignore",
  title: ".gitignore y archivos sensibles",
  description:
    "Aprende a excluir archivos del repositorio con .gitignore y a manejar archivos sensibles como .env, credenciales y carpetas pesadas.",
  order: 9,
  category: "git-intermediate",
  icon: "EyeOff",
  dojo: "git",
  lessons: [
    {
      id: "git09-leccion-01",
      title: "Que es .gitignore?",
      content: `## Que es .gitignore?

\`.gitignore\` es un archivo en la raiz del repositorio que le dice a Git **que archivos/carpetas NO debe rastrear**.

### Por que es importante?

- **Archivos generados:** \`node_modules\`, \`dist\`, \`build\`, etc. no tiene sentido versionarlos.
- **Archivos sensibles:** \`.env\` con passwords y API keys.
- **Archivos del sistema:** \`.DS_Store\` (macOS), \`Thumbs.db\` (Windows).
- **Carpetas pesadas:** \`coverage/\`, \`node_modules/\`, \`__pycache__/\`.

### Sintaxis

\`\`\`
# Comentarios empiezan con #

# Ignorar archivos especificos
.env
secrets.json

# Ignorar por extension
*.log
*.tmp

# Ignorar carpetas (con / al final)
node_modules/
build/
dist/

# Ignorar en cualquier subcarpeta
**/coverage/

# NO ignorar (excepcion)
!important.log

# Patrones glob
*.{jpg,png}
\`\`\`

### Ejemplo tipico para Node.js

\`\`\`gitignore
# Dependencies
node_modules/
.pnp
.pnp.js

# Build
.next/
build/
dist/

# Env
.env
.env.local
.env*.local

# IDE
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*

# Coverage
coverage/
.nyc_output/
\`\`\`

> **Mensaje clave:** crear el \`.gitignore\` ANTES del primer commit. Si ya commiteaste algo que no querias, hay que removerlo del cache (siguiente leccion).`,
      order: 1,
    },
    {
      id: "git09-leccion-02",
      title: "Archivos sensibles y como manejarlos",
      content: `## Archivos sensibles: NUNCA al repo

Estos NUNCA deben llegar al repositorio:

| Archivo | Por que |
|---------|---------|
| \`.env\` | Contiene secrets, API keys, passwords |
| \`*.pem\`, \`*.key\` | Llaves privadas SSH/SSL |
| Credenciales de DB | Conexion a produccion |
| Tokens de servicios | AWS, Google Cloud, Stripe... |
| Archivos de cuenta | \`secrets.json\`, \`credentials.json\` |

### El patron ".env" + ".env.example"

\`\`\`bash
# .env (en gitignore, real con secretos)
DATABASE_URL=postgres://user:pass@host:5432/db
STRIPE_KEY=sk_live_abc123...

# .env.example (commiteado, sin valores reales)
DATABASE_URL=
STRIPE_KEY=
\`\`\`

\`.env.example\` se commitea como **documentacion**: dice "estas son las variables que necesitas" sin exponer secretos.

### Si ya commiteaste un archivo sensible

\`\`\`bash
# 1. Removerlo del rastreo (queda en disco, no se borra)
git rm --cached .env

# 2. Agregarlo al .gitignore
echo ".env" >> .gitignore

# 3. Commitear el cambio
git add .gitignore
git commit -m "chore: ignora archivo .env"

# 4. Push
git push
\`\`\`

### IMPORTANTE: si ya estaba en commits previos

Si pusheaste un secret a GitHub, hay que asumir que **esta comprometido**. Pasos:

1. **Revocar** el secret/key inmediatamente.
2. **Generar uno nuevo** y actualizar localmente.
3. (Opcional) Reescribir historia con \`git filter-repo\` o BFG para limpiar.

> **REGLA DE ORO:** asume que cualquier cosa pusheada a un repo publico ya fue scrapeada por bots. Si subiste una API key, **revocala YA**, no esperes.

### git rm --cached vs git rm

\`\`\`bash
# Quita del rastreo Y borra del disco
git rm archivo.txt

# Quita del rastreo pero MANTIENE en disco
git rm --cached archivo.txt
\`\`\`

\`--cached\` es lo que quieres para archivos como \`.env\` que ya estaban siendo trackeados.`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "git09-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Para que sirve el archivo .gitignore?",
      options: [
        { id: "a", text: "Para borrar archivos", isCorrect: false },
        { id: "b", text: "Para decirle a Git que archivos/carpetas NO debe rastrear", isCorrect: true },
        { id: "c", text: "Para crear branches automaticamente", isCorrect: false },
        { id: "d", text: "Para configurar el editor", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "El nombre lo dice: 'ignore' = ignorar.",
      explanation:
        ".gitignore le dice a Git que archivos/carpetas no rastrear. Indispensable para excluir node_modules, archivos generados, .env con secretos, etc.",
    },
    {
      id: "git09-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Arrastra cada patron al tipo de archivos que ignora:",
      dragItems: [
        { id: "drag-1", content: "node_modules/", correctZone: "zone-folder" },
        { id: "drag-2", content: "*.log", correctZone: "zone-extension" },
        { id: "drag-3", content: ".env", correctZone: "zone-specific" },
        { id: "drag-4", content: "**/coverage/", correctZone: "zone-recursive" },
      ],
      dropZones: [
        { id: "zone-folder", label: "Carpeta especifica" },
        { id: "zone-extension", label: "Todos los archivos con esa extension" },
        { id: "zone-specific", label: "Un archivo especifico" },
        { id: "zone-recursive", label: "Carpeta en cualquier nivel" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-folder",
          "drag-2": "zone-extension",
          "drag-3": "zone-specific",
          "drag-4": "zone-recursive",
        },
      },
      hint: "/ al final = carpeta. * = wildcard. ** = cualquier nivel.",
      explanation:
        "node_modules/ ignora la carpeta. *.log ignora todos los .log. .env ignora ese archivo especifico. **/coverage/ ignora carpetas coverage en CUALQUIER nivel del repo.",
    },
    {
      id: "git09-ej-03",
      type: "code-completion",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Completa el comando para REMOVER un archivo del rastreo de Git pero MANTENERLO en el disco:",
      codeTemplate: {
        html: "",
        cssPrefix: "git rm ",
        cssSuffix: " .env",
        blanks: ["--cached"],
      },
      validation: { type: "regex", answer: "--cached" },
      hint: "La flag para 'solo del cache de Git', no del filesystem.",
      explanation:
        "git rm --cached quita un archivo del rastreo de Git pero NO lo borra del disco. Util para archivos como .env que accidentalmente commiteaste y quieres seguir teniendo localmente.",
    },
    {
      id: "git09-ej-04",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 4,
      prompt: "Pusheaste por accidente un .env con una API key real a un repo publico. Que haces PRIMERO?",
      options: [
        { id: "a", text: "Hacer un nuevo commit que borre el .env", isCorrect: false },
        { id: "b", text: "Revocar la API key inmediatamente y generar una nueva", isCorrect: true },
        { id: "c", text: "Cambiar el repo a privado", isCorrect: false },
        { id: "d", text: "Borrar el repo", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Una vez en GitHub publico, asume que fue copiada por bots en segundos.",
      explanation:
        "Asume que cualquier secret en repo publico fue scrapeado por bots en SEGUNDOS. Lo PRIMERO es revocar y rotar la key. Borrar el commit no sirve si ya fue clonado. Limpiar la historia es un segundo paso opcional.",
    },
    {
      id: "git09-ej-05",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 5,
      prompt: "Por que se commitea .env.example aunque no contenga valores reales?",
      options: [
        { id: "a", text: "Por error", isCorrect: false },
        { id: "b", text: "Como documentacion: muestra al equipo que variables necesita configurar localmente", isCorrect: true },
        { id: "c", text: "Para que funcione la app", isCorrect: false },
        { id: "d", text: "Es obligatorio en Git", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es para que un nuevo dev sepa que variables necesita.",
      explanation:
        ".env.example es DOCUMENTACION. Lista las variables necesarias sin exponer valores reales. El nuevo dev hace 'cp .env.example .env' y rellena con sus valores. .env real nunca se commitea.",
    },
  ],
};
