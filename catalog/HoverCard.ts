import { defineCatalogEntry } from "./types";

export const HoverCardEntry = defineCatalogEntry({
    name: "HoverCard",
    group: "overlay",
    summary:
        "A read-only card that opens when the trigger is hovered or focused. It holds text and display, no controls.",
    exampleProps: { side: "bottom" },
    example: `<HoverCard><Link slot="trigger" href="/runs/7" label="Run 7" /><Text>Started by Ada</Text></HoverCard>`,
});
