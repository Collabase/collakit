import { defineCatalogEntry } from "./types";

export const AvatarEntry = defineCatalogEntry({
    name: "Avatar",
    group: "display",
    summary:
        "A round picture of a person or thing, with initials of the name as the fallback. The image is a file of the app package.",
    exampleProps: { name: "Ada Lovelace", size: "md" },
    example: `<Avatar name="Ada Lovelace" size="md" />`,
});
