import { defineCatalogEntry } from "./types";

export const TableEntry = defineCatalogEntry({
    name: "Table",
    group: "data",
    summary:
        "A small table with named columns, up to 200 rows and paging inside the host. The pageChange carries the page number; for large tables use the record table.",
    exampleProps: {
        label: "Tasks",
        columns: [
            { id: "title", label: "Title" },
            { id: "points", label: "Points", align: "end" },
        ],
        rows: [{ title: "Write docs", points: 3 }],
    },
    example: `<Table label="Tasks" columns={columns} rows={rows} pageSize={10} />`,
});
