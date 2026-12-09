import { defineCatalogEntry } from "./types";

export const ContextMenuEntry = defineCatalogEntry({
    name: "ContextMenu",
    group: "overlay",
    summary: "A menu on the right click or long press of its children. The app hears the id of the chosen item.",
    exampleProps: {
        label: "Row actions",
        items: [
            { id: "open", label: "Open" },
            { id: "delete", label: "Delete", tone: "danger" },
        ],
    },
    example: `<ContextMenu label="Row actions" items={items} onSelect={(id) => run(id)}><Text>Run 7</Text></ContextMenu>`,
});
