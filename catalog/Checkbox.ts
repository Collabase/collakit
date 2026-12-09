import { defineCatalogEntry } from "./types";

export const CheckboxEntry = defineCatalogEntry({
    name: "Checkbox",
    group: "form",
    summary: "A checkbox with its label. The change carries true or false.",
    exampleProps: { label: "Done", checked: false },
    example: `<Checkbox label="Done" checked={done} onChange={setDone} />`,
});
