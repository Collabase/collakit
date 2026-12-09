import { defineCatalogEntry } from "./types";

export const FormFieldEntry = defineCatalogEntry({
    name: "FormField",
    group: "form",
    summary:
        "Ties a label, a hint and an error to the field inside it. The field keeps its own label for screen readers.",
    exampleProps: { label: "Name", description: "Shown to the team", required: true },
    example: `<FormField label="Name" description="Shown to the team" error={error}><TextField label="Name" value={name} onChange={setName} /></FormField>`,
});
