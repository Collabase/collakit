import { defineCatalogEntry } from "./types";

export const InlineCitationEntry = defineCatalogEntry({
    name: "InlineCitation",
    group: "ai",
    summary:
        "A numbered marker inside an AI text that opens its source on hover and keyboard focus. source has a title, an optional href and an optional snippet; the address is linked only when the window accepts it.",
    exampleProps: { index: 1, source: { title: "Handbook, chapter 2", href: "/docs/handbook" } },
    example: `<InlineCitation index={1} source={source} />`,
});
