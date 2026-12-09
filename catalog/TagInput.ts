import { defineCatalogEntry } from "./types";

export const TagInputEntry = defineCatalogEntry({
    name: "TagInput",
    group: "form",
    summary: "Free-text tags as removable chips; Enter or a comma adds one. The value is the list of tags, at most 20.",
    exampleProps: { label: "Labels", value: ["urgent"], suggestions: ["later", "blocked"] },
    example: `<TagInput label="Labels" value={labels} suggestions={known} onChange={setLabels} />`,
});
