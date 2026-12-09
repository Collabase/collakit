import { defineCatalogEntry } from "./types";

export const TextEntry = defineCatalogEntry({
    name: "Text",
    group: "text",
    summary: "Body text in the type scale of the host.",
    exampleProps: { tone: "muted", size: "sm" },
    example: `<Text tone="muted" size="sm">Last synced a minute ago.</Text>`,
});
