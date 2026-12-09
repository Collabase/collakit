import { defineCatalogEntry } from "./types";

export const CodeBlockEntry = defineCatalogEntry({
    name: "CodeBlock",
    group: "text",
    summary: "A block of code with optional highlighting for a fixed set of languages and an optional copy button.",
    exampleProps: { code: "const total = 1 + 2;", language: "typescript", copyable: true },
    example: `<CodeBlock code={snippet} language="typescript" copyable />`,
});
