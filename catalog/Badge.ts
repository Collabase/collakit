import { defineCatalogEntry } from "./types";

export const BadgeEntry = defineCatalogEntry({
    name: "Badge",
    group: "display",
    summary: "A small label that carries a tone.",
    exampleProps: { tone: "success" },
    example: `<Badge tone="success">Active</Badge>`,
});
