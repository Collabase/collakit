import { defineCatalogEntry } from "./types";

export const ToggleGroupEntry = defineCatalogEntry({
    name: "ToggleGroup",
    group: "form",
    summary: "A segment switch. The value is a list of item ids; with multiple off it holds at most one.",
    exampleProps: {
        label: "View",
        items: [
            { id: "list", label: "List" },
            { id: "board", label: "Board" },
        ],
        value: ["list"],
    },
    example: `<ToggleGroup label="View" items={items} value={[view]} onChange={(ids) => setView(ids[0])} />`,
});
