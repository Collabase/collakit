import { defineCatalogEntry } from "./types";

export const ChartEntry = defineCatalogEntry({
    name: "Chart",
    group: "data",
    summary:
        "A chart from plain data: categories and up to eight series of numbers. kind is bar, line, area, pie, gauge, funnel, treemap or flow (stacked areas over periods). Pie, funnel and treemap read the first series; a gauge reads its first value against max (default 100). There are no formatter functions or code strings, the host draws it in the colours of the theme and offers the data as a table. Event: select ({ category, series } as indexes).",
    exampleProps: {
        label: "Velocity",
        kind: "bar",
        categories: ["Sprint 1", "Sprint 2"],
        series: [{ name: "Done", values: [8, 13] }],
        legend: true,
    },
    example: `<Chart label="Velocity" kind="bar" categories={sprints} series={[{ name: "Done", values: done }]} />`,
});
