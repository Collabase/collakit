import { defineCatalogEntry } from "./types";

export const TextFieldEntry = defineCatalogEntry({
    name: "TextField",
    group: "form",
    summary:
        "A single-line text field with its label. The host holds the typed text and reports it as change; passwords are not available.",
    exampleProps: { label: "Name", value: "Ada", type: "text" },
    example: `<TextField label="Name" value={name} onChange={setName} />`,
});
