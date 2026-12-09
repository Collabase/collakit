import { defineCatalogEntry } from "./types";

export const ButtonEntry = defineCatalogEntry({
    name: "Button",
    group: "action",
    summary: "A button. The host draws it, the app only hears the press.",
    exampleProps: { variant: "primary" },
    example: `<Button variant="primary" onPress={save}>Save</Button>`,
});
