import { defineCatalogEntry } from "./types";

export const DateRangePickerEntry = defineCatalogEntry({
    name: "DateRangePicker",
    group: "form",
    summary:
        "A period from one day to another, each shown in the date format of the person. An end before the start is cleared.",
    exampleProps: { label: "Period", from: "2026-12-01", to: "2026-12-08" },
    example: `<DateRangePicker label="Period" from={from} to={to} onChange={(range) => setRange(range)} />`,
});
