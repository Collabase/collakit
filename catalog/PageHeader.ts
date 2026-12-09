import { defineCatalogEntry } from "./types";

export const PageHeaderEntry = defineCatalogEntry({
    name: "PageHeader",
    group: "layout",
    summary:
        "The head of a page: icon, title, a line of context and a way back to a path of the host. Children are the page actions.",
    exampleProps: { title: "Test runs", subtitle: "All runs of this project", back: "/apps/qa.runs" },
    example: `<PageHeader title="Test runs" back="/apps/qa.runs">
  <Button onPress={startRun}>Start run</Button>
</PageHeader>`,
});
