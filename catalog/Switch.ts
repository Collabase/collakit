import { defineCatalogEntry } from "./types";

export const SwitchEntry = defineCatalogEntry({
    name: "Switch",
    group: "form",
    summary: "A switch with its label. The change carries true or false.",
    exampleProps: { label: "Active", checked: true },
    example: `<Switch label="Active" checked={active} onChange={setActive} />`,
});
