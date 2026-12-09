import { defineCatalogEntry } from "./types";

export const PersonChipEntry = defineCatalogEntry({
    name: "PersonChip",
    group: "object",
    summary:
        "A person as a picture and a name. By userId the host looks the person up with the rights of the signed-in person and shows 'Not accessible' for anyone else; by name the app supplies the text and the chip shows initials. Give exactly one of the two.",
    exampleProps: { userId: "user-1" },
    example: `<PersonChip userId="user-1" />`,
});
