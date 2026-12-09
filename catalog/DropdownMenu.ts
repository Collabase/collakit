import { defineCatalogEntry } from "./types";

export const DropdownMenuEntry = defineCatalogEntry({
    name: "DropdownMenu",
    group: "overlay",
    summary: "A menu of actions behind one button. The app hears the id of the chosen item.",
    exampleProps: {
        label: "Actions",
        items: [
            { id: "archive", label: "Archive" },
            { id: "delete", label: "Delete", tone: "danger" },
        ],
    },
    example: `<DropdownMenu label="Actions" items={items} onSelect={(id) => run(id)} />`,
});
