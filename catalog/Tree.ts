import { defineCatalogEntry } from "./types";

export const TreeEntry = defineCatalogEntry({
    name: "Tree",
    group: "data",
    summary:
        "A tree of nodes like the file tree of the host, for a structure of requirements or folders. Nodes come inline (at most 2000) or from a source; each has id, label, an optional parentId (a node without a known parent is a root) and an optional icon. selected marks a node. Events: select (node id) and expand ({ id, expanded }).",
    exampleProps: {
        label: "Requirements",
        nodes: [
            { id: "a", label: "Security" },
            { id: "b", label: "Login", parentId: "a" },
        ],
        selected: "b",
    },
    example: `<Tree label="Requirements" nodes={nodes} selected={current} onSelect={show} />`,
});
