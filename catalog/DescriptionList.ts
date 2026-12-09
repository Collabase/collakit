import { defineCatalogEntry } from "./types";

export const DescriptionListEntry = defineCatalogEntry({
    name: "DescriptionList",
    group: "display",
    summary:
        "Label and value pairs. A value can be text, a number, a date, a status, a person or a link to a core object; the host formats each like the same value in a table.",
    exampleProps: {
        items: [
            { label: "Owner", value: { name: "Ada Lovelace" }, type: "person" },
            { label: "Status", value: { label: "Open", tone: "info" }, type: "status" },
        ],
    },
    example: `<DescriptionList items={fields} />`,
});
