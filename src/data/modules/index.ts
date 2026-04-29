import type { ModuleData } from "@/types";

// Git modules
import { queEsGitModule } from "./git-01-que-es-git";
import { instalacionConfigModule } from "./git-02-instalacion-config";
import { repositoriosModule } from "./git-03-repositorios";
import { cicloBasicoModule } from "./git-04-ciclo-basico";
import { historiaModule } from "./git-05-historia";
import { branchesModule } from "./git-06-branches";
import { conflictosModule } from "./git-07-conflictos";
import { remotosModule } from "./git-08-remotos";
import { gitignoreModule } from "./git-09-gitignore";
import { comandosAvanzadosModule } from "./git-10-comandos-avanzados";

// GitHub modules
import { githubIntroModule } from "./github-01-introduccion";
import { githubForkPrModule } from "./github-02-fork-pr";
import { githubIssuesModule } from "./github-03-issues";
import { githubCollaborationModule } from "./github-04-collaboration";
import { githubActionsModule } from "./github-05-actions";

export const ALL_MODULES: ModuleData[] = [
  // Git
  queEsGitModule,
  instalacionConfigModule,
  repositoriosModule,
  cicloBasicoModule,
  historiaModule,
  branchesModule,
  conflictosModule,
  remotosModule,
  gitignoreModule,
  comandosAvanzadosModule,
  // GitHub
  githubIntroModule,
  githubForkPrModule,
  githubIssuesModule,
  githubCollaborationModule,
  githubActionsModule,
];

export function getModuleBySlug(slug: string): ModuleData | undefined {
  return ALL_MODULES.find((m) => m.slug === slug);
}

export function getModulesByDojo(dojo: ModuleData["dojo"]): ModuleData[] {
  return ALL_MODULES.filter((m) => m.dojo === dojo);
}
