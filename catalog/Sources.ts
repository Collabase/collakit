import { defineCatalogEntry } from "./types";

export const SourcesEntry = defineCatalogEntry({
    name: "Sources",
    group: "ai",
    summary:
        "A collapsed list of the sources behind an AI answer, with a count in its header. Items (1 to 20) have a title, an optional href and an optional snippet. A link is shown only when the window accepts the address; otherwise the title is plain text. Event: open (index of the item), only when the app listens.",
    exampleProps: {
        items: [
            { title: "Handbook, chapter 2", href: "/docs/handbook", snippet: "Rules for reviews" },
            { title: "Interview notes" },
        ],
    },
    example: `<Sources items={sources} onOpen={trackOpen} />`,
});
