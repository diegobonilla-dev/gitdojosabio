import type { ModuleData } from "@/types";

export const conflictosModule: ModuleData = {
  slug: "conflictos",
  title: "Resolucion de conflictos",
  description:
    "Aprende a identificar, entender y resolver conflictos de merge. Es uno de los temas que mas asusta a los principiantes pero que dominaras hoy.",
  order: 7,
  category: "git-intermediate",
  icon: "AlertTriangle",
  dojo: "git",
  lessons: [
    {
      id: "git07-leccion-01",
      title: "Cuando ocurren los conflictos?",
      content: `## Cuando ocurren los conflictos?

Un **conflicto** ocurre cuando Git no puede decidir automaticamente como combinar dos cambios. Sucede cuando:

1. **Dos branches modifican las mismas lineas** del mismo archivo.
2. **Un branch modifica un archivo y otro lo elimina.**
3. **Cambios incompatibles** que requieren decision humana.

### Ejemplo de conflicto

Branch \`main\` tiene:
\`\`\`javascript
function saludar() {
    return "Hola mundo";
}
\`\`\`

Branch \`feature\` tiene:
\`\`\`javascript
function saludar() {
    return "Bienvenido amigo";
}
\`\`\`

Cuando intentas \`git merge feature\` desde main, Git no sabe cual mantener.

### Lo que Git muestra

\`\`\`bash
$ git merge feature
Auto-merging src/saludo.js
CONFLICT (content): Merge conflict in src/saludo.js
Automatic merge failed; fix conflicts and then commit the result.
\`\`\`

### Como ve Git el archivo en conflicto

\`\`\`javascript
function saludar() {
<<<<<<< HEAD
    return "Hola mundo";
=======
    return "Bienvenido amigo";
>>>>>>> feature
}
\`\`\`

| Marcador | Que significa |
|----------|---------------|
| \`<<<<<<< HEAD\` | Empieza tu version (la del branch actual) |
| \`=======\` | Separador |
| \`>>>>>>> feature\` | Termina la version del otro branch |

> **Mensaje:** los conflictos NO son errores. Son una situacion normal en trabajo en equipo. Lo unico que necesitan es **un humano** que decida.`,
      order: 1,
    },
    {
      id: "git07-leccion-02",
      title: "Como resolver un conflicto",
      content: `## Como resolver un conflicto — paso a paso

### Paso 1: Identificar conflictos

\`\`\`bash
git status
# Te muestra cuales archivos estan en conflicto:
# both modified:   src/saludo.js
\`\`\`

### Paso 2: Abrir el archivo y editar

Borra los marcadores y deja el codigo final que quieres:

\`\`\`javascript
// ANTES (con conflicto):
function saludar() {
<<<<<<< HEAD
    return "Hola mundo";
=======
    return "Bienvenido amigo";
>>>>>>> feature
}

// DESPUES (resuelto):
function saludar() {
    return "Hola, bienvenido amigo";
}
\`\`\`

Tienes 3 opciones:
1. **Quedarte con tu version** (HEAD).
2. **Quedarte con la otra** (feature).
3. **Combinar ambas** (lo mas comun).

### Paso 3: Marcar como resuelto

\`\`\`bash
git add src/saludo.js
\`\`\`

\`git add\` le dice a Git "ya lo resolvi".

### Paso 4: Completar el merge

\`\`\`bash
git commit
\`\`\`

Git ya tiene un mensaje predefinido tipo "Merge branch 'feature'". Puedes editarlo o aceptarlo.

### Paso 5: Verificar

\`\`\`bash
git log --oneline --graph
\`\`\`

### Cancelar un merge si te complicaste

\`\`\`bash
git merge --abort
\`\`\`

Te regresa al estado ANTES del intento de merge. Util si te complicaste y quieres empezar de nuevo.

### Herramientas visuales

\`\`\`bash
# Abre tu mergetool configurado (VSCode, Beyond Compare, etc.)
git mergetool
\`\`\`

VSCode tiene UI nativa para esto: te muestra "Accept Current", "Accept Incoming", "Accept Both".

> **Habito profesional:** ANTES de mergear, ejecutar el codigo. DESPUES de resolver conflicto, **VOLVER a ejecutar y testear**. Resolver conflicto puede romper logica aunque compile.`,
      order: 2,
    },
  ],
  exercises: [
    {
      id: "git07-ej-01",
      type: "quiz",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Cuando ocurre un conflicto de merge?",
      options: [
        { id: "a", text: "Cuando Git falla", isCorrect: false },
        { id: "b", text: "Cuando dos branches modifican las mismas lineas del mismo archivo", isCorrect: true },
        { id: "c", text: "Cuando agregas archivos nuevos", isCorrect: false },
        { id: "d", text: "Cuando haces un push", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es cuando Git no puede decidir cual cambio mantener.",
      explanation:
        "Conflictos ocurren cuando Git no puede decidir automaticamente: dos branches modificaron las MISMAS lineas, o un branch modifico y otro elimino. NO es un error de Git, es una situacion normal que requiere decision humana.",
    },
    {
      id: "git07-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Ordena los pasos correctos para resolver un conflicto:",
      dragItems: [
        { id: "drag-1", content: "git status para ver archivos en conflicto", correctZone: "zone-1" },
        { id: "drag-2", content: "Abrir archivo y editar (borrar marcadores)", correctZone: "zone-2" },
        { id: "drag-3", content: "git add archivo (marcar resuelto)", correctZone: "zone-3" },
        { id: "drag-4", content: "git commit para completar el merge", correctZone: "zone-4" },
      ],
      dropZones: [
        { id: "zone-1", label: "1. Identificar" },
        { id: "zone-2", label: "2. Editar" },
        { id: "zone-3", label: "3. Marcar resuelto" },
        { id: "zone-4", label: "4. Completar merge" },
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
      hint: "Status -> editar -> add -> commit.",
      explanation:
        "1. Identificar con status. 2. Editar manualmente borrando los marcadores y dejando el codigo final. 3. git add para marcar como resuelto. 4. git commit para completar el merge.",
    },
    {
      id: "git07-ej-03",
      type: "code-completion",
      difficulty: 2,
      xpReward: 20,
      order: 3,
      prompt: "Completa el comando para CANCELAR un merge en progreso si te complicaste:",
      codeTemplate: {
        html: "",
        cssPrefix: "git merge ",
        cssSuffix: "",
        blanks: ["--abort"],
      },
      validation: { type: "regex", answer: "--abort" },
      hint: "La flag para 'abortar' la operacion.",
      explanation:
        "git merge --abort cancela el merge y te regresa al estado anterior. Util si te complicaste resolviendo conflictos y quieres empezar de cero.",
    },
    {
      id: "git07-ej-04",
      type: "quiz",
      difficulty: 2,
      xpReward: 20,
      order: 4,
      prompt: "Que significan los marcadores <<<<<<< HEAD y >>>>>>> feature?",
      options: [
        { id: "a", text: "Indican un error fatal", isCorrect: false },
        { id: "b", text: "Delimitan tu version (HEAD) y la del otro branch (feature) en el conflicto", isCorrect: true },
        { id: "c", text: "Son comentarios de Git que puedes ignorar", isCorrect: false },
        { id: "d", text: "Bloquean el archivo", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "HEAD = branch actual. El otro nombre = branch que intentas mergear.",
      explanation:
        "<<<<<<< HEAD marca el inicio de tu version. ======= separa. >>>>>>> feature marca el fin de la version del otro branch. DEBES borrar estos marcadores manualmente al resolver el conflicto.",
    },
    {
      id: "git07-ej-05",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 5,
      prompt: "Cual es el habito profesional MAS importante despues de resolver un conflicto?",
      options: [
        { id: "a", text: "Hacer push inmediato", isCorrect: false },
        { id: "b", text: "Volver a ejecutar y testear el codigo (la resolucion puede romper logica)", isCorrect: true },
        { id: "c", text: "Avisar al equipo", isCorrect: false },
        { id: "d", text: "Nada, ya esta listo", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Resolver conflictos editando texto puede compilar pero romper la logica del programa.",
      explanation:
        "Resolver un conflicto puede compilar perfectamente pero romper logica del programa. SIEMPRE volver a correr el codigo y los tests despues de resolver. Es uno de los lugares donde aparecen bugs sutiles dificiles de detectar despues.",
    },
  ],
};
