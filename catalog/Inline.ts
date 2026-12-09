import { defineCatalogEntry } from "./types";

export const InlineEntry = defineCatalogEntry({
    name: "Inline",
    group: "layout",
    summary: "Places its children in a row that can wrap.",
    exampleProps: { gap: "sm", align: "center", wrap: true },
    example: `<Inline gap="sm" align="center">
    <Badge tone="info">New</Badge>
    <Text>Release notes</Text>
</Inline>`,
});
