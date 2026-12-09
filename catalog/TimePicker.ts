import { defineCatalogEntry } from "./types";

export const TimePickerEntry = defineCatalogEntry({
    name: "TimePicker",
    group: "form",
    summary: "A time of day in 24 hours. The value is always HH:MM, empty when cleared.",
    exampleProps: { label: "Start", value: "09:30" },
    example: `<TimePicker label="Start" value={start} onChange={setStart} />`,
});
