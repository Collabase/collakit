import { defineCatalogEntry } from "./types";

export const RadioGroupEntry = defineCatalogEntry({
    name: "RadioGroup",
    group: "form",
    summary: "One choice among a few options, all visible at once. The value is the id of the chosen option.",
    exampleProps: {
        label: "Priority",
        options: [
            { value: "high", label: "High" },
            { value: "low", label: "Low" },
        ],
        value: "high",
    },
    example: `<RadioGroup label="Priority" options={options} value={priority} onChange={setPriority} />`,
});
