import { defineCatalogEntry } from "./types";

export const WorkItemCardEntry = defineCatalogEntry({
    name: "WorkItemCard",
    group: "object",
    summary:
        "A work item as a card with key, title, status, assignee and due date. You give only the id; the host reads the rest with the rights of the signed-in person and shows 'Not accessible' for anything else. Following the title opens the item and sends the open event with the id.",
    exampleProps: { taskId: "task-1" },
    example: `<WorkItemCard taskId="task-1" onOpen={(taskId) => track(taskId)} />`,
});
