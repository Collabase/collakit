import { defineCatalogEntry } from "./types";

export const CommandEntry = defineCatalogEntry({
    name: "Command",
    group: "form",
    summary:
        "A search field over a list the keyboard can walk. Give up to 200 items or a function source that is asked for each query.",
    exampleProps: {
        label: "Jump to",
        placeholder: "Search",
        items: [
            { id: "runs", label: "Runs", group: "Pages" },
            { id: "settings", label: "Settings", group: "Pages" },
        ],
    },
    example: `<Command label="Jump to" items={items} onSelect={(id) => go(id)} onQuery={setQuery} />`,
});
