import { defineCatalogEntry } from "./types";

export const HeadingEntry = defineCatalogEntry({
    name: "Heading",
    group: "text",
    summary: "A heading of level 1 to 3.",
    exampleProps: { level: 2 },
    example: `<Heading level={2}>Open requests</Heading>`,
});
