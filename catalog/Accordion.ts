import { defineCatalogEntry } from "./types";

export const AccordionEntry = defineCatalogEntry({
    name: "Accordion",
    group: "navigation",
    summary:
        "Sections that open and close, one content part each. A child with the slot of an item id fills that item; `change` carries the open ids.",
    exampleProps: {
        items: [
            { id: "steps", title: "Steps" },
            { id: "notes", title: "Notes" },
        ],
        multiple: true,
    },
    example: `<Accordion items={items} onChange={setOpen}><Stack slot="steps">...</Stack></Accordion>`,
});
