import { defineCatalogEntry } from "./types";

export const LinkEntry = defineCatalogEntry({
    name: "Link",
    group: "navigation",
    summary: "An internal or external link. Internal paths stay in the app, others open safely.",
    exampleProps: { href: "/tasks", label: "Open tasks" },
    example: `<Link href="/tasks" label="Open tasks" />`,
});
