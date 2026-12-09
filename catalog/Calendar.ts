import { defineCatalogEntry } from "./types";

export const CalendarEntry = defineCatalogEntry({
    name: "Calendar",
    group: "data",
    summary:
        "A calendar as month, week or agenda, fed by a source of rows with a start day, an optional end day and a title. The host owns the date and the navigation. Events: open (row id) and rangeChange ({ start, end } as days, sent once when the calendar appears and on every navigation) so the app loads the entries of that range.",
    exampleProps: {
        label: "Releases",
        view: "month",
        source: { kind: "rows", rows: [{ id: "e1", title: "Release", start: "2026-12-08" }] },
        startKey: "start",
        titleKey: "title",
    },
    example: `<Calendar label="Releases" view="month" source={source} startKey="start" titleKey="title" onRangeChange={loadRange} />`,
});
