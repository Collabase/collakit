import { defineCatalogEntry } from "./types";

export const JsonTreeEntry = defineCatalogEntry({
    name: "JsonTree",
    group: "data",
    summary:
        "A JSON value as a tree you can open, close and search. The value is at most 256 KB and 32 levels deep, and every text in it is shown as text.",
    exampleProps: { value: { name: "Run 42", steps: [{ id: 1, ok: true }], error: null } },
    example: `<JsonTree value={{ name: "Run 42", steps: [{ id: 1, ok: true }], error: null }} />`,
});
