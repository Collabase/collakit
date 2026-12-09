import { defineCatalogEntry } from "./types";

export const TabsEntry = defineCatalogEntry({
    name: "Tabs",
    group: "navigation",
    summary: "Tabs with one content part each. A child with the slot of a tab id fills that tab.",
    exampleProps: {
        items: [
            { id: "overview", label: "Overview" },
            { id: "history", label: "History" },
        ],
    },
    example: `<Tabs items={items} onChange={setTab}><Stack slot="overview">...</Stack></Tabs>`,
});
