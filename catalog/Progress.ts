import { defineCatalogEntry } from "./types";

export const ProgressEntry = defineCatalogEntry({
    name: "Progress",
    group: "display",
    summary: "A progress bar from 0 to 100 with its label and the percentage.",
    exampleProps: { label: "Upload", value: 40 },
    example: `<Progress label="Upload" value={40} />`,
});
