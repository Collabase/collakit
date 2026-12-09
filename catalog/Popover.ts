import { defineCatalogEntry } from "./types";

export const PopoverEntry = defineCatalogEntry({
    name: "Popover",
    group: "overlay",
    summary:
        "A small layer next to its trigger. The child with slot trigger opens it, the other children fill it; Escape closes it.",
    exampleProps: { title: "Filters", side: "bottom" },
    example: `<Popover title="Filters" onOpenChange={setOpen}><Button slot="trigger">Filters</Button><Text>...</Text></Popover>`,
});
