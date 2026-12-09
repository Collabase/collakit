import { defineCatalogEntry } from "./types";

export const StatEntry = defineCatalogEntry({
    name: "Stat",
    group: "data",
    summary:
        "One headline figure as a tile: a label, the value, an optional change such as +12 % and an optional trend of 2 to 60 numbers. The tone colours the icon only, so the figure stays readable and the colour never carries the meaning alone.",
    exampleProps: {
        label: "Open risks",
        value: 14,
        delta: "-3 since last week",
        tone: "warning",
        sparkline: [18, 17, 17, 14],
    },
    example: `<Stat label="Open risks" value={14} delta="-3 since last week" tone="warning" sparkline={history} />`,
});
