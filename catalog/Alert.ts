import { defineCatalogEntry } from "./types";

export const AlertEntry = defineCatalogEntry({
    name: "Alert",
    group: "display",
    summary:
        "A notice in one of four tones with an optional title and text. It can be dismissed and then reports `dismiss`.",
    exampleProps: {
        tone: "warning",
        title: "Check the dates",
        description: "Two runs end before they start.",
        dismissible: true,
    },
    example: `<Alert tone="warning" title="Check the dates" dismissible onDismiss={hideNotice} />`,
});
