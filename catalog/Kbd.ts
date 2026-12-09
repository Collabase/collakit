import { defineCatalogEntry } from "./types";

export const KbdEntry = defineCatalogEntry({
    name: "Kbd",
    group: "display",
    summary: "A keyboard shortcut, one key cap per entry of the list.",
    exampleProps: { keys: ["Ctrl", "K"] },
    example: `<Kbd keys={["Ctrl", "K"]} />`,
});
