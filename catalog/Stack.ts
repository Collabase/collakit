import { defineCatalogEntry } from "./types";

export const StackEntry = defineCatalogEntry({
    name: "Stack",
    group: "layout",
    summary: "Stacks its children in a row or a column with a fixed gap.",
    exampleProps: { direction: "vertical", gap: "md" },
    example: `<Stack gap="md">
    <Heading>Overview</Heading>
    <Text>Everything in one column.</Text>
</Stack>`,
});
