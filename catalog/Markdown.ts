import { defineCatalogEntry } from "./types";

export const MarkdownEntry = defineCatalogEntry({
    name: "Markdown",
    group: "text",
    summary:
        "Formatted text from Markdown: headings, lists, links, code and tables. HTML in the source is dropped and a link the window does not accept is shown as plain text.",
    exampleProps: { source: "## Release notes\\n\\n- Faster **search**\\n- [Docs](/docs)" },
    example: `<Markdown source={notes} />`,
});
