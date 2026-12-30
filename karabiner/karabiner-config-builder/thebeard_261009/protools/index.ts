import { group, inApp, type Manipulator, type GroupDefinition } from "karabiner-config-builder";

import markerLayer, { type ProToolsMarkerLayerContext } from "./marker-layer.ts";
import commandsLayer, { type ProToolsCommandsLayerContext } from "./commands-layer.ts";

export default function (context: ProToolsGroupContext): GroupDefinition {
    return group(
        {
            description: `Pro Tools app specific command keys [${context.keyboard}]`,
            conditions: [inApp("com.avid.ProTools")],
        },
        markerLayer(context.markerLayer),
        commandsLayer(context.commandsLayer),
        ...(context.deviceBindings ?? []),
    );
}

export interface ProToolsGroupContext {
    keyboard: string;
    markerLayer: ProToolsMarkerLayerContext;
    commandsLayer: ProToolsCommandsLayerContext;
    deviceBindings?: Manipulator[];
}
