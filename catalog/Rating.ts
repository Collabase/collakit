import { defineCatalogEntry } from "./types";

export const RatingEntry = defineCatalogEntry({
    name: "Rating",
    group: "form",
    summary:
        "A star rating of one to ten stars. The label is the accessible name; change carries the new number of stars, zero when cleared.",
    exampleProps: { label: "Quality", value: 3, max: 5 },
    example: `<Rating label="Quality" value={stars} onChange={setStars} />`,
});
