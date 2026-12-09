import { defineCatalogEntry } from "./types";

export const SectionHeaderEntry = defineCatalogEntry({
    name: "SectionHeader",
    group: "layout",
    summary:
        "The title of a section: an optional icon, the title and one line of context. Children are the section actions.",
    exampleProps: { title: "Details", description: "What the run recorded" },
    example: `<SectionHeader title="Details" description="What the run recorded" />`,
});
