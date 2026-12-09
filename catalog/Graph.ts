import { defineCatalogEntry } from "./types";

export const GraphEntry = defineCatalogEntry({
    name: "Graph",
    group: "data",
    summary:
        "A graph of nodes and edges for relations the app knows itself, drawn with the graph canvas of the host. Nodes (at most 300) have an id, a label, an optional kind caption and an optional tone; edges (at most 600) point from one node id to another and may carry a label. layout is vertical or horizontal. Edges to unknown nodes are dropped. Event: open (node id), only when the app listens.",
    exampleProps: {
        label: "Dependencies",
        nodes: [
            { id: "api", label: "API", kind: "Service" },
            { id: "db", label: "Database", kind: "Service", tone: "info" },
        ],
        edges: [{ from: "api", to: "db", label: "reads" }],
        layout: "horizontal",
    },
    example: `<Graph label="Dependencies" nodes={nodes} edges={edges} onOpen={show} />`,
});
