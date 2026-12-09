import { defineCatalogEntry } from "./types";

export const ObjectLinkEntry = defineCatalogEntry({
    name: "ObjectLink",
    group: "navigation",
    summary:
        "A link to a task, page or project by its id. The host shows the title the person may see, and 'Not accessible' for anything else.",
    exampleProps: { type: "TASK", id: "task-1" },
    example: `<ObjectLink type="TASK" id="task-1" />`,
});
