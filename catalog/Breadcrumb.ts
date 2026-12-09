import { defineCatalogEntry } from "./types";

export const BreadcrumbEntry = defineCatalogEntry({
    name: "Breadcrumb",
    group: "navigation",
    summary:
        "The path to the current page, up to eight items. An item links to a path of the host; the last one is the current page.",
    exampleProps: { items: [{ label: "Runs", href: "/apps/qa-tools/runs" }, { label: "Run 12" }] },
    example: `<Breadcrumb items={[{ label: "Runs", href: "/apps/qa-tools/runs" }, { label: "Run 12" }]} />`,
});
