import { bind, key, soundflow, ctrl, cmd, type Manipulator } from "karabiner-config-builder";

export function moonlanderBindings(): Manipulator[] {
    return [
        bind("f18", key(ctrl("backslash")), {
            description: "Pro Tools Command: New playlist",
        }),
        bind(cmd("f18"), key(cmd(ctrl("backslash"))), {
            description: "Pro Tools Command: Duplicate playlist",
        }),
        bind("f20", soundflow("user:cmgnahvnh0002h7102o78pzro:cml02t16z0000lo23ato001zy"), {
            description: "Pro Tools SF Command: Toggle Slip/Grid modes",
        }),
    ];
}

export function moonlanderMarkerBindings(): Manipulator[] {
    return [
        bind("n", key(cmd("keypad_5")), {
            description: "Pro Tools Marker: Open Marker Window",
        }),
    ];
}
