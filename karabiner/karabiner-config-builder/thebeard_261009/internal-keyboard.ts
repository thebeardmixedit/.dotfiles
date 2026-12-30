import { bind, fromDevice, soundflow, group, key, type GroupDefinition } from "karabiner-config-builder";

import appspace from "./appspace/index.ts";
import protools from "./protools/index.ts";
import finder from "./bindings/finder.ts";
import { internalBindings, internalMarkerBindings } from "./protools/internal-bindings.ts";

const keyboard = "internal";

export default function (): GroupDefinition {
    return group(
        {
            description: "Internal keyboard group",
            conditions: [fromDevice({ is_built_in_keyboard: true })],
        },

        finder(),

        appspace({
            keyboard,
            trigger: "caps_lock",
        }),

        protools({
            keyboard,
            markerLayer: {
                trigger: "return_or_enter",
                deviceBindings: internalMarkerBindings(),
            },
            commandsLayer: {
                trigger: "fn",
                tapped: soundflow("user:cmgnahvnh0002h7102o78pzro:cmgq3snnm000uq310h0s86up4"), // open mix window
            },
            deviceBindings: internalBindings(),
        }),

        group(
            {
                description: `Global remaps [${keyboard}]`,
            },
            bind("f", key("left_shift"), { tapped: key("f") }),
            bind("j", key("right_shift"), { tapped: key("j") }),
        ),
    );
}
