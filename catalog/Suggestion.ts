import { defineCatalogEntry } from "./types";

export const SuggestionEntry = defineCatalogEntry({
    name: "Suggestion",
    group: "ai",
    summary:
        "Text suggestions as chips (up to 10, each up to 200 characters). A click sends the text to the app; the host fills no input and calls no model. Event: select (the text).",
    exampleProps: { items: ["Summarise the risks", "List open decisions"] },
    example: `<Suggestion items={options} onSelect={ask} />`,
});
