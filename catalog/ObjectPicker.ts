import { defineCatalogEntry } from "./types";

export const ObjectPickerEntry = defineCatalogEntry({
    name: "ObjectPicker",
    group: "object",
    summary:
        "Picks work items, pages, projects, spaces, saved filters, registry objects, people or groups by name. The host searches with the rights of the person, so an object they may not open is never offered. kind names what is searched, scope (a space, or a project for work items) narrows it, multiple takes a list. The change carries { type, id } of the chosen object (a list with multiple, null when cleared), never a title.",
    exampleProps: { label: "Source", kind: "FILTER", value: null },
    example: `<ObjectPicker label="Source" kind="FILTER" value={filterId} onChange={(ref) => setFilter(ref?.id ?? null)} />`,
});
