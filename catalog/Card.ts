import { defineCatalogEntry } from "./types";

export const CardEntry = defineCatalogEntry({
    name: "Card",
    group: "layout",
    summary: "A surface that groups related content.",
    exampleProps: { padding: "md" },
    example: `<Card padding="md">
    <Text>Content on a card.</Text>
</Card>`,
});
