import { defineCatalogEntry } from "./types";

export const ListEntry = defineCatalogEntry({
    name: "List",
    group: "data",
    summary:
        "A list of rows with a title, an optional subtitle, status and avatar, read from a source like the record table. Event: open (row id).",
    exampleProps: {
        label: "Recent runs",
        source: { kind: "rows", rows: [{ id: "r1", title: "Run 1", state: "Done" }] },
        titleKey: "title",
        statusKey: "state",
    },
    example: `<List label="Recent runs" source={source} titleKey="title" statusKey="state" onOpen={openRun} />`,
});
