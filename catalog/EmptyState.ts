import { defineCatalogEntry } from "./types";

export const EmptyStateEntry = defineCatalogEntry({
    name: "EmptyState",
    group: "display",
    summary:
        "An empty area with an illustration, a title and a short explanation. Children are the actions, usually one button.",
    exampleProps: {
        title: "No reports yet",
        description: "Create the first report to see it here.",
        illustration: "documents",
    },
    example: `<EmptyState title="No reports yet" description="Create the first report to see it here.">
  <Button>Create report</Button>
</EmptyState>`,
});
