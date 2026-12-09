import { defineCatalogEntry } from "./types";

export const MatrixEntry = defineCatalogEntry({
    name: "Matrix",
    group: "data",
    summary:
        "A grid of rows against columns for heatmaps and coverage matrices, up to 50 rows, 30 columns and 1500 cells. Each cell is { row, column, value, tone? } with the ids of its row and column; a cell the app leaves out stays empty. legend names what each tone means. Event: open ({ row, column } of the cell).",
    exampleProps: {
        label: "Requirement coverage",
        rows: [{ id: "r1", label: "Login" }],
        columns: [{ id: "t1", label: "Smoke test" }],
        cells: [{ row: "r1", column: "t1", value: "Passed", tone: "success" }],
        legend: [{ tone: "success", label: "Covered and passed" }],
    },
    example: `<Matrix label="Requirement coverage" rows={requirements} columns={tests} cells={results} onOpen={show} />`,
});
