import { defineCatalogEntry } from "./types";

export const StatusPillEntry = defineCatalogEntry({
    name: "StatusPill",
    group: "display",
    summary: "A status label in the style of the core.",
    exampleProps: { label: "In review", tone: "warning" },
    example: `<StatusPill label="In review" tone="warning" />`,
});
