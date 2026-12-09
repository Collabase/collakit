import { defineCatalogEntry } from "./types";

export const HeroBannerEntry = defineCatalogEntry({
    name: "HeroBanner",
    group: "display",
    summary: "The banner at the top of an overview page: an icon, a title, one line of text and up to four figures.",
    exampleProps: {
        title: "Quality this week",
        description: "Runs of the last seven days",
        icon: "RocketIcon",
        stats: [
            { value: 42, label: "Runs" },
            { value: 3, label: "Failed", urgent: true },
        ],
    },
    example: `<HeroBanner title="Quality this week" stats={[{ value: 3, label: "Failed", urgent: true }]} />`,
});
