import { defineCatalogEntry } from "./types";

export const EmojiEntry = defineCatalogEntry({
    name: "Emoji",
    group: "display",
    summary: "An emoji of the Fluent set by its English name. An unknown name shows nothing.",
    exampleProps: { name: "rocket", size: "md" },
    example: `<Emoji name="rocket" />`,
});
