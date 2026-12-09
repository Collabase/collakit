import { defineCatalogEntry } from "./types";

export const SelectEntry = defineCatalogEntry({
    name: "Select",
    group: "form",
    summary: "A choice of one option with its label. The change carries the value of the chosen option.",
    exampleProps: {
        label: "Status",
        options: [
            { value: "open", label: "Open" },
            { value: "done", label: "Done" },
        ],
        value: "open",
    },
    example: `<Select label="Status" options={options} value={status} onChange={setStatus} />`,
});
