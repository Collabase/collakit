import { defineCatalogEntry } from "./types";

export const GridEntry = defineCatalogEntry({
    name: "Grid",
    group: "layout",
    summary: "Arranges its children in one to six equal columns.",
    exampleProps: { columns: 3, gap: "md" },
    example: `<Grid columns={3} gap="md">
    <Card><Text>One</Text></Card>
    <Card><Text>Two</Text></Card>
    <Card><Text>Three</Text></Card>
</Grid>`,
});
