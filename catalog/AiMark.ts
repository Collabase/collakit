import { defineCatalogEntry } from "./types";

export const AiMarkEntry = defineCatalogEntry({
    name: "AiMark",
    group: "ai",
    summary:
        "The mark that tells a reader a content was created by the AI: kind sign is the sign alone, chip a small label (with the model name when given) and status a line. It only displays; model never selects a model. Put it next to every AI text.",
    exampleProps: { kind: "chip", model: "Model A" },
    example: `<AiMark kind="chip" model="Model A" />`,
});
