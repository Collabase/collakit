import { defineCatalogEntry } from "./types";

export const RecordTableEntry = defineCatalogEntry({
    name: "RecordTable",
    group: "data",
    summary:
        "The record table of the host for long lists. The app gives columns and a source (inline rows, a collection or a server function); sorting and paging run through the source, so the table can hold thousands of rows. Events: sort (order-by text), select (row ids), rowAction ({ rowId, action }) and open (row id).",
    exampleProps: {
        label: "Requirements",
        columns: [
            { key: "title", label: "Title", type: "text", sortable: true },
            { key: "status", label: "Status", type: "status" },
        ],
        source: { kind: "collection", name: "requirements", query: {} },
        selectable: true,
    },
    example: `<RecordTable label="Requirements" columns={columns} source={{ kind: "collection", name: "requirements" }} onOpen={openRow} />`,
});
