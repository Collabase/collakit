import { defineCatalogEntry } from "./types";

export const TooltipEntry = defineCatalogEntry({
    name: "Tooltip",
    group: "overlay",
    summary: "A short hint on hover and keyboard focus of the content it wraps.",
    exampleProps: { content: "Copy the link" },
    example: `<Tooltip content="Copy the link"><Button>Copy</Button></Tooltip>`,
});
