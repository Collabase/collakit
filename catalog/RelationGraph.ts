import { defineCatalogEntry } from "./types";

export const RelationGraphEntry = defineCatalogEntry({
    name: "RelationGraph",
    group: "data",
    summary:
        "The neighbourhood of a work item, page, test case or registry object, read by the host with the rights of the person: an object they may not open is neither drawn nor counted, and a start object they cannot open shows a neutral message. subject is { type: TASK | PAGE | TEST_CASE | REGISTRY_OBJECT, id }, depth goes from 1 to 3 hops. Event: open ({ type, id } of the node).",
    exampleProps: { label: "Related work", subject: { type: "TASK", id: "task-1" }, depth: 2 },
    example: `<RelationGraph label="Related work" subject={{ type: "TASK", id: taskId }} depth={2} onOpen={show} />`,
});
