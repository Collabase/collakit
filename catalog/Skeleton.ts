import { defineCatalogEntry } from "./types";

export const SkeletonEntry = defineCatalogEntry({
    name: "Skeleton",
    group: "display",
    summary: "A grey placeholder in the shape of text, a circle or a block, shown while content loads.",
    exampleProps: { shape: "text", lines: 3 },
    example: `<Skeleton shape="text" lines={3} />`,
});
