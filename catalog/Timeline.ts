import { defineCatalogEntry } from "./types";

export const TimelineEntry = defineCatalogEntry({
    name: "Timeline",
    group: "data",
    summary:
        "A time axis with one bar per row, like the roadmap of the host. Rows come inline or from a source; each row has id, label, start and end as days, and optionally progress (0 to 100) and a group that becomes a swimlane. markers are single days over all rows and links are arrows between row ids. Events: rowChange ({ id, start, end }, sent when a bar is dragged, resized or moved by the arrow keys) and open (row id). The app decides what a change means and sends new rows.",
    exampleProps: {
        label: "Roadmap",
        rows: [
            { id: "r1", label: "Discovery", start: "2026-12-01", end: "2026-12-12", progress: 60 },
            { id: "r2", label: "Build", start: "2026-12-14", end: "2027-01-30" },
        ],
        markers: [{ id: "m1", label: "Release", date: "2027-01-31" }],
        links: [{ from: "r1", to: "r2" }],
        zoom: "month",
    },
    example: `<Timeline label="Roadmap" rows={rows} markers={markers} links={links} onRowChange={reschedule} />`,
});
