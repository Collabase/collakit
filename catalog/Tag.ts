import { defineCatalogEntry } from "./types";

export const TagEntry = defineCatalogEntry({
    name: "Tag",
    group: "display",
    summary: "A tag with an optional palette colour. With removable set, the remove button reports remove.",
    exampleProps: { label: "Urgent", color: "rose", removable: true },
    example: `<Tag label="Urgent" color="rose" removable onRemove={drop} />`,
});
