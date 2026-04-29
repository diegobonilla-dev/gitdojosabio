import type { ModuleData } from "@/types";

export const comandosAvanzadosModule: ModuleData = {
  slug: "comandos-avanzados",
  title: "Comandos avanzados: stash, rebase, cherry-pick, reset",
  description:
    "Domina los comandos avanzados de Git que separan a un junior de un senior: stash, rebase, cherry-pick, reset vs revert.",
  order: 10,
  category: "git-advanced",
  icon: "Wrench",
  dojo: "git",
  lessons: [
    {
      id: "git10-leccion-01",
      title: "git stash — guardar trabajo temporal",
      content: `## git stash — guardar trabajo temporal

\`git stash\` guarda tus cambios actuales (working dir + staging) en una "pila" temporal y deja tu working dir limpio.

### Cuando usar?

Estas trabajando en una feature. De repente, **urgente**: hay un bug en produccion y necesitas hacer un fix en \`main\`. No quieres commitear lo que tienes (esta a medias). Solucion: \`stash\`.

### Comandos basicos

\`\`\`bash
# Guardar trabajo en stash (working + staging)
git stash

# Con mensaje descriptivo
git stash push -m "wip: feature de carrito a medias"

# Listar stashes
git stash list

# Recuperar (y eliminar de la pila)
git stash pop

# Recuperar SIN eliminar
git stash apply

# Ver el contenido de un stash
git stash show -p stash@{0}

# Aplicar un stash especifico
git stash apply stash@{2}

# Eliminar un stash
git stash drop stash@{0}

# Eliminar todos
git stash clear
\`\`\`

### Flujo tipico

\`\`\`bash
# Estoy en feature, con cambios sin commitear
git stash push -m "carrito a medias"

# Cambio a main para el fix urgente
git switch main
# ... fix, commit, push ...

# Vuelvo a mi feature
git switch feature-carrito
git stash pop

# Continuo donde estaba
\`\`\`

> **Tip:** \`stash\` es para situaciones temporales. Para trabajo a largo plazo, mejor crea un branch.`,
      order: 1,
    },
    {
      id: "git10-leccion-02",
      title: "git rebase — reescribir historia",
      content: `## git rebase — reescribir historia

\`rebase\` toma tus commits y los **reaplica** sobre otro punto de la historia. El resultado: historia lineal mas limpia.

### rebase vs merge

\`\`\`
ANTES:
A --- B --- C --- F      (main)
              \\
               D --- E    (feature)

DESPUES de "git merge feature" en main:
A --- B --- C --- F --- M  (main, M es merge commit)
              \\          /
               D --- E

DESPUES de "git rebase main" en feature:
A --- B --- C --- F --- D' --- E'  (feature)
              \\
               (D, E originales descartados)
\`\`\`

\`rebase\` reaplica D y E como D' y E' encima de F. Historia lineal, pero los commits **cambian de hash**.

### Comando

\`\`\`bash
# Estando en feature
git rebase main
\`\`\`

### Rebase interactivo (super util)

\`\`\`bash
git rebase -i HEAD~5
# (los ultimos 5 commits)
\`\`\`

Te abre un editor con la lista:

\`\`\`
pick a1b2c3d feat: agrega login
pick 9f8e7d6 fix: typo
pick 5d6e7f8 wip: experimentando
pick 1a2b3c4 fix: otro typo
pick 8e7d6c5 feat: agrega validacion
\`\`\`

Puedes:
- \`pick\`: mantener el commit
- \`reword\`: cambiar el mensaje
- \`squash\`: fusionar con el anterior
- \`fixup\`: como squash pero descarta el mensaje
- \`drop\`: eliminar el commit
- Reordenar las lineas: cambia el orden

### REGLA DE ORO del rebase

> **NO HAGAS REBASE A COMMITS QUE YA PUSHEASTE A UN BRANCH COMPARTIDO.**

Reescribir historia compartida = commits con hashes distintos = el equipo se rompe.

Solo haz rebase en:
- Tu branch personal antes de pushearlo.
- Tu fork antes de un PR.
- Branches que TU eres el unico que toca.`,
      order: 2,
    },
    {
      id: "git10-leccion-03",
      title: "cherry-pick, reset, revert",
      content: `## git cherry-pick — copiar un commit

\`cherry-pick\` aplica un commit especifico de OTRO branch al actual.

### Cuando usar?

- Hiciste un fix en \`develop\` y lo necesitas TAMBIEN en \`main\`.
- Quieres traer solo UN commit de un branch experimental sin mergear todo.

\`\`\`bash
# Estando en main, traer el commit a1b2c3d
git cherry-pick a1b2c3d

# Varios commits
git cherry-pick a1b2c3d 9f8e7d6

# Rango (sin incluir el primero)
git cherry-pick a1b2c3d..9f8e7d6
\`\`\`

## git reset — mover el puntero del branch

\`reset\` mueve el branch a un commit anterior. **Tiene tres modos** segun que pasa con tu working dir y staging:

\`\`\`bash
# Mueve branch, mantiene cambios en staging
git reset --soft HEAD~1

# Mueve branch, mantiene cambios en working dir (default)
git reset --mixed HEAD~1
git reset HEAD~1

# Mueve branch, BORRA todos los cambios (peligroso)
git reset --hard HEAD~1
\`\`\`

| Modo | Working Dir | Staging |
|------|-------------|---------|
| \`--soft\` | Mantiene | Mantiene |
| \`--mixed\` (default) | Mantiene | Borra |
| \`--hard\` | Borra | Borra |

> **PELIGRO:** \`--hard\` borra cambios sin posibilidad de undo facil. Antes de usarlo, considera si \`stash\` es mejor.

## git revert — deshacer con un nuevo commit

\`revert\` crea un **nuevo commit** que **deshace** lo que hizo otro commit. NO reescribe historia.

\`\`\`bash
git revert a1b2c3d
\`\`\`

### reset vs revert

| | \`reset\` | \`revert\` |
|---|---------|-----------|
| Como | Mueve el puntero, borra commits | Crea commit nuevo que deshace |
| Reescribe historia? | Si | No |
| Seguro en branch compartido? | NO | Si |

> **Regla:** En main / branches compartidos, **siempre revert**. \`reset\` solo en tus branches personales.`,
      order: 3,
    },
  ],
  exercises: [
    {
      id: "git10-ej-01",
      type: "code-completion",
      difficulty: 1,
      xpReward: 10,
      order: 1,
      prompt: "Completa el comando para guardar tus cambios actuales en stash con un mensaje:",
      codeTemplate: {
        html: "",
        cssPrefix: "git stash push ",
        cssSuffix: ' "wip: feature a medias"',
        blanks: ["-m"],
      },
      validation: { type: "regex", answer: "-m" },
      hint: "La flag de 'message' (igual que en commit).",
      explanation:
        "git stash push -m 'mensaje' guarda tus cambios con un mensaje descriptivo. Util cuando tendras varios stashes y necesitas distinguirlos.",
    },
    {
      id: "git10-ej-02",
      type: "drag-drop",
      difficulty: 2,
      xpReward: 20,
      order: 2,
      prompt: "Arrastra cada comando a su accion:",
      dragItems: [
        { id: "drag-1", content: "git stash pop", correctZone: "zone-pop" },
        { id: "drag-2", content: "git stash apply", correctZone: "zone-apply" },
        { id: "drag-3", content: "git stash drop", correctZone: "zone-drop" },
        { id: "drag-4", content: "git stash list", correctZone: "zone-list" },
      ],
      dropZones: [
        { id: "zone-pop", label: "Recuperar Y eliminar de la pila" },
        { id: "zone-apply", label: "Recuperar SIN eliminar" },
        { id: "zone-drop", label: "Eliminar un stash sin aplicar" },
        { id: "zone-list", label: "Ver todos los stashes" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-pop",
          "drag-2": "zone-apply",
          "drag-3": "zone-drop",
          "drag-4": "zone-list",
        },
      },
      hint: "pop = sacar (y borrar). apply = aplicar (sin borrar). drop = tirar. list = listar.",
      explanation:
        "pop aplica y elimina. apply solo aplica. drop elimina sin aplicar. list muestra todos. La diferencia entre pop y apply es importante: si quieres aplicar el mismo stash en varios lugares, usa apply.",
    },
    {
      id: "git10-ej-03",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 3,
      prompt: "Cual es la regla de oro del rebase?",
      options: [
        { id: "a", text: "Siempre hacer rebase en main", isCorrect: false },
        { id: "b", text: "NO hacer rebase a commits que ya pusheaste a un branch compartido", isCorrect: true },
        { id: "c", text: "Solo hacer rebase los lunes", isCorrect: false },
        { id: "d", text: "Rebase solo despues de merge", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Reescribir historia compartida rompe el equipo.",
      explanation:
        "Rebase reescribe historia (cambia hashes). Si haces rebase a commits que el equipo ya tiene, sus pulls se rompen. Solo haz rebase en branches que solo tu tocas, antes de pushear.",
    },
    {
      id: "git10-ej-04",
      type: "drag-drop",
      difficulty: 3,
      xpReward: 30,
      order: 4,
      prompt: "Arrastra cada modo de reset a su efecto:",
      dragItems: [
        { id: "drag-1", content: "--soft", correctZone: "zone-soft" },
        { id: "drag-2", content: "--mixed (default)", correctZone: "zone-mixed" },
        { id: "drag-3", content: "--hard", correctZone: "zone-hard" },
      ],
      dropZones: [
        { id: "zone-soft", label: "Mueve branch. Mantiene staging Y working dir" },
        { id: "zone-mixed", label: "Mueve branch. Mantiene working dir, vacia staging" },
        { id: "zone-hard", label: "Mueve branch. BORRA todo (working + staging)" },
      ],
      validation: {
        type: "exact",
        answer: {
          "drag-1": "zone-soft",
          "drag-2": "zone-mixed",
          "drag-3": "zone-hard",
        },
      },
      hint: "soft = lo mas conservador. hard = lo mas destructivo. mixed = en medio.",
      explanation:
        "soft preserva todo. mixed (default) preserva working dir pero limpia staging. hard borra todo. Usar --hard con cuidado: cambios no commiteados se pierden.",
    },
    {
      id: "git10-ej-05",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 5,
      prompt: "Acabas de pushear un commit malo a main. Que comando uses para deshacerlo de forma SEGURA?",
      options: [
        { id: "a", text: "git reset --hard HEAD~1 && git push --force", isCorrect: false },
        { id: "b", text: "git revert <hash> && git push", isCorrect: true },
        { id: "c", text: "git stash", isCorrect: false },
        { id: "d", text: "git rebase main", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "En branches compartidos, NUNCA reescribas historia.",
      explanation:
        "git revert crea un NUEVO commit que deshace el malo. No reescribe historia. Es seguro en branches compartidos. La opcion 'a' (reset + force push) reescribiria historia ya compartida y romperia al equipo.",
    },
    {
      id: "git10-ej-06",
      type: "quiz",
      difficulty: 3,
      xpReward: 30,
      order: 6,
      prompt: "Para que sirve git cherry-pick?",
      options: [
        { id: "a", text: "Para borrar commits", isCorrect: false },
        { id: "b", text: "Para aplicar un commit especifico de otro branch al actual", isCorrect: true },
        { id: "c", text: "Para crear branches", isCorrect: false },
        { id: "d", text: "Para hacer push", isCorrect: false },
      ],
      validation: { type: "exact", answer: "b" },
      hint: "Es como 'recoger una cereza' especifica de otro lugar.",
      explanation:
        "cherry-pick toma un commit especifico de otro branch y lo aplica al actual. Util cuando quieres UN commit puntual sin mergear todo el branch (ej: un fix de develop que tambien necesitas en hotfix).",
    },
  ],
};
