import { defineCatalogEntry } from "./types";

export const SeparatorEntry = defineCatalogEntry({
    name: "Separator",
    group: "layout",
    summary: "A hairline between two blocks.",
    exampleProps: { orientation: "horizontal" },
    example: `<Separator />`,
});
