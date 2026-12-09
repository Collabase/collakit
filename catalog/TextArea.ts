import { defineCatalogEntry } from "./types";

export const TextAreaEntry = defineCatalogEntry({
    name: "TextArea",
    group: "form",
    summary: "A multi-line text field with its label. The value is limited to 1000 characters.",
    exampleProps: { label: "Notes", rows: 4 },
    example: `<TextArea label="Notes" value={notes} onChange={setNotes} />`,
});
