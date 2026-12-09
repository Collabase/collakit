import { defineCatalogEntry } from "./types";

export const IconEntry = defineCatalogEntry({
    name: "Icon",
    group: "display",
    summary: "An icon from the icon layer of the host, by semantic name.",
    exampleProps: { name: "Calendar", size: "md", label: "Calendar" },
    example: `<Icon name="Calendar" size="md" label="Calendar" />`,
});
