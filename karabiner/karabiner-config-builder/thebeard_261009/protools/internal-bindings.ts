import { bind, key, soundflow, cmd, type Manipulator } from "karabiner-config-builder";

export function internalBindings(): Manipulator[] {
    return [
        bind("left_shift", soundflow("user:cmgnahvnh0002h7102o78pzro:cml02t16z0000lo23ato001zy"), {
            description: "Pro Tools SF Command: Toggle Slip/Grid modes",
        }),
        bind("backslash", key("keypad_enter"), {
            description: "Pro Tools Command: Create new marker on ruler",
        }),
    ];
}

export function internalMarkerBindings(): Manipulator[] {
    return [
        bind("backslash", key(cmd("keypad_5")), {
            description: "Pro Tools Marker: Open Marker Window",
        }),
    ];
}
