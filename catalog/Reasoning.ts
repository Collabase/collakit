import { defineCatalogEntry } from "./types";

export const ReasoningEntry = defineCatalogEntry({
    name: "Reasoning",
    group: "ai",
    summary:
        "A collapsible reasoning of an AI answer, set in the Markdown subset of the host, so HTML in the text is dropped. streaming shows that the model is still working and opens the panel; defaultOpen sets the first state.",
    exampleProps: { text: "First the scope, then the open risks.", streaming: false },
    example: `<Reasoning text={reasoning} streaming={running} />`,
});
