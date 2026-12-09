import { defineCatalogEntry } from "./types";

export const ChainOfThoughtEntry = defineCatalogEntry({
    name: "ChainOfThought",
    group: "ai",
    summary:
        "The steps behind an AI answer, each with a label, a status (complete, active, pending) and an optional detail. Up to 30 steps, open at first.",
    exampleProps: {
        steps: [
            { label: "Read the pages", status: "complete", detail: "Three pages" },
            { label: "Compare", status: "active" },
        ],
    },
    example: `<ChainOfThought steps={steps} />`,
});
