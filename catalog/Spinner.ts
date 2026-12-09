import { defineCatalogEntry } from "./types";

export const SpinnerEntry = defineCatalogEntry({
    name: "Spinner",
    group: "display",
    summary: "A spinner for work in progress. The label is the accessible name and is required.",
    exampleProps: { label: "Loading the report", size: "md" },
    example: `<Spinner label="Loading the report" />`,
});
