import { defineCatalogEntry } from "./types";

export const TypeGlyphEntry = defineCatalogEntry({
    name: "TypeGlyph",
    group: "object",
    summary:
        "The small coloured tile of a work item type: a glyph name from the type icon set and a palette colour or a hex colour. It is decoration, so write the type name next to it.",
    exampleProps: { type: "Bug", color: "red" },
    example: `<Inline gap="sm"><TypeGlyph type="Bug" color="red" /><Text>Bug</Text></Inline>`,
});
