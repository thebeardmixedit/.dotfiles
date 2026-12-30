import { group, key, layer, type To, type GroupDefinition, type KeyCode } from "karabiner-config-builder";

import apps from "./apps.ts";
import aerospace from "./aerospace.ts";

export default function (context: AppspaceGroupContext): GroupDefinition {
    return group(
        {
            description: `Aerospace/app layer [${context.keyboard}]`,
        },

        layer("appspace", {
            trigger: context.trigger,
            tapped: context.tapped || key(context.trigger),
            block: true,
            tapTimeoutMs: 150,
            bindings: [...apps, ...aerospace],
        }),
    );
}

interface AppspaceGroupContext {
    keyboard: string;
    trigger: KeyCode;
    tapped?: To;
}
