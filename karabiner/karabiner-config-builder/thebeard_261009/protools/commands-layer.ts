import {
    key,
    layer,
    bind,
    shift,
    ctrl,
    opt,
    cmd,
    soundflow,
    type LayerDefinition,
    type Manipulator,
    type KeyCode,
    type To,
} from "karabiner-config-builder";

export default function (context: ProToolsCommandsLayerContext): LayerDefinition {
    return layer("pt-commands", {
        trigger: context.trigger,
        tapped: context.tapped || key(context.trigger),
        block: true,
        tapTimeoutMs: 150,
        bindings: [
            bind("q", key(ctrl(ctrl("down_arrow"))), {
                description: "Pro Tools Command: Track size decrease",
            }),
            bind("w", key(ctrl(ctrl("up_arrow"))), {
                description: "Pro Tools Command: Track size increase",
            }),
            bind(opt("q"), key(ctrl(opt("down_arrow"))), {
                description: "Pro Tools Command: Track size decrease all",
            }),
            bind(opt("w"), key(ctrl(opt("up_arrow"))), {
                description: "Pro Tools Command: Track size increase all",
            }),
            bind("e", key(opt(cmd("open_bracket"))), {
                description: "Pro Tools Command: Track waveform zoom out",
            }),
            bind("r", key(opt(cmd("close_bracket"))), {
                description: "Pro Tools Command: Track waveform zoom in",
            }),
            bind("t", key(ctrl(opt(cmd("open_bracket")))), {
                description: "Pro Tools Command: Track waveform zoom reset",
            }),

            bind("a", key(shift("r")), {
                description: "Pro Tools Command: Track record enable",
            }),
            bind("s", key(shift("i")), {
                description: "Pro Tools Command: Track input monitor enable",
            }),
            bind("d", key(shift("s")), {
                description: "Pro Tools Command: Track solo",
            }),
            bind("f", key(shift("m")), {
                description: "Pro Tools Command: Track mute",
            }),
            bind("g", key(shift("h")), {
                description: "Pro Tools Command: Track hide",
            }),
            bind(shift("g"), key(ctrl(shift("h"))), {
                description: "Pro Tools Command: Track hide & make inactive",
            }),

            bind("z", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgrmv3wc00052810lsj54wr0"), {
                description: "Pro Tools SF Command: Track set next available insert (search)",
            }),
            bind("x", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgsmn3w30004j710d37l3rnz"), {
                description: "Pro Tools SF Command: Track set next available send (search)",
            }),
            bind("c", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgt0498g000bj710qobtr8ly"), {
                description: "Pro Tools SF Command: Track set next available send pre-fader (search)",
            }),
            bind("v", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgq36ukz000eq310s7zts3ze"), {
                description: "Pro Tools SF Command: Track set input (search)",
            }),
            bind("b", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgq36zbz000gq31034m0h55l"), {
                description: "Pro Tools SF Command: Track set output (search)",
            }),

            bind("6", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgosk1rn0003fq10bt0vs3yt#cmccz80st0000i310k0npu112"), {
                description: "Pro Tools SF Command: Create Session from Template - New Session",
            }),
            bind("7", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgosk1rn0003fq10bt0vs3yt#cmbd1pv3900074d10q8plyqlu"), {
                description: "Pro Tools SF Command: Create Session from Template - Client Recording Session",
            }),
            bind(
                cmd("7"),
                soundflow("user:cmgnahvnh0002h7102o78pzro:cmgosk1rn0003fq10bt0vs3yt#cmbd4y034000f4d1033wsmtld"),
                {
                    description: "Pro Tools SF Command: Create Session from Template - Client Recording Session [Alt]",
                },
            ),
            bind("8", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgosk1rn0003fq10bt0vs3yt#cmbd6jngj000h4d109lwmqyo0"), {
                description: "Pro Tools SF Command: Create Session from Template - Mix Session",
            }),
            bind(
                cmd("8"),
                soundflow("user:cmgnahvnh0002h7102o78pzro:cmgosk1rn0003fq10bt0vs3yt#cmcczl7a10002i3105vzqxthg"),
                {
                    description: "Pro Tools SF Command: Create Session from Template - Mix Session [Alt]",
                },
            ),
            bind("9", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgosk1rn0003fq10bt0vs3yt#cmbd0euqh00024d102atl7q5s"), {
                description: "Pro Tools SF Command: Create Session from Template - My Block Recording Session",
            }),

            bind("l", key(shift(cmd("l"))), {
                description: "Pro Tools Command: Toggle loop playback",
            }),
            bind("p", soundflow("user:cmgnahvnh0002h7102o78pzro:cmk6koa540006ps23a2b09e83"), {
                description: "Pro Tools SF Command: Toggle punch/loop record",
            }),

            bind("n", soundflow("user:cmgnahvnh0002h7102o78pzro:cmks0chqx0007vb23w8t2ib2v"), {
                description: "Pro Tools SF Command: Toggle Bars|Beats & Mins|Secs",
            }),
            bind("m", soundflow("user:cmgnahvnh0002h7102o78pzro:cmgt0qfyt000gj710nqx432ju"), {
                description: "Pro Tools SF Command: Toggle click track mute",
            }),
            bind("slash", soundflow("user:cmgnahvnh0002h7102o78pzro:cmi87byf6000wiw23ul7hbcbw"), {
                description: "Pro Tools SF Command: Reveal current session in Finder",
            }),

            bind("left_arrow", key("l"), { description: "Pro Tools Command: Move edit insertion to previous edit" }),
            bind("right_arrow", key("quote"), { description: "Pro Tools Command: Move edit insertion to next edit" }),
            bind("up_arrow", key("p"), { description: "Pro Tools Command: Move edit insertion up" }),
            bind("down_arrow", key("semicolon"), { description: "Pro Tools Command: Move edit insertion down" }),
        ],
    });
}

export interface ProToolsCommandsLayerContext {
    trigger: KeyCode;
    tapped?: To;
    deviceBindings?: Manipulator[];
}
