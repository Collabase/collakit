import { defineCatalogEntry } from "./types";

export const DatePickerEntry = defineCatalogEntry({
    name: "DatePicker",
    group: "form",
    summary:
        "A day, typed or picked, shown in the date format of the person. The value is always YYYY-MM-DD, empty when cleared.",
    exampleProps: { label: "Due", value: "2026-12-08" },
    example: `<DatePicker label="Due" value={due} onChange={setDue} />`,
});
