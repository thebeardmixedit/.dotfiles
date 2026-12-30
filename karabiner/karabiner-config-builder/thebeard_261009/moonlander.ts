import {
    bind,
    exceptInApp,
    fromDevice,
    group,
    none,
    key,
    soundflow,
    type GroupDefinition,
} from "karabiner-config-builder";

import appspace from "./appspace/index.ts";
import protools from "./protools/index.ts";
import finder from "./bindings/finder.ts";
import { moonlanderBindings, moonlanderMarkerBindings } from "./protools/moonlander-bindings.ts";

const keyboard = "moonlander";

export default function (): GroupDefinition {
    return group(
        {
            description: "Moonlander group",
            conditions: [fromDevice({ is_keyboard: true, product_id: 6505, vendor_id: 12951 })],
        },

        finder(),

        appspace({
            keyboard,
            trigger: "f16",
            tapped: none(),
        }),

        protools({
            keyboard,
            markerLayer: {
                trigger: "f19",
                tapped: key("keypad_enter"), // new memory location
                deviceBindings: moonlanderMarkerBindings(),
            },
            commandsLayer: {
                trigger: "f17",
                tapped: soundflow("user:cmgnahvnh0002h7102o78pzro:cmgq3snnm000uq310h0s86up4"), // open mix window
            },
            deviceBindings: moonlanderBindings(),
        }),

        group(
            {
                description: `Global disable app command keys [${keyboard}]`,
                conditions: [exceptInApp("com.avid.ProTools")],
            },
            bind("f17", none()),
            bind("f18", none()),
            bind("f19", none()),
            bind("f20", none()),
        ),
    );
}
