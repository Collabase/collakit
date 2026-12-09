import { defineCatalogEntry } from "./types";

export const IconButtonEntry = defineCatalogEntry({
    name: "IconButton",
    group: "action",
    summary: "A button that shows only an icon. The label is its name for screen readers and its tooltip.",
    exampleProps: { icon: "Settings", label: "Settings" },
    example: `<IconButton icon="Settings" label="Settings" onPress={openSettings} />`,
});
