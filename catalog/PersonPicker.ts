import { defineCatalogEntry } from "./types";

export const PersonPickerEntry = defineCatalogEntry({
    name: "PersonPicker",
    group: "form",
    summary:
        "One person of this installation, found by name. Guests and service or app accounts are not offered; the change carries the person id or null.",
    exampleProps: { label: "Owner", value: null },
    example: `<PersonPicker label="Owner" value={ownerId} onChange={setOwnerId} />`,
});
