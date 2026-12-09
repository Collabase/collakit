import { defineCatalogEntry } from "./types";

export const SectionEntry = defineCatalogEntry({
    name: "Section",
    group: "layout",
    summary: "A titled block of content with an optional description.",
    exampleProps: { title: "Settings", description: "Applies to all spaces." },
    example: `<Section title="Settings" description="Applies to all spaces.">
    <Text>Section content.</Text>
</Section>`,
});
