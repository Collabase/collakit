import { defineCatalogEntry } from "./types";

export const ButtonGroupEntry = defineCatalogEntry({
    name: "ButtonGroup",
    group: "action",
    summary: "Buttons joined into one segment. Only Button and IconButton children are shown.",
    exampleProps: { label: "Actions", orientation: "horizontal" },
    example: `<ButtonGroup label="Actions"><Button onPress={save}>Save</Button><Button onPress={cancel}>Cancel</Button></ButtonGroup>`,
});
